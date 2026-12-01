import { Film, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import useWatchlist from "../hooks/useWatchlist";
import Theme from "./Theme";

export default function Navbar() {
  const { watchlistCount } = useWatchlist();

  return (
    <nav className="bg-main/10 border-primary/20 sticky top-0 z-50 border-b px-2 py-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="border-primary/20 bg-primary/10 group-hover:bg-primary/20 rounded-xl border p-2 transition-colors">
            <Film className="text-primary h-6 w-6" />
          </div>
          <span className="text-content text-xl font-bold tracking-tight">
            Film<span className="text-primary">Pulse</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Theme />
          <Link to="/watchlist" className="btn-primary flex items-center gap-2">
            <Bookmark className="text-primary h-4 w-4" />
            <span>قائمتي</span>
            <span className="bg-primary/20 text-primary rounded-full px-2 py-0.5 text-xs">
              {watchlistCount}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
