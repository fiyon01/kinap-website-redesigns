"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About KINAP", href: "/about" },
  { label: "Departments", href: "/departments" },
  { label: "Courses", href: "/courses" },
  { label: "Student resources", href: "/resources" },
  { label: "Admissions", href: "/admissions" },
];

const officialLogo = "https://kiambupoly.ac.ke/images/logo-wide.png";

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Kiambu National Polytechnic homepage"
      className={`group flex shrink-0 items-center ${compact ? "gap-3" : "gap-0"}`}
    >
      <span className="relative flex h-[54px] items-center border border-[#d9d9d5] bg-white px-3 shadow-[0_2px_12px_rgba(0,0,0,0.035)] transition duration-300 group-hover:border-[#e31e2b]/50 sm:h-[60px] sm:px-4">
        <span className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#e31e2b]" />
        <img
          src={officialLogo}
          alt="Kiambu National Polytechnic"
          className="h-9 w-auto max-w-[min(54vw,220px)] object-contain sm:h-10 sm:max-w-[245px]"
        />
      </span>
      {!compact && (
        <span className="ml-3 hidden border-l border-black/10 pl-3 xl:block">
          <span className="block text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#e31e2b]">Public TVET Institution</span>
          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.13em] text-black/45">Since 1973 · Kiambu, Kenya</span>
        </span>
      )}
    </Link>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/[0.08] bg-white/95 shadow-[0_4px_24px_rgba(20,20,20,0.035)] backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[88px] sm:px-6 lg:px-10 xl:px-14">
          <Brand />

          <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {links.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-3 text-[11px] font-extrabold uppercase tracking-[0.09em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#e31e2b] after:transition-all after:duration-300 hover:text-[#e31e2b] ${active ? "text-[#e31e2b] after:w-full" : "text-[#333] after:w-0 hover:after:w-full"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/admissions"
              className="group hidden h-[46px] items-center gap-4 border border-[#e31e2b] bg-[#e31e2b] px-5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white transition duration-300 hover:bg-[#bd1723] sm:inline-flex"
            >
              Apply to KINAP
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="kinap-mobile-drawer"
              className="group grid h-[46px] w-[48px] place-items-center border border-[#d9d9d5] bg-white text-[#171717] transition duration-300 hover:border-[#e31e2b] hover:bg-[#e31e2b] hover:text-white xl:hidden"
            >
              <Menu size={21} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-[70] bg-[#101010]/55 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
      />

      <aside
        id="kinap-mobile-drawer"
        aria-label="Mobile navigation"
        aria-modal="true"
        role="dialog"
        className={`fixed inset-y-0 left-0 z-[80] flex w-[min(88vw,410px)] flex-col bg-[#fbfaf8] shadow-[24px_0_80px_rgba(0,0,0,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-5">
          <Brand compact />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="grid h-11 w-11 place-items-center border border-black/10 bg-white text-black transition hover:border-[#e31e2b] hover:text-[#e31e2b]"
          >
            <X size={20} strokeWidth={1.8} />
          </button>
        </div>

        <div className="px-6 pb-4 pt-8">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#e31e2b]">Explore KINAP</p>
          <p className="mt-2 max-w-[270px] text-[25px] font-semibold leading-[1.15] tracking-[-0.045em] text-[#171717]">Your next chapter starts here.</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 pb-6" aria-label="Mobile site links">
          {links.map((item, index) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center justify-between border-b border-black/[0.08] py-[17px] transition-colors ${active ? "text-[#e31e2b]" : "text-[#202020] hover:text-[#e31e2b]"}`}
              >
                <span className="flex items-center gap-4">
                  <span className="w-5 text-[9px] font-bold tabular-nums text-black/30">0{index + 1}</span>
                  <span className="text-[13px] font-bold tracking-[0.01em]">{item.label}</span>
                </span>
                <ArrowUpRight size={16} className="translate-x-0 transition-transform group-hover:translate-x-1" />
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-black/10 bg-white px-6 py-6">
          <Link
            href="/admissions"
            onClick={() => setOpen(false)}
            className="group flex h-[54px] items-center justify-between bg-[#e31e2b] px-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-[#bd1723]"
          >
            Start your application
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <div className="mt-5 grid gap-2 text-[10px] font-medium text-black/50">
            <span className="flex items-center gap-2"><MapPin size={12} /> Kiambu, Kenya</span>
            <a href="tel:0203522550" className="flex items-center gap-2 transition hover:text-[#e31e2b]"><Phone size={12} /> 020 3522550</a>
            <a href="mailto:principal@kiambupoly.ac.ke" className="flex items-center gap-2 transition hover:text-[#e31e2b]"><Mail size={12} /> principal@kiambupoly.ac.ke</a>
          </div>
          <p className="mt-5 text-[8px] font-bold uppercase tracking-[0.2em] text-black/30">Skills for self-reliance · Since 1973</p>
        </div>
      </aside>
    </>
  );
}
