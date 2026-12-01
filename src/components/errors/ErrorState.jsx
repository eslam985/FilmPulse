import { AlertCircle } from "lucide-react";

const ErrorState = ({ errorMsg }) => {
  return (
    <div className="border-primary/20 bg-primary/10 mx-auto my-12 max-w-md rounded-2xl border p-6 text-center">
      <AlertCircle className="text-primary mx-auto mb-3 h-10 w-10" />
      <p className="text-primary/50 text-sm">{errorMsg}</p>
    </div>
  );
};

export default ErrorState;
