# 个人导航站

一个功能丰富的个人导航主页，支持搜索引擎、天气、股票、新闻、日历、音乐播放器等功能。

## 🚀 快速开始

### 本地测试
```bash
# 进入项目目录
cd dh

# 使用 Python 启动本地服务器
python -m http.server 8080

# 或使用 Node.js
npx serve
```
访问：http://localhost:8080

### 生产部署
1. 将 `dh` 目录上传到Web服务器
2. 配置Nginx/Apache指向该目录
3. 确保可以访问 `index.html`

### GitHub Pages 部署
1. Fork 此仓库
2. 在 Settings > Pages 中启用 GitHub Pages
3. 选择 main 分支和 /dh 目录
4. 访问 https://yourusername.github.io/repo-name/dh/

## 📁 项目结构

```
dh/
├── index.html              # 主页
├── ai-chat.html           # AI对话
├── music-player.html      # 音乐播放器
├── pages/                 # 功能页面
├── css/                   # 样式
├── js/                    # 脚本（不含日历）
├── libs/                  # 第三方库
├── assets/                # 图标
└── music/                 # 音乐文件
```

## ⚙️ 配置

- **音乐路径**: `js/storage.js` → `MusicConfigManager` (默认为 `music/` 目录)
- **书签**: `js/storage.js` → `BookmarkManager` (可自定义添加常用网站)
- **股票**: `js/storage.js` → `StockManager` (默认显示上证指数和深证成指)

## 🔧 自定义

### 修改书签
编辑 `js/storage.js` 中的 `getDefaultBookmarks()` 函数，添加您常用的网站链接。

### 修改股票
编辑 `js/storage.js` 中的 `getDefaultStocks()` 函数，添加您关注的股票代码。

### 添加音乐
将 MP3 文件放入 `music/` 目录，系统会自动扫描并加载。

## ✨ 主要功能

- 🔍 多搜索引擎切换（7个引擎）
- 🌤️ 实时天气（IP自动定位）
- 📈 股票行情（东方财富API）
- 📰 新闻资讯（60秒读懂世界）
- 📅 日历（农历、节气、节假日）
- 🎵 音乐播放器
- 🤖 AI对话助手

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题或建议，请通过 GitHub Issues 联系。

---

**版本**: 3.0  
**最后更新**: 2026-05-17  
**演示地址**: https://yourusername.github.io/repo-name/dh/
