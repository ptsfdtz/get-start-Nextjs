import Link from "next/link";
import { lessons } from "../lessons";
import Progress from "../Progress";

export const metadata = { title: "练习" };

export default function Blog() {
  return (
    <>
      <p className="eyebrow">02 / 练习</p>
      <h1>先读，再动手。</h1>
      <Progress />
      <ol>
        {lessons.map((item, i) => <li key={item.slug}>
          <Link href={"/blog/" + item.slug} className="row">
            <span className="number">{String(i + 1).padStart(2, "0")}</span>
            <span><strong>{item.title}</strong><small>{item.lead}</small></span>
            <span>{item.minutes} 分钟 ↗</span>
          </Link>
        </li>)}
      </ol>
    </>
  );
}
