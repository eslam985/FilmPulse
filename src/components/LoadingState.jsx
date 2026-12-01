import { Loader2 } from "lucide-react";

const LoadingState = ({ msg = "جاري تحميل البيانات" }) => {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-slate-400">
      <Loader2 className="text-primary mb-3 h-10 w-10 animate-spin" />
      <p className="animate-pulse text-sm">{msg}</p>
    </div>
  );
};

export default LoadingState;
