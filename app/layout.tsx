import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI工具箱 - 发现最好用的AI工具与技巧",
  description: "深度测评、实战教程、真实对比。帮你找到真正能提升效率的AI工具，而不是下一个吃灰的收藏品。",
  keywords: "AI工具,人工智能,AI写作,AI编程,AI设计,AI效率,AI工具评测,AI技巧",
  authors: [{ name: "AI工具箱团队" }],
  creator: "AI工具箱",
  publisher: "AI工具箱",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.autoclaw321.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI工具箱 - 发现最好用的AI工具与技巧",
    description: "深度测评、实战教程、真实对比。帮你找到真正能提升效率的AI工具。",
    url: "https://www.autoclaw321.com",
    siteName: "AI工具箱",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AI工具箱 - 发现最好用的AI工具与技巧",
      },
    ],
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI工具箱 - 发现最好用的AI工具与技巧",
    description: "深度测评、实战教程、真实对比。帮你找到真正能提升效率的AI工具。",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ErrorBoundary>{children}</ErrorBoundary>
        </ThemeProvider>
      </body>
    </html>
  );
}
