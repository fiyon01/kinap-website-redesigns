"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Departments", href: "/departments" },
  { label: "Courses", href: "/courses" },
  { label: "Resources", href: "/resources" },
  { label: "Admissions", href: "/admissions" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" aria-label="Kiambu National Polytechnic homepage" onClick={() => setOpen(false)} className="flex min-w-0 shrink items-center">
          <img src="https://kiambupoly.ac.ke/images/logo-wide.png" alt="Kiambu National Polytechnic" className="h-10 w-auto max-w-[min(58vw,250px)] object-contain sm:h-12"/>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {links.map(item => <Link key={item.href} href={item.href} className="text-xs font-bold text-black/65 transition hover:text-[#e31e2b]">{item.label}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link href="/admissions" className="bg-[#e31e2b] px-3 py-3 text-[9px] font-extrabold uppercase tracking-wider text-white transition hover:bg-black sm:px-5 sm:text-[10px]">Apply now <ArrowUpRight className="ml-1 inline" size={13}/></Link>
          <button type="button" onClick={() => setOpen(value => !value)} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} className="grid h-10 w-10 place-items-center border border-black/10 text-black lg:hidden">{open ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
      </div>
      {open && <nav aria-label="Mobile navigation" className="border-t border-black/10 bg-white px-4 py-3 lg:hidden sm:px-6">{links.map((item,index)=><Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-black/5 py-4 text-sm font-bold last:border-0"><span>{item.label}</span><ArrowUpRight size={15} className="text-[#e31e2b]"/></Link>)}</nav>}
    </header>
  );
}
