import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, ArrowRight, ShieldCheck, Globe2, Bot, Headset,
  ChartNoAxesCombined, Check, Menu, X,
  LockKeyhole, BadgeCheck, Workflow, Target, ClipboardCheck, PhoneCall,
  FileSearch, Building2, Clock3, TrendingUp, Zap, Scale, Mail, MessageCircle
} from "lucide-react";
import "./styles.css";
import "./theme.css";

const nav = [
  ["Overview", "#home"], ["Our approach", "#approach"], ["Roadmap", "#roadmap"],
  ["Due diligence", "#due-diligence"], ["FAQ", "#faq"]
];

const faqs = [
  ["If you charge zero consulting fees, zero deposits, and zero advance retainers, how do you make money?",
   "We are active BPO operators, not course sellers or lead brokers. Genuine USA and UK enterprise clients have ongoing outbound volume requirements that need reliable, compliant execution partners. We invest our time in helping serious, capitalized entrepreneurs build compliant virtual centers. When your center launches and executes real campaigns profitably, we grow our collective delivery capacity and share in long-term, performance-backed vendor partnerships. We only win when your center produces verified results."],
  ["Will I ever be asked to pay a security deposit or center registration fee later?",
   "Never. Not to us, and not to any client we work with. In legitimate international outsourcing, money flows from the US/UK client to your business for verified output. Anyone asking you for an upfront deposit to lock in seats is running a scam."],
  ["Why focus on outbound voice instead of inbound support or data entry?",
   "The materials focus on outbound voice because performance matters more than a large office. Data entry and form filling are increasingly automated, while established US and UK corporations generally require audited track records, security certifications and scale before assigning inbound customer support. Business-to-business and business-to-consumer campaigns offer a performance-driven entry point when delivered under strict compliance."],
  ["Why don't you offer fixed monthly payout per seat contracts?",
   "The model is based on verified results, not idle seat hours. Real BPO payouts are tied to outcomes such as cost-per-lead, cost-per-transfer or revenue share. Fixed per-seat income promises can be used to lure investors into paying setup and software fees."],
  ["What should I have in place before launch?",
   "Plan for operating essentials like cloud dialers, VoIP, caller IDs, conversational AI, CRM access, remote-agent training and payroll while client invoices are processed."],
  ["Do I need a physical commercial office?",
   "No. The described operating model is virtual, using remote teams, cloud telephony, encrypted VPNs and live quality monitoring. This avoids commercial rent and facility-maintenance overhead."],
  ["Can someone from an IT, corporate or non-BPO background run this?",
   "Yes, provided they approach it as an active business operator or hands-on investor. You do not need to make cold calls yourself or have coding skills to deploy modern AI voice tools. The advisory process covers the tech stack, remote team leads and daily KPI tracking."],
  ["How do AI voice bots fit into the model?",
   "The hybrid model uses conversational AI bots for high-volume initial outreach, gatekeeper navigation and basic qualification. Warm, interested prospects are then transferred to trained remote human agents to handle more complex objections and closing."],
  ["What does getting ready to launch involve?",
   "Prepare the virtual infrastructure, calibrate AI tools and onboard remote agents. Start with a controlled pilot, then scale only after quality and performance are validated."]
];

const scams = [
  ["“Pay a refundable security deposit or seat fee to unlock the campaign.”", "Legitimate USA and UK companies pay you for verified work; they do not ask vendors for upfront deposits. A broker may disappear or invent quality penalties to withhold payouts."],
  ["“Guaranteed fixed monthly payout per seat, regardless of output.”", "International clients buy verified results—qualified leads, booked appointments or closed sales—not idle seat hours."],
  ["“Easy non-voice data entry or form-filling projects.”", "The documents describe bulk data entry as heavily automated and warn that high-paying typing or form-filling tenders advertised to startups are often registration-fee scams."],
  ["“Immediate inbound customer support seats for new centers.”", "Established US and UK brands generally require audited track records, security certifications and scale before outsourcing live inbound customer support."]
];

const phases = [
  { title:"Planning & scam protection", desc:"Make informed decisions before committing resources.", items:["Plan for operating costs across VoIP, AI tools and payroll","Vet vendors and tenders to identify deposit scams and misleading promises","Prepare for international privacy and telemarketing rules"] },
  { title:"Virtual infrastructure & AI", desc:"Build a cloud-first operation without unnecessary office overhead.", items:["Use conversational AI for initial outreach and qualification","Set up dialers, VoIP routing and reliable caller IDs","Secure CRM access, call recording and quality monitoring"] },
  { title:"Campaign readiness", desc:"Connect a prepared operation with verified, performance-driven campaigns.", items:["Explore suitable opportunities across relevant industries","Calibrate scripts and AI workflows against client quality standards","Run a controlled pilot and validate performance before scaling"] },
  { title:"Optimization & sustainable growth", desc:"Build a more predictable operation and grow with care.", items:["Improve connection rates and agent-to-bot workflows","Add trained remote closers as campaign needs grow","Diversify across clients and campaign types"] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", phone:"", location:"", background:"", timeline:"", offer:"", goals:"" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSubmitted(true); };

  return <div className="site-shell">
    <div className="topline"><span className="pulse"></span> Independent guidance for serious BPO entrepreneurs & investors <span className="topline-right">USA & UK market focus</span></div>
    <header className="header">
      <a className="brand" href="#home" aria-label="BPO Advisory home"><span className="brand-mark"><Workflow size={21}/></span><span>BPO<span className="brand-light">ADVISORY</span></span></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#consultation" onClick={() => setMenuOpen(false)}>Book a consultation <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line"></span> OPERATOR-LED BPO ADVISORY</div>
          <h1>Build a real BPO business.<br/><em>Not another</em> costly mistake.</h1>
          <p className="hero-sub">Build a profitable, scalable virtual BPO operation—with practical guidance, genuine USA & UK campaign pathways, and protection from upfront-fee scams.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#consultation">Apply for a strategy call <ArrowUpRight size={17}/></a>
            <a className="btn btn-ghost" href="#approach">Explore our approach <ArrowRight size={17}/></a>
          </div>
          <div className="hero-proof">
            <div className="proof-icon"><ShieldCheck size={18}/></div>
            <div><strong>Zero consulting fees. Zero deposits.</strong><span>Practical advisory for serious, capital-ready operators.</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
          <div className="visual-card main-visual-card">
            <div className="visual-card-top"><span className="live-dot"></span> VIRTUAL OPERATIONS MODEL</div>
            <div className="network">
              <div className="network-node node-ai"><Bot size={27}/><span>AI voice</span><small>Initial outreach</small></div>
              <div className="network-line"><span></span></div>
              <div className="network-node node-human"><Headset size={27}/><span>Human team</span><small>Warm lead closing</small></div>
            </div>
            <div className="visual-divider"></div>
            <div className="visual-bottom"><div><small>OPERATING MODEL</small><strong>AI + Remote Workforce</strong></div><div className="visual-check"><Check size={17}/></div></div>
          </div>
          <div className="float-card float-top"><span className="float-icon"><Globe2 size={17}/></span><div><b>USA + UK</b><small>Target markets</small></div></div>
          <div className="float-card float-bottom"><span className="float-icon green"><ShieldCheck size={17}/></span><div><b>No upfront fees</b><small>No seat deposits</small></div></div>
          <div className="hero-caption">A leaner way to build delivery capacity.</div>
        </div>
      </section>

      <section className="ticker"><div className="ticker-track"><span>NO UPFRONT DEPOSITS</span><i>✳</i><span>PERFORMANCE-BASED MODEL</span><i>✳</i><span>AI-ASSISTED OPERATIONS</span><i>✳</i><span>USA & UK CAMPAIGNS</span><i>✳</i><span>NO GUARANTEED INCOME CLAIMS</span></div></section>

      <section className="section intro-section" id="approach">
        <div className="section-kicker">THE REALITY</div>
        <div className="intro-layout">
          <div><h2>The BPO opportunity is real.<br/><span>The shortcuts often aren't.</span></h2></div>
          <div className="intro-copy"><p>New outsourcing ventures can lose money before their first campaign begins—by overspending on office space, choosing the wrong technology, or signing predatory contracts.</p><p>We help serious entrepreneurs understand the economics, build a compliant virtual operation and assess genuine performance-driven opportunities before committing capital.</p><a className="text-link" href="#due-diligence">Learn how to spot the traps <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-icon"><ShieldCheck/></div><h3>No upfront fees</h3><p>No consulting fees, registration charges, seat deposits or advance retainers to connect you with work.</p></article>
          <article className="feature-card"><div className="feature-icon"><Globe2/></div><h3>USA & UK focus</h3><p>Focus on scalable business and consumer outbound voice campaigns in the USA and UK.</p></article>
          <article className="feature-card"><div className="feature-icon"><Bot/></div><h3>AI + human delivery</h3><p>Combine AI-led initial outreach with trained remote agents for interested prospects and closing.</p></article>
          <article className="feature-card"><div className="feature-icon"><ChartNoAxesCombined/></div><h3>Performance-led</h3><p>Build around qualified leads, booked appointments, verified transfers and measurable KPIs.</p></article>
        </div>
      </section>

      <section className="dark-section">
        <div className="section dark-inner">
          <div className="section-kicker light-kicker">WHAT WE DO</div>
          <div className="dark-heading"><h2>Built by operators.<br/><em>Designed for execution.</em></h2><p>Most consultants sell theory. Our advisory approach is shaped around the operating blueprint described in our own AI-assisted virtual-center model.</p></div>
          <div className="service-list">
            <div className="service-row"><div className="service-icon"><Workflow/></div><div className="service-title"><h3>Setup blueprint</h3></div><p>Guidance on legal structuring, virtual infrastructure, dialers and AI voice integration—before expensive setup mistakes happen.</p><ArrowUpRight className="service-arrow"/></div>
            <div className="service-row"><div className="service-icon"><FileSearch/></div><div className="service-title"><h3>Scam & risk vetting</h3></div><p>Review contract structures, payout terms, letters of intent and vendor claims before you sign or invest.</p><ArrowUpRight className="service-arrow"/></div>
            <div className="service-row"><div className="service-icon"><Target/></div><div className="service-title"><h3>Genuine project acquisition</h3></div><p>Explore pathways to legitimate, performance-driven USA and UK outbound campaigns suited to your operation.</p><ArrowUpRight className="service-arrow"/></div>
            <div className="service-row"><div className="service-icon"><Zap/></div><div className="service-title"><h3>AI & workforce optimization</h3></div><p>Blend skilled remote agents with AI automation to manage operating costs, quality and delivery capacity.</p><ArrowUpRight className="service-arrow"/></div>
          </div>
        </div>
      </section>

      <section className="section roadmap-section" id="roadmap">
        <div className="section-kicker">THE EXECUTION PLAN</div>
        <div className="roadmap-heading"><div><h2>A clear path from<br/><span>readiness to scale.</span></h2></div><p>A phased plan designed to reduce avoidable risk, prepare your operation and scale only after performance is validated.</p></div>
        <div className="phase-grid">
          {phases.map((phase) => <article className="phase-card" key={phase.title}><div className="phase-top"><ArrowUpRight size={18}/></div><h3>{phase.title}</h3><p>{phase.desc}</p><ul>{phase.items.map((item)=><li key={item}><Check size={15}/>{item}</li>)}</ul></article>)}
        </div>
      </section>

      <section className="scam-section" id="due-diligence">
        <div className="section scam-inner">
          <div className="scam-heading"><div><div className="section-kicker light-kicker">PROTECT YOUR BUSINESS</div><h2>Know the red flags<br/><em>before you invest.</em></h2></div><p>Before wiring a deposit, leasing an office or hiring an agent, verify every offer against the realities of international outsourcing.</p></div>
          <div className="scam-table">
            <div className="scam-table-head"><span>THE PITCH YOU HEAR</span><span>THE REALITY BEHIND IT</span></div>
            {scams.map(([pitch,reality])=><div className="scam-row" key={pitch}><div className="scam-pitch"><span className="warning-mark">!</span><strong>{pitch}</strong></div><div className="scam-reality"><Check size={17}/><p>{reality}</p></div></div>)}
          </div>
          <div className="genuine-box"><div className="genuine-title"><ShieldCheck size={22}/><div><strong>What a genuine tender should show</strong><span>Use these checks before committing to a campaign.</span></div></div><div className="genuine-points"><div><Check/>Performance-based economics with clear KPIs</div><div><Check/>TCPA, DNC and GDPR compliance readiness</div><div><Check/>No upfront vendor or center-registration fees</div><div><Check/>Identified client/vendor, payout and dispute terms</div></div></div>
          <div className="audit-cta"><div><span className="eyebrow light-kicker">HAVE AN OFFER ON THE TABLE?</span><h3>Get the structure reviewed before you sign.</h3><p>Submit a Letter of Intent, NDA or tender proposal for a free due-diligence discussion.</p></div><a className="btn btn-lime" href="#consultation">Request a free offer review <ArrowUpRight size={17}/></a></div>
        </div>
      </section>

      <section className="section fit-section">
        <div className="section-kicker">WHO WE WORK WITH</div>
        <div className="fit-heading"><h2>Not for everyone.<br/><span>And that's intentional.</span></h2><p>We work selectively with mature entrepreneurs and capable investors ready to fund, operate and scale a legitimate virtual BPO business.</p></div>
        <div className="fit-grid">
          <div className="fit-card fit-yes"><div className="fit-label"><BadgeCheck size={18}/> THE RIGHT FIT</div><h3>We work with you if…</h3><ul><li><Check/>You treat outsourcing as a real business requiring active management and quality control.</li><li><Check/>You can independently fund infrastructure, AI tools, VoIP and remote-agent payroll.</li><li><Check/>You value sustainable cash flow over the long term, not overnight returns.</li></ul></div>
          <div className="fit-card fit-no"><div className="fit-label"><X size={18}/> NOT THE RIGHT FIT</div><h3>Please do not apply if…</h3><ul><li><X/>You expect guaranteed fixed monthly returns or zero-effort passive income.</li><li><X/>You want non-voice data entry, captcha, inbound, email/chat support or form-filling work.</li><li><X/>You have no capital available to run your own operations.</li></ul></div>
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="section faq-layout">
          <div className="faq-intro"><div className="section-kicker">STRAIGHT ANSWERS</div><h2>Questions worth<br/><span>asking first.</span></h2><p>No industry jargon, no sugar-coating and no sales fluff. Here are direct answers to the questions serious entrepreneurs and investors ask before entering the BPO space.</p><a className="text-link" href="#consultation">Discuss your situation <ArrowUpRight size={16}/></a></div>
          <div className="faq-list">{faqs.map(([q,a])=><article className="faq-item" key={q}><h3 className="faq-question">{q}</h3><p className="faq-answer">{a}</p></article>)}</div>
        </div>
      </section>

      <section className="consult-section" id="consultation">
        <div className="section consult-layout">
          <div className="consult-copy"><div className="section-kicker light-kicker">START A CONVERSATION</div><h2>Let's assess your<br/><em>readiness to build.</em></h2><p>Complete the short profile. Every submission is reviewed before a one-on-one strategy call is scheduled.</p>
            <div className="consult-note"><LockKeyhole size={18}/><span>Your information is used to understand your business background, capital readiness and goals for the consultation.</span></div>
            <div className="contact-points"><div><ShieldCheck/> No consulting fees or deposits</div><div><Clock3/> Readiness-led discussion</div><div><Globe2/> USA & UK campaign focus</div></div>
          </div>
          <div className="form-card">
            {submitted ? <div className="success-state"><div className="success-icon"><Check size={28}/></div><h3>Profile captured in this session.</h3><p>This demo form currently shows a confirmation only. Connect your preferred form backend or CRM before publishing so submissions are delivered to your team.</p><button className="btn btn-primary" onClick={()=>setSubmitted(false)}>Edit my responses</button></div> :
            <form onSubmit={submit}>
              <div className="form-heading"><span>FOUNDER & OPERATOR PROFILE</span><small>* Required fields</small></div>
              <div className="form-grid">
                <label>Full name *<input required name="name" value={form.name} onChange={update} placeholder="First and last name"/></label>
                <label>Business email *<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com"/></label>
                <label>Phone / WhatsApp *<input required name="phone" value={form.phone} onChange={update} placeholder="Country code + number"/></label>
                <label>Current location *<input required name="location" value={form.location} onChange={update} placeholder="City, Country"/></label>
                <fieldset className="form-choice-group full"><legend>Professional background *</legend><div className="choice-options">
                  <label><input required type="radio" name="background" value="Business Owner / Entrepreneur (Non-BPO)" checked={form.background==="Business Owner / Entrepreneur (Non-BPO)"} onChange={update}/>Business owner or entrepreneur</label>
                  <label><input required type="radio" name="background" value="Active Investor / Capital Partner" checked={form.background==="Active Investor / Capital Partner"} onChange={update}/>Active investor or capital partner</label>
                  <label><input required type="radio" name="background" value="IT / Tech Professional Transitioning to Outsourcing" checked={form.background==="IT / Tech Professional Transitioning to Outsourcing"} onChange={update}/>IT or tech professional</label>
                  <label><input required type="radio" name="background" value="Existing Call Center Owner Looking to Pivot to AI & Virtual Operations" checked={form.background==="Existing Call Center Owner Looking to Pivot to AI & Virtual Operations"} onChange={update}/>Existing call center owner</label>
                </div></fieldset>
                <fieldset className="form-choice-group"><legend>Target launch timeline *</legend><div className="choice-options">
                  <label><input required type="radio" name="timeline" value="Immediately" checked={form.timeline==="Immediately"} onChange={update}/>Immediately</label>
                  <label><input required type="radio" name="timeline" value="In the coming months" checked={form.timeline==="In the coming months"} onChange={update}/>In the coming months</label>
                  <label><input required type="radio" name="timeline" value="Still researching and planning" checked={form.timeline==="Still researching and planning"} onChange={update}/>Still researching</label>
                </div></fieldset>
                <fieldset className="form-choice-group"><legend>Received a broker or tender offer? *</legend><div className="choice-options">
                  <label><input required type="radio" name="offer" value="Yes — I want a second opinion / scam check" checked={form.offer==="Yes — I want a second opinion / scam check"} onChange={update}/>Yes, review it with me</label>
                  <label><input required type="radio" name="offer" value="No — I am starting from scratch" checked={form.offer==="No — I am starting from scratch"} onChange={update}/>No, I am starting fresh</label>
                </div></fieldset>
                <label className="full">Business goals and expectations<textarea required rows="4" name="goals" value={form.goals} onChange={update} placeholder="Briefly describe your goals and what you expect from a BPO venture…"/></label>
              </div>
              <button className="btn btn-primary form-submit" type="submit">Request my one-on-one strategy consultation <ArrowUpRight size={17}/></button>
              <p className="form-disclaimer">Submitting this demo form does not guarantee a campaign, contract, income or investment return.</p>
            </form>}
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Workflow size={21}/></span><span>BPO<span className="brand-light">ADVISORY</span></span></a><p>Practical guidance for building compliant, AI-assisted virtual BPO operations focused on USA and UK outbound campaigns.</p><a className="footer-top" href="#home">Back to top <ArrowUpRight size={16}/></a></div>
      <div className="footer-bottom"><span>© BPO Advisory. All rights reserved.</span><span>Built around operational readiness, compliance and verified performance.</span></div>
    </footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
