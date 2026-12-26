import Link from "next/link";
import { notFound } from "next/navigation";
import { lessons } from "../../lessons";
import Progress from "../../Progress";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ slug }));
}

async function getLesson(params: Props["params"]) {
  const { slug } = await params;
  const current = lessons.findIndex((item) => item.slug === slug);
  if (current < 0) notFound();
  return { lesson: lessons[current], next: lessons[current + 1] };
}

export async function generateMetadata({ params }: Props) {
  const { lesson } = await getLesson(params);
  return { title: lesson.title, description: lesson.lead };
}

export default async function Article({ params }: Props) {
  const { lesson, next } = await getLesson(params);
  return (
    <article>
      <p className="eyebrow">{lesson.topic} · {lesson.minutes} 分钟</p>
      <h1>{lesson.title}</h1>
      <p>{lesson.explanation}</p>
      <figure>
        <figcaption>{lesson.file}</figcaption>
        <pre tabIndex={0}><code>{lesson.example}</code></pre>
      </figure>
      <h2>动手试试</h2>
      <p>{lesson.exercise}</p>
      <Progress slug={lesson.slug} />
      <div className="actions">
        <Link href="/blog">← 练习列表</Link>
        {next ? <Link href={"/blog/" + next.slug}>下一篇 · {next.title} →</Link> : <Link href="/">回到首页 →</Link>}
      </div>
    </article>
  );
}
