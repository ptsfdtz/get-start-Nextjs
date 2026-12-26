# 下一页 · Next.js 入门

用同一个项目演示首页、共享布局、动态文章页和本地学习进度。文章来自 `src/app/lessons.ts`。联络页只链接 GitHub 项目和作者资料，无表单服务。

## 运行

使用 Node.js 22 及以上版本。运行 `npm ci` 和 `npm run dev`，访问 http://localhost:3000 。生产检查可运行 `npm run lint`、`npm run build` 和 `npm start`。

## 自测

1. 从首页打开第一篇，在文末操作「标记完成」后刷新，检查练习列表已有进度。
2. 用「下一篇」依次打开文章。访问 `/blog/not-found-test`，检查缺页提示和返回入口。
3. 依次打开关于和联系页，检查头部导航和键盘焦点。禁止本地存储后，应仍能浏览和临时操作练习。

## 静态预览

在 `/get-start-Nextjs/` 子目录托管静态网页时，构建前将 `STATIC_PREVIEW` 环境变量设为 `1`，把生成的 `out/` 内容放到该子目录。使用 `npm start` 时请保持该变量未设置并重新构建。

## 本地字体

项目使用仓库内置的 Geist 和 Geist Mono 1.200，无需从网络加载字体。许可正文见 [OFL.txt](src/app/fonts/OFL.txt)，来源为 [Vercel 的 1.2.0 版本](https://github.com/vercel/geist-font/blob/1.2.0/LICENSE.txt)。
