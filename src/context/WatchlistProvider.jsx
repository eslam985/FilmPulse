import { initLocalStorage, saveToStorage } from "@utils/localStorageUtils";
import { useEffect, useState } from "react";
import WatchlistContext from "./WatchlistContext";

const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState(() =>
    initLocalStorage("watchlist", []),
  );
  const watchlistCount = watchlist.length;

  useEffect(() => {
    saveToStorage("watchlist", watchlist);
  }, [watchlist]);

  const toggleWatchlist = (movie) => {
    const isExistMovie = watchlist.find(
      (m) => Number(m.id) === Number(movie.id),
    );

    if (!isExistMovie)
      setWatchlist((currentWatchlist) => [...currentWatchlist, movie]);
    else {
      setWatchlist((prev) =>
        prev.filter((m) => Number(m.id) !== Number(movie.id)),
      );
    }
  };

  const clearWatchlist = () => setWatchlist([]);

  const isInWatchlist = (movieId) => {
    if (!movieId) return false;

    const isMovieIdExist = watchlist.some(
      (movie) => Number(movie.id) === Number(movieId),
    );

    return isMovieIdExist;
  };

  return (
    <WatchlistContext.Provider
      value={{
        clearWatchlist,
        isInWatchlist,
        toggleWatchlist,
        watchlist,
        watchlistCount,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export default WatchlistProvider;
