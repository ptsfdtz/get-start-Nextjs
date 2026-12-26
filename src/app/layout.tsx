import type { Metadata } from "next";
import localFont from "next/font/local";
import Nav from "./Nav";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: { default: "下一页 · Next.js 入门", template: "%s · 下一页" },
  description: "三个可以直接在本地改写的 Next.js 路由练习。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header><span className="brand">下一页 <b>/</b></span><Nav /></header>
        <main>{children}</main>
        <footer>下一页 · Next.js 入门练习</footer>
      </body>
    </html>
  );
}
