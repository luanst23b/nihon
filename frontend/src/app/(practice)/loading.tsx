export default function PracticeLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-4xl space-y-5 animate-pulse">
      <div className="h-8 w-64 rounded-md bg-[#ebe6da]" />
      <div className="h-12 rounded-lg bg-[#f4f1e8]" />
      <div className="h-72 rounded-lg border border-[#e2dcd0] bg-white" />
    </div>
  );
}

