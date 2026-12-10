export function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center" role="status" aria-live="polite">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700 dark:border-slate-700 dark:border-t-blue-400" />
      <p className="mt-4 text-base font-medium text-slate-700 dark:text-slate-300">{label}</p>
    </div>
  );
}

export function CareerGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="h-5 w-28 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-7 w-3/4 rounded-lg bg-slate-200 dark:bg-slate-800" />
          <div className="mt-3 h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-2 h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-6 flex gap-2">
            <div className="h-7 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-7 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
