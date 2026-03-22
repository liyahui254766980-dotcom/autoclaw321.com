import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/data/articles";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    id: article.id,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return {};
  }

  return {
    title: `${article.title} - AI工具箱`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { id } = await params;
  const article = articles.find((a) => a.id === id);

  if (!article) {
    notFound();
  }

  // 相关文章（同分类，排除当前）
  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  // 渲染 Markdown 内容（简化版，实际项目建议使用 remark/rehype）
  const renderContent = (content: string) => {
    // 简单的 Markdown 处理
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let key = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      if (line.startsWith('# ')) {
        elements.push(<h1 key={key++} className="text-3xl font-bold mt-8 mb-4">{line.slice(2)}</h1>);
      } else if (line.startsWith('## ')) {
        elements.push(<h2 key={key++} className="text-2xl font-bold mt-6 mb-3">{line.slice(3)}</h2>);
      } else if (line.startsWith('### ')) {
        elements.push(<h3 key={key++} className="text-xl font-bold mt-4 mb-2">{line.slice(4)}</h3>);
      } else if (line.startsWith('#### ')) {
        elements.push(<h4 key={key++} className="text-lg font-bold mt-3 mb-2">{line.slice(5)}</h4>);
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        elements.push(<li key={key++} className="ml-4 mb-1">{line.slice(2)}</li>);
      } else if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
        elements.push(<li key={key++} className="ml-4 mb-1 list-decimal">{line.slice(3)}</li>);
      } else if (line.trim() === '') {
        elements.push(<br key={key++} />);
      } else {
        // 处理粗体和斜体
        let processedLine = line;
        // 简单的 **bold** 替换
        processedLine = processedLine.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        // 简单的 *italic* 替换
        processedLine = processedLine.replace(/\*(.+?)\*/g, '<em>$1</em>');
        
        elements.push(
          <p key={key++} className="mb-4" dangerouslySetInnerHTML={{ __html: processedLine }} />
        );
      }
    }

    return elements;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600">首页</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-primary-600">文章</Link>
            <span>/</span>
            <span className="text-gray-900">{article.category}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <header className="max-w-4xl mx-auto px-4 py-12 border-b">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-4xl">{article.icon}</span>
          <div>
            <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
              {article.category}
            </span>
            <p className="text-sm text-gray-500 mt-1">{article.date} · {article.reading_time} 分钟阅读</p>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          {article.title}
        </h1>

        <p className="text-xl text-gray-600 leading-relaxed">
          {article.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-6">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-primary-600">
          {renderContent(article.content)}
        </div>
      </article>

      {/* Affiliate Disclosure */}
      <div className="max-w-4xl mx-auto px-4 py-8 border-t">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
          <p className="font-medium mb-1">📢 免责声明</p>
          <p>
            本文章可能包含 affiliate 链接。如果您通过这些链接购买或注册，我们可能会获得佣金，但这不会影响您的购买价格，也不会影响我们的评价客观性。
          </p>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 py-12 border-t">
          <h2 className="text-2xl font-bold mb-6">相关文章</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((related) => (
              <Link
                key={related.id}
                href={`/articles/${related.id}`}
                className="group p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{related.icon}</span>
                  <span className="text-sm text-gray-600">{related.category}</span>
                </div>
                <h3 className="font-bold mb-2 group-hover:text-primary-600 transition line-clamp-2">
                  {related.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2">{related.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Back to Articles */}
      <div className="max-w-4xl mx-auto px-4 py-12 border-t">
        <Link
          href="/articles"
          className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700"
        >
          ← 返回文章列表
        </Link>
      </div>
    </div>
  );
}
