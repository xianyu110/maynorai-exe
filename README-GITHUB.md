# Maynor AI Desktop Client

将任何网页转换为Windows桌面应用的Electron客户端。

访问GitHub Pages教程网站：[https://yourusername.github.io/maynorai-client](https://yourusername.github.io/maynorai-client)

## 特点

- ✨ 快速启动，带启动画面
- 🎨 紫色渐变主题，包含 AI 字样图标
- ⚡ 硬件加速优化
- 🔄 支持刷新、缩放、全屏等功能
- 💻 Windows 原生应用体验

## 快速开始

### 下载便携版

1. 下载最新发布版本
2. 解压到任意目录
3. 运行 `maynorai.exe`

### 从源码运行

```bash
git clone https://github.com/yourusername/maynorai-client
cd maynorai-client
npm install
npm start
```

## 自定义开发

### 修改目标网址

编辑 `main.js` 文件：

```javascript
mainWindow.loadURL('https://your-website.com');
```

### 重新打包

```bash
node build-portable.js
```

## 技术栈

- Electron
- Node.js
- HTML/CSS/JavaScript

## 许可证

MIT License