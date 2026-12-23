"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, X, Zap, Workflow,
  Users, BarChart3, CalendarClock, ReceiptText, Settings2, ShieldCheck,
  Clock3, MessageCircle, Sparkles, Play, Mail, ChevronRight, Bot, Layers3,
  Database, GitBranch, Gauge, UserRoundCheck, ClipboardCheck, BellRing,
  CalendarCheck, FileText, RefreshCw, CheckCircle2, AlertTriangle
} from "lucide-react";

const services = [
  { icon: Users, number: "01", title: "Lead management", desc: "Capture enquiries, organise prospects, assign follow-ups and keep every opportunity moving.", tags: ["Lead capture", "CRM updates", "Follow-up alerts"] },
  { icon: Workflow, number: "02", title: "Client onboarding", desc: "Turn a signed deal into a smooth welcome experience with forms, tasks and notifications.", tags: ["Welcome sequences", "Task creation", "Document flow"] },
  { icon: BarChart3, number: "03", title: "Business reporting", desc: "Bring scattered information together and deliver useful reports without spreadsheet busywork.", tags: ["Data sync", "Weekly reports", "KPI summaries"] },
  { icon: CalendarClock, number: "04", title: "Appointments & follow-ups", desc: "Reduce missed meetings with confirmations, reminders and thoughtful post-meeting actions.", tags: ["Booking alerts", "Reminders", "No-show follow-up"] },
  { icon: ReceiptText, number: "05", title: "Invoice reminders", desc: "Keep payment follow-ups consistent with scheduled reminders and clear internal visibility.", tags: ["Due-date alerts", "Reminder sequences", "Status tracking"] },
  { icon: Settings2, number: "06", title: "Internal workflows", desc: "Connect the everyday tools your team uses and remove repetitive hand-offs between them.", tags: ["App integrations", "Approvals", "Team notifications"] }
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
  const [leadDemo, setLeadDemo] = useState({ name: "Aarav Mehta", email: "aarav@example.com", company: "Northstar Studio", source: "Website enquiry", budget: "₹25,000–₹50,000", need: "Lead generation and CRM automation", urgency: "This week" });
  const [demoStage, setDemoStage] = useState(-1);
  const [demoRunning, setDemoRunning] = useState(false);
  const [demoRunId, setDemoRunId] = useState(0);

  const leadScore = Math.min(100, 35 + (leadDemo.budget === "₹50,000+" ? 30 : leadDemo.budget === "₹25,000–₹50,000" ? 22 : leadDemo.budget === "₹10,000–₹25,000" ? 12 : 5) + (leadDemo.urgency === "Immediately" ? 20 : leadDemo.urgency === "This week" ? 14 : 5) + (leadDemo.source === "Referral" ? 15 : leadDemo.source === "Website enquiry" ? 10 : 4));
  const leadPriority = leadScore >= 75 ? "HOT" : leadScore >= 55 ? "WARM" : "NURTURE";
  const assignedOwner = leadScore >= 75 ? "Senior sales team" : leadScore >= 55 ? "Growth team" : "Nurture queue";
  const responseSla = leadScore >= 75 ? "Within 15 minutes" : leadScore >= 55 ? "Within 2 business hours" : "Within 1 business day";
  const automationSteps = [
    { icon: Mail, title: "Capture incoming enquiry", detail: "Receive form submission and validate required fields", done: "Enquiry captured and required fields validated", system: "Website form" },
    { icon: Database, title: "Normalise and enrich lead data", detail: "Clean contact details, standardise company and source fields", done: "Contact data cleaned and standardised", system: "Data processing" },
    { icon: RefreshCw, title: "Check for duplicate contacts", detail: "Search the CRM using email and company identifiers", done: "Duplicate check completed; existing record safely handled", system: "CRM lookup" },
    { icon: ClipboardCheck, title: "Qualify the opportunity", detail: "Evaluate budget, requirement and buying timeline", done: `Lead qualified as ${leadPriority.toLowerCase()} priority`, system: "Qualification rules" },
    { icon: Gauge, title: "Calculate lead score", detail: "Apply scoring rules to urgency, budget and source", done: `Lead score calculated: ${leadScore}/100`, system: "Lead scoring" },
    { icon: GitBranch, title: "Route to the right sales queue", detail: "Choose the owner based on score and qualification", done: `Routed to ${assignedOwner}`, system: "Conditional routing" },
    { icon: UserRoundCheck, title: "Assign owner and response SLA", detail: "Set accountability and the expected first-response time", done: `${assignedOwner} assigned · ${responseSla}`, system: "Task management" },
    { icon: CalendarCheck, title: "Schedule follow-up sequence", detail: "Prepare the next action and reminder based on lead priority", done: leadPriority === "HOT" ? "Immediate call task and same-day reminder prepared" : leadPriority === "WARM" ? "Personalised follow-up task and 2-day reminder prepared" : "Nurture email task and 5-day reminder prepared", system: "Follow-up scheduler" },
    { icon: BellRing, title: "Notify the sales team", detail: "Prepare an internal alert with lead context and next action", done: "Team alert prepared with owner, score and SLA", system: "Team notifications" },
    { icon: FileText, title: "Update pipeline and activity log", detail: "Prepare CRM stage, audit entry and reporting event", done: "Pipeline record and activity log prepared", system: "CRM + reporting" }
  ];

  const runLeadDemo = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (demoRunning) return;
    setDemoRunning(true);
    setDemoRunId(id => id + 1);
    setDemoStage(0);
    for (let stage = 1; stage < automationSteps.length; stage++) {
      await new Promise(resolve => setTimeout(resolve, 650));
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
            {[["Services","#services"],["How it works","#process"],["Pricing","#pricing"],["About","#about"],["FAQs","#faq"]].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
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
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .48 }}><a className="button button-primary" href="#contact">Automate your workflow <ArrowRight size={17}/></a><a className="text-link" href="#services"><span className="play-icon"><Play size={12} fill="currentColor"/></span> Explore what we do</a></motion.div>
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
        <div className="hero-bottom"><span>WE HELP YOU AUTOMATE</span><div><span>LEAD MANAGEMENT</span><i/> <span>CLIENT OPERATIONS</span><i/> <span>REPORTING</span><i/> <span>TEAM WORKFLOWS</span></div></div>
      </section>

      <section className="trust-strip"><div className="section-shell trust-inner"><span>GOOD AUTOMATION SHOULD FEEL SIMPLE.</span><p>Designed for agencies, consultants, service businesses and lean teams.</p></div></section>

      <section className="section-shell section-pad" id="services">
        <Reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> WHAT WE AUTOMATE</div><h2>Make the everyday<br/><span className="muted-gradient">work work for you.</span></h2></div><p className="section-intro">From the first customer enquiry to the final invoice reminder, we help remove repetitive steps from the way your business runs.</p></div></Reveal>
        <div className="services-grid">{services.map((s, i) => { const Icon = s.icon; return <Reveal key={s.number} delay={i * .06}><button className={`service-card ${activeService === i ? "service-active" : ""}`} onMouseEnter={() => setActiveService(i)} onFocus={() => setActiveService(i)} onClick={() => { setActiveService(i); if (i === 0) { setLeadDemoOpen(true); setDemoStage(-1); } }}><div className="service-top"><span className="service-icon"><Icon size={21}/></span><span className="service-number">{s.number}</span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="tag-row">{s.tags.map(t => <span key={t}>{t}</span>)}</div><div className="service-arrow"><ArrowUpRight size={17}/></div></button></Reveal> })}</div>
        <div className="services-foot"><span><Sparkles size={15}/> Have a different process in mind?</span><a href="#contact">Tell us what you want to improve <ArrowRight size={15}/></a></div>
      </section>

      <AnimatePresence>
        {leadDemoOpen && <motion.div className="demo-overlay" role="dialog" aria-modal="true" aria-labelledby="lead-demo-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setLeadDemoOpen(false); }}>
          <motion.div className="lead-demo-modal lead-demo-modal-pro" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} transition={{ duration: .25 }}>
            <div className="demo-modal-top"><div><span className="demo-kicker"><span/> OPSPILOT LIVE SANDBOX · WORKFLOW 01</span><h2 id="lead-demo-title">Lead Management Automation</h2><p>A complete lead lifecycle: capture, qualify, score, route, follow up and report.</p></div><button className="demo-close" onClick={() => setLeadDemoOpen(false)} aria-label="Close demo"><X size={19}/></button></div>
            <div className="demo-kpi-strip">
              <div><small>LEAD SCORE</small><b>{demoStage >= 4 ? `${leadScore}/100` : "— / 100"}</b><span>{demoStage >= 4 ? leadPriority + " PRIORITY" : "Awaiting analysis"}</span></div>
              <div><small>ASSIGNED QUEUE</small><b>{demoStage >= 5 ? assignedOwner : "Not assigned"}</b><span>Dynamic routing</span></div>
              <div><small>RESPONSE SLA</small><b>{demoStage >= 6 ? responseSla : "Not set"}</b><span>Based on lead score</span></div>
              <div><small>WORKFLOW STATUS</small><b>{demoStage === 9 ? "Completed" : demoRunning ? "Processing" : "Ready"}</b><span>Run #{demoRunId || "—"}</span></div>
            </div>
            <div className="demo-modal-grid demo-modal-grid-pro">
              <form className="demo-input-panel" onSubmit={runLeadDemo}>
                <div className="demo-panel-heading"><span>01 / INCOMING LEAD</span><span className="demo-label">CONFIGURE TEST DATA</span></div>
                <label>Lead name<input required maxLength={80} value={leadDemo.name} onChange={e => {setLeadDemo({...leadDemo,name:e.target.value});setDemoStage(-1);}} /></label>
                <label>Work email<input required type="email" maxLength={120} value={leadDemo.email} onChange={e => {setLeadDemo({...leadDemo,email:e.target.value});setDemoStage(-1);}} /></label>
                <label>Company<input required maxLength={100} value={leadDemo.company} onChange={e => {setLeadDemo({...leadDemo,company:e.target.value});setDemoStage(-1);}} /></label>
                <label>Enquiry source<select value={leadDemo.source} onChange={e => {setLeadDemo({...leadDemo,source:e.target.value});setDemoStage(-1);}}><option>Website enquiry</option><option>Contact form</option><option>Referral</option><option>Social media</option><option>Partner network</option></select></label>
                <label>Estimated project budget<select value={leadDemo.budget} onChange={e => {setLeadDemo({...leadDemo,budget:e.target.value});setDemoStage(-1);}}><option>Below ₹10,000</option><option>₹10,000–₹25,000</option><option>₹25,000–₹50,000</option><option>₹50,000+</option></select></label>
                <label>Buying timeline<select value={leadDemo.urgency} onChange={e => {setLeadDemo({...leadDemo,urgency:e.target.value});setDemoStage(-1);}}><option>Immediately</option><option>This week</option><option>This month</option><option>Just researching</option></select></label>
                <label>What do they need?<textarea rows={2} maxLength={240} value={leadDemo.need} onChange={e => {setLeadDemo({...leadDemo,need:e.target.value});setDemoStage(-1);}} /></label>
                <button className="button button-primary button-full demo-run" type="submit" disabled={demoRunning}>{demoRunning ? <><span className="demo-spinner"/> Processing {Math.max(0,demoStage + 1)}/10…</> : <><Play size={15} fill="currentColor"/> {demoStage === 9 ? "Run workflow again" : "Run full automation"}</>}</button>
                <small className="demo-disclaimer">Sandbox simulation only. No external CRM, email, task manager or notification service is contacted.</small>
              </form>
              <div className="demo-flow-panel demo-flow-panel-pro">
                <div className="demo-panel-heading"><span>02 / AUTOMATION ENGINE</span><span className={`demo-status ${demoStage === 9 ? "complete" : demoRunning ? "running" : ""}`}><i/>{demoStage === 9 ? "ALL SYSTEMS COMPLETE" : demoRunning ? "WORKFLOW RUNNING" : "READY TO EXECUTE"}</span></div>
                <div className="demo-progress-wrap"><div className="demo-progress-meta"><span>Execution progress</span><b>{demoStage < 0 ? "0%" : `${Math.round(((demoStage + 1) / 10) * 100)}%`}</b></div><div className="demo-progress-track"><i style={{width: `${demoStage < 0 ? 0 : ((demoStage + 1) / 10) * 100}%`}}/></div></div>
                <div className="demo-flow-list demo-flow-list-pro">
                  {automationSteps.map((step, i) => { const StepIcon = step.icon; const complete = demoStage >= i; return <div className={`demo-flow-step ${complete ? "step-complete" : ""} ${demoStage === i && demoRunning ? "step-current" : ""}`} key={step.title}><div className="demo-step-icon"><StepIcon size={16}/></div><div className="demo-step-copy"><b>{step.title}</b><small>{complete ? step.done : step.detail}</small><em>{step.system}</em></div><span className="demo-step-state">{complete ? <Check size={14}/> : String(i + 1).padStart(2,"0")}</span></div>; })}
                </div>
                <div className="demo-result demo-result-pro"><div className="demo-result-icon">{demoStage === 9 ? <CheckCircle2 size={17}/> : <AlertTriangle size={16}/>}</div><div><b>{demoStage === 9 ? "Lead successfully processed" : "Awaiting workflow execution"}</b><p>{demoStage === 9 ? `${leadDemo.name} at ${leadDemo.company} was scored ${leadScore}/100, routed to ${assignedOwner}, with a ${responseSla.toLowerCase()} response target.` : "Run the workflow to see qualification rules, priority scoring, ownership and follow-up logic in action."}</p></div></div>
              </div>
            </div>
            <div className="demo-modal-footer"><span><ShieldCheck size={14}/> Illustrative sandbox — all records and actions are simulated.</span><a href="#contact" onClick={() => setLeadDemoOpen(false)}>Build this for my business <ArrowRight size={14}/></a></div>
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
