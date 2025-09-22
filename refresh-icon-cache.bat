@echo off
echo 正在刷新Windows图标缓存...

:: 关闭explorer进程
taskkill /f /im explorer.exe

:: 删除图标缓存
attrib -h -s -r "%userprofile%\AppData\Local\IconCache.db"
del /f "%userprofile%\AppData\Local\IconCache.db"

:: 删除缩略图缓存
attrib -h -s -r "%userprofile%\AppData\Local\Microsoft\Windows\Explorer\thumbcache_*.db"
del /f "%userprofile%\AppData\Local\Microsoft\Windows\Explorer\thumbcache_*.db"

:: 重启explorer
start explorer.exe

echo.
echo 图标缓存已刷新！
echo 请检查桌面和应用程序图标是否已更新。
echo.
pause