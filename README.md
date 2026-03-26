# 图片背景移除工具 - Next.js版本

一个基于 Next.js + Tailwind CSS + TypeScript 的现代化图片背景移除工具。

## ✨ 功能特点

- 🚀 **现代化技术栈**: Next.js 14 + TypeScript + Tailwind CSS
- 🎨 **响应式设计**: 完美适配桌面端和移动端
- ⚡ **性能优化**: React 18 + Server Components
- 🎯 **类型安全**: 完整的 TypeScript 支持
- 🎭 **优雅UI**: 使用 Lucide React 图标库
- 🔒 **隐私保护**: 不存储用户上传的图片

## 🛠️ 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **图标**: Lucide React
- **AI服务**: Remove.bg API
- **部署**: Vercel (推荐)

## 🚀 快速开始

### 1. 安装依赖

```bash
cd image-background-remover-next
npm install
```

### 2. 配置环境变量

创建 `.env.local` 文件：

```env
REMOVE_BG_API_KEY=your_remove_bg_api_key_here
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 访问应用

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 📁 项目结构

```
image-background-remover-next/
├── src/
│   ├── app/
│   │   ├── api/process/route.ts    # API 路由
│   │   ├── globals.css             # 全局样式
│   │   ├── layout.tsx              # 根布局
│   │   └── page.tsx                # 主页面
│   └── components/
│       ├── Alert.tsx               # 警告组件
│       ├── ImagePreview.tsx        # 图片预览组件
│       ├── ImageUpload.tsx         # 图片上传组件
│       └── ProcessingIndicator.tsx # 处理指示器
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🔧 配置说明

### Remove.bg API Key

1. 访问 [Remove.bg API](https://www.remove.bg/api)
2. 注册账户并获取 API Key
3. 在 `.env.local` 中配置：

```env
REMOVE_BG_API_KEY=你的API密钥
```

### 环境变量

- `REMOVE_BG_API_KEY`: Remove.bg API 密钥

## 🎯 功能实现

### 核心功能

1. **图片上传**
   - 拖拽上传支持
   - 点击选择文件
   - 文件类型和大小验证

2. **背景移除处理**
   - 调用 Remove.bg API
   - 实时进度显示
   - 错误处理和重试

3. **结果展示**
   - 原图与处理后对比
   - 一键下载功能
   - 重新上传选项

### 组件设计

- **ImageUpload**: 处理图片上传逻辑
- **ImagePreview**: 展示原图和处理结果
- **ProcessingIndicator**: 显示处理进度
- **Alert**: 用户友好的消息提示

## 📋 支持的格式

- **输入格式**: JPG, PNG, WebP
- **输出格式**: PNG (透明背景)
- **文件大小**: 最大 10MB
- **图片尺寸**: 建议 < 25MP

## 💰 成本估算

### Vercel 部署 (推荐)
- ** Hobby 计划**: 免费
- **Pro 计划**: $20/月 (包含更多功能)

### Remove.bg API
- 免费额度: 50次/月
- 付费套餐: $9/250次

## 🚀 部署到 Vercel

1. **安装 Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   vercel
   ```

4. **配置环境变量**
   在 Vercel Dashboard 中设置 `REMOVE_BG_API_KEY`

## 🔒 隐私政策

- 我们不会存储用户上传的图片
- 所有处理都在内存中完成
- 图片处理完成后立即删除
- 请遵守当地法律法规，不得上传侵权内容

## 📱 响应式设计

- **桌面端**: 完整功能展示
- **平板端**: 优化的布局适配
- **手机端**: 简化的操作界面

## 🎨 UI/UX 特性

- **渐变背景**: 现代化的视觉效果
- **毛玻璃效果**: backdrop-filter 美化
- **平滑动画**: CSS transitions 和 transforms
- **加载状态**: 直观的进度指示
- **错误提示**: 友好的用户反馈

## 🔄 开发命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start

# 代码检查
npm run lint
```

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 支持

如有问题，请提交 [Issue](https://github.com/kechris8877-cpu/image-background-remover-next/issues)

---

**作者**: kechris8877-cpu  
**技术栈**: Next.js + TypeScript + Tailwind CSS  
**最后更新**: 2026-03-26