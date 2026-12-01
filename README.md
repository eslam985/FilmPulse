# 🎬 FilmPulse

A modern, responsive movie discovery web application built with **React 19**, **Vite**, **Tailwind CSS v4**, **Axios**, and **React Router v7**, powered by the **TMDB (The Movie Database) REST API**.

## ✨ Key Features

- **Real-Time Debounced Search:** Instant movie lookup using a custom `useDebounce` hook (500ms delay) to prevent excessive network requests while typing.
- **Weekly Trending Movies:** Automatically fetches and displays the top trending movies of the week on initial load.
- **Persistent State Across Routes:** Implements a dedicated `MoviesProvider` and `WatchlistProvider` (Context API + Custom Hooks) so search results, pagination state, and watchlist items persist seamlessly when navigating between pages.
- **Dynamic Pagination:** Smooth navigation across up to 500 pages of results with automatic page reset on new search queries.
- **Detailed Movie View:** Dedicated `/movie/:movie_id` route displaying high-resolution backdrops, posters, taglines, runtime, release date, genres, and overview.
- **Watchlist Management:** Add or remove movies from a personal watchlist synchronized automatically with `localStorage`.
- **Performance & Network Resilience:**
  - Memoized `MovieCard` components using `React.memo` to prevent unnecessary re-renders during live search input.
  - Request cancellation via `AbortController` to eliminate race conditions.
  - Granular error handling for timeouts, `404 Not Found`, and rate limits (`403` / `429`).

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite
- **Routing:** React Router v7
- **Styling:** Tailwind CSS v4, Lucide React Icons
- **HTTP Client:** Axios (Custom instance with Bearer Token authentication)
- **API:** TMDB REST API v3

## 📂 Project Architecture

```text
src/
├── api/
│   └── tmdbApi.js               # Configured Axios instance with Bearer Auth
├── components/
│   ├── errors/
│   │   ├── Card404.jsx          # 404 UI card
│   │   └── ErrorState.jsx       # Reusable error display component
│   ├── EmptyWatchlist.jsx       # Empty watchlist placeholder
│   ├── LoadingState.jsx         # Loading spinner state
│   ├── MovieCard.jsx            # Memoized movie card component
│   ├── MovieCardDetails.jsx     # Full movie details layout
│   ├── Navbar.jsx               # Sticky navigation bar with live watchlist counter
│   ├── Pagination.jsx           # Pagination controls
│   └── SearchBar.jsx            # Controlled live search input
├── context/
│   ├── MoviesContext.js         # Movies & search state context
│   ├── MoviesProvider.jsx       # Movies state & data fetching provider
│   ├── WatchlistContext.js      # Watchlist state context
│   └── WatchlistProvider.jsx    # Watchlist logic & localStorage sync
├── hooks/
│   ├── useDebounce.js           # Custom debounce hook
│   ├── useMovies.js             # Custom hook for MoviesContext
│   └── useWatchlist.js          # Custom hook for WatchlistContext
├── pages/
│   ├── errors/
│   │   └── NotFoundPage.jsx     # 404 fallback page
│   ├── HomePage.jsx             # Trending & search results page
│   ├── MovieDetails.jsx         # Movie details page
│   └── WatchlistPage.jsx        # Saved watchlist page
├── utils/
│   └── localStorageUtils.js     # Safe JSON localStorage helpers
├── App.jsx
└── main.jsx
```

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/eslam985/FilmPulse
cd FilmPulse
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add your TMDB API Read Access Token:
```env
VITE_TMDB_TOKEN=your_tmdb_bearer_token_here
```

### 4. Start the development server
```bash
npm run dev
```

## ☁️ Deployment (Cloudflare Pages / Workers)

1. Push your repository to GitHub (ensure `.env` is listed in `.gitignore`).
2. Connect your repository to **Cloudflare Pages**.
3. Set build command to `npm run build` and output directory to `dist`.
4. Add `VITE_TMDB_TOKEN` under **Settings > Environment Variables** in your Cloudflare project dashboard.
5. Deploy!

---

Built by [Eslam Sayed](https://github.com/eslam985)
