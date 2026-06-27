/**
 * Animated skeleton card — shown while tasks are loading.
 */
function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700 animate-pulse">
      <div className="flex justify-between mb-3">
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
        <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
      </div>
      <div className="h-3 bg-slate-100 dark:bg-slate-700/60 rounded w-full mb-2" />
      <div className="h-3 bg-slate-100 dark:bg-slate-700/60 rounded w-4/5 mb-5" />
      <div className="flex justify-between items-center">
        <div className="h-3 bg-slate-100 dark:bg-slate-700/60 rounded w-24" />
        <div className="flex gap-2">
          <div className="h-7 w-7 bg-slate-100 dark:bg-slate-700/60 rounded-lg" />
          <div className="h-7 w-7 bg-slate-100 dark:bg-slate-700/60 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

/**
 * Renders a grid of skeleton cards.
 *
 * @param {{ count?: number }} props
 */
export default function Loader({ count = 6 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </>
  );
}
