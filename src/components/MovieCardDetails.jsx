import pathImg from "@utils/imageUtils";
import { Bookmark, Calendar, Clock, Star } from "lucide-react";
import useWatchlist from "../hooks/useWatchlist";
const MovieCardDetails = ({ movie }) => {
  const { toggleWatchlist, isInWatchlist } = useWatchlist();

  return (
    <div className="border-primary/20 bg-card overflow-hidden rounded-3xl border shadow-2xl">
      {/* صورة الخلفية العريضة (Backdrop) */}
      <div className="bg-primary/10 relative h-64 sm:h-80 md:h-96">
        {movie.backdrop_path && (
          <img
            src={pathImg("w1280") + movie.backdrop_path}
            alt={movie.title}
            className="h-full w-full object-cover opacity-40"
          />
        )}
        <div className="from-primary/10 via-primary/5 border-primary/20 absolute inset-0 border-b bg-linear-to-t to-transparent" />
      </div>

      {/* المحتوى الرئيسي */}
      <div className="relative -mt-32 flex flex-col gap-8 px-6 pb-10 sm:-mt-40 sm:px-10 md:flex-row-reverse">
        {/* البوستر */}
        {movie.poster_path && (
          <img
            src={pathImg() + movie.poster_path}
            alt={movie.title}
            className="border-primary/30 mx-auto aspect-2/3 w-48 shrink-0 rounded-2xl border object-cover shadow-2xl sm:w-56 md:mx-0"
          />
        )}

        {/* المعلومات */}
        <div className="flex-1 pt-2 text-center md:pt-16 md:text-start">
          <h1
            className="mb-2 text-2xl font-extrabold text-white sm:text-4xl"
            dir="auto"
          >
            {movie.title}
          </h1>
          <p className="text-primary mb-4 text-sm italic" dir="auto">
            {movie.tagline}
          </p>

          {/* شارات التقييم والسنة والمدة */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm md:justify-start">
            <span className="bg-main flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-semibold text-amber-400">
              <Star className="h-4 w-4 fill-amber-400" />
              {movie.vote_average?.toFixed(1)}
            </span>
            <span className="bg-main text-content/80 flex items-center gap-1.5 rounded-xl px-3 py-1.5">
              <Calendar className="text-content h-4 w-4" />
              {movie.release_date}
            </span>
            <span className="bg-main text-content/80 flex items-center gap-1.5 rounded-xl px-3 py-1.5">
              <Clock className="text-content h-4 w-4" />
              {movie.runtime} دقيقة
            </span>
          </div>

          {/* التصنيفات (Genres) */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            {movie.genres.map((genre) => (
              <div key={genre.id}>
                <span className="text-primary bg-main rounded-full px-3 py-2">
                  {genre.name}
                </span>
              </div>
            ))}
          </div>

          {/* القصة */}
          <h3 className="text-content mb-2 text-base font-bold">القصة</h3>
          <p
            className="text-content/80 mb-8 max-w-3xl text-sm leading-relaxed"
            dir="auto"
          >
            {movie.overview || "لا يتوفر وصف لهذا الفيلم."}
          </p>

          {/* زر إضافة لقائمتي */}
          <button
            onClick={() => toggleWatchlist(movie)}
            type="button"
            className={`inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 ${
              isInWatchlist(movie.id)
                ? "border-primary/30 bg-primary/15 text-primary hover:bg-primary/25 border"
                : "bg-primary shadow-primary/20 hover:bg-primary text-white shadow-lg"
            }`}
          >
            <Bookmark
              className={`h-5 w-5 transition-transform duration-200 ${
                isInWatchlist(movie.id)
                  ? "fill-primary text-primary scale-110"
                  : ""
              }`}
            />
            <span>
              {isInWatchlist(movie.id)
                ? "محفوظ في قائمة المشاهدة"
                : "إضافة إلى قائمة المشاهدة"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCardDetails;
