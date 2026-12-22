"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { programmes } from "@/lib/programmes";

const filters = ["All programmes","Level 6","Level 5","Level 4","Level 3","Other / Diploma"];
function levelOf(name:string) {
  for (const level of ["Level 6","Level 5","Level 4","Level 3"]) if (name.toLowerCase().includes(level.toLowerCase())) return level;
  return "Other / Diploma";
}

export default function ProgrammeDirectory() {
  const [query,setQuery]=useState("");
  const [level,setLevel]=useState("All programmes");
  const filtered=useMemo(()=>programmes.filter(name=>(level==="All programmes"||levelOf(name)===level)&&name.toLowerCase().includes(query.trim().toLowerCase())),[query,level]);
  return <section className="mt-20 border-t border-black/10 pt-14">
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#e31e2b]">Programme catalogue</p><h2 className="mt-5 text-3xl font-black tracking-[-.05em] sm:text-5xl">Explore the full range of <span className="text-[#e31e2b]">programmes.</span></h2><p className="mt-4 max-w-2xl text-xs leading-7 text-black/55">A searchable directory assembled from the current official KINAP course listing. Programme availability, entry requirements, exam body and intake can change; confirm the details on the official catalogue before applying.</p></div>
      <span className="shrink-0 text-xs font-bold text-black/45">{programmes.length} listed programmes</span>
    </div>
    <div className="mt-8 grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
      <label className="relative block"><span className="sr-only">Search programmes</span><Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/35"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by course name…" className="w-full border border-black/10 bg-white py-4 pl-11 pr-4 text-sm outline-none transition focus:border-[#e31e2b] focus:ring-4 focus:ring-[#e31e2b]/10"/></label>
      <label className="relative block"><span className="sr-only">Filter by course level</span><SlidersHorizontal size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/35"/><select value={level} onChange={e=>setLevel(e.target.value)} className="w-full appearance-none border border-black/10 bg-white py-4 pl-10 pr-4 text-xs font-bold outline-none focus:border-[#e31e2b]">{filters.map(item=><option key={item} value={item}>{item}</option>)}</select></label>
    </div>
    <div className="mt-4 flex items-center justify-between text-[10px] text-black/45"><span>{filtered.length} matching programmes</span><button type="button" onClick={()=>{setQuery("");setLevel("All programmes");}} className="font-bold text-[#e31e2b] hover:underline">Clear filters</button></div>
    <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((name,index)=><article key={name} className="flex min-w-0 items-start gap-3 border border-black/10 bg-white p-4 transition hover:border-[#e31e2b]"><span className="grid h-8 w-8 shrink-0 place-items-center bg-[#f8e9ea] text-[9px] font-black text-[#e31e2b]">{String(index+1).padStart(2,"0")}</span><div className="min-w-0 flex-1"><h3 className="break-words text-xs font-bold leading-5">{name}</h3><p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-black/35">{levelOf(name)}</p></div></article>)}</div>
    {filtered.length===0&&<div className="mt-5 border border-dashed border-black/15 px-5 py-12 text-center"><p className="text-sm font-bold">No matching programmes</p><p className="mt-2 text-xs text-black/45">Try a different search term or course level.</p></div>}
    <a href="https://kiambupoly.ac.ke/courses" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 border-b-2 border-[#e31e2b] pb-2 text-[10px] font-extrabold uppercase tracking-widest">Check the official live catalogue <ArrowUpRight size={14}/></a>
  </section>;
}
