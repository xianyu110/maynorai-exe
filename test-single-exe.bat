@echo off
echo =================================
echo Maynor AI 单文件版本测试
echo =================================
echo.

cd /d D:\Cursor编程\agi-client\dist\single-exe

echo 正在启动单文件版本...
echo 位置: %cd%\maynorai.exe
echo.

:: 检查文件大小
for %%A in (maynorai.exe) do echo 文件大小: %%~zA 字节 (约 %%~zA bytes)

echo.
echo 直接双击 maynorai.exe 即可运行
echo 这是完全独立的单文件版本，可以复制到任何地方运行
echo.

:: 可选：直接启动
echo 是否现在启动？(按任意键启动，Ctrl+C取消)
pause >nul

start maynorai.exe

echo.
echo 已启动！
pause