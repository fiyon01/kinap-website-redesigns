import type { Metadata } from "next";
import Link from "next/link";
import ProgrammeDirectory from "@/components/ProgrammeDirectory";
import SiteHeader from "@/components/SiteHeader";
import { ArrowLeft, ArrowUpRight, BookOpen, Building2, BriefcaseBusiness, Cpu, FlaskConical, Scissors, Wrench, CarFront } from "lucide-react";

export const metadata: Metadata = {
  title: "Schools & Courses | Kiambu National Polytechnic",
  description: "Explore technical and vocational training areas at Kiambu National Polytechnic.",
};

const areas = [
  { name: "Building & Civil Engineering", description: "Training related to the built environment, construction and infrastructure.", icon: Building2 },
  { name: "Electrical & Electronics Engineering", description: "Technical learning in electrical systems, electronics and applied engineering.", icon: Cpu },
  { name: "Mechanical, Mechatronics & Automotive Engineering", description: "Practical engineering knowledge for mechanical systems, automation and mobility.", icon: Wrench },
  { name: "Computing & Informatics", description: "Digital skills, computing concepts and information technology.", icon: Cpu },
  { name: "Applied Sciences", description: "Scientific knowledge and practical laboratory-based learning.", icon: FlaskConical },
  { name: "Business, Entrepreneurship & Liberal Studies", description: "Business skills, enterprise, communication and professional development.", icon: BriefcaseBusiness },
  { name: "Hospitality, Fashion & Cosmetology", description: "Practical and creative skills for service, design and personal care industries.", icon: Scissors },
  { name: "Driving School", description: "Driver training and road-safety learning. Confirm current course availability with the institution.", icon: CarFront },
];

export default function CoursesPage() {
  return <main className="min-h-screen bg-white text-[#171717]">
    <header className="border-b border-black/10"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"><Link href="/" className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider"><ArrowLeft size={16}/> KINAP home</Link><a href="https://admissions.kiambupoly.ac.ke/" className="bg-[#e31e2b] px-5 py-3 text-[10px] font-extrabold uppercase tracking-widest text-white">Apply online <ArrowUpRight className="ml-2 inline" size={14}/></a></div></header>
    <section className="bg-[#171717] px-5 py-20 text-white sm:py-28"><div className="mx-auto max-w-6xl"><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#ef2634]">Find your direction</p><h1 className="mt-6 max-w-3xl text-5xl font-black leading-[.98] tracking-[-.05em] sm:text-7xl">Explore schools & <span className="text-[#ef2634]">training areas.</span></h1><p className="mt-7 max-w-2xl text-sm leading-7 text-white/65">Discover areas of technical, vocational and professional learning at Kiambu National Polytechnic. Programme names, levels, intakes and entry requirements should always be confirmed in the current official course catalogue.</p></div></section>
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20"><div className="grid gap-4 sm:grid-cols-2">{areas.map((area,index)=>{const Icon=area.icon;return <article key={area.name} className="group border border-black/10 p-7 transition hover:border-[#e31e2b] hover:shadow-xl"><div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center bg-[#f8e9ea] text-[#e31e2b]"><Icon size={22}/></span><span className="text-xs font-bold text-black/30">{String(index+1).padStart(2,"0")}</span></div><h2 className="mt-7 text-xl font-extrabold">{area.name}</h2><p className="mt-3 text-sm leading-7 text-black/55">{area.description}</p><a href="https://kiambupoly.ac.ke/courses.php" className="mt-7 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#e31e2b]">Official course information <ArrowUpRight size={14}/></a></article>})}</div><ProgrammeDirectory />
    <div className="mt-12 border-l-4 border-[#e31e2b] bg-[#f5f4f2] p-6"><p className="text-sm font-extrabold">Need the exact course and entry requirements?</p><p className="mt-2 text-xs leading-6 text-black/60">Use the institution's official course catalogue or contact the admissions office. This redesign concept does not publish unverified course codes, durations or entry grades.</p><a href="https://kiambupoly.ac.ke/courses.php" className="mt-4 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#e31e2b]">View official catalogue <ArrowUpRight size={14}/></a></div></section>
    <footer className="bg-[#171717] px-5 py-8 text-center text-[10px] text-white/45">© {new Date().getFullYear()} Kiambu National Polytechnic · Independent redesign concept</footer>
  </main>;
}
