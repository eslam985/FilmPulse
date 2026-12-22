import { Route, Routes } from "react-router";

import MoviesProvider from "./context/MoviesProvider";
import WatchlistProvider from "./context/WatchlistProvider";

import MainLayout from "./components/MainLayout";

import HomePage from "@pages/HomePage";
import MovieDetails from "@pages/MovieDetails";
import WatchlistPage from "@/pages/WatchlistPage";
import NotFoundPage from "@pages/errors/NotFoundPage";

function App() {
  return (
    <WatchlistProvider>
      <MoviesProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:movie_id" element={<MovieDetails />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MoviesProvider>
    </WatchlistProvider>
  );
}

export default App;
