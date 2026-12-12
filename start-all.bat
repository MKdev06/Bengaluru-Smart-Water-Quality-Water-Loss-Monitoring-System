@echo off
title Bengaluru Smart Water Monitoring System
echo.
echo  ============================================
echo   Bengaluru Smart Water Monitoring System
echo   Starting Backend + Frontend Together
echo  ============================================
echo.

set PROJECT_ROOT=%~dp0
set MVN_PATH=C:\Users\manga\.m2\wrapper\dists\apache-maven-3.9.12-bin\5nmfsn99br87k5d4ajlekdq10k\apache-maven-3.9.12\bin\mvn.cmd

echo [1/2] Starting Spring Boot Backend (port 8080)...
start "BWSSB-Backend-8080" /MIN cmd /c "cd /d "%PROJECT_ROOT%backend" && "%MVN_PATH%" spring-boot:run -o"

echo [2/2] Starting Frontend Server (port 5500 on all network interfaces)...
start "BWSSB-Frontend-5500" /MIN cmd /c "cd /d "%PROJECT_ROOT%frontend" && python -m http.server 5500 --bind 0.0.0.0"

echo.
echo  Waiting 12 seconds for backend to initialize...
ping 127.0.0.1 -n 13 > nul

echo  Opening browser...
start "" http://localhost:5500

echo.
echo  ============================================
echo   DONE! Both servers running:
echo   Local PC : http://localhost:5500
echo   Mobile   : http://192.168.1.217:5500 (Android / iPhone)
echo   Backend  : http://localhost:8080
echo.
echo   Close minimized CMD windows to stop.
echo  ============================================
echo.
pause
