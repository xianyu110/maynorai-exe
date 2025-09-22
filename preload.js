const { contextBridge, ipcRenderer } = require('electron');

// 暴露安全的API到渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 版本信息
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron
  },

  // 平台信息
  platform: process.platform,

  // 通信功能
  send: (channel, data) => {
    const validChannels = ['app-message'];
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data);
    }
  },

  receive: (channel, func) => {
    const validChannels = ['app-reply'];
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => func(...args));
    }
  }
});

// 页面加载完成后的优化
window.addEventListener('DOMContentLoaded', () => {
  console.log('AGI Client loaded successfully');

  // 禁用拖拽
  document.addEventListener('dragover', (e) => {
    e.preventDefault();
    return false;
  }, false);

  document.addEventListener('drop', (e) => {
    e.preventDefault();
    return false;
  }, false);
});