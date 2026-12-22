"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Wrench, Cpu, BriefcaseBusiness,
  FlaskConical, Building2, CarFront, Utensils, Scissors, GraduationCap,
  BookOpen, FileText, CreditCard, ChevronDown, MapPin, Phone, Mail,
  Instagram, Facebook, Youtube, ExternalLink, Play, CheckCircle2
} from "lucide-react";
import SplashScreen from "@/components/SplashScreen";
import TypewriterText from "@/components/TypewriterText";

const nav = [
  { label: "About", href: "/about" },
  { label: "Departments", href: "/departments" },
  { label: "Schools & courses", href: "/courses" },
  { label: "Resources", href: "/resources" },
  { label: "Admissions", href: "/admissions" },
  { label: "Campus life", href: "#experience" },
  { label: "News", href: "#news" },
];

const schools = [
  { title: "Building & Civil Engineering", detail: "Build the places, infrastructure and communities of tomorrow.", icon: Building2, image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85" },
  { title: "Electrical & Electronics", detail: "Turn technical knowledge into practical solutions.", icon: Cpu, image: "https://kist.ac.ke/images/bg/Mechatronics.jpg" },
  { title: "Mechanical, Mechatronics & Automotive Engineering", detail: "Explore machines, mobility, manufacturing and modern systems.", icon: Wrench, image: "https://www.ttnp.ac.ke/media/menu_items/gallery/1759541197_0xKT8_electrical-engineering-department.jpg" },
  { title: "Computing & Informatics", detail: "Develop the digital skills shaping today's world.", icon: Cpu, image: "https://vincode.dukaribu.com/assets/students-learning-CafAwA0g.webp" },
  { title: "Applied Sciences", detail: "Learn through investigation, experimentation and discovery.", icon: FlaskConical, image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=85" },
  { title: "Business, Entrepreneurship & Liberal Studies", detail: "Build the confidence to lead, manage and create opportunity.", icon: BriefcaseBusiness, image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85" },
  { title: "Hospitality, Fashion & Cosmetology", detail: "Make creativity, craft and service your professional strengths.", icon: Scissors, image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85" },
  { title: "Driving School", detail: "Develop responsible driving skills for the road ahead.", icon: CarFront, image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=85" },
];

const quickLinks = [
  { icon: FileText, title: "Apply online", text: "Start your application journey.", href: "/apply" },
  { icon: BookOpen, title: "Explore courses", text: "Find a programme that fits your goals.", href: "/courses" },
  { icon: CreditCard, title: "Fees & payments", text: "Find published fee structures and payment guidance.", href: "https://kiambupoly.ac.ke/downloads" },
  { icon: GraduationCap, title: "Student portal", text: "Access student records and academic services.", href: "https://portal.kist.ac.ke/" },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label">{children}</p>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <main className="overflow-hidden bg-white text-[#171717]">
      <SplashScreen />
      <div className="bg-[#171717] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-[10px] sm:px-8 lg:px-12">
          <span className="text-white/70">Kiambu, Kenya · Skills for Self Reliance since 1973</span>
          <div className="flex items-center gap-5">
            <a className="transition hover:text-[#ef2634]" href="mailto:principal@kiambupoly.ac.ke">principal@kiambupoly.ac.ke</a>
            <a className="hidden transition hover:text-[#ef2634] sm:block" href="tel:+254203522550">020 3522550</a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3 sm:px-8 lg:px-12">
          <a href="#" aria-label="Kiambu National Polytechnic home" className="flex shrink-0 items-center">
            <img src="https://kiambupoly.ac.ke/images/logo-wide.png" alt="The Kiambu National Polytechnic" className="h-12 w-auto max-w-[245px] object-contain sm:h-[58px] sm:max-w-[330px]" />
          </a>
          <nav className="hidden items-center gap-7 xl:flex">
            {nav.map((item) => <a key={item.href} href={item.href} className="nav-link">{item.label}</a>)}
            <a href="#portals" className="nav-link">Portals <ExternalLink size={11} /></a>
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <a href="/apply" className="inline-flex items-center gap-2 bg-[#e31e2b] px-5 py-3 text-[10px] font-extrabold uppercase tracking-[.13em] text-white transition hover:bg-black">Apply now <ArrowUpRight size={14} /></a>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" className="grid h-11 w-11 place-items-center border border-black/10 xl:hidden">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="border-t border-black/10 bg-white px-5 py-4 xl:hidden">{nav.map((item) => <a onClick={() => setMenuOpen(false)} key={item.href} href={item.href} className="block border-b border-black/5 py-4 text-sm font-semibold">{item.label}</a>)}<a href="#portals" className="block py-4 text-sm font-semibold">Portals</a><a href="/admissions" className="mt-2 block bg-[#e31e2b] px-5 py-4 text-center text-xs font-bold uppercase tracking-widest text-white">Apply now</a></nav>}
      </header>

      <section className="relative isolate min-h-[690px] overflow-hidden bg-[#171717] text-white lg:min-h-[760px]">
        <img src="https://kist.ac.ke/images/bg/Mechatronics.jpg" alt="Students learning and collaborating on campus" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/15" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
        <div className="mx-auto flex min-h-[690px] max-w-[1440px] items-center px-5 pb-24 pt-24 sm:px-8 lg:min-h-[760px] lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-3 border border-white/30 bg-black/20 px-4 py-2 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#ef2634]" />
              <span className="text-[9px] font-bold uppercase tracking-[.23em] text-white/90">The Kiambu National Polytechnic · Est. 1973</span>
            </div>
            <h1 aria-label="Make skills. Build your future." className="max-w-4xl text-[clamp(3.5rem,8vw,7.5rem)] font-black leading-[.91] tracking-[-.065em]">Make skills<br />your <span className="text-[#ef2634]"><TypewriterText /></span></h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-white/75 sm:text-lg">Build practical, industry-relevant skills. Discover your potential. Prepare for the opportunities ahead at Kiambu National Polytechnic.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="/admissions" className="inline-flex items-center gap-4 bg-[#e31e2b] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[.15em] transition hover:bg-white hover:text-black">Start your application <ArrowUpRight size={16} /></a>
              <a href="#schools" className="inline-flex items-center gap-4 border border-white/50 px-7 py-4 text-[10px] font-extrabold uppercase tracking-[.15em] transition hover:border-white hover:bg-white hover:text-black">Explore programmes <ArrowRight size={16} /></a>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-9 gap-y-3 border-t border-white/25 pt-6 text-[9px] font-bold uppercase tracking-[.18em] text-white/60">
              <span>Practical learning</span><span>Technical excellence</span><span>Career pathways</span>
            </div>
          </div>
        </div>
        <a href="#about" className="absolute bottom-9 right-6 hidden items-center gap-3 text-[9px] font-bold uppercase tracking-[.2em] text-white/70 lg:flex">Scroll to explore <span className="h-10 w-px bg-[#ef2634]" /></a>
      </section>

      <section className="relative z-10 mx-auto -mt-1 grid max-w-[1440px] gap-px bg-black/10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        {quickLinks.map(({ icon: Icon, title, text, href }) => <a key={title} href={href} className="group flex min-h-[126px] items-center gap-5 bg-white px-6 py-7 transition hover:bg-[#f7f5f3]"><span className="grid h-12 w-12 shrink-0 place-items-center bg-[#f7e9e9] text-[#e31e2b] transition group-hover:bg-[#e31e2b] group-hover:text-white"><Icon size={21} /></span><span className="min-w-0"><span className="block text-sm font-extrabold">{title}</span><span className="mt-1 block text-xs leading-5 text-black/50">{text}</span></span><ArrowUpRight className="ml-auto shrink-0 text-[#e31e2b]" size={16} /></a>)}
      </section>

      <section id="about" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-24 lg:px-12">
          <div>
            <SectionLabel>Who we are</SectionLabel>
            <h2 className="mt-7 max-w-xl text-4xl font-black leading-[1.04] tracking-[-.045em] sm:text-6xl">A strong foundation for <span className="text-[#e31e2b]">what comes next.</span></h2>
          </div>
          <div className="pt-1">
            <p className="text-xl font-medium leading-9 text-[#303030]">Established in 1973, Kiambu National Polytechnic has a long-standing commitment to technical and vocational education and training.</p>
            <p className="mt-6 text-sm leading-8 text-black/60">Formerly known as Kiambu Institute of Science and Technology (KIST), KINAP provides training across Diploma, Craft and Artisan levels. Its focus is on developing a competent, market-responsive and entrepreneurial workforce through quality technical and vocational training.</p>
            <div className="mt-9 flex flex-wrap items-center gap-7">
              <a href="https://kiambupoly.ac.ke/about" className="inline-flex items-center gap-3 border-b-2 border-[#e31e2b] pb-3 text-[10px] font-extrabold uppercase tracking-[.15em]">Discover our story <ArrowRight size={15} /></a>
              <a href="https://kiambupoly.ac.ke/mcv" className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.15em] text-black/55 transition hover:text-[#e31e2b]">Mission, vision & values <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="schools" className="scroll-mt-20 bg-[#f5f4f2] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div><SectionLabel>Explore your possibilities</SectionLabel><h2 className="mt-7 max-w-2xl text-4xl font-black leading-[1.04] tracking-[-.045em] sm:text-6xl">Find the field that <span className="text-[#e31e2b]">moves you.</span></h2></div>
            <a href="/courses" className="inline-flex items-center gap-3 self-start border-b-2 border-[#e31e2b] pb-3 text-[10px] font-extrabold uppercase tracking-[.15em] md:self-auto">View all courses <ArrowUpRight size={15} /></a>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {schools.map(({ title, detail, icon: Icon, image }, i) => <a href="/courses" key={title} className="group overflow-hidden bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,.10)]">
              <div className="relative h-52 overflow-hidden bg-[#ddd]"><img src={image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-4 top-4 grid h-10 w-10 place-items-center bg-white text-[#e31e2b]"><Icon size={19} /></span><span className="absolute bottom-0 left-0 h-1 w-0 bg-[#e31e2b] transition-all duration-500 group-hover:w-full" /></div>
              <div className="p-6"><span className="text-[9px] font-extrabold uppercase tracking-[.18em] text-[#e31e2b]">School {String(i + 1).padStart(2, "0")}</span><h3 className="mt-3 min-h-[52px] text-lg font-extrabold leading-6">{title}</h3><p className="mt-3 min-h-[60px] text-xs leading-6 text-black/55">{detail}</p><span className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 text-[9px] font-extrabold uppercase tracking-[.15em]">Explore courses <ArrowUpRight size={15} className="text-[#e31e2b]" /></span></div>
            </a>)}
          </div>
          <p className="mt-8 text-xs leading-6 text-black/45">Programme availability, levels and entry requirements vary. Consult the official course catalogue for current details.</p>
        </div>
      </section>

      <section id="admissions" className="scroll-mt-20 bg-[#171717] py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_.85fr] lg:gap-24 lg:px-12">
          <div><SectionLabel>Admissions</SectionLabel><h2 className="mt-7 max-w-2xl text-4xl font-black leading-[1.02] tracking-[-.05em] sm:text-6xl">Your next chapter starts with <span className="text-[#ef2634]">one decision.</span></h2><p className="mt-7 max-w-xl text-sm leading-8 text-white/60">Ready to take your next step? Explore available programmes, review the entry requirements and use the official admissions portal to submit your application.</p><a href="/admissions" className="mt-9 inline-flex items-center gap-4 bg-[#e31e2b] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[.15em] transition hover:bg-white hover:text-black">Visit admissions portal <ArrowUpRight size={16} /></a></div>
          <div className="border border-white/15 bg-white/[.04] p-7 sm:p-10"><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-white/45">A simple way to get started</p>{[{n:"01",t:"Explore programmes",d:"Identify the course and level that match your interests."},{n:"02",t:"Check requirements",d:"Review the official entry requirements and supporting documents."},{n:"03",t:"Apply online",d:"Submit your details through the official KINAP admissions portal."}].map((item) => <div key={item.n} className="flex gap-6 border-b border-white/10 py-7 last:border-0 last:pb-0"><span className="pt-1 text-xs font-black text-[#ef2634]">{item.n}</span><div><h3 className="text-lg font-extrabold">{item.t}</h3><p className="mt-2 text-xs leading-6 text-white/50">{item.d}</p></div></div>)}</div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-12">
          <div><SectionLabel>Learning in action</SectionLabel><h2 className="mt-7 text-4xl font-black leading-[1.04] tracking-[-.045em] sm:text-6xl">Knowledge you can <span className="text-[#e31e2b]">put to work.</span></h2><p className="mt-7 max-w-lg text-sm leading-8 text-black/60">Technical education comes alive through practice. Discover an environment where learners develop knowledge, build confidence and strengthen their skills through practical training.</p><a href="https://kiambupoly.ac.ke/" className="mt-8 inline-flex items-center gap-3 border-b-2 border-[#e31e2b] pb-3 text-[10px] font-extrabold uppercase tracking-[.15em]">Explore campus life <ArrowRight size={15} /></a></div>
          <div className="relative"><img src="https://www.giz.de/sites/default/files/styles/tablet_no_crop/public/media/pkb-image/2025-07/giz-2023-image-ausbilder-erklaert-rdax-782x521s.jpg?itok=KN7XOYb-" alt="Students collaborating during a practical learning session" className="aspect-[1.25] w-full object-cover" /><div className="absolute -bottom-6 -left-3 max-w-[260px] bg-[#e31e2b] p-6 text-white sm:-left-7"><p className="text-3xl font-black">Since 1973</p><p className="mt-2 text-[9px] font-bold uppercase leading-5 tracking-[.15em] text-white/80">A legacy of technical and vocational training</p></div></div>
        </div>
      </section>


      <section id="facilities" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><SectionLabel>Campus resources</SectionLabel><h2 className="mt-6 max-w-2xl text-4xl font-black tracking-[-.04em] sm:text-5xl">The support behind <span className="text-[#e31e2b]">every learner.</span></h2></div><p className="max-w-md text-xs leading-6 text-black/55">Learning is supported by facilities, student services and guidance throughout the training journey.</p></div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[{t:"Training rooms",d:"Spaces for teaching, demonstrations and collaborative learning."},{t:"Practical laboratories",d:"Hands-on learning environments for technical and applied subjects."},{t:"Library & learning resources",d:"Access to reading, research and digital learning support."},{t:"Internet connectivity",d:"Connectivity that supports research and digital learning."},{t:"Gym & sports",d:"Physical activity and co-curricular student life."},{t:"Cafeteria",d:"On-campus food services for learners and staff."},{t:"Guidance & counselling",d:"Wellbeing, mentorship and student support."},{t:"Industrial attachment",d:"Workplace exposure and experience connected to training."}].map((item,i)=><article key={item.t} className="border border-black/10 p-5 transition hover:border-[#e31e2b] sm:p-6"><span className="text-[9px] font-extrabold uppercase tracking-[.18em] text-[#e31e2b]">0{i+1} / Student experience</span><h3 className="mt-4 text-sm font-extrabold">{item.t}</h3><p className="mt-2 text-xs leading-6 text-black/55">{item.d}</p></article>)}</div>
          <p className="mt-5 text-[10px] leading-5 text-black/40">Facility and service descriptions reflect information published by KINAP. Confirm current availability and access arrangements with the institution.</p>
        </div>
      </section>

      <section id="portals" className="scroll-mt-20 bg-[#f5f4f2] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><SectionLabel>Digital services</SectionLabel><h2 className="mt-6 text-4xl font-black tracking-[-.04em] sm:text-5xl">Everything you need, <span className="text-[#e31e2b]">within reach.</span></h2></div><p className="max-w-sm text-xs leading-6 text-black/55">Quick access to key student, staff and institutional services.</p></div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[{t:"Admissions portal",d:"Applications and admission information",u:"https://admissions.kiambupoly.ac.ke/"},{t:"Student portal",d:"Student records and academic services",u:"https://portal.kist.ac.ke/"},{t:"E-learning",d:"Online learning resources",u:"https://elearning.kist.ac.ke/"},{t:"Staff portal",d:"Staff access and institutional services",u:"https://portal.kiambupoly.ac.ke/"}].map((item) => <a key={item.t} href={item.u} className="group flex items-start justify-between gap-4 border border-black/10 bg-white p-6 transition hover:border-[#e31e2b]"><span><span className="block text-sm font-extrabold">{item.t}</span><span className="mt-2 block text-xs leading-5 text-black/50">{item.d}</span></span><ArrowUpRight size={17} className="shrink-0 text-[#e31e2b] transition group-hover:-translate-y-1 group-hover:translate-x-1" /></a>)}
          </div>
        </div>
      </section>

      <section id="news" className="scroll-mt-20 py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6"><div><SectionLabel>Stay informed</SectionLabel><h2 className="mt-6 text-4xl font-black tracking-[-.04em] sm:text-5xl">News & <span className="text-[#e31e2b]">announcements.</span></h2></div><a href="https://kiambupoly.ac.ke/" className="inline-flex items-center gap-3 border-b-2 border-[#e31e2b] pb-3 text-[10px] font-extrabold uppercase tracking-[.15em]">Visit news centre <ArrowUpRight size={15} /></a></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[{tag:"January 2027 intake",title:"Explore programmes for the next intake",desc:"Discover available programmes and contact the Admissions Office for current application guidance.",href:"https://kiambupoly.ac.ke/courses"},{tag:"Jobs & opportunities · December 2026",title:"Current vacancies and career opportunities",desc:"View the institution's latest published job advertisement and official vacancy documents.",href:"https://kiambupoly.ac.ke/career"},{tag:"Downloads & student resources",title:"Brochures, fee structures and student guides",desc:"Access published admission documents, the 2026 brochure, fee information and portal guides.",href:"https://kiambupoly.ac.ke/downloads"}].map((item) => <a key={item.tag} href={item.href} className="group border-t-2 border-black/10 py-7 transition hover:border-[#e31e2b]"><span className="text-[9px] font-extrabold uppercase tracking-[.18em] text-[#e31e2b]">{item.tag}</span><h3 className="mt-5 max-w-sm text-2xl font-extrabold leading-tight">{item.title}</h3><p className="mt-4 text-xs leading-6 text-black/55">{item.desc}</p><span className="mt-7 inline-flex items-center gap-3 text-[9px] font-extrabold uppercase tracking-[.15em]">Explore <ArrowRight size={14} className="text-[#e31e2b] transition group-hover:translate-x-1" /></span></a>)}
          </div>
        </div>
      </section>

      <section className="bg-[#e31e2b] py-16 text-white sm:py-20"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12"><div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-white/70">Skills for self reliance</p><h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-[-.035em] sm:text-5xl">Build your future with skills that move you forward.</h2></div><a href="/admissions" className="inline-flex shrink-0 items-center gap-4 bg-[#171717] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[.15em] transition hover:bg-white hover:text-black">Apply to KINAP <ArrowUpRight size={16} /></a></div></section>

      <section className="bg-white py-20"><div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><SectionLabel>Need a little help?</SectionLabel><h2 className="mt-6 text-4xl font-black tracking-[-.04em]">Frequently asked <span className="text-[#e31e2b]">questions.</span></h2><p className="mt-5 text-sm leading-7 text-black/55">Find quick answers and useful links to help you take the next step.</p></div><div>{[{q:"How can I join Kiambu National Polytechnic?",a:"Choose a programme from the official course catalogue, review its entry requirements and submit your application through the official KINAP admissions portal."},{q:"How do I apply for a student loan or bursary?",a:"KINAP's published guidance points learners to HELB, NGCDF, county government support, national government affirmative action programmes and internal KINAP bursaries. Check each provider for current eligibility and application dates."},{q:"Where can I get support at KINAP?",a:"For general support, contact support@kiambupoly.ac.ke or registrar@kiambupoly.ac.ke. You can also access guidance and counselling services through the official student support channels."},{q:"What learning facilities are available?",a:"KINAP lists training rooms, laboratories, internet connectivity, library resources and gym services among its learner resources. Contact the institution to confirm current access and availability."},{q:"What is the value of KINAP programmes?",a:"The institution describes its programmes as market-driven and focused on practical skills, technical expertise and preparation for opportunities in the world of work."}]].map((item,i)=><div key={item.q} className="border-b border-black/10"><button onClick={()=>setFaqOpen(faqOpen===i?null:i)} className="flex w-full items-center justify-between gap-5 py-6 text-left"><span className="text-sm font-extrabold">{item.q}</span><ChevronDown size={18} className={`shrink-0 text-[#e31e2b] transition ${faqOpen===i?"rotate-180":""}`} /></button>{faqOpen===i&&<p className="max-w-2xl pb-6 pr-10 text-xs leading-7 text-black/55">{item.a}</p>}</div>)}</div></div></section>

      <footer className="bg-[#171717] text-white">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_.8fr] lg:px-12">
          <div><div className="inline-flex bg-white px-3 py-2"><img src="https://kiambupoly.ac.ke/images/logo-wide.png" alt="Kiambu National Polytechnic" className="h-14 w-auto max-w-[290px] object-contain" /></div><p className="mt-6 max-w-sm text-xs leading-7 text-white/50">A public technical and vocational training institution committed to developing a competent, market-responsive and entrepreneurial workforce.</p><div className="mt-6 flex gap-3"><a aria-label="Facebook" href="https://www.facebook.com/" className="grid h-9 w-9 place-items-center border border-white/15 transition hover:bg-[#e31e2b]"><Facebook size={15}/></a><a aria-label="Instagram" href="https://www.instagram.com/" className="grid h-9 w-9 place-items-center border border-white/15 transition hover:bg-[#e31e2b]"><Instagram size={15}/></a><a aria-label="YouTube" href="https://www.youtube.com/" className="grid h-9 w-9 place-items-center border border-white/15 transition hover:bg-[#e31e2b]"><Youtube size={15}/></a></div></div>
          <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-white/40">Explore KINAP</p>{nav.map(item=><a key={item.href} href={item.href} className="mt-5 block text-xs text-white/65 transition hover:text-white">{item.label}</a>)}</div>
          <div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-white/40">Contact</p><p className="mt-5 flex gap-3 text-xs leading-6 text-white/65"><MapPin size={15} className="mt-1 shrink-0 text-[#ef2634]"/> P.O. Box 414–00900, Kiambu, Kenya</p><a href="tel:+254203522550" className="mt-4 flex gap-3 text-xs text-white/65"><Phone size={15} className="text-[#ef2634]"/> 020 3522550</a><a href="mailto:principal@kiambupoly.ac.ke" className="mt-4 flex gap-3 text-xs text-white/65"><Mail size={15} className="text-[#ef2634]"/> principal@kiambupoly.ac.ke</a></div>
        </div>
        <div className="border-t border-white/10"><div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 px-5 py-5 text-[9px] text-white/35 sm:px-8 lg:px-12"><span>© {new Date().getFullYear()} Kiambu National Polytechnic · Unofficial redesign concept</span><span>Skills for Self Reliance · Since 1973</span></div></div>
      </footer>
    </main>
  );
}
