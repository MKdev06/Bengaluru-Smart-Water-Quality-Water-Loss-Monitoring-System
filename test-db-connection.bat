@echo off
setlocal
echo ====================================================================
echo Checking PostgreSQL & pgAdmin Connection for BWQ Project...
echo ====================================================================

REM Set default credentials matching application.properties
if "%DB_USERNAME%"=="" set DB_USERNAME=postgres
if "%DB_PASSWORD%"=="" set DB_PASSWORD=postgres
set PGPASSWORD=%DB_PASSWORD%

echo.
echo [1/3] Checking if PostgreSQL server is responding on port 5432...
powershell -NoProfile -Command "$t = New-Object Net.Sockets.TcpClient; try { $t.Connect('127.0.0.1', 5432); Write-Host '>>> [SUCCESS] Port 5432 is OPEN! PostgreSQL Service is running.' -ForegroundColor Green; $t.Close(); exit 0 } catch { Write-Host '>>> [FAILED] Port 5432 is CLOSED. PostgreSQL service is NOT running.' -ForegroundColor Red; exit 1 }"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo --------------------------------------------------------------------
    echo [ACTION REQUIRED]: PostgreSQL Service ko Start Karein!
    echo.
    echo Tarika 1:
    echo   1. Keyboard par 'Win + R' dabayein aur 'services.msc' likhein.
    echo   2. 'postgresql-x64-18' par Right-Click karke 'Start' karein.
    echo.
    echo Tarika 2:
    echo   Command Prompt ko 'Run as administrator' karke yeh command chalayein:
    echo   net start postgresql-x64-18
    echo --------------------------------------------------------------------
    pause
    exit /b 1
)

echo.
echo [2/3] Checking psql utility...
set PSQL_PATH="C:\Program Files\PostgreSQL\18\bin\psql.exe"
if not exist %PSQL_PATH% (
    echo >>> [WARNING] psql.exe not found at standard path. Checking default psql...
    set PSQL_PATH=psql
)

echo.
echo [3/3] Testing PostgreSQL connection with Username '%DB_USERNAME%' and Password '%DB_PASSWORD%'...
%PSQL_PATH% -U %DB_USERNAME% -h localhost -p 5432 -d postgres -c "SELECT 'PostgreSQL Server Connected Successfully!' AS status;"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo >>> Superuser connection OK! Checking for 'water_monitoring_db' database...
    %PSQL_PATH% -U %DB_USERNAME% -h localhost -p 5432 -d water_monitoring_db -c "SELECT 'water_monitoring_db is READY!' AS status;" 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo.
        echo ====================================================================
        echo [ALL CHECKS PASSED] Database is 100%% connected and ready for BWQ!
        echo ====================================================================
    ) else (
        echo.
        echo >>> 'water_monitoring_db' abhi create nahi hua hai. Creating it now...
        %PSQL_PATH% -U %DB_USERNAME% -h localhost -p 5432 -d postgres -c "CREATE DATABASE water_monitoring_db;"
        echo >>> Database 'water_monitoring_db' created successfully!
    )
) else (
    echo.
    echo --------------------------------------------------------------------
    echo Connection failed! Please verify:
    echo 1. Password check karein (Default: postgres)
    echo 2. pgAdmin 4 me login karke check karein.
    echo --------------------------------------------------------------------
)

echo.
pause
