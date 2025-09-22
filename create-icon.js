const fs = require('fs');
const path = require('path');

// 创建包含AI字样的ICO文件
function createSimpleIcon() {
    // ICO文件头
    const ICONDIR = Buffer.alloc(6);
    ICONDIR.writeUInt16LE(0, 0);  // Reserved
    ICONDIR.writeUInt16LE(1, 2);  // Type: 1 for .ico
    ICONDIR.writeUInt16LE(1, 4);  // Number of images

    // ICONDIRENTRY
    const ICONDIRENTRY = Buffer.alloc(16);
    ICONDIRENTRY.writeUInt8(256 % 256, 0);  // Width (0 = 256)
    ICONDIRENTRY.writeUInt8(256 % 256, 1);  // Height (0 = 256)
    ICONDIRENTRY.writeUInt8(0, 2);  // Color palette
    ICONDIRENTRY.writeUInt8(0, 3);  // Reserved
    ICONDIRENTRY.writeUInt16LE(1, 4);  // Color planes
    ICONDIRENTRY.writeUInt16LE(32, 6);  // Bits per pixel
    ICONDIRENTRY.writeUInt32LE(0, 8);  // Size of image data (will be updated)
    ICONDIRENTRY.writeUInt32LE(22, 12);  // Offset to image data

    // 创建一个简单的BMP图像数据
    const bmpData = Buffer.alloc(40 + 256 * 256 * 4);  // BMP header + pixel data

    // BITMAPINFOHEADER
    bmpData.writeUInt32LE(40, 0);  // Header size
    bmpData.writeInt32LE(256, 4);  // Width
    bmpData.writeInt32LE(256 * 2, 8);  // Height (doubled for mask)
    bmpData.writeUInt16LE(1, 12);  // Planes
    bmpData.writeUInt16LE(32, 14);  // Bits per pixel
    bmpData.writeUInt32LE(0, 16);  // Compression
    bmpData.writeUInt32LE(256 * 256 * 4, 20);  // Image size
    bmpData.writeInt32LE(0, 24);  // X pixels per meter
    bmpData.writeInt32LE(0, 28);  // Y pixels per meter
    bmpData.writeUInt32LE(0, 32);  // Colors used
    bmpData.writeUInt32LE(0, 36);  // Important colors

    // 填充紫色渐变背景和白色"AI"字母
    for (let y = 0; y < 256; y++) {
        for (let x = 0; x < 256; x++) {
            const offset = 40 + ((255 - y) * 256 + x) * 4;

            // 创建渐变背景
            const r = 102 + (118 - 102) * (x + y) / 512;
            const g = 126 + (75 - 126) * (x + y) / 512;
            const b = 234 + (162 - 234) * (x + y) / 512;

            // 在中心绘制"AI"
            const centerX = 128;
            const centerY = 128;
            const size = 60;

            let isLetter = false;

            // 绘制"A"
            if (x >= centerX - size && x <= centerX - 10) {
                const relX = x - (centerX - size);
                const relY = y - (centerY - size);

                // A的左斜线
                if (Math.abs(relY - relX * 2) < 10 && relY > 0 && relY < size * 2) {
                    isLetter = true;
                }
                // A的右斜线
                if (Math.abs(relY - (size - relX) * 2) < 10 && relY > 0 && relY < size * 2) {
                    isLetter = true;
                }
                // A的横线
                if (Math.abs(relY - size) < 10 && relX > 10 && relX < size - 10) {
                    isLetter = true;
                }
            }

            // 绘制"I"
            if (x >= centerX + 10 && x <= centerX + size) {
                const relX = x - (centerX + 10);
                const relY = y - (centerY - size);

                // I的竖线
                if (Math.abs(relX - size/2) < 10 && relY > 20 && relY < size * 2 - 20) {
                    isLetter = true;
                }
                // I的上横线
                if (relY > 10 && relY < 30 && relX > 10 && relX < size - 10) {
                    isLetter = true;
                }
                // I的下横线
                if (relY > size * 2 - 30 && relY < size * 2 - 10 && relX > 10 && relX < size - 10) {
                    isLetter = true;
                }
            }

            if (isLetter) {
                bmpData.writeUInt8(255, offset);     // Blue
                bmpData.writeUInt8(255, offset + 1); // Green
                bmpData.writeUInt8(255, offset + 2); // Red
                bmpData.writeUInt8(255, offset + 3); // Alpha
            } else {
                bmpData.writeUInt8(Math.round(b), offset);     // Blue
                bmpData.writeUInt8(Math.round(g), offset + 1); // Green
                bmpData.writeUInt8(Math.round(r), offset + 2); // Red
                bmpData.writeUInt8(255, offset + 3);           // Alpha
            }
        }
    }

    // 更新图像大小
    ICONDIRENTRY.writeUInt32LE(bmpData.length, 8);

    // 合并所有部分
    const icoBuffer = Buffer.concat([ICONDIR, ICONDIRENTRY, bmpData]);

    // 写入文件
    fs.writeFileSync(path.join(__dirname, 'icon.ico'), icoBuffer);
    console.log('图标文件已创建: icon.ico (包含AI字样)');
}

// 执行创建
createSimpleIcon();