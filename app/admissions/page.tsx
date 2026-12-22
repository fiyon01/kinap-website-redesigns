import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ClipboardCheck, FileSearch, Send, CircleHelp } from "lucide-react";

export const metadata: Metadata = {
  title: "Admissions | Kiambu National Polytechnic",
  description: "Find official admissions information and begin an application to Kiambu National Polytechnic.",
};

const steps = [
  { icon: FileSearch, number: "01", title: "Explore programmes", description: "Review the official course catalogue and identify a programme and training level that match your interests." },
  { icon: ClipboardCheck, number: "02", title: "Review requirements", description: "Check the current entry requirements, application instructions and supporting documents for your chosen programme." },
  { icon: Send, number: "03", title: "Submit your application", description: "Continue to the institution's official admissions portal and follow the application instructions provided there." },
];

export default function AdmissionsPage() {
  return <main className="min-h-screen bg-white text-[#171717]">
    <header className="border-b border-black/10"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"><Link href="/" className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider"><ArrowLeft size={16}/> KINAP home</Link><a href="https://admissions.kiambupoly.ac.ke/" className="bg-[#e31e2b] px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white">Official portal <ArrowUpRight className="ml-2 inline" size={14}/></a></div></header>
    <section className="bg-[#171717] px-5 py-20 text-white sm:py-28"><div className="mx-auto max-w-6xl"><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#ef2634]">Admissions at KINAP</p><h1 className="mt-6 max-w-3xl text-5xl font-black leading-[.98] tracking-[-.05em] sm:text-7xl">Take the first step towards <span className="text-[#ef2634]">your future.</span></h1><p className="mt-7 max-w-2xl text-sm leading-7 text-white/65">Your application journey starts with choosing a programme and understanding its requirements. Use the official KINAP channels for current intake dates, fees and application guidance.</p><a href="https://admissions.kiambupoly.ac.ke/" className="mt-9 inline-flex items-center gap-4 bg-[#e31e2b] px-7 py-4 text-[10px] font-extrabold uppercase tracking-widest text-white transition hover:bg-white hover:text-black">Go to admissions portal <ArrowUpRight size={16}/></a></div></section>
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e31e2b]">How to get started</p><h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">Three steps to begin.</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{steps.map((step)=>{const Icon=step.icon;return <article key={step.number} className="border border-black/10 p-7"><div className="flex items-center justify-between"><Icon className="text-[#e31e2b]" size={25}/><span className="text-xs font-extrabold text-black/30">{step.number}</span></div><h3 className="mt-8 text-xl font-extrabold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-black/55">{step.description}</p></article>})}</div></section>
    <section className="bg-[#f5f4f2] px-5 py-16"><div className="mx-auto flex max-w-6xl flex-col gap-7 sm:flex-row sm:items-center sm:justify-between"><div className="flex gap-4"><CircleHelp className="mt-1 shrink-0 text-[#e31e2b]" size={25}/><div><h2 className="text-xl font-extrabold">Need help with your application?</h2><p className="mt-2 max-w-xl text-sm leading-7 text-black/55">Contact the institution directly for verified information about application requirements, fees, deadlines and available programmes.</p></div></div><a href="mailto:principal@kiambupoly.ac.ke" className="inline-flex shrink-0 items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#e31e2b]">Contact KINAP <ArrowUpRight size={15}/></a></div></section>
    <footer className="bg-[#171717] px-5 py-8 text-center text-[10px] text-white/45">© {new Date().getFullYear()} Kiambu National Polytechnic · Independent redesign concept</footer>
  </main>;
}
