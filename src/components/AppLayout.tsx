import { Compass, Map, Mountain, Search } from "lucide-react";
import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

const navItems = [
  { to: "/", label: "首页", icon: Mountain },
  { to: "/map", label: "地图", icon: Map },
  { to: "/mountains", label: "山岳图鉴", icon: Search },
];

export function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-rice text-stoneInk">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-rice/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-white">
              <Compass size={20} />
            </span>
            <span>
              <span className="block text-base font-semibold">中国名山徒步地图</span>
              <span className="block text-xs text-stoneInk/60">山野中国 · 山岳图鉴</span>
            </span>
          </NavLink>

          <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white/70 p-1 shadow-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 rounded-full px-3 py-2 text-sm text-stoneInk/70 transition hover:text-stoneInk",
                    isActive && "bg-forest-900 text-white hover:text-white"
                  )
                }
              >
                <item.icon size={16} />
                <span className="hidden sm:inline">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-black/10 bg-forest-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1.3fr_0.7fr] lg:px-8">
          <div>
            <p className="font-serif text-2xl">把路线攻略和山岳人文放在同一张地图里。</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
              当前版本以本地 JSON 维护数据，后续可平滑迁移到数据库、CMS 或后端 API。
            </p>
          </div>
          <div className="text-sm leading-7 text-white/70 md:text-right">
            <p>适合个人主页、旅行笔记与户外资料库。</p>
            <p>数据仅作项目样例，出行前请核验景区公告、天气和安全信息。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
