import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="section-kicker">404</p>
      <h1 className="section-title">路线走岔了</h1>
      <p className="mt-4 text-stoneInk/65">这个页面暂时不存在，可以回到图鉴继续浏览。</p>
      <Link to="/mountains" className="btn-primary mt-8 inline-flex">
        返回山岳图鉴
      </Link>
    </div>
  );
}
