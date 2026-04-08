"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import { tools, articles } from "@/data/tools";
import { ThemeToggle } from "./ThemeToggle";

export function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");

  const fuseTools = useMemo(
    () =>
      new Fuse(tools, {
        keys: ["name", "description", "tags", "category"],
        threshold: 0.3,
        includeScore: true,
      }),
    []
  );

  const fuseArticles = useMemo(
    () =>
      new Fuse(articles, {
        keys: ["title", "excerpt", "tags", "category"],
        threshold: 0.3,
        includeScore: true,
      }),
    []
  );

  const toolResults = useMemo(() => {
    if (!query) return [];
    return fuseTools.search(query).slice(0, 5);
  }, [query, fuseTools]);

  const articleResults = useMemo(() => {
    if (!query) return [];
    return fuseArticles.search(query).slice(0, 3);
  }, [query, fuseArticles]);

  const totalResults = toolResults.length + articleResults.length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative min-h-screen flex items-start justify-center p-4 pt-[20vh]">
        <div className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-2xl">
          {/* Header */}
          <div className="flex items-center border-b border-gray-200 dark:border-gray-700 p-4">
            <svg
              className="w-5 h-5 text-gray-400 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="搜索工具或文章..."
              className="flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-500"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            <button
              onClick={onClose}
              className="ml-4 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Results */}
          {query && (
            <div className="max-h-96 overflow-y-auto p-4">
              {totalResults === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  没有找到相关结果
                </div>
              ) : (
                <>
                  {/* Tools */}
                  {toolResults.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                        工具 ({toolResults.length})
                      </h3>
                      <div className="space-y-2">
                        {toolResults.map((result) => (
                          <Link
                            key={result.item.id}
                            href={`/tools/${result.item.id}`}
                            onClick={onClose}
                            className="flex items-center p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                          >
                            <span className="text-2xl mr-3">{result.item.icon}</span>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-gray-900 dark:text-white">
                                {result.item.name}
                              </div>
                              <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                {result.item.description}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Articles */}
                  {articleResults.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                        文章 ({articleResults.length})
                      </h3>
                      <div className="space-y-2">
                        {articleResults.map((result) => (
                          <Link
                            key={result.item.id}
                            href={`/articles/${result.item.id}`}
                            onClick={onClose}
                            className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                          >
                            <div className="font-medium text-gray-900 dark:text-white">
                              {result.item.title}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                              {result.item.excerpt}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <div>使用 ↑/↓ 选择，Enter 打开，Esc 关闭</div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      aria-label="搜索"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </button>
  );
}
