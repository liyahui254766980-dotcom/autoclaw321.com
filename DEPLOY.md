# 🚀 Autoclaw321.com 部署指南

## 快速部署到 Vercel（推荐）

### 1. 准备代码仓库

```bash
# 进入项目目录
cd /tmp/autoclaw321_temp

# 初始化 git（如果还没有）
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Next.js 14 AI tools directory"

# 创建 GitHub 仓库（在 GitHub 上新建空仓库）
# 然后关联并推送：
git remote add origin https://github.com/yourusername/autoclaw321.com.git
git branch -M main
git push -u origin main
```

### 2. Vercel 部署

```bash
# 安装 Vercel CLI（如果还没有）
npm i -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

按照提示：
- 选择账户
- 确认项目名称（autoclaw321.com）
- 构建命令：默认即可
- 输出目录：.next

### 3. 配置域名

在 Vercel 仪表板：
1. 进入项目设置 → Domains
2. 添加 `www.autoclaw321.com` 和 `autoclaw321.com`
3. 在域名 DNS 添加 CNAME 指向 `cname.vercel-dns.com`

Cloudflare 用户：
- 在 Cloudflare DNS 添加 CNAME 记录
-  proxied（橙色云）开启以获得 CDN 加速

### 4. 环境变量（可选）

在 Vercel 项目设置 → Environment Variables：

```
# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# 其他API密钥...
```

---

## 部署到 Netlify

```bash
# 构建项目
npm run build

# 输出在 .next/ 目录

# 安装 Netlify CLI
npm i -g netlify-cli

# 部署
netlify deploy --prod --dir=.next
```

---

## 本地测试

```bash
# 开发模式（热重载）
npm run dev
# 访问 http://localhost:3000

# 生产构建测试
npm run build
npm start
# 访问 http://localhost:3000
```

---

## 性能检查

部署后，运行以下检查：

### Lighthouse 测试
1. Chrome DevTools → Lighthouse
2. 生成报告
3. 目标：Performance > 90, SEO > 90, Accessibility > 90

### 核心 Web Vitals
```bash
# 使用 PageSpeed Insights
https://pagespeed.web.dev/analysis?url=https://www.autoclaw321.com
```

目标：
- LCP < 1.5s
- FID < 100ms
- CLS < 0.1

---

## 提交搜索引擎

### Google Search Console
1. 添加属性：https://www.autoclaw321.com
2. 验证所有权（推荐 DNS 验证）
3. 提交 sitemap：`https://www.autoclaw321.com/sitemap.xml`
4. 请求索引

### Bing Webmaster Tools
类似步骤

---

## 监控与分析

### Google Analytics 4
1. 创建 GA4 媒体资源
2. 获取测量 ID：G-XXXXXX
3. 添加到环境变量 `NEXT_PUBLIC_GA_ID`
4. 在 `app/layout.tsx` 添加 GA 脚本（可使用 next-gtag）

### 错误监控（可选）
- Sentry
- LogRocket

---

## 后续优化

### 1. 添加搜索功能（客户端）
- 已集成 Fuse.js，无需后端
- 创建搜索页面 `/search`

### 2. 工具数据管理
- 当前数据在 `data/tools.ts`
- 建议未来迁移到 CMS（如 Sanity）或数据库
- 可添加管理后台

### 3. 邮件订阅
- 当前是静态表单
- 可集成 Resend / SendGrid
- 或使用 Formspree

### 4. 多语言支持
- 使用 next-intl
- 添加中英文切换

---

## 故障排除

### 构建失败
```bash
# 清理缓存
rm -rf .next
npm run build
```

### 样式未生效
确保 `tailwind.config.ts` 包含所有路径：
```js
content: [
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
]
```

### 404 页面
Next.js 自动处理 404。创建 `app/not-found.tsx` 自定义。

---

## 支持

如有问题，查看：
- Next.js 文档：https://nextjs.org/docs
- Tailwind CSS：https://tailwindcss.com/docs

---

**祝部署顺利！** 🎉
