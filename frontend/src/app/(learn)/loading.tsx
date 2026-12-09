export default function LearnLoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-72 rounded-xl bg-[#e6e4db]" />
      <div className="h-28 rounded-3xl bg-[#e9f0e7]/80" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-36 rounded-2xl border border-[#e6e4db] bg-white p-4" />
        ))}
      </div>
    </div>
  );
}

