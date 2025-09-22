const fs = require('fs');
const path = require('path');

// 创建简单的Windows可执行程序
async function createPortableApp() {
    const electronPath = path.join(__dirname, 'node_modules', 'electron', 'dist');
    const outputPath = path.join(__dirname, 'dist', 'maynorai-portable');

    // 创建输出目录
    if (!fs.existsSync(outputPath)) {
        fs.mkdirSync(outputPath, { recursive: true });
    }

    // 复制Electron运行时
    console.log('正在复制Electron运行时...');
    copyDirectory(electronPath, outputPath);

    // 重命名electron.exe为maynorai.exe
    const electronExe = path.join(outputPath, 'electron.exe');
    const appExe = path.join(outputPath, 'maynorai.exe');
    if (fs.existsSync(electronExe)) {
        fs.renameSync(electronExe, appExe);
    }

    // 创建resources/app目录
    const appPath = path.join(outputPath, 'resources', 'app');
    if (!fs.existsSync(appPath)) {
        fs.mkdirSync(appPath, { recursive: true });
    }

    // 复制应用文件
    console.log('正在复制应用文件...');
    const filesToCopy = [
        'package.json',
        'main.js',
        'preload.js',
        'splash.html',
        'icon.ico'
    ];

    filesToCopy.forEach(file => {
        const src = path.join(__dirname, file);
        const dest = path.join(appPath, file);
        if (fs.existsSync(src)) {
            fs.copyFileSync(src, dest);
            console.log(`已复制: ${file}`);
        }
    });

    console.log('\n=================================');
    console.log('打包完成！');
    console.log(`输出目录: ${outputPath}`);
    console.log('运行 maynorai.exe 启动应用');
    console.log('=================================\n');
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

// 执行打包
createPortableApp().catch(console.error);