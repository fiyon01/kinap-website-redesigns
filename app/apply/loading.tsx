export default function ApplicationLoading() {
  return (
    <main aria-label="Loading application form" className="min-h-screen bg-[#f7f6f4]">
      <div className="h-1.5 w-full overflow-hidden bg-[#f5dfe1]"><div className="h-full w-1/3 animate-pulse bg-[#e31e2b]"/></div>
      <div className="border-b border-black/5 bg-white px-5 py-5"><div className="mx-auto flex max-w-7xl items-center justify-between"><div className="h-10 w-48 animate-pulse bg-[#eeeae6]"/><div className="hidden h-8 w-44 animate-pulse bg-[#f3f1ef] sm:block"/></div></div>
      <div className="bg-[#171717] px-5 py-12"><div className="mx-auto max-w-7xl"><div className="h-3 w-32 animate-pulse bg-white/15"/><div className="mt-6 h-12 max-w-xl animate-pulse bg-white/10"/><div className="mt-4 h-4 max-w-md animate-pulse bg-white/10"/></div></div>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8"><div className="h-56 animate-pulse rounded-2xl border border-[#ece9e5] bg-white"/><div className="min-h-[520px] animate-pulse rounded-2xl border border-[#ece9e5] bg-white"><div className="border-b border-[#f0eeeb] p-7"><div className="h-3 w-20 bg-[#eeeae6]"/><div className="mt-4 h-8 w-56 bg-[#eeeae6]"/></div><div className="grid gap-5 p-7 sm:grid-cols-2"><div className="h-16 bg-[#f3f1ef]"/><div className="h-16 bg-[#f3f1ef]"/><div className="h-16 bg-[#f3f1ef]"/><div className="h-16 bg-[#f3f1ef]"/><div className="h-16 bg-[#f3f1ef]"/><div className="h-16 bg-[#f3f1ef]"/></div></div></div>
    </main>
  );
}
