@echo off
echo =========================================
echo   Building TMS-WEB for Production
echo =========================================
call npm run build

if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Build failed! Please check the errors above.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo =========================================
echo   Zipping 'out' folder to tms-web.zip
echo =========================================
:: Menghapus file zip lama jika ada
if exist "tms-web.zip" del "tms-web.zip"

:: Memasukkan semua file dari folder out ke dalam tms-web.zip (termasuk file hidden seperti .htaccess)
powershell -Command "Get-ChildItem -Path out -Force | Compress-Archive -DestinationPath tms-web.zip -Force"

echo.
echo =========================================
echo   [SUCCESS] tms-web.zip berhasil dibuat!
echo   Lokasi: tms-web\tms-web.zip
echo.
echo   Silakan upload 'tms-web.zip' beserta 'deploy.php' ke cPanel.
echo =========================================
pause
