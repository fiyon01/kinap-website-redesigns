import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#171717] px-6 py-16 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#e31e2b]/30" />
      <div className="relative mx-auto w-full max-w-2xl text-center">
        <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#ef2634]">Kiambu National Polytechnic</p>
        <p className="mt-10 text-[clamp(6rem,22vw,12rem)] font-black leading-none tracking-[-.09em] text-white/[.07]">404</p>
        <div className="-mt-8 flex justify-center"><span className="grid h-14 w-14 place-items-center rounded-full border border-white/10 bg-white/5 text-[#ef2634]"><Compass size={25}/></span></div>
        <h1 className="mt-7 text-3xl font-black tracking-tight sm:text-5xl">This page is off the map.</h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/55">The page may have moved, or the address may be incorrect. Let’s get you back to the right place.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex items-center justify-center gap-3 bg-[#e31e2b] px-7 py-4 text-[10px] font-extrabold uppercase tracking-widest transition hover:bg-white hover:text-black"><ArrowLeft size={15}/> Back to homepage</Link>
          <Link href="/courses" className="inline-flex items-center justify-center gap-3 border border-white/20 px-7 py-4 text-[10px] font-extrabold uppercase tracking-widest transition hover:border-white hover:bg-white/5">Explore courses <ArrowUpRight size={15}/></Link>
        </div>
      </div>
      <p className="absolute bottom-6 text-[9px] tracking-wide text-white/30">Skills for Self Reliance · Since 1973</p>
    </main>
  );
}
