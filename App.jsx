import React, { useState, useMemo } from "react";
import "./index.css";


const TOOLS=["Gemini","FastAPI","LangChain","Copilot","Node.js","ChatGPT","CrewAI","Power BI","SQL","Python"];
const PRO=["Popular","Data analytics","Generative AI","Software development","Data science"];
const STU=["Popular","Data analytics","Software development","DSA"];
const COURSES=[
 {a:"pro",c:"Data analytics",p:"NinjaCode",t:"Data Analytics with GenAI Job Bootcamp",m:6,e:"25k+",k:"10+ AI tools",ty:"Job bootcamp",pop:1},
 {a:"pro",c:"Data analytics",p:"Industry partner A",t:"Data Analytics Certification with Power BI",m:6,e:"7k+",k:"10+ AI tools",ty:"Job bootcamp"},
 {a:"pro",c:"Generative AI",p:"NinjaCode",t:"Advanced Certification in GenAI & Multi-Agent Systems",m:6,e:"12k+",k:"12+ AI tools",ty:"Certification",pop:1},
 {a:"pro",c:"Software development",p:"NinjaCode",t:"Software Development with GenAI Job Bootcamp",m:6,e:"30k+",k:"12+ AI tools",ty:"Job bootcamp",pop:1},
 {a:"pro",c:"Data science",p:"NinjaCode",t:"Data Science with GenAI Job Bootcamp",m:9,e:"10k+",k:"12+ AI tools",ty:"Job bootcamp"},
 {a:"pro",c:"Generative AI",p:"University partner",t:"GenAI for Non-Tech Professionals",m:6,e:"Closed",k:"5+ AI tools",ty:"University certification"},
 {a:"stu",c:"Data analytics",p:"University partner",t:"Advanced Certification in Data Analytics with GenAI",m:6,e:"10k+",k:"8+ AI tools",ty:"University certification",pop:1},
 {a:"stu",c:"Software development",p:"University partner",t:"Software Development with GenAI and DSA",m:9,e:"9k+",k:"9+ AI tools",ty:"University certification",pop:1},
 {a:"stu",c:"DSA",p:"University partner",t:"Advanced Certification in Data Structures & Algorithms",m:4,e:"8k+",k:"5+ AI tools",ty:"University certification"},
];
const PROJECTS=[["Hospital admissions","Analyse admissions and costs across hospitals."],["Credit risk","Predict loan defaults with GenAI-assisted models."],["Meal planning","Optimise meal plans for nutrition and cost."],["Kabaddi performance","Study match and player data for strategy."],["Retail growth","Use SQL analytics to lift sales and retention."]];
const PARTNERS=["Amazon","Microsoft","Adobe","Uber","Flipkart","Walmart","Swiggy","Zomato","Atlassian","PayPal"];
const REVIEWS=[["Learner A","Senior engineer, SaaS company","The program took me from fundamentals to building real agents. The mentors cared about depth, not just syllabus."],["Learner B","Data analyst","Weekly projects and fast doubt support kept me on track while working full time."],["Learner C","Backend developer","Mock interviews and resume reviews made my first interview loop feel familiar."]];
const GUESTS=[["Guest speaker 1","Head of Analytics"],["Guest speaker 2","Chief Data Officer"],["Guest speaker 3","Co-founder"],["Guest speaker 4","Executive Director"],["Guest speaker 5","Founder & CEO"],["Guest speaker 6","Senior Director"]];
const RATINGS=[["4.9","50+ reviews","Platform one"],["4.6","2,000+ reviews","Platform two"],["4.7","10,000+ reviews","Platform three"]];

const Logo=()=><a href="#top" className="flex items-center gap-2 font-extrabold text-xl"><span className="br grid place-items-center w-8 h-8 rounded-lg">N</span>NinjaCode</a>;
const Section=({id,className="",children})=><section id={id} className={className}><div className="max-w-6xl mx-auto px-4 py-14 md:py-20">{children}</div></section>;

function Header({aud,setAud}){
  const [open,setOpen]=useState(false);
  return <header className="sticky z-30 border-b bd" style={{background:"var(--bg)",top:"env(safe-area-inset-top,0px)"}}>
    <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
      <Logo/>
      <div className="hidden md:flex ml-6 p-1 rounded-full s border bd text-sm font-semibold">
        {[["pro","For working professionals"],["stu","For college students"]].map(([k,l])=>
          <button key={k} onClick={()=>setAud(k)} className={"px-4 py-1.5 rounded-full "+(aud===k?"br":"mu")}>{l}</button>)}
      </div>
      <div className="ml-auto hidden md:flex items-center gap-3">
        <select aria-label="Choose a course domain" className="inp !w-auto !py-2 text-sm" defaultValue="" onChange={()=>document.getElementById("courses")?.scrollIntoView({behavior:"smooth"})}><option value="">Choose domain</option><option>Data</option><option>AI</option><option>Software</option></select>
        <button onClick={()=>window.dispatchEvent(new Event("auth:open"))} className="px-4 py-2 rounded-lg border bd text-sm font-semibold">Log in</button>
        <a href="#finder" className="px-4 py-2 rounded-lg br text-sm font-semibold">Talk to us</a>
      </div>
      <button aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)} className="ml-auto md:hidden p-2 border bd rounded-lg">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open?"M6 6l12 12M18 6L6 18":"M4 7h16M4 12h16M4 17h16"}/></svg></button>
    </div>
    {open&&<div className="md:hidden border-t bd p-4 flex flex-col gap-3" style={{background:"var(--bg)"}}>
      <button onClick={()=>{setAud("pro");setOpen(false)}} className="text-left font-semibold">For working professionals</button>
      <button onClick={()=>{setAud("stu");setOpen(false)}} className="text-left font-semibold">For college students</button>
      <button onClick={()=>{setOpen(false);window.dispatchEvent(new Event("auth:open"));}} className="text-left font-semibold">Log in</button><a href="#finder" onClick={()=>setOpen(false)} className="br px-4 py-2 rounded-lg text-center font-semibold">Talk to us</a></div>}
  </header>;}

function Hero(){return <section id="top" className="dk overflow-hidden">
  <div className="max-w-6xl mx-auto px-4 pt-12 md:pt-16 pb-0 text-center">
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border hero-pill">⚡ Ready to build your future?</span>
    <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-3xl mx-auto">Build skills that give your career an <span className="hero-gradient">AI advantage</span></h1>
    <p className="mt-5 text-base md:text-lg hero-sub">Learn coding, software development and AI with practical projects.</p>
    <div className="tool-strip mt-7 mb-7">
      <div className="tool-track">
        {[...TOOLS,...TOOLS].map((t,i)=><span key={i} className="tool-chip">{t}</span>)}
      </div>
    </div>
    <div className="max-w-5xl mx-auto mt-2 pb-8 md:pb-12">
      <div className="photo-frame" style={{aspectRatio:"16 / 7"}}>
        <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85" alt="Students learning and collaborating with technology" loading="lazy"/>
        <div className="photo-caption"><span className="text-xs uppercase tracking-widest opacity-80">Learn · Build · Launch</span><div className="text-lg md:text-2xl">Turn your curiosity into real-world skills</div></div>
      </div>
    </div>
  </div>
</section>;}

function Finder(){
  const [f,setF]=useState({exp:"",topic:"",name:"",phone:"",email:"",ok:false});
  const [st,setSt]=useState("form");
  const up=k=>e=>setF({...f,[k]:e.target.type==="checkbox"?e.target.checked:e.target.value});
  const rec=f.topic.includes("Data")?"Data Analytics learning path":f.topic.includes("AI")?"Generative AI learning path":"Software Development learning path";
  const go=e=>{e.preventDefault();setSt("done");};
  return <section id="finder" className="dk finder-section">
    <div className="max-w-6xl mx-auto px-4 pb-16 md:pb-20">
      <div className="finder-card w-full max-w-2xl mx-auto rounded-3xl p-5 sm:p-7 md:p-8">
        <h2 className="text-xl md:text-2xl font-extrabold text-left">Let’s find the right learning path for you</h2>
        <p className="text-sm hero-sub text-left mt-2">Tell us a little about your goals.</p>
        {st==="form"&&<form onSubmit={go} className="mt-6 grid gap-4 text-left">
          <fieldset>
            <legend className="text-sm font-semibold mb-3">Your current experience</legend>
            <div className="grid gap-3">
              {["Working professional – technical role","Working professional – non-technical role","College student – final year","College student – 1st to pre-final year","Other"].map(v=><label key={v} className="radio-line"><input type="radio" name="experience" required checked={f.exp===v} onChange={()=>setF({...f,exp:v})}/><span>{v}</span></label>)}
            </div>
          </fieldset>
          <label className="form-label">Topic of interest
            <select required className="inp mt-2" value={f.topic} onChange={up("topic")}><option value="">Select your topic</option><option>Software development</option><option>Data analytics</option><option>Generative AI</option><option>Python programming</option><option>Web development</option></select>
          </label>
          <label className="form-label">Name
            <input required className="inp mt-2" placeholder="Enter your name" value={f.name} onChange={up("name")}/>
          </label>
          <label className="form-label">Phone number
            <input required className="inp mt-2" type="tel" inputMode="numeric" pattern="[0-9+() -]{8,16}" placeholder="Enter phone number" value={f.phone} onChange={up("phone")}/>
          </label>
          <label className="form-label">Email
            <input required className="inp mt-2" type="email" placeholder="Enter email address" value={f.email} onChange={up("email")}/>
          </label>
          <label className="flex items-start gap-2 text-xs hero-sub leading-relaxed"><input type="checkbox" required checked={f.ok} onChange={up("ok")} className="mt-0.5"/>I agree to the demo project’s privacy notice and understand this form does not send my details to a server.</label>
          <button className="br py-4 rounded-xl font-extrabold text-base">Find your learning path</button>
          <p className="text-xs hero-sub">NinjaCode is an independent student project and is not affiliated with Coding Ninjas.</p>
        </form>}
        {st==="done"&&<div className="mt-6 text-left">
          <p className="font-semibold">Thanks, {f.name}!</p>
          <div className="recommend-card rounded-2xl p-5 mt-4">
            <span className="text-xs font-bold bt">YOUR SAMPLE RECOMMENDATION</span>
            <h3 className="font-bold text-xl mt-2">{rec}</h3>
            <p className="hero-sub text-sm mt-2">Explore beginner-friendly lessons and hands-on projects in this topic.</p>
            <a href="#courses" className="br inline-flex mt-4 px-5 py-3 rounded-xl font-semibold">Explore learning paths</a>
          </div>
          <button onClick={()=>setSt("form")} className="mt-4 text-sm underline hero-sub">Edit answers</button>
        </div>}
      </div>
    </div>
  </section>;}

function Courses({aud,setAud}){
  const cats=aud==="pro"?PRO:STU;
  const [cat,setCat]=useState("Popular");
  const c2=cats.includes(cat)?cat:"Popular";
  const list=useMemo(()=>COURSES.filter(c=>c.a===aud&&(c2==="Popular"?c.pop:c.c===c2)),[aud,c2]);
  return <Section id="courses" className="s">
    <h2 className="text-3xl font-extrabold">Explore all our courses</h2>
    <div className="flex flex-wrap gap-2 mt-5">{[["pro","Working professionals"],["stu","College students"]].map(([k,l])=>
      <button key={k} onClick={()=>setAud(k)} className={"px-4 py-2 rounded-lg text-sm font-semibold border "+(aud===k?"br border-transparent":"bd")}>{l}</button>)}</div>
    <div className="xs flex gap-2 mt-4" role="tablist">{cats.map(c=><button key={c} role="tab" aria-selected={c2===c} onClick={()=>setCat(c)} className={"shrink-0 px-4 py-2 rounded-full text-sm font-semibold border "+(c2===c?"dk border-transparent":"bd")}>{c}</button>)}</div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
      {list.map(c=><article key={c.t} className="card rounded-xl overflow-hidden flex flex-col">
        <div className="course-photo-wrap">
          <img className="course-photo" loading="lazy" alt={c.c+" course"} src={c.c.includes("Data")?"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80":c.c.includes("Generative")?"https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80":c.c.includes("DSA")?"https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80":"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80"}/>
          <div className="absolute z-10 left-4 right-4 bottom-3 flex items-center justify-between"><span className="text-xs font-semibold text-white">{c.c}</span><span className="text-xs font-bold px-2 py-1 rounded br">{c.ty}</span></div>
        </div>
        <div className="p-4 flex flex-col gap-2 flex-1">
          <p className="text-xs mu font-semibold">{c.p}</p>
          <h3 className="font-bold leading-snug">{c.t}</h3>
          <p className="text-sm mu">{c.m} months · {c.e==="Closed"?"Enrolment currently closed":c.e+" enrolled"} · {c.k}</p>
          <button onClick={()=>c.e==="Closed"?alert("Enrollment is currently closed for this sample course."):window.dispatchEvent(new CustomEvent("course:open",{detail:c}))} className="mt-auto self-start text-sm font-semibold px-4 py-2 rounded-lg border bd">{c.e==="Closed"?"Notify me":"View program"}</button>
        </div></article>)}
    </div></Section>;}

function Projects(){return <Section>
  <h2 className="text-3xl font-extrabold">Build with AI like never before</h2>
  <div className="xs flex gap-4 mt-6">{PROJECTS.map(([t,d],i)=><div key={t} className="card rounded-xl shrink-0 w-64 overflow-hidden">
    <div className="h-32 overflow-hidden"><img className="project-photo" loading="lazy" alt={t+" project preview"} src={["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"][i]}/></div>
    <div className="p-4"><h3 className="font-bold">{t}</h3><p className="mu text-sm mt-1">{d}</p></div></div>)}</div>
</Section>;}

function Curriculum(){return <Section className="s">
  <div className="grid md:grid-cols-2 gap-10 items-center">
    <div className="photo-frame aspect-video"><img className="feature-photo" style={{height:"100%",margin:0}} loading="lazy" src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85" alt="Learners collaborating on a coding project"/><div className="photo-caption"><div className="text-xl">Learn by building</div><div className="text-sm font-normal opacity-90">Practical projects · Expert guidance</div></div></div>
    <div><h2 className="text-3xl font-extrabold">An AI-infused curriculum, designed by experts</h2>
      <div className="mt-5 space-y-4"><div><h3 className="font-bold">Master the AI tools in your domain</h3><p className="mu">Learn the tools that matter and fold them into your daily workflow.</p></div>
      <div><h3 className="font-bold">Learn from working faculty</h3><p className="mu">Engineers and analysts from product companies teach every module.</p></div></div>
      <a href="#courses" className="inline-block mt-6 br px-5 py-3 rounded-lg font-semibold">Explore courses</a></div></div>
</Section>;}

function NextGen(){return <Section>
  <h2 className="text-3xl font-extrabold">Step into the next generation of learning</h2>
  <div className="grid md:grid-cols-3 gap-5 mt-8">
    <div className="card rounded-xl p-6"><img className="feature-photo" loading="lazy" src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=700&q=80" alt="Code editor on a laptop"/><div className="dk rounded-lg p-3 text-sm mb-4" style={{fontFamily:"ui-monospace,Menlo,monospace"}}>{"> run tests\n✔ 12 passed"}</div><h3 className="font-bold">AI-powered code editor</h3><p className="mu text-sm mt-1">Write, run and debug with inline suggestions.</p></div>
    <div className="card rounded-xl p-6"><img className="feature-photo" loading="lazy" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=80" alt="Students collaborating and discussing"/><h3 className="font-bold">Instant doubt support</h3><p className="mu text-sm mt-1">Round-the-clock help from teaching assistants and an AI tutor.</p></div>
    <div className="card rounded-xl p-6"><img className="feature-photo" loading="lazy" src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=80" alt="Professional interview preparation"/><h3 className="font-bold">Interview prep with AI</h3><p className="mu text-sm mt-1">Practise mock interviews and get feedback on your resume.</p></div>
  </div></Section>;}

function Placements(){return <Section className="dk">
  <h2 className="text-3xl font-extrabold">Years of transforming careers</h2>
  <div className="flex flex-wrap gap-x-8 gap-y-3 mt-6 text-lg font-semibold opacity-80">{PARTNERS.map(p=><span key={p}>{p}</span>)}</div>
  <div className="grid md:grid-cols-2 gap-6 mt-10">
    <div className="rounded-xl p-6 border" style={{borderColor:"#ffffff26"}}><div className="text-5xl font-extrabold bt">5,000+</div><p className="mt-2 opacity-80">learners placed at leading product companies</p></div>
    <blockquote className="rounded-xl p-6 border" style={{borderColor:"#ffffff26"}}><p className="leading-relaxed">“The best time to build a career is when new technology is opening new doors. We help you pair ambition with action.”</p><footer className="mt-3 text-sm opacity-70">Founder, NinjaCode</footer></blockquote></div>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 text-sm">{["Industry-recognised certification","Real-world projects","Live mentorship","Career support"].map(x=><div key={x} className="rounded-lg p-4 border font-semibold" style={{borderColor:"#ffffff26"}}>{x}</div>)}</div>
  <div className="grid md:grid-cols-2 gap-6 mt-6"><div><h3 className="font-bold">Curated job boards</h3><p className="opacity-70 text-sm">400+ live roles, with new ones added monthly.</p></div><div><h3 className="font-bold">Resume, LinkedIn and GitHub reviews</h3><p className="opacity-70 text-sm">Get tailored feedback on every profile.</p></div></div>
</Section>;}

function Reviews(){return <Section>
  <h2 className="text-3xl font-extrabold">Our students loved an AI-first certification</h2>
  <div className="grid md:grid-cols-3 gap-5 mt-8">{REVIEWS.map(([n,r,q])=><figure key={n} className="card rounded-xl p-6 flex flex-col gap-4">
    <blockquote className="leading-relaxed">“{q}”</blockquote><figcaption className="mt-auto flex items-center gap-3"><span className="br w-10 h-10 rounded-full grid place-items-center font-bold">{n.slice(-1)}</span><span><b className="block">{n}</b><span className="mu text-sm">{r}</span></span></figcaption></figure>)}</div>
  <button onClick={()=>window.dispatchEvent(new Event("reviews:open"))} className="mt-6 px-5 py-2.5 rounded-lg border bd font-semibold">View more testimonials</button>
</Section>;}

function Club(){return <Section className="s">
  <h2 className="text-3xl font-extrabold">Join the 10X Club, our student community</h2>
  <div className="grid md:grid-cols-2 gap-5 mt-6"><div className="card rounded-xl p-6"><h3 className="font-bold">Weekly talks with leaders</h3><p className="mu text-sm mt-1">Learn from industry heads in live Q&amp;A sessions.</p></div><div className="card rounded-xl p-6"><h3 className="font-bold">Workshops and hackathons</h3><p className="mu text-sm mt-1">Meet peers and sharpen your skills by building.</p></div></div>
  <div className="xs flex gap-3 mt-6">{GUESTS.map(([n,r])=><div key={n} className="card rounded-xl p-4 shrink-0 w-52"><div className="w-12 h-12 rounded-full dk mb-3"/><b className="block text-sm">{n}</b><span className="mu text-xs">{r}</span></div>)}</div>
</Section>;}

function Banner(){return <Section><div className="br rounded-2xl p-8 md:p-12 text-center">
  <h2 className="text-3xl font-extrabold">Ready to transform your career?</h2>
  <a href="#courses" className="inline-block mt-5 px-6 py-3 rounded-lg font-bold dk">Explore our courses now</a></div></Section>;}

function News(){return <Section className="s">
  <h2 className="text-3xl font-extrabold">In the news</h2>
  <div className="grid md:grid-cols-3 gap-5 mt-6">{["NinjaCode upskills 100,000 learners with practice-first teaching","Why young professionals should keep upskilling in the age of AI","Tech graduates turn to bootcamps to get hired faster"].map(t=><a href="#top" key={t} className="card rounded-xl p-5 font-semibold leading-snug">{t}<span className="block mu text-sm font-normal mt-2">Read article</span></a>)}</div>
  <div className="grid sm:grid-cols-3 gap-5 mt-10">{RATINGS.map(([r,n,p])=><div key={p} className="card rounded-xl p-5 text-center"><div className="text-3xl font-extrabold">{r} <span className="bt">★</span></div><div className="mu text-sm">{n} · {p}</div></div>)}</div>
  <p className="text-center mu mt-6">150,000+ alumni working at 1,100+ companies, from 4,400+ colleges.</p>
</Section>;}

function Trust(){return <Section><div className="card rounded-2xl p-6 md:p-10 grid md:grid-cols-2 gap-6 items-center">
  <div><h2 className="text-2xl font-extrabold">Recognised, trusted, accredited</h2><p className="mu mt-2">Our training partnerships with national skilling bodies assure quality and industry relevance of every program.</p></div>
  <div className="s rounded-xl p-6 text-center font-bold">National skill development partner</div></div></Section>;}

function Footer(){
  const cols={Products:["Job bootcamp","Practice platform","Professional certifications","Student certifications"],Community:["10X Club","Student chapters","Hire from us"],Company:["Careers","Privacy policy","Terms & conditions","Pricing & refund","Report fraud","Press"]};
  return <footer className="dk"><div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
    <div className="col-span-2 md:col-span-1"><Logo/><p className="mt-4 opacity-70">An independent NinjaCode learning project inspired by modern coding-education websites.</p><p className="mt-2 text-xs opacity-50">Illustrative stock photography; not official Coding Ninjas photographs or endorsements.</p></div>
    {Object.entries(cols).map(([h,l])=><div key={h}><h4 className="font-bold mb-3">{h}</h4><ul className="space-y-2 opacity-70">{l.map(x=><li key={x}><a href={x==="Pricing & refund"?"#courses":x==="Hire from us"?"#finder":x==="Careers"?"#club":x==="Privacy policy"?"#privacy":x==="Terms & conditions"?"#terms":"#top"}>{x}</a></li>)}</ul></div>)}
  </div>
  <div id="privacy" className="px-4 pb-2 text-xs text-center opacity-70">Privacy: this demo page does not send or store form data on a server.</div><div id="terms" className="px-4 pb-2 text-xs text-center opacity-70">Terms: course details and claims are illustrative placeholders for a student project.</div><div id="club" className="border-t text-xs text-center opacity-70 py-4 px-4" style={{borderColor:"#ffffff26"}}>© 2026 NinjaCode. Independent student project · Original NinjaCode branding · Illustrative demo content.</div></footer>;}

function App(){
  const [aud,setAud]=useState("pro");
  const [selectedCourse,setSelectedCourse]=useState(null);
  const [modal,setModal]=useState("");
  const [login,setLogin]=useState({email:"",password:""});
  const [webinar,setWebinar]=useState({name:"",email:"",topic:"Software development"});
  const [notice,setNotice]=useState("");
  React.useEffect(()=>{
    const handlers=[
      ["course:open",e=>{setSelectedCourse(e.detail);setModal("course");}],
      ["auth:open",()=>{setNotice("");setModal("login");}],
      ["webinar:open",()=>{setNotice("");setModal("webinar");}],
      ["reviews:open",()=>{setNotice("");setModal("reviews");}]
    ];
    handlers.forEach(([name,fn])=>window.addEventListener(name,fn));
    return ()=>handlers.forEach(([name,fn])=>window.removeEventListener(name,fn));
  },[]);
  const close=()=>{setModal("");setSelectedCourse(null);setNotice("");};
  const overlay=(title,content)=><div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-50 grid place-items-center p-4" style={{background:"#0009"}} onClick={close}>
    <div className="card rounded-2xl p-6 max-w-lg w-full shadow-xl max-h-[90vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
      <div className="flex items-start justify-between gap-4 mb-4"><h2 className="text-xl font-extrabold">{title}</h2><button onClick={close} aria-label="Close" className="border bd rounded-lg px-3 py-1">✕</button></div>{content}
    </div></div>;
  return <>
    <Header aud={aud} setAud={setAud}/><Hero/><Finder/><Courses aud={aud} setAud={setAud}/><Projects/><Curriculum/><NextGen/><Placements/><Reviews/><Club/><Banner/><News/><Trust/><Footer/>
    {modal==="course"&&selectedCourse&&overlay("Course details",<>
      <p className="text-xs font-bold bt">{selectedCourse.c}</p><h3 className="font-bold text-lg mt-1">{selectedCourse.t}</h3>
      <p className="mu text-sm mt-3">{selectedCourse.m} months · {selectedCourse.e} enrolled · {selectedCourse.k}</p>
      <p className="mt-4">This is a sample course preview. Verified syllabus, fees, dates and enrollment links must be added by the project owner before accepting applications.</p>
      <button onClick={()=>{close();document.getElementById("finder")?.scrollIntoView({behavior:"smooth"});}} className="br px-4 py-2 rounded-lg font-semibold mt-5">Find my course</button>
    </>)}
    {modal==="login"&&overlay("Demo login",<>
      <p className="mu text-sm mb-4">This project has no authentication server. The form checks the fields locally and does not create an account or transmit your password.</p>
      <form className="grid gap-3" onSubmit={e=>{e.preventDefault();setNotice("Form validation passed. Real login requires a secure authentication backend.");}}>
        <input className="inp" type="email" required placeholder="Email address" value={login.email} onChange={e=>setLogin({...login,email:e.target.value})}/>
        <input className="inp" type="password" minLength="6" required placeholder="Password (minimum 6 characters)" value={login.password} onChange={e=>setLogin({...login,password:e.target.value})}/>
        <button className="br py-3 rounded-lg font-bold">Continue</button>
      </form>{notice&&<p role="status" className="mt-3 text-sm font-semibold">{notice}</p>}
    </>)}
    {modal==="webinar"&&overlay("Book a free webinar",<>
      <p className="mu text-sm mb-4">Demo registration only. Your details stay in this page and are not sent to a server.</p>
      <form className="grid gap-3" onSubmit={e=>{e.preventDefault();setNotice("Your demo registration is complete. Connect a booking service to receive real webinar bookings.");}}>
        <input className="inp" required placeholder="Your name" value={webinar.name} onChange={e=>setWebinar({...webinar,name:e.target.value})}/>
        <input className="inp" type="email" required placeholder="Email address" value={webinar.email} onChange={e=>setWebinar({...webinar,email:e.target.value})}/>
        <select className="inp" value={webinar.topic} onChange={e=>setWebinar({...webinar,topic:e.target.value})}><option>Software development</option><option>Data analytics</option><option>Generative AI</option></select>
        <button className="br py-3 rounded-lg font-bold">Register (demo)</button>
      </form>{notice&&<p role="status" className="mt-3 text-sm font-semibold">{notice}</p>}
    </>)}
    {modal==="reviews"&&overlay("Learner testimonials",<>
      <p className="mu text-sm mb-3">The following are sample testimonials used for layout demonstration, not verified customer reviews.</p>
      {REVIEWS.map(([n,r,q])=><div key={n} className="border bd rounded-xl p-4 mb-3"><p>“{q}”</p><p className="font-bold mt-2">{n}</p><p className="mu text-xs">{r}</p></div>)}
    </>)}
  </>;
}
export default App;
