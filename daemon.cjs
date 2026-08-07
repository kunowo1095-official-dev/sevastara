const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 4999;
const TARGET_PORT = 5000;
const SERVER_SCRIPT = path.join(__dirname, 'server.cjs');
const UI_FILE = path.join(__dirname, 'daemon-ui.html');

let serverProcess = null;
let serverStatus = 'stopped'; // stopped, running, error
let serverLogs = [];
const MAX_LOGS = 100;

function logToDaemon(message) {
  const timestamp = new Date().toLocaleTimeString();
  const logLine = `[Daemon ${timestamp}] ${message}`;
  console.log(logLine);
  serverLogs.push(logLine);
  if (serverLogs.length > MAX_LOGS) serverLogs.shift();
}

function startServer() {
  if (serverProcess) {
    logToDaemon('Peringatan: Server sudah berjalan.');
    return { success: false, message: 'Server sudah berjalan.' };
  }

  logToDaemon('Memulai server SEVASTARA...');
  serverStatus = 'running';

  try {
    serverProcess = spawn('node', [SERVER_SCRIPT], {
      env: { ...process.env, PORT: TARGET_PORT },
      shell: true
    });

    serverProcess.stdout.on('data', (data) => {
      const output = data.toString().trim();
      console.log(`[Server] ${output}`);
      serverLogs.push(`[Server Out] ${output}`);
      if (serverLogs.length > MAX_LOGS) serverLogs.shift();
    });

    serverProcess.stderr.on('data', (data) => {
      const errorOutput = data.toString().trim();
      console.error(`[Server Err] ${errorOutput}`);
      serverLogs.push(`[Server Err] ${errorOutput}`);
      if (serverLogs.length > MAX_LOGS) serverLogs.shift();
      serverStatus = 'error';
    });

    serverProcess.on('close', (code) => {
      logToDaemon(`Proses server berhenti dengan kode keluar: ${code}`);
      serverProcess = null;
      if (serverStatus === 'running') {
        serverStatus = 'stopped';
      }
    });

    return { success: true, message: 'Server berhasil dinyalakan.' };
  } catch (error) {
    serverStatus = 'error';
    logToDaemon(`Gagal meluncurkan server: ${error.message}`);
    return { success: false, message: `Gagal meluncurkan: ${error.message}` };
  }
}

function stopServer() {
  if (!serverProcess) {
    logToDaemon('Peringatan: Tidak ada server yang berjalan.');
    return { success: false, message: 'Server tidak berjalan.' };
  }

  logToDaemon('Menghentikan server SEVASTARA...');
  
  try {
    // Windows taskkill helper since shell spawning creates parent wrapper
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', serverProcess.pid, '/f', '/t']);
    } else {
      serverProcess.kill('SIGINT');
    }
    
    serverProcess = null;
    serverStatus = 'stopped';
    logToDaemon('Server berhasil dimatikan.');
    return { success: true, message: 'Server berhasil dimatikan.' };
  } catch (error) {
    logToDaemon(`Gagal menghentikan server: ${error.message}`);
    return { success: false, message: `Gagal menghentikan: ${error.message}` };
  }
}

const daemonServer = http.createServer((req, res) => {
  const { method, url } = req;

  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (method === 'OPTIONS') {
    res.statusCode = 200;
    res.end();
    return;
  }

  // API Route - Get Status
  if (url === '/api/status' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: serverStatus,
      port: TARGET_PORT,
      pid: serverProcess ? serverProcess.pid : null
    }));
    return;
  }

  // API Route - Start Server
  if (url === '/api/start' && method === 'POST') {
    const result = startServer();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
    return;
  }

  // API Route - Stop Server
  if (url === '/api/stop' && method === 'POST') {
    const result = stopServer();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
    return;
  }

  // API Route - Get Logs
  if (url === '/api/logs' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ logs: serverLogs }));
    return;
  }

  // Frontend UI route
  if ((url === '/' || url === '/index.html') && method === 'GET') {
    fs.readFile(UI_FILE, 'utf-8', (err, html) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Gagal memuat file dashboard control panel: ${err.message}. Pastikan file daemon-ui.html tersedia.`);
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
      }
    });
    return;
  }

  // 404 fallback
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('404 Not Found');
});

// Auto-start server on Daemon boot
startServer();

daemonServer.listen(PORT, () => {
  console.log(`================================================================`);
  console.log(`📡 SEVASTARA Server Controller Daemon`);
  console.log(`   Running at: http://localhost:${PORT}`);
  console.log(`   Admin Controls: http://localhost:${PORT}`);
  console.log(`   Website will boot at: http://localhost:${TARGET_PORT}`);
  console.log(`================================================================`);
});
