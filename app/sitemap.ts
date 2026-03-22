import { Metadata } from "next";

export const metadata: Metadata = {
  title: "sitemap",
  description: "AI工具箱 sitemap",
};

export default function Sitemap() {
  // 这个文件会在构建时被 next-sitemap 插件处理
  // 或者你可以手动生成 XML
  return null;
}
