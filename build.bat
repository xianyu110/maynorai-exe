@echo off
echo =================================
echo AGI Client 打包工具
echo =================================
echo.

cd /d D:\Cursor编程\agi-client

echo 正在清理旧的构建文件...
if exist dist rmdir /s /q dist

echo 正在安装依赖...
call npm install

echo 正在打包Windows应用...
call npm run dist

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo 打包失败！
    pause
    exit /b 1
)

echo.
echo =================================
echo 打包完成！
echo 输出目录: D:\Cursor编程\agi-client\dist
echo =================================
echo.
pause