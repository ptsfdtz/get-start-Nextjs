import Link from "next/link";

export const metadata = { title: "关于" };

export default function About() {
  return (
    <>
      <p className="eyebrow">03 / 关于</p>
      <h1>跟着页面读代码。</h1>
      <p>这是一个可以边翻边改的 Next.js 入门项目。每一篇练习都能在本站找到对应页面和源文件。</p>
      <h2>从哪里开始</h2>
      <p>先打开练习列表，选择一篇，按文中的文件路径找到源码。改一行文字，再回到网页看变化。每篇末尾都有一道可以独立完成的小练习。</p>
      <p>阅读进度只留在当前浏览器中。清除网站数据也会清除进度。</p>
      <Link className="primary" href="/blog">去做练习 →</Link>
    </>
  );
}
