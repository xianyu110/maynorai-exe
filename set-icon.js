const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 设置exe图标
function setExeIcon() {
    const exePath = path.join(__dirname, 'dist', 'maynorai-portable', 'maynorai.exe');
    const iconPath = path.join(__dirname, 'icon.ico');
    const rceditPath = path.join(__dirname, 'node_modules', 'rcedit', 'bin', 'rcedit-x64.exe');

    if (!fs.existsSync(exePath)) {
        console.error('找不到 maynorai.exe');
        return;
    }

    if (!fs.existsSync(iconPath)) {
        console.error('找不到 icon.ico');
        return;
    }

    if (!fs.existsSync(rceditPath)) {
        console.error('找不到 rcedit 工具');
        console.log('正在安装 rcedit...');
        execSync('npm install rcedit', { stdio: 'inherit', cwd: __dirname });
    }

    try {
        console.log('正在设置应用图标...');

        // 使用rcedit设置图标
        const command = `"${rceditPath}" "${exePath}" --set-icon "${iconPath}"`;
        execSync(command, { stdio: 'inherit' });

        console.log('图标设置成功！');
        console.log(`应用位置: ${exePath}`);
    } catch (error) {
        console.error('设置图标失败:', error.message);
        console.log('\n请尝试手动设置图标或创建快捷方式。');
    }
}

// 创建桌面快捷方式（带图标）
function createShortcut() {
    const desktopPath = path.join(process.env.USERPROFILE, 'Desktop');
    const shortcutPath = path.join(desktopPath, 'Maynor AI.lnk');
    const targetPath = path.join(__dirname, 'dist', 'maynorai-portable', 'maynorai.exe');
    const iconPath = path.join(__dirname, 'icon.ico');

    // 创建VBS脚本来生成快捷方式
    const vbsScript = `
Set oWS = WScript.CreateObject("WScript.Shell")
sLinkFile = "${shortcutPath}"
Set oLink = oWS.CreateShortcut(sLinkFile)
oLink.TargetPath = "${targetPath}"
oLink.WorkingDirectory = "${path.dirname(targetPath)}"
oLink.IconLocation = "${iconPath}"
oLink.Description = "Maynor AI Desktop Client"
oLink.Save
`;

    const vbsPath = path.join(__dirname, 'temp_create_shortcut.vbs');
    fs.writeFileSync(vbsPath, vbsScript);

    try {
        console.log('正在创建桌面快捷方式...');
        execSync(`cscript //nologo "${vbsPath}"`, { stdio: 'inherit' });
        console.log('桌面快捷方式创建成功！');
        fs.unlinkSync(vbsPath); // 删除临时VBS文件
    } catch (error) {
        console.error('创建快捷方式失败:', error.message);
        if (fs.existsSync(vbsPath)) {
            fs.unlinkSync(vbsPath);
        }
    }
}

// 执行
console.log('=================================');
console.log('Maynor AI 图标设置工具');
console.log('=================================\n');

setExeIcon();
console.log('\n正在创建桌面快捷方式...\n');
createShortcut();

console.log('\n=================================');
console.log('完成！');
console.log('=================================');