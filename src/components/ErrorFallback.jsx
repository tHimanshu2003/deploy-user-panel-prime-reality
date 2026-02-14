const ErrorFallback = ({ message, onRetry }) => (
  <div className="mx-auto mt-16 flex w-full max-w-xl flex-col items-center gap-4 rounded-3xl border border-amber-100 bg-white/80 p-8 text-center shadow-xl shadow-amber-100/70">
    <p className="text-sm uppercase tracking-[0.3em] text-amber-700">
      Content Unavailable
    </p>
    <h2 className="font-display text-2xl text-slate-900">
      We could not load this page
    </h2>
    <p className="text-sm text-slate-600">{message}</p>
    <button
      type="button"
      onClick={onRetry}
      className="rounded-full border border-amber-700 px-6 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-800 transition hover:-translate-y-0.5 hover:bg-amber-700 hover:text-white"
    >
      Try Again
    </button>
  </div>
);

export default ErrorFallback;
