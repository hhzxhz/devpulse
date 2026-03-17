import { render, screen } from '@testing-library/react';
import ArticleCard from '../ArticleCard';
import type { Article } from '@/types/article';

describe('ArticleCard', () => {
  // 测试数据：完整的文章对象
  const mockArticle: Article = {
    id: 1,
    title: 'Getting Started with Next.js 14',
    excerpt: 'Learn how to build modern React applications with Next.js 14.',
    content: 'Full article content here...',
    date: '2024-01-15',
    author: 'John Doe',
    tags: ['Next.js', 'React', 'TypeScript'],
  };

  // 正常渲染：传入完整的文章数据
  it('should render article title and author', () => {
    render(<ArticleCard article={mockArticle} />);

    expect(screen.getByRole('heading', { name: mockArticle.title })).toBeInTheDocument();
    expect(screen.getByText(`By ${mockArticle.author}`)).toBeInTheDocument();
  });

  // 正常渲染：文章摘要显示正确
  it('should render article excerpt', () => {
    render(<ArticleCard article={mockArticle} />);

    expect(screen.getByText(mockArticle.excerpt)).toBeInTheDocument();
  });

  // 正常渲染：文章日期格式化显示
  it('should render formatted date', () => {
    render(<ArticleCard article={mockArticle} />);

    // formatDate 函数会将 "2024-01-15" 格式化为 "January 15, 2024"
    expect(screen.getByText('January 15, 2024')).toBeInTheDocument();
  });

  // 正常渲染：文章标签显示正确
  it('should render all article tags', () => {
    render(<ArticleCard article={mockArticle} />);

    mockArticle.tags.forEach((tag) => {
      expect(screen.getByText(tag)).toBeInTheDocument();
    });
  });

  // 正常渲染：文章链接指向正确
  it('should have correct link to article', () => {
    render(<ArticleCard article={mockArticle} />);

    const link = screen.getByRole('link', { name: mockArticle.title });
    expect(link).toHaveAttribute('href', `/articles/${mockArticle.id}`);
  });

  // 边界情况：文章摘要为空
  it('should handle empty excerpt gracefully', () => {
    const articleWithEmptyExcerpt: Article = {
      ...mockArticle,
      excerpt: '',
    };

    render(<ArticleCard article={articleWithEmptyExcerpt} />);

    // 组件应该仍然渲染，只是摘要部分为空
    expect(screen.getByRole('heading', { name: mockArticle.title })).toBeInTheDocument();
  });

  // 边界情况：文章标签为空数组
  it('should handle empty tags array', () => {
    const articleWithEmptyTags: Article = {
      ...mockArticle,
      tags: [],
    };

    render(<ArticleCard article={articleWithEmptyTags} />);

    // 组件应该仍然渲染，只是没有标签显示
    expect(screen.getByRole('heading', { name: mockArticle.title })).toBeInTheDocument();
    // 检查标签容器存在但没有标签项
    const tagsContainer = screen.getByText('By John Doe').closest('div')?.nextElementSibling;
    expect(tagsContainer?.children.length).toBe(0);
  });

  // 边界情况：文章标题为超长字符串
  it('should handle long article title', () => {
    const longTitle = 'A'.repeat(200);
    const articleWithLongTitle: Article = {
      ...mockArticle,
      title: longTitle,
    };

    render(<ArticleCard article={articleWithLongTitle} />);

    expect(screen.getByRole('heading', { name: longTitle })).toBeInTheDocument();
  });

  // 边界情况：作者名为超长字符串
  it('should handle long author name', () => {
    const longAuthor = 'B'.repeat(100);
    const articleWithLongAuthor: Article = {
      ...mockArticle,
      author: longAuthor,
    };

    render(<ArticleCard article={articleWithLongAuthor} />);

    expect(screen.getByText(`By ${longAuthor}`)).toBeInTheDocument();
  });

  // 边界情况：标签包含特殊字符
  it('should handle tags with special characters', () => {
    const articleWithSpecialTags: Article = {
      ...mockArticle,
      tags: ['C#', 'Node.js', 'React 18+', 'API/REST'],
    };

    render(<ArticleCard article={articleWithSpecialTags} />);

    articleWithSpecialTags.tags.forEach((tag) => {
      expect(screen.getByText(tag)).toBeInTheDocument();
    });
  });

  // 边界情况：文章 ID 为 0
  it('should handle article ID of 0', () => {
    const articleWithZeroId: Article = {
      ...mockArticle,
      id: 0,
    };

    render(<ArticleCard article={articleWithZeroId} />);

    const link = screen.getByRole('link', { name: mockArticle.title });
    expect(link).toHaveAttribute('href', '/articles/0');
  });

  // 边界情况：日期格式异常（但 formatDate 应该能处理）
  it('should handle various date formats', () => {
    const articleWithDifferentDate: Article = {
      ...mockArticle,
      date: '2023-12-25',
    };

    render(<ArticleCard article={articleWithDifferentDate} />);

    // formatDate 会处理这个日期
    expect(screen.getByText('December 25, 2023')).toBeInTheDocument();
  });

  // Props 变化：不同文章数据渲染不同
  it('should update when article prop changes', () => {
    const { rerender } = render(<ArticleCard article={mockArticle} />);

    expect(screen.getByText(mockArticle.title)).toBeInTheDocument();

    const updatedArticle: Article = {
      ...mockArticle,
      title: 'Updated Article Title',
      author: 'Jane Smith',
    };

    rerender(<ArticleCard article={updatedArticle} />);

    expect(screen.getByText('Updated Article Title')).toBeInTheDocument();
    expect(screen.getByText('By Jane Smith')).toBeInTheDocument();
    // 旧标题应该不再存在
    expect(screen.queryByText(mockArticle.title)).not.toBeInTheDocument();
  });
});
