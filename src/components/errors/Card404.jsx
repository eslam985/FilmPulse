import { NavLink } from "react-router";

const Card404 = () => {
  return (
    <div className="bg-main flex min-h-screen items-center justify-center p-3 md:p-6">
      <div className="border-primary/20 bg-card shadow-primary/5 w-full max-w-md transform rounded-2xl border p-8 text-center shadow-xl transition-all">
        <span className="mb-4 block animate-pulse text-7xl font-black tracking-tight text-amber-500 md:text-8xl">
          404
        </span>

        <h1 className="text-primary mb-3 text-2xl font-bold capitalize md:text-3xl">
          Not Found
        </h1>

        <p className="text-content/60 mb-8 text-sm leading-relaxed md:text-base">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <NavLink to="/" className="btn-primary">
          Back to Home
        </NavLink>
      </div>
    </div>
  );
};

export default Card404;
