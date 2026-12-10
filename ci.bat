@echo off
call npm install || exit /b 1
call npm run build || exit /b 1
call npm test || exit /b 1
