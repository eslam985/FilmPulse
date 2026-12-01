import { Search, X } from "lucide-react";
import useMovies from "../hooks/useMovies";
export default function SearchBar() {
  const { searchQuery, handleSearchChange, handleClearSearch } = useMovies();
  return (
    <div className="relative mx-auto mb-10 max-w-2xl">
      <div className="border-primary/20 bg-card focus-within:border-primary focus-within:ring-primary/20 relative flex items-center rounded-2xl border shadow-xl transition-all focus-within:ring-2">
        <Search className="mr-4 ml-4 h-5 w-5 shrink-0 text-slate-400" />

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="ابحث عن فيلم أو مسلسل فوراً (مثال: Inception, Dune)..."
          className="text-content w-full bg-transparent py-4 text-base placeholder-slate-500 focus:outline-none"
          dir="auto"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={handleClearSearch}
            className="mr-2 ml-2 cursor-pointer p-2 text-slate-400 transition-colors hover:text-white"
            title="مسح البحث"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}
