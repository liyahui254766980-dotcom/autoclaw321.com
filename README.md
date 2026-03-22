# AI工具箱 (autoclaw321.com)

一个现代化的AI工具导航与评测网站，采用Next.js 14构建，提供高性能、SEO友好的用户体验。

## 功能特性

- 🚀 **极致性能**: Next.js 14 + Tailwind CSS，Lighthouse > 90
- 🔍 **智能搜索**: 客户端搜索，毫秒级响应
- 📱 **响应式设计**: 完美适配移动端、平板、桌面
- 🌙 **深色模式**: 自动跟随系统，支持手动切换
- 📊 **工具分类**: AI写作、AI编程、AI设计、AI效率四大分类
- 📝 **文章系统**: 深度评测、教程、行业分析
- 💰 **Affiliate追踪**: 内置佣金链接管理
- 🎯 **SEO优化**: 完整的meta标签、结构化数据、sitemap
- 📈 **PWA支持**: 可安装到桌面，离线访问

## 技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS (本地构建)
- **搜索**: Fuse.js
- **数据**: TypeScript + JSON
- **部署**: Vercel / Netlify

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
npm start
```

### 代码检查

```bash
npm run lint
```

## 项目结构

```
├── app/
│   ├── layout.tsx          # 根布局
│   ├── page.tsx            # 首页
│   ├── globals.css         # 全局样式
│   ├── articles/           # 文章模块
│   │   ├── page.tsx        # 文章列表
│   │   └── [id]/page.tsx  # 文章详情
│   ├── tools/              # 工具分类模块
│   │   ├── page.tsx        # 工具列表
│   │   └── [id]/page.tsx  # 工具详情
│   └── about/              # 关于页面
├── components/             # 可复用组件
├── data/                   # 数据文件
│   ├── tools.ts           # 工具数据
│   └── articles.ts        # 文章数据
├── lib/                    # 工具函数
├── public/                 # 静态资源
│   └── manifest.json      # PWA清单
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 数据管理

### 添加新工具

编辑 `data/tools.ts`，按以下格式添加：

```typescript
{
  id: "unique-id",
  name: "工具名称",
  description: "工具描述",
  category: "writing|coding|design|productivity",
  icon: "😀",
  url: "https://example.com",
  affiliate_url?: "https://example.com/?ref=xxx",
  pricing: "free|freemium|paid|enterprise",
  tags: ["标签1", "标签2"],
  rating: 4.5,
  reviews: 100,
  added_date: "2026-03-22",
  featured?: true,
}
```

### 添加新文章

编辑 `data/articles.ts`，按以下格式添加：

```typescript
{
  id: "unique-id",
  title: "文章标题",
  excerpt: "文章摘要",
  content: `# Markdown内容...`,
  category: "分类名称",
  icon: "📝",
  date: "2026-03-22",
  tags: ["标签"],
  reading_time: 10, // 分钟
  featured?: true,
}
```

## Affiliate链接管理

每个工具可以设置：
- `url`: 原始官网链接
- `affiliate_url`: 带追踪参数的推广链接（优先使用）

在卡片和详情页中，自动使用 `affiliate_url`（如果存在），否则使用 `url`。

## SEO优化

### Meta标签
在 `app/layout.tsx` 中定义全局meta，每个页面可覆盖。

### 结构化数据
文章和工具页面自动生成 Schema.org 结构化数据。

### Sitemap
生成 `app/sitemap.ts` 可自动生成sitemap.xml。

## 性能优化

- ✅ 图片懒加载（Next.js Image组件）
- ✅ 代码分割（自动）
- ✅ 字体优化（next/font/google）
- ✅ 静态生成（SSG）
- ✅ CDN加速（Vercel自动）

## 部署

### Vercel（推荐）

1. 推送代码到GitHub
2. 在Vercel导入项目
3. 自动部署完成

### Netlify

```bash
npm run build
# 输出在 .next/ 目录
```

## 环境变量

如需使用第三方API（如搜索、统计），在 `.env.local` 配置：

```
# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Algolia Search
NEXT_PUBLIC_ALGOLIA_APP_ID=xxx
NEXT_PUBLIC_ALGOLIA_SEARCH_KEY=xxx
```

## 贡献

欢迎提交Issue和Pull Request！

## 许可

MIT License © 2026 AI工具箱
