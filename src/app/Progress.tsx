"use client";

import { useEffect, useState } from "react";
import { lessons } from "./lessons";

const key = "get-start-nextjs:completed";

export default function Progress({ slug }: { slug?: string }) {
  const [items, setItems] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    function load() {
      try {
        const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
        setItems(lessons.filter((lesson) => Array.isArray(saved) && saved.includes(lesson.slug)).map((l) => l.slug));
      } catch {
        setItems([]);
        setTemporary(true);
      }
      setReady(true);
    }
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  function toggle(value: string) {
    const next = items.includes(value) ? items.filter((s) => s !== value) : [...items, value];
    setItems(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }

  return (
    <div className="progress">
      <span aria-live="polite">{ready ? `已完成 ${items.length} / ${lessons.length}` : "正在读取进度"}</span>
      <progress max={lessons.length} value={items.length} aria-label="学习进度" />
      {slug && <button type="button" disabled={!ready} aria-pressed={items.includes(slug)} onClick={() => toggle(slug)}>
        {items.includes(slug) ? "撤销完成" : "标记完成"}
      </button>}
      {temporary && <small>暂时无法保存到浏览器，离开页面后进度可能丢失。</small>}
    </div>
  );
}
