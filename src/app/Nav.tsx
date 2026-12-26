"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const path = usePathname();
  return (
    <nav aria-label="主导航">
      {[["/", "首页"], ["/blog", "练习"], ["/about", "关于"], ["/contact", "联系"]].map(([href, label]) => (
        <Link href={href} key={href} aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
