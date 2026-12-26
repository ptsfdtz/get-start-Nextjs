import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <p className="eyebrow">404</p>
      <h1>这里没有这篇练习。</h1>
      <Link className="primary" href="/blog">返回练习列表 →</Link>
    </>
  );
}
