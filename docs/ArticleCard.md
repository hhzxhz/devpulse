# ArticleCard 组件文档

## 概述

ArticleCard 是一个用于展示文章卡片的 React 组件，显示文章标题、摘要、作者、日期和标签，支持暗色模式和悬停效果。

## Props 说明

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `article` | `Article` | 是 | - | 文章对象，包含标题、摘要、作者、日期、标签等信息 |

### Article 类型定义

```typescript
interface Article {
  id: number;        // 文章 ID
  title: string;     // 文章标题
  excerpt: string;   // 文章摘要
  content: string;   // 文章内容（完整）
  date: string;      // 发布日期（ISO 格式：YYYY-MM-DD）
  author: string;    // 作者姓名
  tags: string[];    // 文章标签数组
}
```

## 使用示例

### 基础用法

```tsx
import ArticleCard from '@/components/ArticleCard';
import type { Article } from '@/types/article';

const article: Article = {
  id: 1,
  title: 'Getting Started with Next.js 14',
  excerpt: 'Learn how to build modern React applications with Next.js 14.',
  content: 'Full article content...',
  date: '2024-01-15',
  author: 'John Doe',
  tags: ['Next.js', 'React', 'TypeScript'],
};

export default function Page() {
  return <ArticleCard article={article} />;
}
```

### 在文章列表中使用

```tsx
import ArticleCard from '@/components/ArticleCard';
import { articles } from '@/data/articles';

export default function ArticleList() {
  return (
    <div className="space-y-4">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
```

### 带筛选条件的使用

```tsx
import ArticleCard from '@/components/ArticleCard';
import { articles } from '@/data/articles';
import { toSlug } from '@/utils/slug';

interface CategoryPageProps {
  params: { slug: string };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  // 筛选该分类下的文章
  const filteredArticles = articles.filter((article) =>
    article.tags.some((tag) => toSlug(tag) === slug)
  );

  return (
    <main>
      <h1>分类: {slug}</h1>
      <div className="space-y-4">
        {filteredArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </main>
  );
}
```

## 注意事项

### 1. 列表渲染 Key 问题

组件内部使用 `tag` 作为标签的 key，如果同一文章的 tags 数组中有重复的 tag，可能会导致 React 警告。建议在使用时确保 tags 数组中的标签唯一。

### 2. 日期格式化

组件使用 `formatDate` 工具函数将 ISO 日期格式（`YYYY-MM-DD`）转换为可读格式（如 `January 15, 2024`）。

### 3. 暗色模式支持

组件已内置暗色模式支持，使用 Tailwind CSS 的 `dark:` 前缀类名。

### 4. 响应式设计

组件使用 Tailwind CSS 的响应式类名，在不同屏幕尺寸下都能良好显示。

### 5. 性能优化

对于大量文章列表场景，考虑使用 `React.memo` 包裹组件以避免不必要的重渲染：

```tsx
import React from 'react';

export default React.memo(function ArticleCard({ article }: ArticleCardProps) {
  // 组件实现
});
```

## 相关组件/函数

### 配合使用的组件

- **ArticleList** - 文章列表组件，使用 ArticleCard 展示多篇文章
- **Sidebar** - 侧边栏组件，提供分类和标签导航

### 配合使用的工具函数

- **formatDate** (`@/utils/date`) - 日期格式化函数
- **toSlug** (`@/utils/slug`) - URL slug 转换函数

### 数据源

- **articles** (`@/data/articles`) - 文章数据数组
- **Article** 类型 (`@/types/article`) - 文章类型定义

## 样式说明

组件使用以下 Tailwind CSS 类：

| 类别 | 类名 |
|------|------|
| 背景 | `bg-white dark:bg-zinc-800` |
| 圆角 | `rounded-lg` |
| 内边距 | `p-6` |
| 阴影 | `shadow-sm hover:shadow-md transition-shadow` |
| 边框 | `border border-zinc-200 dark:border-zinc-700` |
| 文字颜色 | `text-zinc-900 dark:text-white` |
| 链接颜色 | `hover:text-blue-600 dark:hover:text-blue-400` |
| 标签样式 | `px-2 py-1 text-xs bg-zinc-100 dark:bg-zinc-700 rounded` |
