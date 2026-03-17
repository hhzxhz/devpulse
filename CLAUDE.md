# CLAUDE.md

此文件为 Claude Code (claude.ai/code) 在此代码库中工作时提供指导。

## 项目概述

DevPulse 是一个 Next.js 14 技术博客平台，使用以下技术构建：
- **Next.js 16.1.6**，使用 App Router 和 Turbopack
- **TypeScript**（严格模式）
- **Tailwind CSS v4**（配合 PostCSS）
- **React 19.2.3**

## 开发命令

```bash
npm run dev         # 启动开发服务器 (http://localhost:3000)
npm run build       # 构建生产版本
npm run start       # 启动生产服务器
npm run lint        # 运行 ESLint
npm run test        # 运行测试（监视模式）
npm run test:run    # 运行测试（单次运行）
```

## 架构

### App Router 结构
项目使用 Next.js App Router，路由结构如下：

- `/` - 首页，包含文章列表和侧边栏
- `/about` - 关于页面
- `/articles` - 文章列表页面
- `/articles/[id]` - 单个文章详情页面（动态路由）
- `/categories/[slug]` - 分类筛选页面（动态路由）
- `/tags/[slug]` - 标签筛选页面（动态路由）

### 关键目录

- `src/app/` - Next.js App Router 页面和布局
- `src/components/` - React 组件（Navbar、ArticleCard、ArticleList、Sidebar）
- `src/data/` - 数据层（articles.ts 包含 Article[] 和 getArticleById 函数）
- `src/types/` - TypeScript 类型定义（Article 接口）
- `src/utils/` - 工具函数（日期格式化、slug 转换）
- `src/constants/` - 常量（CATEGORIES、TAGS 数组）

### 数据流

1. **文章数据**：存储在 `src/data/articles.ts` 中的静态数组
2. **类型安全**：`Article` 接口定义在 `src/types/article.ts`
3. **URL Slug 转换**：`src/utils/slug.ts` 提供 `toSlug()` 函数，用于将分类/标签名称转换为 URL 友好的 slug
4. **动态路由匹配**：分类和标签页面使用 `toSlug()` 将传入的 slug 与定义的常量进行匹配

### URL Slug 转换工具

项目使用 `src/utils/slug.ts` 中的 `toSlug()` 函数将分类/标签名称转换为 URL 友好的格式：
- "Tailwind CSS" → "tailwind-css"
- "Next.js" → "nextjs"
- "TypeScript" → "typescript"

### 重要说明

- **Next.js 14+ 参数**：路由参数是 Promise，必须使用 await：
  ```typescript
  export default async function Page({ params }: { params: { id: string } }) {
    const { id } = await params;
    // ...
  }
  ```

- **URL Slug 处理**：分类和标签使用连字符分隔的 slug（例如，`tailwind-css` 对应 "Tailwind CSS"，`nextjs` 对应 "Next.js"）。`toSlug()` 工具函数处理此转换。

- **TypeScript 路径别名**：`@/*` 别名映射到 `src/*`，用于更简洁的导入。

- **Tailwind CSS v4**：使用 `@tailwindcss/postcss` 插件配合 PostCSS 配置。
