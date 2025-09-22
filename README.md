# Maynor AI 桌面客户端

## 简介
Maynor AI 是一个基于 Electron 的桌面客户端，用于快速访问 https://agi.maynor1024.live/list/#/ 网站。

## 特点
- ✨ 快速启动，带启动画面
- 🎨 紫色渐变主题，包含 AI 字样图标
- ⚡ 硬件加速优化
- 🔄 支持刷新、缩放、全屏等功能
- 💻 Windows 原生应用体验

## 使用说明

### 方式一：便携版（推荐）
1. 进入 `dist/maynorai-portable` 文件夹
2. 双击运行 `maynorai.exe`
3. 无需安装，直接使用

### 方式二：开发模式
1. 在项目根目录运行：
   ```bash
   npm start
   ```

## 快捷键
- **F5** - 刷新页面
- **Ctrl+F5** - 强制刷新
- **Ctrl+Plus** - 放大
- **Ctrl+Minus** - 缩小
- **Ctrl+0** - 重置缩放
- **F11** - 全屏切换
- **F12** - 开发者工具
- **Alt+F4** - 退出

## 打包说明
如需重新打包，运行：
```bash
node build-portable.js
```

## 系统要求
- Windows 10/11
- 64位系统

## 文件结构
```
agi-client/
├── main.js           # 主进程文件
├── preload.js        # 预加载脚本
├── splash.html       # 启动画面
├── icon.ico          # 应用图标（AI字样）
├── package.json      # 项目配置
└── dist/            # 打包输出目录
    └── maynorai-portable/  # 便携版应用
        └── maynorai.exe    # 可执行文件
```

## 开发者
Maynor AI Desktop Client

## 版本
v1.0.0