export const metadata = { title: "联系" };

export default function Contact() {
  return (
    <>
      <p className="eyebrow">04 / 联系</p>
      <h1>遇到问题了？</h1>
      <p>反馈时附上练习标题、复现步骤、期待结果和实际结果。请先从日志中移除私人信息。</p>
      <div className="actions">
        <a className="primary" href="https://github.com/ptsfdtz/get-start-Nextjs/issues">查看项目问题 ↗</a>
        <a href="https://github.com/ptsfdtz">作者主页 ↗</a>
      </div>
    </>
  );
}
