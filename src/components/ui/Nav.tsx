import { Link } from "@tanstack/react-router";
import { LayoutGrid, Plus, Layers, Search } from "lucide-react";
import { openPalette } from "./CommandPalette";

const LINKS = [
  { to: "/", label: "Feed", icon: LayoutGrid },
  { to: "/report", label: "Report", icon: Plus },
  { to: "/swipe", label: "Swipe", icon: Layers },
] as const;

const iconBtn = "grid size-11 place-items-center rounded-full transition-transform duration-300 ease-elastic hover:scale-105 active:scale-95";

export function Nav() {
  return (
    <>
      <nav aria-label="Main" className="fixed right-6 top-6 z-40 hidden items-center gap-2 md:flex">
        <Link to="/" className="mr-3 rounded-full bg-black px-4 py-2 text-sm font-bold tracking-tight text-white">FOUND.</Link>
        <button onClick={openPalette} aria-label="Search items" className={`${iconBtn} glass h-11 w-auto gap-2 px-4 text-sm text-white`}>
          <Search className="size-4" /> <span className="text-[10px] uppercase tracking-widest opacity-70">⌘K</span>
        </button>
        {LINKS.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} aria-label={label} title={label} className={`${iconBtn} glass text-white`} activeProps={{ className: "!bg-cyber !text-black" }} activeOptions={{ exact: true }}>
            <Icon className="size-5" />
          </Link>
        ))}
      </nav>
      <nav aria-label="Main mobile" className="fixed inset-x-0 bottom-5 z-40 flex justify-center md:hidden">
        <div className="glass flex items-center gap-1 rounded-full bg-void/60 p-1.5">
          {LINKS.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} aria-label={label} className={`${iconBtn} size-12 text-white`} activeProps={{ className: "bg-cyber !text-black" }} activeOptions={{ exact: true }}>
              <Icon className="size-5" />
            </Link>
          ))}
          <button onClick={openPalette} aria-label="Search items" className={`${iconBtn} size-12 text-white`}><Search className="size-5" /></button>
        </div>
      </nav>
    </>
  );
}
