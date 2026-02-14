const LoadingSpinner = () => (
  <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-slate-700">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-200 border-t-amber-700" />
    <p className="text-sm uppercase tracking-[0.25em]">Loading content</p>
  </div>
);

export default LoadingSpinner;
