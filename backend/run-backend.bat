@echo off
echo ====================================================================
echo Starting Bharat Water Quality (BWQ) Backend - Spring Boot...
echo ====================================================================

where mvn >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Using system Maven...
    mvn spring-boot:run
) else (
    if exist "%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.12-bin\5nmfsn99br87k5d4ajlekdq10k\apache-maven-3.9.12\bin\mvn.cmd" (
        echo Using cached Maven 3.9.12...
        "%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.12-bin\5nmfsn99br87k5d4ajlekdq10k\apache-maven-3.9.12\bin\mvn.cmd" spring-boot:run
    ) else (
        echo Maven not found in PATH. Please install Maven or add it to PATH.
        pause
    )
)
