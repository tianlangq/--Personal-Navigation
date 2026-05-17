# 贡献指南

感谢您对本项目的关注！欢迎通过以下方式参与贡献。

## 🐛 报告问题

如果您发现了 bug 或有功能建议，请通过 [GitHub Issues](https://github.com/yourusername/repo-name/issues) 提交。

提交问题时，请尽量提供：
- 问题的详细描述
- 复现步骤
- 预期行为和实际行为
- 浏览器版本和操作系统信息
- 截图或录屏（如果适用）

## 💡 提交代码

### 1. Fork 仓库
点击右上角的 "Fork" 按钮，将仓库复制到您的 GitHub 账户。

### 2. 克隆仓库
```bash
git clone https://github.com/yourusername/repo-name.git
cd repo-name/dh
```

### 3. 创建分支
```bash
git checkout -b feature/your-feature-name
# 或
git checkout -b fix/your-bug-fix
```

### 4. 进行修改
- 保持代码风格一致
- 添加必要的注释
- 确保功能正常工作

### 5. 提交更改
```bash
git add .
git commit -m "feat: 添加新功能" 
# 或
git commit -m "fix: 修复某个bug"
```

**提交信息规范：**
- `feat:` 新功能
- `fix:` 修复 bug
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建过程或辅助工具变动

### 6. 推送到您的 Fork
```bash
git push origin feature/your-feature-name
```

### 7. 提交 Pull Request
1. 回到原始仓库
2. 点击 "Pull Requests" > "New Pull Request"
3. 选择您刚刚推送的分支
4. 填写 PR 描述，说明修改内容
5. 提交 PR

## 📝 代码规范

### JavaScript
- 使用 ES6+ 语法
- 变量和函数使用 camelCase
- 常量使用 UPPER_SNAKE_CASE
- 类名使用 PascalCase
- 适当添加注释

### CSS
- 使用 BEM 命名规范
- 避免使用 !important
- 保持样式的一致性

### HTML
- 使用语义化标签
- 保持良好的缩进
- 添加必要的 alt 属性

## 🎨 功能开发建议

在开发新功能前，建议先：
1. 查看现有的 Issues，确认没有重复的功能请求
2. 创建一个新的 Issue 讨论您的想法
3. 等待维护者的反馈后再开始开发

## 📖 文档更新

如果您修改了功能或添加了新功能，请同步更新：
- README.md
- 部署说明.md
- 相关的代码注释

## 🙏 致谢

感谢您的贡献！每一个 PR 都会被认真审查和测试。

---

如有任何问题，欢迎通过 Issues 联系我们。
