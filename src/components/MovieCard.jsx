import pathImg from "@utils/imageUtils";
import { Bookmark, Calendar, Star } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router-dom";
import useWatchlist from "../hooks/useWatchlist";

const MovieCard = memo(({ movie }) => {
  const { toggleWatchlist, isInWatchlist } = useWatchlist();
  return (
    <div className="group border-primary/20 bg-card md:hover:border-primary/80 flex flex-col overflow-hidden rounded-2xl border transition-transform duration-300 md:hover:-translate-y-1">
      {/* صورة البوستر */}
      <Link
        to={`/movie/${movie.id}`}
        className="bg-card relative aspect-4/3 overflow-hidden"
      >
        {movie.backdrop_path && (
          <img
            src={`${pathImg()}${movie.backdrop_path}`}
            alt={movie.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transform-gpu transition-transform duration-500 md:group-hover:scale-105"
          />
        )}

        {/* شارة التقييم بدون backdrop-blur لتسريع الموبايل */}
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/95 px-2.5 py-1 text-xs font-semibold text-amber-400">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{movie.vote_average?.toFixed(1)}</span>
        </div>
      </Link>

      {/* تفاصيل البطاقة */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <Link to={`/movie/${movie.id}`}>
            <h3
              className="text-content/80 md:group-hover:text-primary mb-1.5 line-clamp-1 font-bold transition-colors"
              dir="auto"
            >
              {movie.title}
            </h3>
          </Link>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              <span>{movie.release_date}</span>
            </span>

            <button
              onClick={() => toggleWatchlist(movie)}
              type="button"
              className={`bg-main md:hover:bg-primary/20 md:hover:text-primary cursor-pointer rounded-lg p-1.5 transition-colors ${
                isInWatchlist ? "text-primary" : "text-slate-400"
              }`}
              title="إضافة لقائمتي"
            >
              <Bookmark className={`h-4 w-4 ${isInWatchlist ? "fill-primary" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default MovieCard;
