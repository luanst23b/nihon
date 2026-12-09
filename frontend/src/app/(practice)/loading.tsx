export default function PracticeLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-4xl space-y-5 animate-pulse">
      <div className="h-8 w-64 rounded-xl bg-[#e6e4db]" />
      <div className="h-12 rounded-2xl bg-[#f1efe8]" />
      <div className="h-72 rounded-3xl border border-[#e6e4db] bg-white" />
    </div>
  );
}

