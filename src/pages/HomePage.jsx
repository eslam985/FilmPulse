import useMovies from "../hooks/useMovies";
import useWatchlist from "../hooks/useWatchlist"; // 1. استدعاء الهوك هنا مرة واحدة

import { Film, Flame } from "lucide-react";

import LoadingState from "@components/LoadingState";
import MovieCard from "@components/MovieCard";
import Pagination from "@components/Pagination";
import SearchBar from "@components/SearchBar";
import ErrorState from "@components/errors/ErrorState";

export default function HomePage() {
  const { debouncedQuery, isLoading, errorMsg, totalMovies, movies } =
    useMovies();
  
  // 2. جلب دوال المفضلة في الأب
  const { toggleWatchlist, isInWatchlist } = useWatchlist();

  return (
    <main className="bg-main mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* قسم الترحيب وشريط البحث */}
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <h1 className="text-primary mb-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          اكتشف عالم السينما والأفلام
        </h1>
        <p className="text-content/50 text-sm sm:text-base">
          ابحث فوراً عن أي فيلم أو تصفح الأعمال الأكثر رواجاً هذا الأسبوع
        </p>
      </div>

      <SearchBar />

      {/* عنوان القسم الديناميكي */}
      <div
        dir="rtl"
        className="mb-6 flex flex-wrap items-center justify-between gap-4"
      >
        <h2 className="flex items-center gap-2.5 text-xl font-bold text-white sm:text-2xl">
          <Flame className="text-primary h-6 w-6 shrink-0" />
          <span className="text-content/80">
            {debouncedQuery.trim() ? (
              <>
                نتائج البحث عن:{" "}
                <span className="text-primary">"{debouncedQuery.trim()}"</span>
              </>
            ) : (
              "الأفلام الرائجة هذا الأسبوع"
            )}
          </span>
        </h2>

        {/* شارة إجمالي النتائج */}
        {!isLoading && totalMovies > 0 && (
          <div className="border-primary/20 bg-card flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-sm">
            <span className="text-primary font-bold">
              {totalMovies.toLocaleString()}
            </span>
            <span className="text-content">فيلم متاح</span>
          </div>
        )}
      </div>

      {/* 1. حالة التحميل */}
      {isLoading && <LoadingState msg="جاري تحميل الأفلام..." />}

      {/* 2. حالة الخطأ */}
      {!isLoading && errorMsg && <ErrorState errorMsg={errorMsg} />}

      {/* 3. حالة عدم وجود نتائج */}
      {!isLoading && !errorMsg && movies?.length === 0 && (
        <div className="py-20 text-center text-slate-400">
          <Film className="mx-auto mb-3 h-12 w-12 text-slate-600" />
          <p className="text-lg font-medium text-slate-300">
            لم نجد أي أفلام تطابق بحثك
          </p>
          <p className="mt-1 text-sm text-slate-500">
            جرب البحث بكلمات مختلفة أو تأكد من كتابة الاسم بشكل صحيح
          </p>
        </div>
      )}

      {/* 4. شبكة عرض الأفلام */}
      {!isLoading && !errorMsg && movies?.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavorite={isInWatchlist(movie.id)}
                onToggle={toggleWatchlist}
              />
            ))}
          </div>

          <Pagination />
        </>
      )}
    </main>
  );
}
