"use client";

import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { programmes } from "@/lib/programmes";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown, CircleHelp, FileCheck2, FileText, GraduationCap, LoaderCircle, LockKeyhole, ShieldCheck, UploadCloud, UserRound, UsersRound, AlertCircle } from "lucide-react";

type FormData = Record<string, string>;
const initial: FormData = {
  firstName:"", middleName:"", lastName:"", dob:"", idNumber:"", gender:"", county:"", phone:"", altPhone:"", email:"",
  guardianFirst:"", guardianLast:"", relationship:"", guardianGender:"", guardianOccupation:"", guardianPhone:"",
  kcseYear:"", school:"", meanGrade:"", indexNumber:"", courseLevel:"", course:"", intake:"", referral:""
};
const steps = [
  {name:"Personal details",hint:"Applicant and parent / guardian",icon:UserRound},
  {name:"Academic details",hint:"Education and programme choice",icon:GraduationCap},
  {name:"Application documents",hint:"Scanned supporting documents",icon:FileText},
  {name:"Review & declaration",hint:"Verify everything before applying",icon:FileCheck2}
];
const counties = ["Baringo","Bomet","Bungoma","Busia","Elgeyo-Marakwet","Embu","Garissa","Homa Bay","Isiolo","Kajiado","Kakamega","Kericho","Kiambu","Kilifi","Kirinyaga","Kisii","Kisumu","Kitui","Kwale","Laikipia","Lamu","Machakos","Makueni","Mandera","Marsabit","Meru","Migori","Mombasa","Murang'a","Nairobi","Nakuru","Nandi","Narok","Nyamira","Nyandarua","Nyeri","Samburu","Siaya","Taita-Taveta","Tana River","Tharaka-Nithi","Trans Nzoia","Turkana","Uasin Gishu","Vihiga","Wajir","West Pokot"];
const grades = ["A","A-","B+","B","B-","C+","C","C-","D+","D","D-","E","Other / not applicable"];
const levels = ["CBET Level 6","CBET Level 5","CBET Level 4","CBET Level 3","Diploma","Certificate","Artisan","Short Courses"];

const documents = [
  {id:"passport",label:"Passport photograph",required:true,help:"A clear, recent passport-style photograph."},
  {id:"idFront",label:"National ID — front",required:false,help:"Optional on the current official application form."},
  {id:"idBack",label:"National ID — back",required:false,help:"Optional on the current official application form."},
  {id:"leaving",label:"KCSE leaving certificate",required:true,help:"Upload a scanned, readable copy."},
  {id:"results",label:"KCSE result slip",required:true,help:"Upload a scanned, readable copy."},
  {id:"kcpe",label:"KCPE result slip",required:true,help:"Listed on the current official application form."},
  {id:"birth",label:"Birth certificate",required:true,help:"Upload a scanned, readable copy."},
  {id:"medical",label:"Recent medical certificate",required:false,help:"Mentioned on an alternate KINAP form; attach only if the current admissions office requests it."},
  {id:"bank",label:"Bank account document",required:false,help:"Mentioned on an alternate KINAP form; attach only if specifically requested."},
  {id:"declarationForm",label:"Separate declaration form",required:false,help:"Attach only if KINAP provides a separate form for your intake."}
];
const inputClass = "mt-2 w-full min-w-0 rounded-xl border border-[#e7e5e1] bg-white px-4 py-3.5 text-sm text-[#211f1d] outline-none transition placeholder:text-[#aaa49e] hover:border-[#c9c3bd] focus:border-[#df2633] focus:ring-4 focus:ring-[#df2633]/10";
function Field({label,required,children,hint}:{label:string;required?:boolean;children:ReactNode;hint?:string}) {
  return <label className="block min-w-0 text-[11px] font-bold uppercase tracking-[.08em] text-[#514c47]"><span className="flex flex-wrap items-center gap-1.5">{label}{required&&<span className="text-[#df2633]">*</span>}</span>{children}{hint&&<span className="mt-1.5 block text-[10px] font-normal normal-case leading-5 tracking-normal text-[#99928b]">{hint}</span>}</label>;
}
function SelectField({value,onChange,children,placeholder="Select an option"}:{value:string;onChange:(value:string)=>void;children:ReactNode;placeholder?:string}) {
  return <div className="relative"><select required className={inputClass+" appearance-none pr-10"} value={value} onChange={e=>onChange(e.target.value)}><option value="">{placeholder}</option>{children}</select><ChevronDown size={15} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8b857e]"/></div>;
}
function FileRow({doc,file,onChange}:{doc:(typeof documents)[number];file:File|null;onChange:(file:File|null)=>void}) {
  const handle=(event:ChangeEvent<HTMLInputElement>)=>{const selected=event.target.files?.[0]||null;onChange(selected);event.target.value="";};
  return <div className="flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-[#eae7e3] p-4 sm:flex-row sm:items-center sm:p-5">
    <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><p className="text-xs font-extrabold text-[#282522]">{doc.label}</p><span className={doc.required?"rounded-full bg-[#fff0f0] px-2 py-1 text-[9px] font-bold text-[#c8212d]":"rounded-full bg-[#f3f1ee] px-2 py-1 text-[9px] font-bold text-[#817a73]"}>{doc.required?"Required":"Optional"}</span></div><p className="mt-1 text-[10px] leading-5 text-[#948d86]">{doc.help} PDF, JPG or PNG · Max 5 MB.</p>{file&&<p className="mt-2 flex min-w-0 items-center gap-2 text-[10px] font-semibold text-[#25834c]"><CheckCircle2 size={13} className="shrink-0"/><span className="truncate">{file.name}</span><span className="shrink-0">({(file.size/1024/1024).toFixed(1)} MB)</span></p>}</div>
    <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#ddd8d2] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider transition hover:border-[#df2633] hover:text-[#df2633]"><UploadCloud size={15}/>{file?"Replace file":"Choose file"}<input type="file" required={doc.required} accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className="sr-only" onChange={handle}/></label>
  </div>;
}
export default function ApplyPage() {
  const [step,setStep]=useState(0);
  const [data,setData]=useState<FormData>(initial);
  const [files,setFiles]=useState<Record<string,File|null>>({});
  const [declaration,setDeclaration]=useState(false);
  const [errors,setErrors]=useState<string[]>([]);
  const [transitioning,setTransitioning]=useState(false);
  const [verified,setVerified]=useState(false);
  const update=(key:string,value:string)=>{setData(old=>({...old,[key]:value}));setVerified(false);};
  const completion=useMemo(()=>{
    const requiredFields=["firstName","middleName","lastName","dob","gender","county","phone","altPhone","email","guardianFirst","guardianLast","relationship","guardianGender","guardianOccupation","guardianPhone","kcseYear","school","meanGrade","courseLevel","course","intake","referral"];
    const fieldsDone=requiredFields.filter(key=>Boolean(data[key]?.trim())).length;
    const requiredDocs=documents.filter(d=>d.required);
    const docsDone=requiredDocs.filter(d=>Boolean(files[d.id])).length;
    return Math.round(((fieldsDone+docsDone+(declaration?1:0))/(requiredFields.length+requiredDocs.length+1))*100);
  },[data,files,declaration]);
  const setFile=(id:string,file:File|null)=>{setFiles(old=>({...old,[id]:file}));setVerified(false);};
  function validateCurrent() {
    const issues:string[]=[];
    const phonePattern=/^(?:(?:\+254|254)\s?|0)?[17]\d{8}$/;
    if(step===0) {
      const required=["firstName","middleName","lastName","dob","gender","county","phone","altPhone","email","guardianFirst","guardianLast","relationship","guardianGender","guardianOccupation","guardianPhone"];
      if(required.some(key=>!data[key]?.trim())) issues.push("Complete every required applicant and parent / guardian field.");
      if(data.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) issues.push("Enter a valid email address.");
      if(data.phone&&!phonePattern.test(data.phone.replace(/[()-]/g,"").trim())) issues.push("Enter a valid Kenyan mobile number.");
      if(data.altPhone&&!phonePattern.test(data.altPhone.replace(/[()-]/g,"").trim())) issues.push("Enter a valid alternative Kenyan mobile number.");
      if(data.guardianPhone&&!phonePattern.test(data.guardianPhone.replace(/[()-]/g,"").trim())) issues.push("Enter a valid parent / guardian Kenyan mobile number.");
      if(data.dob&&data.dob>new Date().toISOString().slice(0,10)) issues.push("Date of birth cannot be in the future.");
    }
    if(step===1) {
      const required=["kcseYear","school","meanGrade","courseLevel","course","intake","referral"];
      if(required.some(key=>!data[key]?.trim())) issues.push("Complete all required academic and programme details.");
      const selectedCourseLevel=data.course.match(/Level ([3-6])/i);
      if(selectedCourseLevel&&data.courseLevel!=="CBET Level "+selectedCourseLevel[1]) issues.push("The selected course and course level do not match. Check the programme name and select its matching CBET level.");
      if(data.course.startsWith("Diploma in")&&data.courseLevel!=="Diploma") issues.push("Select Diploma as the course level for this programme.");
      if(data.kcseYear==="Not applicable"&&data.meanGrade!=="Other / not applicable") issues.push("If KCSE does not apply, select 'Other / not applicable' for the mean grade.");
    }
    if(step===2) {
      documents.filter(d=>d.required).forEach(doc=>{if(!files[doc.id])issues.push("Upload the required "+doc.label.toLowerCase()+".");});
      Object.entries(files).forEach(([id,file])=>{if(file&&(file.size>5*1024*1024||!["application/pdf","image/jpeg","image/png"].includes(file.type)))issues.push("Check "+(documents.find(d=>d.id===id)?.label||"your selected file")+": use PDF, JPG or PNG up to 5 MB.");});
    }
    if(step===3&&!declaration) issues.push("Confirm the declaration before continuing to the official application.");
    setErrors(issues);return issues.length===0;
  }
  function goNext() {
    if(!validateCurrent()) return;
    setErrors([]);setTransitioning(true);
    window.setTimeout(()=>{setStep(current=>Math.min(3,current+1));setTransitioning(false);window.scrollTo({top:0,behavior:"smooth"});},420);
  }
  function goBack() {setErrors([]);setStep(current=>Math.max(0,current-1));window.scrollTo({top:0,behavior:"smooth"});}
  const official="https://kiambupoly.ac.ke/admissions";
  const requiredDocs=documents.filter(d=>d.required);
  const displayName=[data.firstName,data.middleName,data.lastName].filter(Boolean).join(" ");
  return <main className="min-h-screen overflow-x-hidden bg-[#f7f6f4] text-[#211f1d]">
    <div className="bg-[#171717] px-4 py-3 text-white"><div className="mx-auto flex max-w-7xl items-center justify-between gap-3"><Link href="/" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/75 hover:text-white"><ArrowLeft size={13}/> Back to KINAP</Link><span className="text-right text-[9px] font-semibold uppercase tracking-wider text-white/45">Admissions · Application preview</span></div></div>
    <header className="border-b border-black/5 bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"><img src="https://kiambupoly.ac.ke/images/logo-wide.png" alt="Kiambu National Polytechnic" className="h-10 w-auto max-w-[min(65vw,245px)] object-contain sm:h-14"/><div className="hidden items-center gap-2 text-right sm:flex"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#f9e9ea] text-[#df2633]"><ShieldCheck size={17}/></span><span><span className="block text-[10px] font-bold">Review before you apply</span><span className="block text-[10px] text-[#8b8580]">Your entries stay in this browser preview</span></span></div></div></header>
    <section className="bg-[#171717] px-4 py-10 text-white sm:px-6 sm:py-14 lg:px-8"><div className="mx-auto max-w-7xl"><p className="text-[9px] font-extrabold uppercase tracking-[.23em] text-[#f04a55]">Join the KINAP community</p><div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><h1 className="max-w-3xl text-4xl font-black leading-[1.02] tracking-[-.05em] sm:text-5xl lg:text-6xl">Your next chapter<br className="hidden sm:block"/> starts <span className="text-[#ef3541]">here.</span></h1><p className="mt-4 max-w-2xl text-[13px] leading-7 text-white/60">Follow the official three-part application structure, then review and verify your information before opening the KINAP application portal.</p></div><div className="flex items-center gap-3 text-[10px] text-white/55"><span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white"><GraduationCap size={17}/></span><span>Kiambu, Kenya<br/>Skills for Self Reliance</span></div></div></div></section>
    <div className="mx-auto grid max-w-7xl gap-6 px-3 py-6 sm:px-6 sm:py-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-9 lg:px-8">
      <aside className="min-w-0"><div className="rounded-2xl border border-[#ece9e5] bg-white p-3 sm:p-5 lg:sticky lg:top-6"><p className="px-2 text-[9px] font-extrabold uppercase tracking-[.19em] text-[#a19a93]">Application progress</p><div className="mt-4 grid grid-cols-4 gap-1.5 lg:block">{steps.map((item,index)=>{const Icon=item.icon;const active=index===step;const done=index<step;return <button key={item.name} type="button" disabled={index>step||transitioning} onClick={()=>{if(index<step){setStep(index);setErrors([]);}}} className={"flex min-w-0 flex-col items-center gap-2 rounded-xl p-2 text-center transition lg:mb-2 lg:w-full lg:flex-row lg:gap-3 lg:p-3 lg:text-left "+(active?"bg-[#fff0f0]":done?"bg-[#f7faf7] hover:bg-[#f2f6f2]":"opacity-55")}><span className={"grid h-8 w-8 shrink-0 place-items-center rounded-lg "+(active?"bg-[#df2633] text-white":done?"bg-[#e7f4eb] text-[#21834a]":"bg-[#f3f1ef] text-[#8f8983]")}>{done?<Check size={15}/>:<Icon size={15}/>}</span><span className="min-w-0"><span className={"hidden text-[11px] font-bold lg:block "+(active?"text-[#c91e2a]":"text-[#393633]")}>{item.name}</span><span className="block text-[9px] font-bold text-[#827b74] lg:hidden">0{index+1}</span><span className="hidden text-[9px] text-[#a09a94] lg:block">{item.hint}</span></span></button>})}</div><div className="mt-4 border-t border-[#f0eeeb] pt-4"><div className="flex justify-between text-[10px] font-semibold text-[#817b75]"><span>Form completion</span><span>{completion}%</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f0eeeb]"><div className="h-full rounded-full bg-[#df2633] transition-all duration-500" style={{width:completion+"%"}}/></div></div><div className="mt-4 hidden rounded-xl bg-[#f8f6f4] p-4 lg:block"><div className="flex gap-2"><CircleHelp size={15} className="mt-0.5 shrink-0 text-[#df2633]"/><p className="text-[10px] leading-5 text-[#817b75]">For current entry requirements and programme availability, contact KINAP admissions.</p></div><a href="mailto:principal@kiambupoly.ac.ke" className="mt-3 inline-flex text-[10px] font-bold text-[#c91e2a]">Contact KINAP <ArrowUpRight size={12}/></a></div></div></aside>
      <section className="min-w-0 overflow-hidden rounded-2xl border border-[#ece9e5] bg-white shadow-[0_12px_45px_rgba(30,24,18,.035)]">
        <div className="border-b border-[#f0eeeb] px-5 py-5 sm:px-8 sm:py-7"><div className="flex items-center justify-between gap-3"><div><p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#df2633]">Step 0{step+1} of 04</p><h2 className="mt-2 text-2xl font-black tracking-[-.035em] sm:text-3xl">{steps[step].name}</h2><p className="mt-1 text-xs text-[#8d8781]">{steps[step].hint}</p></div><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#fff0f0] text-[#df2633]">{(()=>{const Icon=steps[step].icon;return <Icon size={23}/>})()}</span></div><div className="mt-5 h-1 overflow-hidden rounded-full bg-[#f0eeeb]"><div className="h-full bg-[#df2633] transition-all duration-500" style={{width:((step+1)/4*100)+"%"}}/></div></div>
        <div className="px-4 py-6 sm:px-8 sm:py-8">
          {errors.length>0&&<div role="alert" aria-live="assertive" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800"><div className="flex items-center gap-2 font-bold"><AlertCircle size={15}/> Please correct the following</div><ul className="mt-2 list-inside list-disc space-y-1">{errors.map(issue=><li key={issue}>{issue}</li>)}</ul></div>}
          {transitioning?<div role="status" aria-live="polite" className="flex min-h-[360px] flex-col items-center justify-center text-center"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#fff0f0] text-[#df2633]"><LoaderCircle size={30} className="animate-spin"/></span><p className="mt-5 text-sm font-extrabold">Checking your details</p><p className="mt-2 text-xs text-[#928b84]">Validating this section before moving to the next step…</p><div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-[#f0eeeb]"><div className="h-full w-2/3 animate-pulse bg-[#df2633]"/></div></div>
          :step===0?<div className="space-y-8">
            <div><div className="mb-5 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fff0f0] text-[#df2633]"><UserRound size={17}/></span><div><h3 className="text-sm font-extrabold">Applicant details</h3><p className="mt-0.5 text-[11px] text-[#99928b]">Use the names and details shown on your official documents.</p></div></div><div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <Field label="First name" required><input autoComplete="given-name" className={inputClass} required value={data.firstName} onChange={e=>update("firstName",e.target.value)} placeholder="First name"/></Field>
              <Field label="Middle name" required><input autoComplete="additional-name" className={inputClass} required value={data.middleName} onChange={e=>update("middleName",e.target.value)} placeholder="Middle name"/></Field>
              <Field label="Last name" required><input autoComplete="family-name" className={inputClass} required value={data.lastName} onChange={e=>update("lastName",e.target.value)} placeholder="Last name"/></Field>
              <Field label="Date of birth" required><input type="date" max={new Date().toISOString().slice(0,10)} className={inputClass} required value={data.dob} onChange={e=>update("dob",e.target.value)}/></Field>
              <Field label="National ID number" hint="Optional on the current official application form."><input inputMode="numeric" className={inputClass} value={data.idNumber} onChange={e=>update("idNumber",e.target.value)} placeholder="Optional"/></Field>
              <Field label="Gender" required><SelectField value={data.gender} onChange={v=>update("gender",v)}><option value="Female">Female</option><option value="Male">Male</option><option value="Prefer not to say">Prefer not to say</option></SelectField></Field>
              <Field label="County of residence" required><SelectField value={data.county} onChange={v=>update("county",v)}>{counties.map(county=><option key={county} value={county}>{county}</option>)}</SelectField></Field>
              <Field label="Mobile number" required><input type="tel" autoComplete="tel" inputMode="tel" className={inputClass} required value={data.phone} onChange={e=>update("phone",e.target.value)} placeholder="07XX XXX XXX"/></Field>
              <Field label="Alternative mobile" required><input type="tel" inputMode="tel" className={inputClass} required value={data.altPhone} onChange={e=>update("altPhone",e.target.value)} placeholder="07XX XXX XXX"/></Field>
              <div className="sm:col-span-2 xl:col-span-3"><Field label="Email address" required><input type="email" autoComplete="email" className={inputClass} required value={data.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></Field></div>
            </div></div>
            <div className="border-t border-[#f0eeeb] pt-7"><div className="mb-5 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f1f2f7] text-[#4c5270]"><UsersRound size={17}/></span><div><h3 className="text-sm font-extrabold">Parent / guardian details</h3><p className="mt-0.5 text-[11px] text-[#99928b]">The official application form requests these contact details.</p></div></div><div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <Field label="First name" required><input className={inputClass} required value={data.guardianFirst} onChange={e=>update("guardianFirst",e.target.value)} placeholder="First name"/></Field>
              <Field label="Last name" required><input className={inputClass} required value={data.guardianLast} onChange={e=>update("guardianLast",e.target.value)} placeholder="Last name"/></Field>
              <Field label="Relationship" required><SelectField value={data.relationship} onChange={v=>update("relationship",v)}><option value="Parent">Parent</option><option value="Guardian">Guardian</option><option value="Sibling">Sibling</option><option value="Spouse">Spouse</option><option value="Other">Other</option></SelectField></Field>
              <Field label="Gender" required><SelectField value={data.guardianGender} onChange={v=>update("guardianGender",v)}><option value="Female">Female</option><option value="Male">Male</option><option value="Prefer not to say">Prefer not to say</option></SelectField></Field>
              <Field label="Occupation" required><SelectField value={data.guardianOccupation} onChange={v=>update("guardianOccupation",v)}><option value="Employed">Employed</option><option value="Self-employed">Self-employed</option><option value="Business owner">Business owner</option><option value="Farmer">Farmer</option><option value="Unemployed">Unemployed</option><option value="Other">Other</option></SelectField></Field>
              <Field label="Phone number" required><input type="tel" inputMode="tel" className={inputClass} required value={data.guardianPhone} onChange={e=>update("guardianPhone",e.target.value)} placeholder="07XX XXX XXX"/></Field>
            </div></div>
          </div>
          :step===1?<div className="space-y-7">
            <div><h3 className="text-sm font-extrabold">Previous education</h3><p className="mt-1 text-[11px] text-[#99928b]">Provide your most recent secondary-school information.</p><div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="KCSE examination year" required><SelectField value={data.kcseYear} onChange={v=>update("kcseYear",v)}>{Array.from({length:45},(_,i)=>String(new Date().getFullYear()-i)).map(year=><option key={year} value={year}>{year}</option>)}<option value="Not applicable">Not applicable</option></SelectField></Field>
              <Field label="KCSE mean grade" required><SelectField value={data.meanGrade} onChange={v=>update("meanGrade",v)}>{grades.map(grade=><option key={grade} value={grade}>{grade}</option>)}</SelectField></Field>
              <div className="sm:col-span-2"><Field label="Secondary school attended" required><input className={inputClass} required value={data.school} onChange={e=>update("school",e.target.value)} placeholder="Enter the full school name"/></Field></div>
              <div className="sm:col-span-2"><Field label="KCSE index number" hint="Optional on the current official form."><input className={inputClass} value={data.indexNumber} onChange={e=>update("indexNumber",e.target.value)} placeholder="Enter index number if available"/></Field></div>
            </div></div>
            <div className="border-t border-[#f0eeeb] pt-7"><h3 className="text-sm font-extrabold">Programme selection</h3><p className="mt-1 text-[11px] leading-6 text-[#99928b]">Choose the level and programme you want to apply for. Confirm current availability and entry requirements in the official catalogue.</p><div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Course level" required><SelectField value={data.courseLevel} onChange={v=>update("courseLevel",v)}>{levels.map(level=><option key={level} value={level}>{level}</option>)}</SelectField></Field>
              <Field label="Preferred intake" required><SelectField value={data.intake} onChange={v=>update("intake",v)}><option value="January 2027">January 2027</option><option value="Next available intake">Next available intake</option><option value="To be confirmed">To be confirmed with admissions</option></SelectField></Field>
              <div className="sm:col-span-2"><Field label="Course / programme" required><SelectField value={data.course} onChange={v=>update("course",v)} placeholder="Choose a programme">{programmes.map(course=><option key={course} value={course}>{course}</option>)}</SelectField></Field></div>
              <Field label="How did you hear about KINAP?" required><SelectField value={data.referral} onChange={v=>update("referral",v)}><option value="Friend or family">Friend or family</option><option value="School / teacher">School / teacher</option><option value="Social media">Social media</option><option value="Website / online search">Website / online search</option><option value="Education fair / event">Education fair / event</option><option value="Other">Other</option></SelectField></Field>
            </div></div>
            <div className="rounded-xl border border-[#f0e5d5] bg-[#fffaf2] p-4 text-[10px] leading-6 text-[#796b56]">The programme names are drawn from the live KINAP course catalogue. This list is a guide, not a live availability feed; the official catalogue and admissions office determine open courses, fees, entry grades and intake dates.</div>
          </div>
          :step===2?<div><div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><h3 className="text-sm font-extrabold">Upload scanned documents</h3><p className="mt-1 text-[11px] leading-6 text-[#99928b]">KINAP instructs applicants to scan documents before uploading. Use clear, readable copies.</p></div><span className="text-[10px] font-bold text-[#817b75]">{requiredDocs.filter(doc=>files[doc.id]).length} of {requiredDocs.length} required files added</span></div><div className="mt-5 space-y-3">{documents.map(doc=><FileRow key={doc.id} doc={doc} file={files[doc.id]||null} onChange={file=>setFile(doc.id,file)}/>)}</div><div className="mt-5 flex gap-3 rounded-xl bg-[#f7f6f4] p-4"><LockKeyhole size={16} className="mt-0.5 shrink-0 text-[#827a72]"/><p className="text-[10px] leading-6 text-[#817a73]">This redesign is a frontend preview. Files are checked in your browser only and are not uploaded, stored or sent to KINAP. The live official portal is where real documents must be submitted.</p></div></div>
          :<div className="space-y-6">
            <div className="rounded-xl border border-[#e8e5e1] bg-[#fbfaf9] p-5"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-sm font-extrabold">Applicant information</h3><button type="button" onClick={()=>setStep(0)} className="text-[10px] font-bold text-[#d92532]">Edit personal details</button></div><div className="mt-4 grid gap-4 sm:grid-cols-2">{[["Full name",displayName],["Date of birth",data.dob],["National ID",data.idNumber||"Not provided"],["Gender",data.gender],["County",data.county],["Mobile",data.phone],["Alternative mobile",data.altPhone],["Email",data.email],["Parent / guardian",[data.guardianFirst,data.guardianLast].filter(Boolean).join(" ")],["Relationship",data.relationship],["Guardian occupation",data.guardianOccupation],["Guardian phone",data.guardianPhone]].map(([label,value])=><div key={label}><p className="text-[9px] font-bold uppercase tracking-wider text-[#9b948d]">{label}</p><p className="mt-1 break-words text-xs font-semibold">{value||"Not provided"}</p></div>)}</div></div>
            <div className="rounded-xl border border-[#e8e5e1] bg-[#fbfaf9] p-5"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-sm font-extrabold">Academic and programme details</h3><button type="button" onClick={()=>setStep(1)} className="text-[10px] font-bold text-[#d92532]">Edit academic details</button></div><div className="mt-4 grid gap-4 sm:grid-cols-2">{[["KCSE year",data.kcseYear],["School",data.school],["Mean grade",data.meanGrade],["Index number",data.indexNumber||"Not provided"],["Course level",data.courseLevel],["Programme",data.course],["Preferred intake",data.intake],["How you heard about KINAP",data.referral]].map(([label,value])=><div key={label}><p className="text-[9px] font-bold uppercase tracking-wider text-[#9b948d]">{label}</p><p className="mt-1 break-words text-xs font-semibold">{value||"Not provided"}</p></div>)}</div></div>
            <div className="rounded-xl border border-[#e8e5e1] p-5"><h3 className="text-sm font-extrabold">Document verification checklist</h3><div className="mt-3 space-y-3">{documents.map(doc=><div key={doc.id} className="flex items-center justify-between gap-3 text-xs"><span className="min-w-0 text-[#615c56]">{doc.label}{doc.required?"":" (optional)"}</span><span className={files[doc.id]?"inline-flex shrink-0 items-center gap-1 font-bold text-[#27824c]":doc.required?"shrink-0 font-bold text-[#c8212d]":"shrink-0 text-[#9b948d]"}>{files[doc.id]?<><CheckCircle2 size={13}/> Attached</>:doc.required?"Missing":"Not attached"}</span></div>)}</div><p className="mt-4 text-[10px] leading-5 text-[#928b84]">The browser checks file type and size. It cannot authenticate the document itself.</p></div>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e8e5e1] p-5"><input type="checkbox" checked={declaration} onChange={e=>{setDeclaration(e.target.checked);setVerified(false);}} className="mt-0.5 h-4 w-4 shrink-0 accent-[#df2633]"/><span className="text-xs leading-6 text-[#625d57]">I certify that the information I have provided is true and correct to the best of my knowledge. I understand that the official KINAP application portal is responsible for receiving and processing my application. <span className="text-[#df2633]">*</span></span></label>
            <button type="button" onClick={()=>{if(validateCurrent())setVerified(true);}} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#df2633] px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-[#c91e2a] transition hover:bg-[#fff4f4]"><ShieldCheck size={15}/> Verify my entries</button>
            {verified&&<div role="status" className="flex items-start gap-3 rounded-xl border border-[#cfe8d7] bg-[#f2faf4] p-4 text-[#216b3c]"><CheckCircle2 size={18} className="mt-0.5 shrink-0"/><div><p className="text-xs font-extrabold">Browser checks passed</p><p className="mt-1 text-[10px] leading-5">Required fields are complete, file formats and sizes are acceptable, and the declaration is confirmed. This is not an official KINAP verification or application submission.</p></div></div>}
            <div className="rounded-xl border border-[#f0e5d5] bg-[#fffaf2] p-4 text-[10px] leading-6 text-[#796b56]"><strong>Important:</strong> This redesigned form is a frontend demonstration only. It does not transmit, save or submit your personal information or files. After checking your entries, continue to the official KINAP application portal to complete your real application.</div>
          </div>}
        </div>
        <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#f0eeeb] bg-[#fdfcfb] px-4 py-5 sm:flex-row sm:items-center sm:px-8"><button type="button" onClick={goBack} disabled={step===0||transitioning} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e5e1dc] px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-widest text-[#625d57] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"><ArrowLeft size={14}/> Previous</button>{step<3?<button type="button" onClick={goNext} disabled={transitioning} className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#df2633] px-7 py-4 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-lg shadow-[#df2633]/15 transition hover:-translate-y-0.5 hover:bg-[#bd1d28] disabled:cursor-wait disabled:opacity-70">{transitioning?<><LoaderCircle size={15} className="animate-spin"/> Checking…</>:<>Continue to {steps[step+1].name} <ArrowRight size={15}/></>}</button>:<a href={official} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#df2633] px-7 py-4 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-lg shadow-[#df2633]/15 transition hover:-translate-y-0.5 hover:bg-[#bd1d28]">Continue to official KINAP application <ArrowUpRight size={15}/></a>}</div>
      </section>
    </div>
    <footer className="border-t border-black/5 bg-white px-4 py-7 text-center"><p className="text-[10px] text-[#9b948d]">© {new Date().getFullYear()} Kiambu National Polytechnic · Independent website redesign concept</p><a href={official} className="mt-2 inline-block text-[10px] font-bold text-[#d92532]">Open official application portal <ArrowUpRight className="inline" size={11}/></a></footer>
  </main>;
}
