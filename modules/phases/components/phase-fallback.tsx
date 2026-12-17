export function PhaseFallback() {
  return (
    <div className="container-page pt-36 pb-20">
      <div className="glass h-44 animate-pulse rounded-3xl" />
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass h-28 animate-pulse rounded-2xl" />
        <div className="glass h-28 animate-pulse rounded-2xl" />
        <div className="glass h-28 animate-pulse rounded-2xl" />
      </div>
    </div>
  );
}
