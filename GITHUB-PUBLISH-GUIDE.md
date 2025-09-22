# 将项目发布到GitHub Pages

## 步骤指南

### 1. 创建GitHub仓库

1. 登录你的GitHub账号：https://github.com
2. 点击右上角的 **+** 按钮，选择 **New repository**
3. 填写仓库信息：
   - Repository name: `maynorai-client`
   - Description: `Maynor AI Desktop Client - 将网页转换为Windows桌面应用`
   - 选择 **Public**（公开）
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 **Create repository**

### 2. 推送代码到GitHub

在本地终端运行以下命令：

```bash
# 1. 添加远程仓库（替换yourusername为你的GitHub用户名）
git remote add origin https://github.com/yourusername/maynorai-client.git

# 2. 推送代码到GitHub
git push -u origin master
```

### 3. 配置GitHub Pages

1. 在GitHub仓库页面，点击 **Settings**
2. 左侧菜单找到 **Pages**
3. 在 **Source** 部分：
   - 选择 **Deploy from a branch**
   - Branch: 选择 **master**
   - Folder: 选择 **/ (root)**
4. 点击 **Save**

### 4. 访问你的网站

等待几分钟后，你的网站将发布在：
```
https://yourusername.github.io/maynorai-client/
```

### 5. 更新index.html中的链接

编辑 `index.html` 文件，将所有的 `yourusername` 替换为你的GitHub用户名：

```html
<!-- 替换GitHub链接 -->
<a href="https://github.com/yourusername/maynorai-client">

<!-- 替换下载链接 -->
<a href="https://github.com/yourusername/maynorai-client/releases/latest/download/maynorai.exe">
```

### 6. 创建Release发布版本

1. 在GitHub仓库页面，点击右侧的 **Releases**
2. 点击 **Create a new release**
3. 填写信息：
   - Tag version: `v1.0.0`
   - Release title: `v1.0.0 - Single File Edition`
   - 描述内容（可以复制下面的模板）
4. 上传文件：
   - `maynorai.exe` - 单文件版本（从 dist/single-exe/ 目录）
   - `maynorai-portable.zip` - 便携版（压缩 dist/maynorai-portable/ 目录）
5. 点击 **Publish release**

### Release描述模板

```markdown
# Maynor AI Desktop Client v1.0.0

## 🎉 首个正式版本发布！

### ✨ 特点
- 🎯 **单文件版本** - 只需要一个exe文件即可运行
- 🚀 快速启动，优雅的启动画面
- 🎨 紫色渐变主题，AI品牌图标
- ⚡ 硬件加速优化
- 💻 完整的Windows原生应用体验

### 📦 下载选项

#### 🌟 单文件版本（推荐）
- **maynorai.exe** (165MB)
- 只需要这一个文件
- 双击直接运行
- 无需安装或解压

#### 📁 便携版
- **maynorai-portable.zip** (170MB)
- 包含完整文件结构
- 解压后运行

### 🚀 使用方法
1. 下载 `maynorai.exe`
2. 双击运行
3. 完成！

### ⌨️ 快捷键
- F5 - 刷新
- F11 - 全屏
- Ctrl+/- - 缩放
- F12 - 开发者工具

### 📝 系统要求
- Windows 10/11 64位

### 🔗 相关链接
- [项目主页](https://yourusername.github.io/maynorai-client/)
- [GitHub仓库](https://github.com/yourusername/maynorai-client)
```

## 完成后

你的项目将包含：
1. **GitHub仓库**: 源代码托管
2. **GitHub Pages网站**: 在线教程和文档
3. **GitHub Releases**: 可下载的exe文件

## 本地命令汇总

```bash
# 添加远程仓库（记得替换用户名）
git remote add origin https://github.com/yourusername/maynorai-client.git

# 推送到GitHub
git push -u origin master

# 后续更新推送
git add .
git commit -m "Update message"
git push
```

---

恭喜！你的Maynor AI Desktop Client即将上线！🎉