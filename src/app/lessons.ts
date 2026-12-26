export const lessons = [
  {
    slug: "first-page", title: "从首页开始", topic: "基础路由", minutes: 3,
    lead: "从一个页面文件出发，看看目录如何变成网址。",
    file: "src/app/about/page.tsx",
    example: 'export default function About() {\n  return <h1>关于这个项目</h1>;\n}',
    explanation: "新建 about 文件夹，在里面放一个 page.tsx。页面组件的默认导出提供正文。访问 /about 时，可以看到它和其他页面共用的导航。",
    exercise: "试着添加 /reading 页面，列出三本想读的书。用浏览器的前进和后退按钮确认两个页面都能再次打开。",
  },
  {
    slug: "shared-layout", title: "把导航放在同一处", topic: "共享布局", minutes: 4,
    lead: "用一个布局统一组织页首、正文和返回路径。",
    file: "src/app/layout.tsx",
    example: 'import Link from "next/link";\n\nexport default function Layout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="zh-CN"><body>\n      <Link href="/">回到首页</Link>\n      <main>{children}</main>\n    </body></html>\n  );\n}',
    explanation: "根布局收下 children，把当前页面放进正文位置。让布局负责导航，页面就能专注于各自的内容。本站的四个一级页面使用同一个布局。",
    exercise: "在导航中加入阅读页链接。切换到其他页面，检查返回首页的入口还在，并试着用 Tab 键找到它。",
  },
  {
    slug: "article-page", title: "一页承载多篇文章", topic: "动态路由", minutes: 5,
    lead: "从地址中取出文章标识，为不存在的内容显示友好的提示。",
    file: "src/app/blog/[slug]/page.tsx",
    example: 'import { notFound } from "next/navigation";\nimport { lessons } from "../../lessons";\n\nexport default async function Article({ params }: { params: Promise<{ slug: string }> }) {\n  const { slug } = await params;\n  const lesson = lessons.find((item) => item.slug === slug);\n  if (!lesson) notFound();\n  return <h1>{lesson.title}</h1>;\n}',
    explanation: "带方括号的文件夹接收网址中的一段文本。根据这段文本查找文章时，先处理找不到文章的情况，再展示正文，直接刷新和手动输入地址也能得到相同结果。",
    exercise: "在 lessons.ts 中加入第四篇文章，为它设置独立的 slug。检查列表和前后篇链接，再输入一个不存在的标识检查 404 页面。",
  },
];
