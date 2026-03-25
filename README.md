# Image Background Remover

在线图片背景移除工具，基于 Remove.bg API 和 Next.js 构建。

## 功能特点

- 🖼️ 支持拖拽上传图片
- ⚡ 快速处理，实时预览
- 🔒 隐私安全，图片仅在内存中处理
- 📱 响应式设计，支持移动端
- 🎨 现代化 UI，使用 Tailwind CSS

## 技术栈

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Remove.bg API

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

复制 `.env.local.example` 为 `.env.local`：

```bash
cp .env.local.example .env.local
```

在 [Remove.bg](https://www.remove.bg/api) 注册并获取 API Key，填入 `.env.local`：

```
REMOVEBG_API_KEY=your_actual_api_key
```

### 3. 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看效果。

## 部署

### Vercel (推荐)

1. 推送代码到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 添加环境变量 `REMOVEBG_API_KEY`
4. 部署完成

### Cloudflare Pages

1. 构建项目：`npm run build`
2. 部署 `.next` 目录到 Cloudflare Pages
3. 配置环境变量

## API 限制

Remove.bg 免费版限制：
- 每月 50 次调用
- 单张图片最大 12MB

## License

MIT
