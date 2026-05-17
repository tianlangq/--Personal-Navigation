# 个人导航站 - 项目概览

## 📋 项目简介

这是一个功能丰富的个人导航主页，采用纯前端技术构建，无需后端服务器即可运行。项目包含搜索引擎、天气查询、股票行情、新闻资讯、日历、音乐播放器等多个实用功能模块。

## ✨ 核心特性

### 🔍 智能搜索
- 支持 7 个主流搜索引擎（百度、谷歌、必应、好搜、搜狗、淘宝、F搜）
- 实时搜索建议（基于百度联想词 API）
- 可自定义默认搜索引擎
- 搜索引擎图标动态切换

### 🌤️ 天气服务
- IP 自动定位获取当前位置
- 实时天气数据（温度、湿度、天气状况）
- 7 天天气预报
- 鼠标悬停查看详细天气信息

### 📈 股票行情
- 支持 A 股实时行情查询
- 使用东方财富 API 获取数据
- 自选股管理功能
- 涨跌幅颜色标识

### 📰 新闻资讯
- 集成 "60秒读懂世界" 新闻源
- 每日更新热点新闻
- 简洁的新闻列表展示

### 📅 日历功能
- 公历和农历双显示
- 节气和节假日标注
- 日程提醒功能
- 点击时间快速打开日历

### 🎵 音乐播放器
- 本地音乐文件自动扫描
- 播放/暂停控制
- 随机播放模式
- 跨页面状态同步
- 悬浮按钮快捷操作

### 🤖 AI 对话
- 集成 DeepSeek AI 模型
- 支持多轮对话
- 对话历史记录
- 可配置 API Key

### 🎨 主题切换
- 亮色/暗色主题
- 平滑过渡动画
- 主题偏好本地保存

### 📱 响应式设计
- 完美适配桌面端和移动端
- 汉堡菜单导航
- 触摸友好的交互设计

## 🛠️ 技术栈

- **HTML5** - 语义化标签
- **CSS3** - 现代样式和动画
- **JavaScript (ES6+)** - 模块化开发
- **LocalStorage** - 本地数据存储
- **Fetch API** - 异步数据请求
- **BroadcastChannel** - 跨页面通信

## 📁 项目结构

```
dh/
├── index.html              # 主页面入口
├── ai-chat.html           # AI 对话页面
├── music-player.html      # 音乐播放器页面
├── pages/                 # 功能页面
│   ├── clock.html         # 时钟
│   ├── timing.html        # 计时器
│   └── plan.html          # 每日计划
├── css/
│   └── style.css         # 全局样式
├── js/
│   ├── main.js           # 主页面逻辑
│   ├── music.js          # 音乐播放器
│   ├── stock.js          # 股票行情
│   ├── calendar.js       # 日历功能
│   ├── lunar.js          # 农历计算
│   ├── storage.js        # 数据管理
│   └── utils.js          # 工具函数
├── libs/                  # 第三方库
├── assets/
│   └── icons/            # 图标资源
└── music/                 # 音乐文件目录
```

## 🚀 快速开始

### 本地运行
```bash
cd dh
python -m http.server 8080
# 访问 http://localhost:8080
```

### GitHub Pages 部署
1. Fork 此仓库
2. 启用 GitHub Pages
3. 选择 `/dh` 目录
4. 访问生成的 URL

## ⚙️ 配置说明

### 修改书签
编辑 `js/storage.js` 中的 `BookmarkManager.getDefaultBookmarks()` 函数

### 添加股票
编辑 `js/storage.js` 中的 `StockManager.getDefaultStocks()` 函数

### 配置音乐
将 MP3 文件放入 `music/` 目录，系统会自动扫描

### AI 配置
在 `ai-chat.html` 中设置 DeepSeek API Key

## 📊 性能优化

- ✅ 分阶段加载核心功能
- ✅ 防抖和节流处理
- ✅ 图片懒加载
- ✅ Gzip 压缩支持
- ✅ 本地缓存策略
- ✅ 内存泄漏防护

## 🔒 隐私保护

- 所有数据存储在浏览器 LocalStorage
- 不收集用户个人信息
- 不使用追踪脚本
- 开源透明，代码可审计

## 📄 许可证

本项目采用 MIT 许可证，详见 [LICENSE](LICENSE) 文件。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！详情请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 📧 联系方式

如有问题或建议，请通过 GitHub Issues 联系。

---

**版本**: 3.0  
**最后更新**: 2026-05-17  
**演示地址**: https://yourusername.github.io/repo-name/dh/
