import { Film } from "lucide-react";
import { Link } from "react-router-dom";

const EmptyWatchlist = () => {
  return (
    <div className="py-24 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900">
        <Film className="h-8 w-8 text-slate-600" />
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-200">
        قائمة المشاهدة فارغة حالياً
      </h3>
      <p className="mx-auto mb-6 max-w-md text-sm text-slate-400">
        لم تقم بإضافة أي أفلام بعد. استكشف الأفلام الرائجة أو ابحث عن فيلمك
        المفضل وأضفه للقائمة!
      </p>
      <Link
        to="/"
        className="bg-primary hover:bg-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-colors"
      >
        استكشف الأفلام الآن
      </Link>
    </div>
  );
};

export default EmptyWatchlist;
