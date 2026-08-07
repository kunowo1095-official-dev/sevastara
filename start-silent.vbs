Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "cmd.exe /c start-daemon.bat", 0, false
