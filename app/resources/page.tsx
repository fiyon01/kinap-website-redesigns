import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { ArrowUpRight, BookOpen, BriefcaseBusiness, Building2, CircleHelp, CreditCard, FileDown, GraduationCap, HeartHandshake, Library, Mail, MapPin, Phone, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Student & Institutional Resources | Kiambu National Polytechnic",
  description: "Quick access to KINAP admissions, student portals, fees information, downloads, careers and student support services.",
};

const groups = [
  { title: "Admissions & academics", intro: "Programme discovery, applications and academic records.", items: [
    {name:"Course catalogue",detail:"Browse the current programme list, levels and course details.",href:"https://kiambupoly.ac.ke/courses",icon:BookOpen},
    {name:"Online application",detail:"Complete the official KINAP application form.",href:"https://kiambupoly.ac.ke/admissions",icon:GraduationCap},
    {name:"Admissions portal",detail:"Application tracking and admission letters.",href:"https://admissions.kiambupoly.ac.ke/",icon:FileDown},
    {name:"Registrar's office",detail:"Admissions, examinations, student records and certification.",href:"https://kiambupoly.ac.ke/Registrar",icon:Building2},
    {name:"Fees & payment guidance",detail:"Access current published fee structures and payment instructions.",href:"https://kiambupoly.ac.ke/downloads",icon:CreditCard},
    {name:"Accommodation & boarding",detail:"Find student guidance and contact KINAP to confirm current hostel availability.",href:"https://kiambupoly.ac.ke/downloads",icon:Building2},
  ]},
  { title: "Student services & portals", intro: "Digital systems and support for current learners.", items: [
    {name:"Student portal",detail:"Student records and academic services.",href:"https://portal.kist.ac.ke/",icon:GraduationCap},
    {name:"E-learning",detail:"Online learning resources and course support.",href:"https://elearning.kist.ac.ke/",icon:BookOpen},
    {name:"HELB student finance",detail:"Access government student financing information.",href:"https://www.hef.co.ke/",icon:CreditCard},
    {name:"KUCCPS",detail:"Course placement and student placement services.",href:"https://kuccps.net/",icon:Users},
  ]},
  { title: "Support & wellbeing", intro: "Get help with student life, wellbeing and campus services.", items: [
    {name:"Guidance & counselling",detail:"Student wellbeing and counselling support.",href:"https://counseling.kiambupoly.ac.ke/",icon:HeartHandshake},
    {name:"Compliments & complaints",detail:"Raise a concern or share feedback about service delivery.",href:"https://complaints.kiambupoly.ac.ke/",icon:CircleHelp},
    {name:"Library services",detail:"Library resources and access information.",href:"https://kiambupoly.ac.ke/",icon:Library},
    {name:"Student affairs & activities",detail:"Student life, clubs, sports and co-curricular activities.",href:"https://kiambupoly.ac.ke/",icon:Users},
    {name:"Student guide & regulations",detail:"Read institutional guidance, student responsibilities and campus rules.",href:"https://kiambupoly.ac.ke/downloads",icon:FileDown},
  ]},
  { title: "Downloads, careers & governance", intro: "Official documents, vacancies and institutional policies.", items: [
    {name:"Downloads centre",detail:"Admission documents, student guides, brochures and official notices.",href:"https://kiambupoly.ac.ke/downloads",icon:FileDown},
    {name:"Jobs & internships",detail:"Current vacancies, internships and career opportunities.",href:"https://kiambupoly.ac.ke/career",icon:BriefcaseBusiness},
    {name:"Service charter",detail:"Service commitments and customer care information.",href:"https://kiambupoly.ac.ke/servicecharter",icon:ShieldCheck},
    {name:"Quality policy",detail:"Institutional quality assurance information.",href:"https://kiambupoly.ac.ke/qualitypolicy",icon:ShieldCheck},
    {name:"Mission, vision & values",detail:"The institution's purpose and guiding principles.",href:"https://kiambupoly.ac.ke/mcv",icon:Building2},
  ]},
];

export default function ResourcesPage() {
  return <main className="min-h-screen bg-white text-[#171717]">
    <SiteHeader/>
    <section className="bg-[#171717] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-10"><div className="mx-auto max-w-7xl"><p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-[#ef2634]">Useful links & student support</p><h1 className="mt-6 max-w-4xl text-5xl font-black leading-[.98] tracking-[-.06em] sm:text-7xl">Everything important.<br/><span className="text-[#ef2634]">In one place.</span></h1><p className="mt-7 max-w-2xl text-sm leading-8 text-white/65">A single starting point for KINAP applicants, students, staff and visitors to find the institution's key services and official information.</p></div></section>
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">{groups.map((group,index)=><div key={group.title} className="mb-16 last:mb-0"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#e31e2b]">Resource group 0{index+1}</p><h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">{group.title}</h2></div><p className="max-w-md text-xs leading-6 text-black/50">{group.intro}</p></div><div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{group.items.map(({name,detail,href,icon:Icon})=><a key={name} href={href} target="_blank" rel="noreferrer" className="group flex min-w-0 items-start gap-4 border border-black/10 p-5 transition hover:-translate-y-0.5 hover:border-[#e31e2b] hover:shadow-lg sm:p-6"><span className="grid h-11 w-11 shrink-0 place-items-center bg-[#f8e9ea] text-[#e31e2b]"><Icon size={20}/></span><span className="min-w-0 flex-1"><span className="block text-sm font-extrabold">{name}</span><span className="mt-2 block text-xs leading-6 text-black/55">{detail}</span></span><ArrowUpRight size={16} className="mt-1 shrink-0 text-[#e31e2b] transition group-hover:-translate-y-1 group-hover:translate-x-1"/></a>)}</div></div>)}</section>
    <section className="bg-[#f5f4f2] px-5 py-16 sm:px-8 lg:px-10"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2"><div><p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e31e2b]">Visit or contact KINAP</p><h2 className="mt-5 text-3xl font-black sm:text-4xl">Need direct assistance?</h2><p className="mt-4 max-w-lg text-sm leading-7 text-black/55">For current fees, accommodation availability, entry requirements, intake dates and any service not listed here, contact the institution directly.</p></div><div className="grid gap-4 sm:grid-cols-2"><div className="flex gap-3 border border-black/10 bg-white p-5"><MapPin size={17} className="mt-1 shrink-0 text-[#e31e2b]"/><p className="text-xs leading-6">P.O. Box 414–00900<br/>Kiambu, Kenya</p></div><div className="flex gap-3 border border-black/10 bg-white p-5"><Phone size={17} className="mt-1 shrink-0 text-[#e31e2b]"/><p className="text-xs leading-6">020 3522550<br/>0727 807713<br/>0734 207663</p></div><div className="flex gap-3 border border-black/10 bg-white p-5 sm:col-span-2"><Mail size={17} className="mt-1 shrink-0 text-[#e31e2b]"/><div className="space-y-2 text-xs"><a className="block hover:text-[#e31e2b]" href="mailto:principal@kiambupoly.ac.ke">principal@kiambupoly.ac.ke</a><a className="block hover:text-[#e31e2b]" href="mailto:support@kiambupoly.ac.ke">support@kiambupoly.ac.ke</a><a className="block hover:text-[#e31e2b]" href="mailto:registrar@kiambupoly.ac.ke">registrar@kiambupoly.ac.ke</a></div></div></div></div></section>
    <footer className="bg-[#171717] px-5 py-8 text-center text-[10px] text-white/45">© {new Date().getFullYear()} Kiambu National Polytechnic · Independent redesign concept</footer>
  </main>;
}
