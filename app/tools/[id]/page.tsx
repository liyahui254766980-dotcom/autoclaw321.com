import { notFound } from "next/navigation";
import Link from "next/link";
import { tools, categories } from "@/data/tools";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return tools.map((tool) => ({
    id: tool.id,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const tool = tools.find((t) => t.id === id);

  if (!tool) {
    return {};
  }

  return {
    title: `${tool.name} - AI工具箱`,
    description: tool.description,
    openGraph: {
      title: tool.name,
      description: tool.description,
      type: "product",
    },
  };
}

export default async function ToolPage({ params }: PageProps) {
  const { id } = await params;
  const tool = tools.find((t) => t.id === id);

  if (!tool) {
    notFound();
  }

  const category = categories.find((c) => c.id === tool.category);
  
  // 同分类的其他工具
  const relatedTools = tools
    .filter((t) => t.category === tool.category && t.id !== tool.id)
    .slice(0, 4);

  const pricingLabels = {
    free: "免费",
    freemium: "免费增值",
    paid: "付费",
    enterprise: "企业版",
  };

  const pricingColors = {
    free: "bg-green-100 text-green-800",
    freemium: "bg-blue-100 text-blue-800",
    paid: "bg-yellow-100 text-yellow-800",
    enterprise: "bg-purple-100 text-purple-800",
  };

  const affiliateLink = tool.affiliate_url || tool.url;

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600">首页</Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-primary-600">工具分类</Link>
            <span>/</span>
            <Link href={`/tools?category=${tool.category}`} className="hover:text-primary-600">
              {category?.name}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{tool.name}</span>
          </nav>
        </div>
      </div>

      {/* Tool Header */}
      <section className="max-w-6xl mx-auto px-4 py-12 border-b">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">{tool.icon}</span>
              <div>
                <h1 className="text-4xl font-bold mb-2">{tool.name}</h1>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`text-sm px-3 py-1 rounded-full ${pricingColors[tool.pricing]}`}>
                    {pricingLabels[tool.pricing]}
                  </span>
                  {tool.rating && (
                    <span className="text-sm text-yellow-600 flex items-center">
                      ★ {tool.rating} ({tool.reviews} 条评价)
                    </span>
                  )}
                  <span className="text-sm text-gray-500">
                    收录于 {tool.added_date}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              {tool.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {tool.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-3 bg-primary-600 text-white text-lg rounded-full font-medium hover:bg-primary-700 transition shadow-lg"
              >
                🚀 立即试用
              </a>
              <Link
                href="/tools"
                className="inline-flex items-center px-6 py-3 border-2 border-gray-300 rounded-full font-medium hover:border-primary-500 transition"
              >
                查看更多工具
              </Link>
            </div>
          </div>

          {/* Quick Info Sidebar */}
          <div className="md:w-80 bg-gray-50 rounded-xl p-6 h-fit">
            <h3 className="font-bold mb-4">快速信息</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">分类</dt>
                <dd className="font-medium">
                  {category?.icon} {category?.name}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">价格</dt>
                <dd className="font-medium">{pricingLabels[tool.pricing]}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">评分</dt>
                <dd className="font-medium text-yellow-600">
                  ★ {tool.rating || "N/A"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">评价数</dt>
                <dd className="font-medium">{tool.reviews}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">官网</dt>
                <dd>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:underline truncate max-w-[200px]"
                  >
                    访问官网
                  </a>
                </dd>
              </div>
            </dl>

            {/* Disclaimer */}
            <div className="mt-6 pt-4 border-t text-xs text-gray-500">
              <p className="mb-1">📢 免责声明</p>
              <p>
                本工具包含 affiliate 链接。通过这些链接购买，我们可能获得佣金，但这不会影响您的价格或我们的评价客观性。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12 border-t">
          <h2 className="text-2xl font-bold mb-6">相关工具</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedTools.map((related) => (
              <Link
                key={related.id}
                href={`/tools/${related.id}`}
                className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{related.icon}</span>
                  <h3 className="font-bold group-hover:text-primary-600 transition">
                    {related.name}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                  {related.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className={`px-2 py-1 rounded ${pricingColors[related.pricing]}`}>
                    {pricingLabels[related.pricing]}
                  </span>
                  <span>★ {related.rating}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Back to Tools */}
      <div className="max-w-6xl mx-auto px-4 py-8 border-t">
        <Link
          href="/tools"
          className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700"
        >
          ← 返回工具分类
        </Link>
      </div>
    </div>
  );
}
