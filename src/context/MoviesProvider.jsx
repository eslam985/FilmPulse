import { useCallback, useEffect, useMemo, useState } from "react";

import useDebounce from "@hooks/useDebounce";
import instance from "@/api/tmdbApi";
import MoviesContext from "./MoviesContext";

const MoviesProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 800);
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [totalMovies, setTotalMovies] = useState(0);

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
    setPage(1);
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchQuery("");
    setPage(1);
  }, []);

  const onPageChange = useCallback((pageNum) => {
    setPage(pageNum);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      setErrorMsg(null);
      const targetParam = debouncedQuery.trim()
        ? { query: debouncedQuery.trim(), page }
        : { page };

      const targetUrl = debouncedQuery.trim()
        ? "/search/movie"
        : "/trending/movie/week";
      try {
        const res = await instance.get(targetUrl, {
          params: targetParam,
          signal: controller.signal,
        });

        const { total_pages, total_results, results } = res.data;
        if (res.status !== 200) return;
        setTotalPages(Math.min(total_pages, 500));
        setTotalMovies(total_results);
        setMovies(results);
      } catch (err) {
        if (err.code === "ERR_CANCELED" || err.name === "CanceledError") return;

        const status = err.response?.status;
        let msg = "حدث خطأ غير متوقع أثناء جلب البيانات";

        if (status === 404) msg = "لم يتم العثور على المحتوى المطلوب";

        if (status === 403 || status === 429) msg = "429 Too Many Requests";

        if (err.code === "ECONNABORTED" || err.name === "ETIMEDOUT")
          msg = "Request timed out. Please try again.";

        setErrorMsg(msg);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();
    return () => controller.abort();
  }, [debouncedQuery, page]);

  const contextValue = useMemo(
    () => ({
      searchQuery,
      debouncedQuery,
      isLoading,
      errorMsg,
      totalMovies,
      movies,
      totalPages,
      page,
      handleSearchChange,
      handleClearSearch,
      onPageChange,
    }),
    [
      searchQuery,
      debouncedQuery,
      isLoading,
      errorMsg,
      totalMovies,
      movies,
      totalPages,
      page,
      handleClearSearch,
      handleSearchChange,
      onPageChange,
    ],
  );
  return (
    <MoviesContext.Provider value={contextValue}>
      {children}
    </MoviesContext.Provider>
  );
};

export default MoviesProvider;
