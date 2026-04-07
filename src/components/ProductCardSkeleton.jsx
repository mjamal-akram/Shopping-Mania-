export default function ProductCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/90">
      <div className="h-56 bg-zinc-800" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 rounded bg-zinc-700" />
        <div className="h-3 w-1/2 rounded bg-zinc-700" />
        <div className="h-9 rounded-full bg-zinc-700" />
      </div>
    </div>
  );
}

