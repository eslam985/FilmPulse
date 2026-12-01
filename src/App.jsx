import { Route, Routes } from "react-router";

import MoviesProvider from "./context/MoviesProvider";
import WatchlistProvider from "./context/WatchlistProvider";

import Navbar from "@components/Navbar";

import NotFoundPage from "@pages/errors/NotFoundPage";
import HomePage from "@pages/HomePage";
import MovieDetails from "@pages/MovieDetails";
import WatchlistPage from "./pages/WatchlistPage";

function App() {
  return (
    <WatchlistProvider>
      <MoviesProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:movie_id" element={<MovieDetails />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MoviesProvider>
    </WatchlistProvider>
  );
}

export default App;
