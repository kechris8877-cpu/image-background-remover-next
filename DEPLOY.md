# 部署指南

## 快速部署步骤

### 1. 安装依赖
```bash
cd image-background-remover-next
npm install
```

### 2. 配置环境变量
创建 `.env.local` 文件：
```env
REMOVE_BG_API_KEY=你的Remove.bg API密钥
```

### 3. 获取 Remove.bg API Key
1. 访问 https://www.remove.bg/api
2. 注册账户并获取 API Key
3. 将密钥添加到 `.env.local` 文件

### 4. 部署到 Vercel（推荐）

#### 安装 Vercel CLI
```bash
npm i -g vercel
```

#### 登录 Vercel
```bash
vercel login
```

#### 部署项目
```bash
vercel
```

#### 配置环境变量
在 Vercel Dashboard 中：
1. 进入项目设置
2. 找到 "Environment Variables" 部分
3. 添加 `REMOVE_BG_API_KEY` 变量

### 5. 验证部署
访问部署后的 URL，测试所有功能

## 其他部署选项

### Docker 部署

1. 创建 `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

2. 构建和运行：
```bash
docker build -t image-background-remover .
docker run -p 3000:3000 --env-file .env.local image-background-remover
```

### 传统服务器部署

1. 构建项目：
```bash
npm run build
```

2. 启动服务：
```bash
npm start
```

## 环境变量配置

### 必需变量
- `REMOVE_BG_API_KEY`: Remove.bg API 密钥

### 可选变量
- `NODE_ENV`: 运行环境 (development/production)
- `PORT`: 服务器端口 (默认 3000)

## 监控和日志

### Vercel 监控
- 访问 Vercel Dashboard 查看应用状态
- 查看 "Analytics" 了解访问情况
- 查看 "Logs" 查看详细日志

### 本地调试
```bash
# 启动开发服务器
npm run dev

# 查看构建信息
npm run build

# 代码检查
npm run lint
```

## 性能优化

### 生产环境优化
1. **构建优化**: 使用 `npm run build` 生成优化后的代码
2. **图片优化**: 使用 Next.js Image 组件（如需要）
3. **缓存策略**: 配置适当的缓存头

### 成本控制
- **Vercel**: Hobby 计划免费
- **Remove.bg API**: 监控使用量，避免超出免费额度
- **带宽**: Vercel 提供免费带宽额度

## 故障排除

### 常见问题

#### 1. API 调用失败
**症状**: 图片处理返回错误
**解决方案**:
- 检查 API Key 是否正确
- 确认 Remove.bg 账户状态
- 验证网络连接

#### 2. 构建失败
**症状**: `npm run build` 失败
**解决方案**:
- 检查 TypeScript 错误
- 确认依赖完整性
- 清除缓存：`rm -rf .next && npm run build`

#### 3. 部署失败
**症状**: Vercel 部署失败
**解决方案**:
- 检查环境变量配置
- 查看 Vercel 构建日志
- 确认代码语法正确

### 调试命令

#### 本地测试 API
```bash
# 启动开发服务器
npm run dev

# 测试 API 端点
curl -X POST http://localhost:3000/api/process \
  -H "Content-Type: application/json" \
  -d '{"image":"data:image/png;base64,..."}'
```

#### 检查配置
```bash
# 检查 Node.js 版本
node --version

# 检查 npm 版本
npm --version

# 检查依赖
npm ls
```

## 安全建议

1. **API Key 安全**: 不要在代码中硬编码 API Key
2. **环境变量**: 使用环境变量管理敏感信息
3. **HTTPS**: 确保生产环境使用 HTTPS
4. **文件验证**: 严格验证上传文件类型和大小
5. **错误处理**: 避免向用户暴露敏感错误信息

---

**部署完成时间**: 2026-03-26  
**推荐部署平台**: Vercel  
**技术支持**: Next.js + TypeScript + Tailwind CSS