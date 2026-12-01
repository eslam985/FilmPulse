import { useParams, Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import instance from "@/api/tmdbApi";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/errors/ErrorState";
import MovieCardDetails from "../components/MovieCardDetails";

export default function MovieDetails() {
  const { movie_id } = useParams();
  const [movie, setMovie] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (!movie_id) return;
    const controller = new AbortController();

    const fetchMovieById = async () => {
      setIsLoading(true);
      setErrorMsg(null);

      try {
        const res = await instance.get(`/movie/${movie_id}`, {
          signal: controller.signal,
        });

        // console.log("res.data is", res.data);
        if (res.status !== 200) return;
        setMovie(res.data);
      } catch (err) {
        if (err.code === "ERR_CANCELED" || err.name === "CanceledError") return;

        const status = err.response?.status;
        let msg = "حدث خطأ غير متوقع أثناء جلب البيانات";

        err.code === "ECONNABORTED" || err.name === "ETIMEDOUT"
          ? (msg = "Request timed out. Please try again.")
          : msg;

        status === 404 ? (msg = "لم يتم العثور على المحتوى المطلوب") : msg;
        status === 403 || status === 429
          ? (msg = "429 Too Many Requests")
          : msg;

        setErrorMsg(msg);
        console.error(err);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchMovieById();
    return () => controller.abort();
  }, [movie_id, setErrorMsg, setIsLoading]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* زر العودة */}
      <Link
        to="/"
        className="text-content/80 md:hover:text-content mb-6 inline-flex items-center gap-2 text-sm transition-colors"
      >
        <ArrowRight className="h-4 w-4" />
        <span>العودة للرئيسية</span>
      </Link>

      {/* حالة التحميل */}
      {isLoading && <LoadingState msg=" جاري تحميل تفاصيل الفيلم..." />}

      {/* حالة الخطأ */}
      {errorMsg && <ErrorState errorMsg={errorMsg} />}

      {/* تفاصيل الفيلم */}
      {!isLoading && !errorMsg && movie && <MovieCardDetails movie={movie} />}
    </main>
  );
}
