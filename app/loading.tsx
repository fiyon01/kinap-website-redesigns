export default function Loading() {
  return (
    <main aria-label="Loading page" className="min-h-screen bg-white">
      <div className="h-1 w-full overflow-hidden bg-[#f4e5e6]">
        <div className="h-full w-1/3 animate-pulse bg-[#e31e2b]" />
      </div>
      <div className="mx-auto max-w-6xl animate-pulse px-5 py-16">
        <div className="h-3 w-28 bg-[#eeeae6]" />
        <div className="mt-8 h-12 max-w-xl bg-[#eeeae6]" />
        <div className="mt-4 h-4 max-w-md bg-[#f3f1ef]" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0,1,2,3,4,5].map((item) => <div key={item} className="h-52 border border-[#eeeae6] p-6"><div className="h-10 w-10 bg-[#f3f1ef]"/><div className="mt-8 h-4 w-2/3 bg-[#eeeae6]"/><div className="mt-4 h-3 w-full bg-[#f3f1ef]"/><div className="mt-2 h-3 w-4/5 bg-[#f3f1ef]"/></div>)}
        </div>
      </div>
    </main>
  );
}
