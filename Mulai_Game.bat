@echo off
echo Memulai Game Ular Tangga PJOK...
echo Pastikan Node.js sudah terinstall.
echo.
echo Sedang menginstall dependencies (jika belum)...
call npm install
echo.
echo Sedang menjalankan server...
echo Browser akan terbuka otomatis.
start http://localhost:5173
call npm run dev
pause
