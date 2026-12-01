import { initLocalStorage, saveToStorage } from "@utils/localStorageUtils";
import { useCallback, useEffect, useMemo, useState } from "react";
import WatchlistContext from "./WatchlistContext";

const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState(() =>
    initLocalStorage("watchlist", []),
  );
  const watchlistCount = watchlist.length;

  useEffect(() => {
    saveToStorage("watchlist", watchlist);
  }, [watchlist]);

  // 1. نستخدم prev داخل setWatchlist لنستغني عن watchlist الخارجي وتظل الدالة ثابتة للأبد
  const toggleWatchlist = useCallback((movie) => {
    setWatchlist((prev) => {
      const isExistMovie = prev.some(
        (m) => Number(m.id) === Number(movie.id),
      );

      if (!isExistMovie) {
        return [...prev, movie];
      }
      return prev.filter((m) => Number(m.id) !== Number(movie.id));
    });
  }, []);

  const clearWatchlist = useCallback(() => setWatchlist([]), []);

  const isInWatchlist = useCallback(
    (movieId) => {
      if (!movieId) return false;
      return watchlist.some((movie) => Number(movie.id) === Number(movieId));
    },
    [watchlist],
  );

  // 2. تثبيت كائن الـ value أيضاً لمنع إعادة رسم أي مكون يستخدم الـ Context بدون داعٍ
  const contextValue = useMemo(
    () => ({
      clearWatchlist,
      isInWatchlist,
      toggleWatchlist,
      watchlist,
      watchlistCount,
    }),
    [clearWatchlist, isInWatchlist, toggleWatchlist, watchlist, watchlistCount],
  );

  return (
    <WatchlistContext.Provider value={contextValue}>
      {children}
    </WatchlistContext.Provider>
  );
};

export default WatchlistProvider;
