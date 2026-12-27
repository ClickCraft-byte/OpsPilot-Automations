"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, X, Zap, Workflow,
  Users, BarChart3, CalendarClock, ReceiptText, Settings2, ShieldCheck,
  Clock3, MessageCircle, Sparkles, Play, Mail, ChevronRight, Bot, Layers3,
  Headset, ClipboardCheck, FileSpreadsheet, TicketCheck, Database, GitBranch, Bell, FileText, CircleDollarSign, Search
} from "lucide-react";

const LEADFLOW_URL = "https://opspilot-leadflow.vercel.app/";
const ONBOARDING_URL = "https://opspilot-onboarding-dq7w.vercel.app/";
const SUPPORT_URL = "https://opspilot-support.vercel.app/";

const services = [
  { icon: Users, number: "01", title: "Lead Management", desc: "Capture every enquiry, organise prospects, assign ownership and trigger timely follow-ups from one connected pipeline.", tags: ["Lead capture", "Pipeline", "Follow-up"], url: LEADFLOW_URL },
  { icon: ClipboardCheck, number: "02", title: "Client Onboarding", desc: "Turn a new client into a guided process with welcome steps, information collection, task creation and team updates.", tags: ["Welcome flow", "Forms", "Task routing"], url: ONBOARDING_URL },
  { icon: Headset, number: "03", title: "Customer Support Automations", desc: "Bring customer conversations, ticket organisation, response workflows and team hand-offs into a clearer support operation.", tags: ["Ticket management", "Shared inbox", "AI assistance"], url: SUPPORT_URL },
  { icon: BarChart3, number: "04", title: "Business Reporting", desc: "Bring business data together and turn scattered numbers into clear reports, KPIs and useful summaries.", tags: ["Data consolidation", "KPI dashboards", "Reports"], url: "#contact" }
];

const showcaseFlows = [
  { label: "LEAD INTAKE", title: "Every enquiry gets a next step.", description: "A website enquiry is captured, checked, added to the pipeline and routed to the right person.", trigger: "New website enquiry", nodes: [["Validate lead details", "Check required fields"], ["Create CRM record", "Save source and contact"], ["Assign sales owner", "Route by service or region"], ["Create follow-up", "Notify the assigned owner"]], outputs: ["CRM updated", "Owner assigned", "Follow-up queued"] },
  { label: "CLIENT ONBOARDING", title: "A signed client starts smoothly.", description: "A new client triggers a welcome sequence, collects key information and prepares the team to deliver.", trigger: "Client marked as won", nodes: [["Send welcome pack", "Share next steps"], ["Collect client details", "Form and documents"], ["Create project tasks", "Prepare delivery checklist"], ["Notify the team", "Share onboarding status"]], outputs: ["Welcome sent", "Details collected", "Tasks prepared"] },
  { label: "CUSTOMER SUPPORT", title: "No customer request gets lost.", description: "Incoming support requests are organised, prioritised and sent to the right queue with clear ownership.", trigger: "New support request", nodes: [["Read incoming request", "Capture message and customer"], ["Categorise ticket", "Billing, access or general"], ["Set priority", "Flag urgent requests"], ["Route and notify", "Assign support owner"]], outputs: ["Ticket organised", "Priority set", "Team notified"] },
  { label: "BUSINESS REPORTING", title: "Turn scattered data into decisions.", description: "Operational data is gathered, checked and shaped into a consistent management snapshot.", trigger: "Reporting schedule starts", nodes: [["Collect data sources", "Bring key numbers together"], ["Clean and organise", "Standardise reporting fields"], ["Calculate KPIs", "Prepare key indicators"], ["Build report summary", "Share a readable snapshot"]], outputs: ["Data consolidated", "KPIs prepared", "Report generated"] }
];

const steps = [
  ["01", "Understand the workflow", "We map how work happens today, where time gets lost and what a better process should look like."],
  ["02", "Design the automation", "We propose a practical workflow, the tools involved and what should happen when something goes wrong."],
  ["03", "Build and test", "We configure the integrations, test real-world scenarios and refine the workflow before handover."],
  ["04", "Launch and support", "Your team gets a clear handover, with optional ongoing monitoring and improvements."]
];

const faqs = [
  ["Do I need to change the tools I already use?", "Usually, no. We start by understanding your current tools and look for practical ways to connect them. If a change is genuinely useful, we'll explain why before recommending it."],
  ["Can you automate a process that is unique to my business?", "Yes. The packages are starting points. We scope custom workflows around your process, tools, complexity and desired outcome."],
  ["How long does an automation take?", "A simple workflow may take a few days; multi-step workflows can take longer. We confirm scope and an estimated timeline before work begins."],
  ["What happens if an automation stops working?", "Every implementation includes a defined initial bug-fix window. Ongoing monitoring, troubleshooting and improvements are available through monthly care plans."],
  ["Do you guarantee a specific amount of time or money saved?", "No fixed savings are promised. We identify the repetitive work, agree on what success looks like and help you measure the result after launch."]
];

const plans = [
  { name: "Starter", price: "₹2,999", note: "For one clear, repetitive task", desc: "A focused first step into automation.", features: ["1 simple workflow", "Up to 2 app integrations", "Basic testing & handover", "7-day bug-fix window"], cta: "Start with Starter" },
  { name: "Business", price: "₹7,999", note: "For connected everyday operations", desc: "For teams ready to connect a few steps.", features: ["2–3 connected workflows", "Conditional logic", "Error notifications", "Documentation & handover", "14-day bug-fix window"], popular: true, cta: "Choose Business" },
  { name: "Business Plus", price: "₹14,999", note: "For multi-stage processes", desc: "More moving parts, designed as one system.", features: ["Multiple workflow stages", "More app integrations", "Reporting or monitoring setup", "Detailed documentation", "30-day bug-fix window"], cta: "Discuss a larger workflow" }
];

const care = [
  { name: "Basic Care", price: "₹999", features: ["Basic workflow health checks", "Minor troubleshooting", "Email support"] },
  { name: "Growth Care", price: "₹2,499", features: ["Regular monitoring", "Priority troubleshooting", "Small workflow adjustments"] },
  { name: "Priority Care", price: "₹4,999", features: ["Higher-touch monitoring", "Priority support", "Monthly improvement review"] }
];

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

function Brand() {
  return <a className="brand" href="#home" aria-label="OpsPilot home"><span className="brand-mark"><Workflow size={19}/></span><span>OpsPilot<span className="brand-light"> Automations</span></span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", email: "", business: "", need: "" });
  const [submission, setSubmission] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [website, setWebsite] = useState("");
  const [activeService, setActiveService] = useState(0);
  const [leadDemoOpen, setLeadDemoOpen] = useState(false);
  const [leadDemo, setLeadDemo] = useState({ name: "Aarav Mehta", email: "aarav@example.com", company: "Northstar Studio", source: "Website enquiry" });
  const [demoStage, setDemoStage] = useState(-1);
  const [demoRunning, setDemoRunning] = useState(false);

  const runLeadDemo = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (demoRunning) return;
    setDemoRunning(true);
    setDemoStage(0);
    for (let stage = 1; stage < 4; stage++) {
      await new Promise(resolve => setTimeout(resolve, 850));
      setDemoStage(stage);
    }
    setDemoRunning(false);
  };

  const submitEnquiry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submission === "sending") return;
    setSubmission("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Submission failed");
      setSubmission("success");
      setForm({ name: "", email: "", business: "", need: "" });
      setWebsite("");
    } catch {
      setSubmission("error");
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="announcement"><span className="announcement-dot"/> Practical automation for small businesses <span className="announcement-sep">·</span> Built around your workflow <ArrowUpRight size={13}/></div>
      <header className="site-header">
        <div className="nav-wrap"><Brand/>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {[["Services","#services"],["Automation studio","#automation-studio"],["How it works","#process"],["Pricing","#pricing"],["About","#about"],["FAQs","#faq"]].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
            <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
          </nav>
          <a className="button button-nav" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 }}><span className="eyebrow-line"/> WORK SMARTER. NOT HARDER.</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }}>Less busywork.<br/><span className="gradient-text">More business.</span></motion.h1>
            <motion.p className="hero-lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .35 }}>We connect the tools you already use and automate the repetitive work slowing your business down.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .48 }}><a className="button button-primary" href="#contact">Automate your workflow <ArrowRight size={17}/></a><a className="text-link" href="#automation-studio"><span className="play-icon"><Play size={12} fill="currentColor"/></span> Explore automation studio</a></motion.div>
            <motion.div className="hero-proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}><div className="proof-avatars"><span>◎</span><span>↗</span><span>✳</span></div><p><strong>Made for growing teams</strong><br/>Practical systems. Clear handovers.</p></motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .9, delay: .25 }}>
            <div className="visual-glow"/>
            <div className="workflow-window">
              <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>WORKFLOW / LEAD INTAKE</span><span className="live-pill"><b/> ACTIVE</span></div>
              <div className="workflow-content">
                <div className="workflow-heading"><div><small>YOUR AUTOMATION FLOW</small><h3>New lead, handled.</h3></div><span className="flow-icon"><Zap size={17}/></span></div>
                <div className="flow-stack">
                  <div className="flow-node"><span className="node-icon node-blue"><Mail size={17}/></span><div><b>New enquiry received</b><small>Website form · Just now</small></div><span className="node-check"><Check size={13}/></span></div>
                  <div className="flow-connector"><span/></div>
                  <div className="flow-node"><span className="node-icon node-purple"><Layers3 size={17}/></span><div><b>Lead added to CRM</b><small>Contact details synced</small></div><span className="node-check"><Check size={13}/></span></div>
                  <div className="flow-connector"><span/></div>
                  <div className="flow-node"><span className="node-icon node-green"><MessageCircle size={17}/></span><div><b>Team notified</b><small>Follow-up task created</small></div><span className="node-check"><Check size={13}/></span></div>
                </div>
                <div className="flow-footer"><span><span className="success-dot"/> 3 steps completed</span><span>View workflow <ArrowUpRight size={13}/></span></div>
              </div>
            </div>
            <motion.div className="floating-note note-top" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><span className="note-symbol"><Clock3 size={15}/></span><span><b>Less manual work</b><small>More time for your team</small></span></motion.div>
            <motion.div className="floating-note note-bottom" animate={{ y: [0, 7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}><span className="note-symbol note-green"><ShieldCheck size={16}/></span><span><b>Built with care</b><small>Tested before handover</small></span></motion.div>
          </motion.div>
        </div>
        <div className="hero-bottom"><span>WE HELP YOU AUTOMATE</span><div><span>LEAD MANAGEMENT</span><i/> <span>CLIENT ONBOARDING</span><i/> <span>CUSTOMER SUPPORT</span><i/> <span>BUSINESS REPORTING</span></div></div>
      </section>

      <section className="trust-strip"><div className="section-shell trust-inner"><span>GOOD AUTOMATION SHOULD FEEL SIMPLE.</span><p>Designed for agencies, consultants, service businesses and lean teams.</p></div></section>

      <section className="section-shell section-pad" id="services">
        <Reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> WHAT WE AUTOMATE</div><h2>Make the everyday<br/><span className="muted-gradient">work work for you.</span></h2></div><p className="section-intro">From lead capture to client delivery, customer support and reporting, we connect the important parts of your business.</p></div></Reveal>
        <div className="services-grid services-grid-four">{services.map((s, i) => { const Icon = s.icon; return <Reveal key={s.number} delay={i * .06}><button className={`service-card ${activeService === i ? "service-active" : ""}`} onMouseEnter={() => setActiveService(i)} onFocus={() => setActiveService(i)} onClick={() => { setActiveService(i); if (i < 3) window.location.href = s.url; else document.getElementById("contact")?.scrollIntoView({behavior:"smooth"}); }}><div className="service-top"><span className="service-icon"><Icon size={21}/></span><span className="service-number">{s.number}</span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="tag-row">{s.tags.map(t => <span key={t}>{t}</span>)}</div><div className="service-arrow"><ArrowUpRight size={17}/></div></button></Reveal> })}</div>
        <div className="services-foot"><span><Sparkles size={15}/> Have a different process in mind?</span><a href="#contact">Tell us what you want to improve <ArrowRight size={15}/></a></div>
      </section>

      <section className="automation-studio-section" id="automation-studio">
        <div className="section-shell section-pad">
          <Reveal><div className="section-heading studio-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> INSIDE THE AUTOMATION STUDIO</div><h2>See the work<br/><span className="gradient-text">happen automatically.</span></h2></div><p className="section-intro">Explore how the four OpsPilot systems connect triggers, decisions and actions. These are illustrative workflow previews, not live customer data.</p></div></Reveal>
          <div className="studio-shell">
            <div className="studio-sidebar"><div className="studio-sidebar-top"><span className="studio-app-icon"><Workflow size={17}/></span><div><b>OpsPilot Flow</b><small>WORKSPACE / AUTOMATIONS</small></div><span className="studio-live"><i/> DEMO</span></div><div className="studio-side-label">WORKFLOW LIBRARY</div>
              {services.map((service, i) => { const Icon = service.icon; return <button key={service.number} className={`studio-nav-item ${activeService === i ? "selected" : ""}`} onClick={() => setActiveService(i)}><Icon size={16}/><span>{service.title}</span><small>{service.number}</small></button>; })}
              <div className="studio-sidebar-bottom"><span className="studio-avatar">OP</span><div><b>OpsPilot workspace</b><small>Illustrative preview</small></div></div>
            </div>
            <div className="studio-main"><div className="studio-toolbar"><div><span>WORKFLOWS</span><ChevronRight size={13}/><b>{showcaseFlows[activeService].label}</b></div><span className="studio-draft"><i/> READY TO PREVIEW</span></div>
              <div className="studio-title-row"><div><small>WORKFLOW OVERVIEW</small><h3>{showcaseFlows[activeService].title}</h3><p>{showcaseFlows[activeService].description}</p></div><span className="studio-version">v1.0 <Check size={12}/></span></div>
              <div className="workflow-canvas"><div className="canvas-grid"/><div className="canvas-trigger"><span className="canvas-icon trigger-icon"><Zap size={16}/></span><div><small>TRIGGER / WHEN THIS HAPPENS</small><b>{showcaseFlows[activeService].trigger}</b></div><span className="canvas-port"/></div>
                <div className="canvas-connector"><i/></div><div className="canvas-node-grid">{showcaseFlows[activeService].nodes.map((node, i) => <div className="canvas-node-wrap" key={node[0]}><div className={`canvas-node node-tone-${i}`}><span className="canvas-icon"><>{[<Database size={15}/>,<GitBranch size={15}/>,<Bell size={15}/>,<FileText size={15}/>][i]}</></span><div><small>STEP 0{i+1}</small><b>{node[0]}</b><p>{node[1]}</p></div><span className="canvas-node-check"><Check size={11}/></span></div>{i < 3 && <div className="canvas-connector short"><i/></div>}</div>)}</div>
                <div className="canvas-end"><span className="canvas-end-icon"><Check size={14}/></span><div><small>WORKFLOW OUTPUT</small><b>Actions prepared successfully</b></div></div>
              </div>
              <div className="studio-bottom-row"><div className="studio-output-list"><small>EXPECTED OUTPUTS</small><div>{showcaseFlows[activeService].outputs.map((o,i)=><span key={o}><Check size={12}/>{o}</span>)}</div></div><div className="studio-actions"><button type="button" className="studio-simulate" onClick={() => { setActiveService(0); setLeadDemoOpen(true); }}><Play size={12} fill="currentColor"/> Run interactive demo</button><a href={activeService < 3 ? services[activeService].url : "#contact"} className="studio-open-link">{activeService < 3 ? "Open product" : "Discuss reporting"} <ArrowUpRight size={15}/></a></div></div>
            </div>
            <aside className="studio-inspector"><div className="inspector-head"><span>RUN INSPECTOR</span><span className="inspector-dots">•••</span></div><div className="inspector-status"><i/> Simulation ready</div><div className="inspector-metric"><small>WORKFLOW STEPS</small><b>04</b><span>Connected actions</span></div><div className="inspector-metric"><small>OUTPUTS</small><b>03</b><span>Prepared in this preview</span></div><div className="inspector-log"><small>ACTIVITY LOG</small>{["Trigger received","Conditions checked","Actions prepared","Workflow completed"].map((line,i)=><div key={line}><i className={i===3?"log-green":""}/><span>{line}</span><time>{`0${i+1}`}</time></div>)}</div><div className="inspector-note"><ShieldCheck size={15}/><p>Preview only. No external apps are connected and no records are changed.</p></div></aside>
          </div>
          <div className="studio-mobile-tabs">{services.map((service,i)=><button key={service.number} className={activeService===i?"selected":""} onClick={()=>setActiveService(i)}>{service.number}</button>)}</div>
        </div>
      </section>

      <AnimatePresence>
        {leadDemoOpen && <motion.div className="demo-overlay" role="dialog" aria-modal="true" aria-labelledby="lead-demo-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setLeadDemoOpen(false); }}>
          <motion.div className="lead-demo-modal" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} transition={{ duration: .25 }}>
            <div className="demo-modal-top"><div><span className="demo-kicker"><span/> INTERACTIVE WORKFLOW DEMO</span><h2 id="lead-demo-title">Lead Management Automation</h2><p>See how a new enquiry can move from capture to a notified sales team.</p></div><button className="demo-close" onClick={() => setLeadDemoOpen(false)} aria-label="Close demo"><X size={19}/></button></div>
            <div className="demo-modal-grid">
              <form className="demo-input-panel" onSubmit={runLeadDemo}>
                <div className="demo-panel-heading"><span>01 / SAMPLE LEAD</span><span className="demo-label">EDIT THE DETAILS</span></div>
                <label>Lead name<input required value={leadDemo.name} onChange={e => {setLeadDemo({...leadDemo,name:e.target.value});setDemoStage(-1);}} /></label>
                <label>Email address<input required type="email" value={leadDemo.email} onChange={e => {setLeadDemo({...leadDemo,email:e.target.value});setDemoStage(-1);}} /></label>
                <label>Company<input required value={leadDemo.company} onChange={e => {setLeadDemo({...leadDemo,company:e.target.value});setDemoStage(-1);}} /></label>
                <label>Enquiry source<select value={leadDemo.source} onChange={e => {setLeadDemo({...leadDemo,source:e.target.value});setDemoStage(-1);}}><option>Website enquiry</option><option>Contact form</option><option>Referral</option><option>Social media</option></select></label>
                <button className="button button-primary button-full demo-run" type="submit" disabled={demoRunning}>{demoRunning ? <><span className="demo-spinner"/> Running workflow…</> : <><Play size={15} fill="currentColor"/> {demoStage === 3 ? "Run demo again" : "Run automation demo"}</>}</button>
                <small className="demo-disclaimer">Demo only — no real email, CRM record or notification is created.</small>
              </form>
              <div className="demo-flow-panel">
                <div className="demo-panel-heading"><span>02 / AUTOMATION FLOW</span><span className={`demo-status ${demoStage === 3 ? "complete" : demoRunning ? "running" : ""}`}><i/>{demoStage === 3 ? "COMPLETED" : demoRunning ? "RUNNING" : "READY TO TEST"}</span></div>
                <div className="demo-flow-list">
                  {[
                    {icon: Mail,title:"Capture new enquiry",detail:"Website form receives lead details",done:"Lead details captured"},
                    {icon: Layers3,title:"Create or update CRM record",detail:"Save contact and source in your lead list",done:"CRM record prepared"},
                    {icon: Zap,title:"Assign follow-up",detail:"Create a task for the sales owner",done:"Follow-up task created"},
                    {icon: MessageCircle,title:"Notify your team",detail:"Send an internal lead alert",done:"Team notification prepared"}
                  ].map((step, i) => { const StepIcon = step.icon; const complete = demoStage >= i; return <div className={`demo-flow-step ${complete ? "step-complete" : ""} ${demoStage === i && demoRunning ? "step-current" : ""}`} key={step.title}><div className="demo-step-icon"><StepIcon size={17}/></div><div className="demo-step-copy"><b>{step.title}</b><small>{complete ? step.done : step.detail}</small></div><span className="demo-step-state">{complete ? <Check size={14}/> : String(i + 1).padStart(2,"0")}</span></div>; })}
                </div>
                <div className="demo-result"><div className="demo-result-icon"><Check size={16}/></div><div><b>{demoStage === 3 ? "Workflow simulation complete" : "What this workflow achieves"}</b><p>{demoStage === 3 ? `${leadDemo.name} from ${leadDemo.company} has passed through all four demo stages.` : "A consistent process for capturing leads, organising follow-ups and alerting the right people."}</p></div></div>
              </div>
            </div>
            <div className="demo-modal-footer"><span><ShieldCheck size={14}/> Illustrative simulation — not connected to live business tools.</span><a href="#contact" onClick={() => setLeadDemoOpen(false)}>Request this automation <ArrowRight size={14}/></a></div>
          </motion.div>
        </motion.div>}
      </AnimatePresence>

      <section className="process-section" id="process"><div className="section-shell section-pad"><Reveal><div className="center-heading"><div className="eyebrow"><span className="eyebrow-line"/> A CLEAR, COLLABORATIVE PROCESS</div><h2>From messy process<br/>to <span className="gradient-text">smooth operation.</span></h2><p>No unnecessary complexity. Just a clear plan, thoughtful implementation and a proper handover.</p></div></Reveal><div className="process-grid">{steps.map((s, i) => <Reveal key={s[0]} delay={i * .1}><div className="process-card"><span className="process-number">{s[0]}</span><div className="process-line"><i/></div><h3>{s[1]}</h3><p>{s[2]}</p></div></Reveal>)}</div></div></section>

      <section className="section-shell section-pad" id="pricing"><Reveal><div className="section-heading pricing-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> SIMPLE STARTING POINTS</div><h2>Clear scope.<br/><span className="muted-gradient">Straightforward pricing.</span></h2></div><p className="section-intro">Every business is different. These packages are starting points; final pricing depends on your tools, workflow complexity and scope.</p></div></Reveal>
        <div className="pricing-grid">{plans.map((p, i) => <Reveal key={p.name} delay={i * .08}><div className={`price-card ${p.popular ? "price-featured" : ""}`}>{p.popular && <div className="popular-label"><Sparkles size={12}/> MOST POPULAR</div>}<div className="price-top"><span>{p.name}</span><span className="price-dot"/></div><p className="price-note">{p.note}</p><div className="price-amount">{p.price}<small> / project</small></div><p className="price-desc">{p.desc}</p><div className="price-divider"/><ul>{p.features.map(f => <li key={f}><Check size={15}/>{f}</li>)}</ul><a className={p.popular ? "button button-primary button-full" : "button button-outline button-full"} href={`#contact`}>{p.cta}<ArrowRight size={15}/></a></div></Reveal>)}</div>
        <div className="pricing-disclaimer"><ShieldCheck size={16}/><p><strong>Good to know:</strong> Package prices are indicative starting prices, not fixed quotes. Third-party subscriptions, premium app plans and major scope changes are not included unless agreed in writing.</p></div>
        <div className="care-block"><div className="care-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> AFTER LAUNCH</div><h3>Keep things running smoothly.</h3></div><p>Optional monthly care for monitoring, troubleshooting and small improvements.</p></div><div className="care-grid">{care.map(c => <div className="care-card" key={c.name}><div><b>{c.name}</b><span>{c.price}<small>/mo</small></span></div><ul>{c.features.map(f => <li key={f}><Check size={13}/>{f}</li>)}</ul></div>)}</div></div>
      </section>

      <section className="about-section" id="about"><div className="section-shell section-pad about-grid"><Reveal><div className="about-visual"><div className="about-orbit orbit-one"/><div className="about-orbit orbit-two"/><div className="about-core"><Workflow size={40}/><span>OP</span></div><div className="orbit-chip chip-a"><Zap size={15}/> AUTOMATE</div><div className="orbit-chip chip-b"><Layers3 size={15}/> CONNECT</div><div className="orbit-chip chip-c"><Check size={15}/> SIMPLIFY</div></div></Reveal><Reveal delay={.1}><div className="about-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE IDEA BEHIND OPSPILOT</div><h2>Technology should<br/>give you <span className="gradient-text">time back.</span></h2><p>OpsPilot Automations is built around a simple belief: small businesses deserve practical systems that make everyday work easier.</p><p>We focus on understanding your process first, choosing the right tools second, and building only what genuinely helps. No complicated tech for the sake of it.</p><div className="about-points"><span><Check size={15}/> Practical before flashy</span><span><Check size={15}/> Clear scope and handover</span><span><Check size={15}/> Built around your tools</span></div><a className="text-link" href="#contact">Let's talk about your workflow <ArrowRight size={16}/></a></div></Reveal></div></section>

      <section className="section-shell section-pad" id="faq"><Reveal><div className="section-heading faq-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> GOOD QUESTIONS</div><h2>Before we <span className="muted-gradient">get started.</span></h2></div><p className="section-intro">A few things you might want to know before bringing automation into your business.</p></div></Reveal><div className="faq-list">{faqs.map(([q, a], i) => <div className={`faq-item ${faqOpen === i ? "faq-open" : ""}`} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)}><span><i>0{i + 1}</i>{q}</span><ChevronDown size={19}/></button><AnimatePresence initial={false}>{faqOpen === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .28 }}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></section>

      <section className="contact-section" id="contact"><div className="section-shell section-pad contact-grid"><Reveal><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line"/> LET'S MAKE WORK FLOW</div><h2>What's taking<br/>too much <span className="gradient-text">of your time?</span></h2><p>Tell us a little about your process. We'll take a look and discuss whether automation is a good fit.</p><div className="contact-note"><span><MessageCircle size={18}/></span><div><b>No pressure. No complicated pitch.</b><small>Just a practical conversation about your workflow.</small></div></div><div className="contact-email"><Mail size={16}/><span>Use the enquiry form and your message will be delivered to our configured business inbox.</span></div></div></Reveal><Reveal delay={.1}><form className="contact-form" onSubmit={submitEnquiry}><div className="form-heading"><span>START A CONVERSATION</span><span className="form-step">01 / 01</span></div><h3>Tell us what you need.</h3><p>Share a few details. Your enquiry will be sent securely to our configured business inbox.</p><div className="form-row"><label>Your name<input required maxLength={100} autoComplete="name" value={form.name} onChange={e => {setForm({...form, name:e.target.value}); setSubmission("idle");}} placeholder="e.g. Alex Sharma"/></label><label>Work email<input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={e => {setForm({...form, email:e.target.value}); setSubmission("idle");}} placeholder="you@company.com"/></label></div><label>Business / company<input maxLength={140} autoComplete="organization" value={form.business} onChange={e => {setForm({...form, business:e.target.value}); setSubmission("idle");}} placeholder="Your business name"/></label><label>What would you like to automate?<textarea required minLength={10} maxLength={3000} rows={4} value={form.need} onChange={e => {setForm({...form, need:e.target.value}); setSubmission("idle");}} placeholder="Tell us about the repetitive task or process..."/></label><div className="website-field" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)}/></label></div><button className="button button-primary button-full" type="submit" disabled={submission === "sending"}>{submission === "sending" ? "Sending enquiry…" : "Send enquiry"} <ArrowRight size={16}/></button><small className="form-disclaimer"><ShieldCheck size={13}/> Your details are used only to respond to this enquiry. They are not displayed publicly.</small>{submission === "success" && <p className="form-success" role="status"><Check size={14}/> Enquiry sent successfully. We'll be in touch.</p>}{submission === "error" && <p className="form-error" role="alert">We couldn't send your enquiry. Please try again in a moment.</p>}</form></Reveal></div></section>

      <footer className="footer"><div className="section-shell"><div className="footer-top"><div><Brand/><p>Your business. Running smarter.</p></div><div className="footer-links"><a href="#services">Services</a><a href="#process">How it works</a><a href="#pricing">Pricing</a><a href="#about">About</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></div><a href="#home" className="back-top">Back to top <ArrowUpRight size={15}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} OpsPilot Automations. All rights reserved.</span><span>Thoughtful systems. Better workdays.</span></div></div></footer>
    </main>
  );
}
