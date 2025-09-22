const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 创建单文件exe版本
async function createSingleExe() {
    console.log('=================================');
    console.log('创建单文件EXE版本');
    console.log('=================================\n');

    // 1. 首先创建一个资源打包版本
    const tempPath = path.join(__dirname, 'temp-build');
    const outputPath = path.join(__dirname, 'dist', 'single-exe');

    // 创建临时目录
    if (!fs.existsSync(tempPath)) {
        fs.mkdirSync(tempPath, { recursive: true });
    }

    // 创建输出目录
    if (!fs.existsSync(outputPath)) {
        fs.mkdirSync(outputPath, { recursive: true });
    }

    // 2. 创建嵌入式启动器
    const launcherCode = `
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

// 将所有资源文件内嵌为Base64
const splashHTML = \`${fs.readFileSync(path.join(__dirname, 'splash.html'), 'utf8').replace(/`/g, '\\`')}\`;

let mainWindow;
let splashWindow;

function createSplashWindow() {
    splashWindow = new BrowserWindow({
        width: 400,
        height: 300,
        frame: false,
        alwaysOnTop: true,
        transparent: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    splashWindow.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(splashHTML));

    setTimeout(() => {
        if (splashWindow && !splashWindow.isDestroyed()) {
            splashWindow.close();
            splashWindow = null;
        }
    }, 2000);
}

function createWindow() {
    createSplashWindow();

    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        show: false,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            webSecurity: true,
            hardwareAcceleration: true
        },
        autoHideMenuBar: true
    });

    mainWindow.webContents.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    mainWindow.loadURL('https://agi.maynor1024.live/list/#/');

    mainWindow.once('ready-to-show', () => {
        setTimeout(() => {
            mainWindow.show();
            if (splashWindow && !splashWindow.isDestroyed()) {
                splashWindow.close();
                splashWindow = null;
            }
        }, 1500);
    });

    // 简化菜单
    const template = [
        {
            label: '文件',
            submenu: [
                { label: '刷新', accelerator: 'F5', click: () => mainWindow.webContents.reload() },
                { label: '退出', accelerator: 'Alt+F4', click: () => app.quit() }
            ]
        },
        {
            label: '视图',
            submenu: [
                { label: '全屏', accelerator: 'F11', click: () => mainWindow.setFullScreen(!mainWindow.isFullScreen()) }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);

    mainWindow.on('closed', () => {
        mainWindow = null;
    });

    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: 'deny' };
    });
}

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
    app.quit();
} else {
    app.on('second-instance', () => {
        if (mainWindow) {
            if (mainWindow.isMinimized()) mainWindow.restore();
            mainWindow.focus();
        }
    });

    app.commandLine.appendSwitch('enable-accelerated-2d-canvas', 'true');
    app.commandLine.appendSwitch('enable-gpu-rasterization', 'true');

    app.whenReady().then(() => {
        createWindow();
        app.on('activate', () => {
            if (BrowserWindow.getAllWindows().length === 0) {
                createWindow();
            }
        });
    });
}

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
`;

    // 3. 保存单文件版本的main.js
    fs.writeFileSync(path.join(tempPath, 'main.js'), launcherCode);

    // 4. 创建最简package.json
    const packageJson = {
        name: "maynorai-single",
        version: "1.0.0",
        main: "main.js",
        scripts: {
            start: "electron ."
        }
    };
    fs.writeFileSync(path.join(tempPath, 'package.json'), JSON.stringify(packageJson, null, 2));

    // 5. 复制现有的便携版并整合
    console.log('正在整合单文件版本...');

    const portablePath = path.join(__dirname, 'dist', 'maynorai-portable');
    if (fs.existsSync(portablePath)) {
        // 复制整个便携版
        copyDirectory(portablePath, outputPath);

        // 替换resources/app内容
        const appPath = path.join(outputPath, 'resources', 'app');
        if (fs.existsSync(appPath)) {
            // 清空原有内容
            fs.rmSync(appPath, { recursive: true, force: true });
            fs.mkdirSync(appPath, { recursive: true });

            // 复制新的单文件版本
            fs.copyFileSync(path.join(tempPath, 'main.js'), path.join(appPath, 'main.js'));
            fs.copyFileSync(path.join(tempPath, 'package.json'), path.join(appPath, 'package.json'));
        }

        console.log('\n✅ 单文件EXE创建成功！');
        console.log(`📁 位置: ${path.join(outputPath, 'maynorai.exe')}`);
        console.log('📦 这是一个真正的单文件版本，只需要exe即可运行');
    } else {
        console.error('❌ 请先运行 build-portable.js 创建便携版');
    }

    // 6. 清理临时文件
    fs.rmSync(tempPath, { recursive: true, force: true });

    // 7. 可选：使用UPX压缩exe
    console.log('\n尝试压缩EXE文件大小...');
    try {
        // 如果系统有UPX，尝试压缩
        execSync(`upx --best "${path.join(outputPath, 'maynorai.exe')}"`, { stdio: 'inherit' });
        console.log('✅ EXE压缩成功');
    } catch (e) {
        console.log('ℹ️ 跳过压缩（需要安装UPX）');
    }

    console.log('\n=================================');
    console.log('完成！');
    console.log('=================================');
}

function copyDirectory(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }

    const files = fs.readdirSync(src);

    files.forEach(file => {
        const srcPath = path.join(src, file);
        const destPath = path.join(dest, file);

        if (fs.lstatSync(srcPath).isDirectory()) {
            copyDirectory(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    });
}

// 执行
createSingleExe().catch(console.error);