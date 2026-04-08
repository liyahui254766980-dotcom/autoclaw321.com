export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceUrl: string;
  imageUrl?: string;
  publishedAt: string;
  tags: string[];
}

export const dailyNews: NewsItem[] = [
  {
    id: "1",
    title: "OpenAI 发布 GPT-5 预览版：推理能力大幅提升",
    summary: "OpenAI 发布了最新的 GPT-5 预览版本，在复杂推理、代码生成和多模态理解方面取得重大突破。",
    source: "OpenAI Blog",
    sourceUrl: "https://openai.com/blog/gpt-5",
    publishedAt: "2026-04-08",
    tags: ["OpenAI", "GPT-5", "大模型"],
  },
  {
    id: "2",
    title: "阶跃星辰 StepFun 发布 Step-4 模型，支持百万级上下文",
    summary: "阶跃星辰今日发布 Step-4 大模型，上下文窗口扩展至 100 万 tokens，并增强中文理解能力。",
    source: "StepFun Official",
    sourceUrl: "https://stepfun.com/blog/step-4",
    publishedAt: "2026-04-07",
    tags: ["StepFun", "Step-4", "国产大模型"],
  },
  {
    id: "3",
    title: "Midjourney v7 上线：更精准的提示词理解和细节控制",
    summary: "Midjourney 第七代模型正式发布，支持更精细的图像控制和更高的生成一致性。",
    source: "Midjourney Blog",
    sourceUrl: "https://midjourney.com/blog/v7",
    publishedAt: "2026-04-06",
    tags: ["Midjourney", "图像生成", "AI艺术"],
  },
  {
    id: "4",
    title: "Sora 开放公众测试，视频生成进入新时代",
    summary: "OpenAI 宣布 Sora 视频生成模型正式向所有用户开放测试，支持 1080p 长视频生成。",
    source: "TechCrunch",
    sourceUrl: "https://techcrunch.com/sora-open-beta",
    publishedAt: "2026-04-05",
    tags: ["Sora", "视频生成", "OpenAI"],
  },
  {
    id: "5",
    title: "国产 AI 助手豆包月活突破 1 亿",
    summary: "字节跳动宣布豆包 AI 助手月活跃用户突破 1 亿，成为最受欢迎的国产 AI 对话产品之一。",
    source: "36氪",
    sourceUrl: "https://36kr.com/doubao-100m",
    publishedAt: "2026-04-04",
    tags: ["豆包", "国产AI", "用户增长"],
  },
  {
    id: "6",
    title: "GitHub Copilot X 推出：全功能 AI 编程助手",
    summary: "GitHub 发布 Copilot X，集成代码编辑、调试、测试生成等全方位功能。",
    source: "GitHub Blog",
    sourceUrl: "https://github.blog/copilot-x",
    publishedAt: "2026-04-03",
    tags: ["GitHub Copilot", "AI编程", "开发工具"],
  },
  {
    id: "7",
    title: "Claude 4 即将发布，Anthropic 透露新特性",
    summary: "Anthropic 预告 Claude 4 将具备更强的推理能力和更长的上下文窗口。",
    source: "Anthropic News",
    sourceUrl: "https://anthropic.com/news/claude-4",
    publishedAt: "2026-04-02",
    tags: ["Claude", "Anthropic", "大模型"],
  },
  {
    id: "8",
    title: "可灵 AI 视频生成时长突破 3 分钟",
    summary: "快手可灵 AI 宣布视频生成时长上限提升至 3 分钟，并支持更多风格模板。",
    source: "快手科技",
    sourceUrl: "https://klingai.com/news/3min",
    publishedAt: "2026-04-01",
    tags: ["可灵AI", "视频生成", "国产AI"],
  },
];
