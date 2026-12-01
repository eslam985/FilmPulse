import MovieCard from "@components/MovieCard";
import { Bookmark, Trash2 } from "lucide-react";
import EmptyWatchlist from "../components/EmptyWatchlist";
import useWatchlist from "../hooks/useWatchlist";
export default function WatchlistPage() {
  const {
    clearWatchlist,
    watchlist,
    watchlistCount,
    toggleWatchlist,
    isInWatchlist,
  } = useWatchlist();

  return (
    <main className="bg-main mx-auto max-w-7xl flex-1 grow-2 flex-col px-2 py-8 sm:px-6 md:px-4 lg:px-8">
      {/* الهيدر */}
      <div className="border-primary/20 mb-8 flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row-reverse sm:items-center">
        <div>
          <h1 className="text-primary flex flex-row-reverse items-center gap-2 text-2xl font-extrabold sm:text-3xl">
            <Bookmark className="text-primary h-7 w-7" />
            <span>قائمة المشاهدة الخاصة بي</span>
          </h1>
          <p className="text-content/60 mt-1 text-end text-sm">
            الأفلام التي قمت بحفظها لمشاهدتها لاحقاً
          </p>
        </div>

        {watchlistCount > 0 && (
          <button
            type="button"
            onClick={clearWatchlist}
            className="border-primary/20 bg-primary/5 text-primary hover:bg-primary/20 inline-flex cursor-pointer items-center gap-2 self-start rounded-xl border px-4 py-2 text-sm font-medium transition-colors sm:self-auto"
          >
            <Trash2 className="h-4 w-4" />
            <span>مسح القائمة بالكامل</span>
          </button>
        )}
      </div>

      {/* حالة القائمة الفارغة */}
      {watchlistCount < 1 && <EmptyWatchlist />}

      {/* شبكة الأفلام المحفوظة */}
      {watchlistCount > 0 && (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {watchlist.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={isInWatchlist(movie.id)}
              onToggle={toggleWatchlist}
            />
          ))}
        </div>
      )}
    </main>
  );
}
