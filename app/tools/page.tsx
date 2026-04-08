"use client";

import { useState, useMemo, useSearchParams, useRouter } from "react";
import Link from "next/link";
import { tools, categories, getCategory } from "@/data/tools";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SearchModal, SearchButton } from "@/components/SearchModal";

type SortOption = "newest" | "popular" | "rating";
type ViewMode = "grid" | "list";
type PriceFilter = "all" | "free" | "paid";

export default function ToolsPage({
  searchParams,
}: {
  searchParams: { category?: string; subcategory?: string };
}) {
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const selectedCategory = searchParams.category || "all";
  const selectedSubcategory = searchParams.subcategory || "all";

  // 更新URL参数（客户端导航）
  const updateURL = (updates: Record<string, string>) => {
    const params = new URLSearchParams();
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    Object.entries(updates).forEach(([k, v]) => {
      if (v === "all" || v === "") params.delete(k);
      else params.set(k, v);
    });
    router.push(`/tools?${params.toString()}`);
  };

  // 筛选工具
  const filteredTools = useMemo(() => {
    let result = [...tools];

    // 分类筛选
    if (selectedCategory !== "all") {
      result = result.filter((tool) => tool.category === selectedCategory);
    }

    // 子分类筛选
    if (selectedSubcategory !== "all" && selectedCategory !== "all") {
      result = result.filter((tool) => tool.subcategory === selectedSubcategory);
    }

    // 价格筛选
    if (priceFilter !== "all") {
      if (priceFilter === "free") {
        result = result.filter((tool) => tool.pricing === "free");
      } else if (priceFilter === "paid") {
        result = result.filter((tool) => tool.pricing === "paid" || tool.pricing === "enterprise");
      }
    }

    // 排序
    result.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.added_date).getTime() - new Date(a.added_date).getTime();
        case "popular":
          return b.reviews - a.reviews;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return result;
  }, [selectedCategory, selectedSubcategory, sortBy, priceFilter]);

  const featuredTools = filteredTools.filter((t) => t.featured);
  const regularTools = filteredTools.filter((t) => !t.featured);

  const currentCategory = selectedCategory !== "all" ? getCategory(selectedCategory) : null;
  const currentSubcategories = currentCategory?.subcategories || [];

  // 生成子分类统计
  const getSubcategoryCount = (subId: string) => {
    if (subId === "all") {
      return tools.filter((t) => t.category === selectedCategory).length;
    }
    return tools.filter((t) => t.category === selectedCategory && t.subcategory === subId).length;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
            <Link href="/" className="hover:text-primary-600 dark:hover:text-primary-400">
              首页
            </Link>
            <span>/</span>
            <span className="text-gray-900 dark:text-white">工具分类</span>
          </nav>
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">工具分类</h1>
          <p className="text-gray-600 dark:text-gray-400">按用途快速找到你需要的AI工具</p>
        </div>
      </div>

      {/* Main Filter Bar */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Category Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => router.push("/tools")}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === "all"
                  ? "bg-primary-600 text-white"
                  : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-primary-500"
              }`}
            >
              全部 ({tools.length})
            </button>
            {categories.map((category) => {
              const count = tools.filter((t) => t.category === category.id).length;
              return (
                <button
                  key={category.id}
                  onClick={() => router.push(`/tools?category=${category.id}`)}
                  className={`px-4 py-2 rounded-full font-medium transition ${
                    selectedCategory === category.id
                      ? "bg-primary-600 text-white"
                      : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-primary-500"
                  }`}
                >
                  {category.icon} {category.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Subcategory Tabs */}
        {currentCategory && currentSubcategories.length > 0 && (
          <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-wrap gap-4">
              {currentSubcategories.map((sub) => {
                const count = getSubcategoryCount(sub.id);
                return (
                  <button
                    key={sub.id}
                    onClick={() => updateURL({ subcategory: sub.id })}
                    className={`px-4 py-2 border-b-2 font-medium transition whitespace-nowrap ${
                      selectedSubcategory === sub.id
                        ? "border-primary-600 text-primary-600 dark:text-primary-400"
                        : "border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                    }`}
                  >
                    {sub.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Secondary Filters: Sort, Price, View */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            {/* Sort */}
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600 dark:text-gray-400">排序:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="newest">最新</option>
                <option value="popular">最热</option>
                <option value="rating">评分</option>
              </select>
            </div>

            {/* Price Filter */}
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600 dark:text-gray-400">价格:</label>
              <div className="flex gap-1">
                {(["all", "free", "paid"] as const).map((price) => (
                  <button
                    key={price}
                    onClick={() => setPriceFilter(price)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                      priceFilter === price
                        ? "bg-primary-600 text-white"
                        : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-primary-500"
                    }`}
                  >
                    {price === "all" ? "全部" : price === "free" ? "免费" : "付费"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition ${
                viewMode === "grid"
                  ? "bg-primary-600 text-white"
                  : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200"
              }`}
              title="网格视图"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H13a2 2 0 01-2-2V5zM13 11a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H13a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition ${
                viewMode === "list"
                  ? "bg-primary-600 text-white"
                  : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200"
              }`}
              title="列表视图"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          共找到 <span className="font-bold text-primary-600">{filteredTools.length}</span> 个工具
        </div>

        {/* Featured Tools */}
        {featuredTools.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-900 dark:text-white">
              <span className="text-yellow-400 mr-2">⭐</span>
              精选推荐
            </h2>
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-4"
              }
            >
              {featuredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} viewMode={viewMode} />
              ))}
            </div>
          </section>
        )}

        {/* All Tools */}
        <section>
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            {selectedCategory !== "all"
              ? currentCategory?.name
              : "所有工具"}
            <span className="text-lg font-normal text-gray-500 dark:text-gray-400 ml-2">
              ({filteredTools.length}个工具)
            </span>
          </h2>

          {regularTools.length === 0 && featuredTools.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">暂无该分类下的工具</p>
              <button
                onClick={() => router.push("/tools")}
                className="text-primary-600 hover:underline mt-2 inline-block"
              >
                查看全部工具
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-4"
              }
            >
              {regularTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} viewMode={viewMode} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Floating Search & Theme Toggle */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <SearchButton onClick={() => setIsSearchOpen(true)} />
        <ThemeToggle />
      </div>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}

function ToolCard({ tool, viewMode }: { tool: any; viewMode: "grid" | "list" }) {
  const pricingLabels = {
    free: "免费",
    freemium: "部分免费",
    paid: "付费",
    enterprise: "企业版",
  };

  const pricingColors = {
    free: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    freemium: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    paid: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    enterprise: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  };

  const affiliateLink = tool.affiliate_url || tool.url;

  if (viewMode === "list") {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 p-6 flex items-start gap-6">
        {/* Image */}
        <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
          {tool.image ? (
            <img src={tool.image} alt={tool.name} className="w-full h-full object-contain p-2" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">{tool.icon}</div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition">
                {tool.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs px-2 py-1 rounded-full ${pricingColors[tool.pricing]}`}>
                  {pricingLabels[tool.pricing]}
                </span>
                {tool.rating && (
                  <span className="text-xs text-yellow-600 dark:text-yellow-400 flex items-center">
                    ★ {tool.rating} · {tool.reviews} 评价
                  </span>
                )}
              </div>
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 line-clamp-2">{tool.description}</p>

          <div className="flex flex-wrap gap-2 mt-3">
            {tool.tags.slice(0, 4).map((tag: string) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 flex-shrink-0">
          <a
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-primary-600 text-white text-center rounded-lg font-medium hover:bg-primary-700 transition whitespace-nowrap"
          >
            立即试用
          </a>
          <Link
            href={`/tools/${tool.id}`}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 text-center rounded-lg font-medium hover:border-primary-500 transition"
          >
            详情
          </Link>
        </div>
      </div>
    );
  }

  // Grid view
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group">
      {/* Tool Image */}
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
        {tool.image ? (
          <img
            src={tool.image}
            alt={`${tool.name} logo`}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">{tool.icon}</div>
        )}
        {/* Pricing Badge */}
        <div className="absolute top-3 right-3">
          <span className={`${pricingColors[tool.pricing]} text-white text-xs px-2 py-1 rounded-full font-medium`}>
            {pricingLabels[tool.pricing]}
          </span>
        </div>
        {/* Rating Badge */}
        {tool.rating && (
          <div className="absolute top-3 left-3 bg-white dark:bg-gray-900 px-2 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <span>⭐</span>
            <span>{tool.rating}</span>
          </div>
        )}
      </div>

      {/* Tool Info */}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition text-gray-900 dark:text-white">
          {tool.name}
        </h3>

        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">{tool.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tool.tags.slice(0, 3).map((tag: string) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <span>{tool.reviews} 条评价</span>
          <span>收录于 {tool.added_date}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 bg-primary-600 text-white text-center rounded-lg font-medium hover:bg-primary-700 transition"
          >
            立即试用 →
          </a>
          <Link
            href={`/tools/${tool.id}`}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:border-primary-500 dark:hover:border-primary-500 transition"
            title="查看详情"
          >
            详情
          </Link>
        </div>
      </div>
    </div>
  );
}
