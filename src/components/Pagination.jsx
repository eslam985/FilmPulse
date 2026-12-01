import { ChevronRight, ChevronLeft } from "lucide-react";
import useMovies from "../hooks/useMovies";

export default function Pagination() {
  const { page, totalPages, onPageChange } = useMovies();

  return (
    <div className="mt-12 mb-8 flex items-center justify-center gap-4">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="btn-primary flex items-center"
      >
        <ChevronRight className="h-4 w-4" />
        <span>السابق</span>
      </button>

      <div className="btn-primary cursor-auto">
        صفحة <span className="text-primary font-bold">{page}</span> من{" "}
        <span className="font-bold text-slate-400">{totalPages}</span>
      </div>

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="btn-primary flex items-center"
      >
        <span>التالي</span>
        <ChevronLeft className="h-4 w-4" />
      </button>
    </div>
  );
}
