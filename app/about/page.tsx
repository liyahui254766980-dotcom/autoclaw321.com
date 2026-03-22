import Link from "next/link";

export const metadata = {
  title: "关于 - AI工具箱",
  description: "关于AI工具箱的使命、团队和联系方式",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold mb-4">关于 AI工具箱</h1>
          <p className="text-xl opacity-90">
            发现最好用的AI工具与技巧
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-6">我们的使命</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            AI工具箱致力于帮助开发者和创作者找到真正能提升效率的AI工具，
            通过深度测评、实战教程和真实对比，帮你避开"吃灰工具"，
            让AI技术真正服务于你的工作和生活。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">严格筛选</h3>
            <p className="text-gray-600">
              只推荐真正好用、经过实测验证的工具，拒绝广告和低质量产品
            </p>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">客观评测</h3>
            <p className="text-gray-600">
              从功能、价格、易用性多维度分析，提供真实的使用体验
            </p>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-xl">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2">持续更新</h3>
            <p className="text-gray-600">
              每周发布新工具评测和行业报告，保持信息前沿性
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">网站数据</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-primary-400">50+</div>
              <div className="text-gray-400 mt-2">收录工具</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-400">20+</div>
              <div className="text-gray-400 mt-2">原创文章</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-400">4</div>
              <div className="text-gray-400 mt-2">工具分类</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-400">100%</div>
              <div className="text-gray-400 mt-2">用心推荐</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">联系我们</h2>
          <p className="text-gray-600">
            有工具推荐、合作意向或问题反馈？欢迎联系我们
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="font-bold mb-2">📧 邮件</h3>
            <p className="text-gray-600">
              <a href="mailto:contact@autoclaw321.com" className="text-primary-600 hover:underline">
                contact@autoclaw321.com
              </a>
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="font-bold mb-2">🐦 Twitter</h3>
            <p className="text-gray-600">
              <a href="https://twitter.com/autoclaw321" target="_blank" rel="noopener" className="text-primary-600 hover:underline">
                @autoclaw321
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Affiliate Disclosure */}
      <section className="max-w-4xl mx-auto px-4 py-12 border-t">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h3 className="font-bold mb-3">📢 免责声明</h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            AI工具箱（autoclaw321.com）包含 affiliate 链接。当您通过这些链接访问或购买AI工具时，
            我们可能会获得佣金。这不会影响您的购买价格，也不会影响我们对工具的评价客观性。
          </p>
          <p className="text-gray-700 leading-relaxed">
            我们只推荐经过实测验证、真正好用的工具。如果您有好的工具推荐，欢迎联系我们。
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="mb-2">© 2026 AI工具箱. 保留所有权利.</p>
          <p className="text-sm">
            Powered by <span className="text-primary-400">Next.js</span> & <span className="text-primary-400">Tailwind CSS</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
