@echo off
echo =================================
echo Maynor AI 简单打包工具
echo =================================
echo.

cd /d D:\Cursor编程\agi-client

echo 正在清理旧的构建文件...
if exist dist rmdir /s /q dist

echo 正在打包为可执行文件（无需安装）...
call npx electron-packager . maynorai --platform=win32 --arch=x64 --out=dist --overwrite --icon=icon.ico

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo 打包失败！
    pause
    exit /b 1
)

echo.
echo =================================
echo 打包完成！
echo 可执行文件位置: D:\Cursor编程\agi-client\dist\maynorai-win32-x64
echo 直接运行 maynorai.exe 即可使用
echo =================================
echo.
pause