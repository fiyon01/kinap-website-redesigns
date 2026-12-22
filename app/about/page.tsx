import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Building2, GraduationCap, Lightbulb, Target, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About KINAP | Kiambu National Polytechnic",
  description: "Learn about Kiambu National Polytechnic, its history, purpose and commitment to technical and vocational education.",
};

const values = [
  { icon: Target, title: "Purpose-driven training", text: "Develop practical competence and prepare learners to contribute confidently in the workplace and wider society." },
  { icon: Lightbulb, title: "Innovation & enterprise", text: "Encourage problem-solving, creativity and an entrepreneurial mindset through technical and vocational learning." },
  { icon: Users, title: "People & opportunity", text: "Create an environment where learners can build their abilities and prepare for meaningful career pathways." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#171717]">
      <SiteHeader />

      <section className="relative isolate overflow-hidden bg-[#171717] text-white">
        <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=2000&q=85" alt="Students celebrating an academic milestone" className="absolute inset-0 -z-20 h-full w-full object-cover object-center"/>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/75 to-black/35"/>
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
          <p className="text-[10px] font-extrabold uppercase tracking-[.24em] text-[#ef2634]">Get to know us · Since 1973</p>
          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[.98] tracking-[-.06em] sm:text-7xl lg:text-8xl">Built on skills.<br/><span className="text-[#ef2634]">Focused on futures.</span></h1>
          <p className="mt-7 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">Discover the story and purpose of Kiambu National Polytechnic, a public institution with a long-standing role in technical and vocational education and training.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/departments" className="inline-flex items-center gap-3 bg-[#e31e2b] px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-white hover:bg-white hover:text-black">Explore departments <ArrowRight size={15}/></Link>
            <a href="https://kiambupoly.ac.ke/about" className="inline-flex items-center gap-3 border border-white/45 px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest text-white hover:bg-white hover:text-black">Official institution profile <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:px-10">
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#e31e2b]">Our story</p><h2 className="mt-6 text-4xl font-black leading-tight tracking-[-.05em] sm:text-6xl">A legacy of learning and <span className="text-[#e31e2b]">practical skill.</span></h2></div>
        <div className="space-y-6 text-sm leading-8 text-black/65 sm:text-base">
          <p className="text-xl font-semibold leading-9 text-[#242424]">Established in 1973, Kiambu National Polytechnic has a long-standing commitment to technical and vocational education and training.</p>
          <p>Formerly known as Kiambu Institute of Science and Technology (KIST), the institution provides training across Diploma, Craft and Artisan levels. Its work is focused on developing a competent, market-responsive and entrepreneurial workforce through quality technical and vocational training.</p>
          <p>This redesign presents the institution's story through a clearer digital experience: helping prospective learners discover training areas, understand the admissions journey and reach official student services.</p>
          <a href="https://kiambupoly.ac.ke/about" className="inline-flex items-center gap-3 border-b-2 border-[#e31e2b] pb-2 text-[10px] font-extrabold uppercase tracking-widest text-[#171717]">Read the official profile <ArrowUpRight size={14}/></a>
        </div>
      </section>



      <section className="bg-[#171717] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.55fr_1fr] lg:gap-16">
          <div><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#ef2634]">A message from leadership</p><p className="mt-5 text-3xl font-black leading-tight sm:text-4xl">Learning should open doors to meaningful opportunity.</p></div>
          <div><p className="text-base leading-8 text-white/75">KINAP's leadership message emphasizes practical skills, personal development, confidence, innovation, integrity and lifelong learning. The institution aims to help learners turn their ambitions into opportunities while contributing to skills development and national progress.</p><p className="mt-7 border-t border-white/15 pt-5 text-xs font-extrabold uppercase tracking-widest">Lucy Mukiri Anampiu, HSC <span className="mt-1 block text-[10px] font-semibold tracking-normal text-white/45">Chief Principal, Kiambu National Polytechnic</span></p></div>
        </div>
      </section>
      <section className="bg-[#f5f4f2] px-5 py-7 sm:px-8 lg:px-10"><div className="mx-auto flex max-w-7xl flex-wrap gap-3 sm:gap-5">{["Established 1973","TVETA accredited","Public TVET institution","Equal opportunity training"].map(item=><span key={item} className="border border-black/10 bg-white px-4 py-3 text-[9px] font-extrabold uppercase tracking-widest text-black/65">{item}</span>)}</div></section>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="bg-[#171717] p-7 text-white sm:p-10"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#ef2634]">Our vision</p><h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl">A premier Polytechnic in technical training, research and innovation for global impact.</h2></article>
          <article className="bg-[#f5f4f2] p-7 sm:p-10"><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e31e2b]">Our mission</p><h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl">To develop a competent, market-responsive and entrepreneurial workforce through quality technical and vocational training.</h2></article>
        </div>
        <div className="mt-12"><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#e31e2b]">Our core values</p><div className="mt-5 flex flex-wrap gap-2">{["Integrity","Equity","Partnerships","Quality","Customer centricity","Accountability","Gender sensitivity","Inclusion","Creativity"].map(value=><span key={value} className="border border-black/10 bg-white px-4 py-3 text-xs font-bold">{value}</span>)}</div><p className="mt-4 max-w-3xl text-xs leading-6 text-black/50">The current institutional website and published materials use slightly different wording across older pages. This presentation brings together values named in the current institutional profile and brochure; confirm final approved wording with KINAP before launch.</p></div>
      </section>
      <section className="bg-[#f5f4f2] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#e31e2b]">What guides the experience</p>
          <h2 className="mt-5 max-w-2xl text-4xl font-black tracking-[-.05em] sm:text-5xl">Education with a <span className="text-[#e31e2b]">practical purpose.</span></h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">{values.map(({icon:Icon,title,text},i)=><article key={title} className="border border-black/10 bg-white p-7 sm:p-8"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center bg-[#f8e9ea] text-[#e31e2b]"><Icon size={22}/></span><span className="text-xs font-black text-black/25">0{i+1}</span></div><h3 className="mt-8 text-xl font-extrabold">{title}</h3><p className="mt-3 text-sm leading-7 text-black/55">{text}</p></article>)}</div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10">
        <div className="relative"><img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85" alt="Technical learners working with equipment" className="aspect-[4/3] w-full object-cover"/><div className="absolute bottom-4 left-4 bg-[#e31e2b] px-5 py-4 text-white sm:bottom-6 sm:left-6"><p className="text-2xl font-black">Since 1973</p><p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/80">Skills for self reliance</p></div></div>
        <div><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#e31e2b]">Learn by doing</p><h2 className="mt-6 text-4xl font-black leading-tight tracking-[-.05em] sm:text-5xl">Knowledge that moves beyond the classroom.</h2><p className="mt-6 text-sm leading-8 text-black/60">Technical and vocational education connects ideas with practice. Explore the institution's training areas and find the learning pathway that fits your ambitions.</p><div className="mt-8 grid gap-3 sm:grid-cols-2"><Link href="/departments" className="flex items-center gap-3 border border-black/10 p-4 text-xs font-extrabold hover:border-[#e31e2b]"><Building2 className="text-[#e31e2b]" size={19}/> Academic departments <ArrowUpRight className="ml-auto" size={14}/></Link><Link href="/courses" className="flex items-center gap-3 border border-black/10 p-4 text-xs font-extrabold hover:border-[#e31e2b]"><BookOpen className="text-[#e31e2b]" size={19}/> Courses & programmes <ArrowUpRight className="ml-auto" size={14}/></Link></div></div>
      </section>

      <section className="bg-[#171717] px-5 py-16 text-white sm:px-8 lg:px-10"><div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-[10px] font-extrabold uppercase tracking-widest text-[#ef2634]">Take your next step</p><h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">Find a course. Build a future.</h2></div><Link href="/admissions" className="inline-flex shrink-0 items-center gap-3 bg-[#e31e2b] px-6 py-4 text-[10px] font-extrabold uppercase tracking-widest hover:bg-white hover:text-black">Explore admissions <ArrowUpRight size={15}/></Link></div></section>
      <footer className="bg-[#171717] px-5 py-7 text-center text-[10px] text-white/40">© {new Date().getFullYear()} Kiambu National Polytechnic · Independent redesign concept</footer>
    </main>
  );
}
