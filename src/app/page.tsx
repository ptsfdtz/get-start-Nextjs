import Link from "next/link";
import { lessons } from "./lessons";
import Progress from "./Progress";

export default function Page() {
  return (
    <>
      <p className="eyebrow">01 / Next.js 入门</p>
      <h1>写下第一行，<br />打开下一页。</h1>
      <p>用 {lessons.reduce((sum, l) => sum + l.minutes, 0)} 分钟练习路由、布局和文章详情页。每一步都有源码位置和一个动手任务。</p>
      <div className="actions">
        <Link className="primary" href={"/blog/" + lessons[0].slug}>开始第一篇 →</Link>
        <Link href="/blog">查看全部练习</Link>
      </div>
      <section aria-label="学习记录">
        <Progress />
      </section>
    </>
  );
}
