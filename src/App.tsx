import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import {
  Activity, ArrowDownToLine, ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, CircleHelp,
  Clock3, ExternalLink, FileCheck2, FileText, Globe2, GraduationCap, House, Info, LogIn,
  LogOut, Menu, Moon, Plus, Search, ShieldCheck, Sparkles, Sun, Trash2, TriangleAlert,
  X,
} from "lucide-react";
import {
  api, formatDate, getGuestSession, statusClass, statusLabel,
} from "./api";
import type { Claim, Evidence, Report, Stats } from "./api";
import {
  Cell, Pie, PieChart, ResponsiveContainer, Tooltip,
} from "recharts";

const navigation = [
  { to: "/app/dashboard", label: "Overview", icon: House },
  { to: "/app/analyze", label: "Analyze content", icon: Plus },
  { to: "/app/history", label: "Analysis history", icon: Clock3 },
  { to: "/app/sources", label: "Sources", icon: Globe2 },
  { to: "/app/assistant", label: "AI assistant", icon: Sparkles },
  { to: "/app/learning", label: "Media literacy", icon: GraduationCap },
];

function Logo({ small = false }: { small?: boolean }) {
  return <Link to="/" className="brand"><span className="brand-mark"><ShieldCheck size={small ? 18 : 21} /></span><span>verity<span className="brand-ai">ai</span></span></Link>;
}

function AppLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    getGuestSession().then(({ user: sessionUser }) => setUser(sessionUser)).catch(() => setUser(null));
  }, []);
  function signOut() {
    localStorage.removeItem("verityai_token");
    setUser(null);
    navigate("/");
  }
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top"><Logo /><button className="icon-btn mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
        <div className="workspace-switch"><span className="workspace-avatar">V</span><span><b>Verity workspace</b><small>Demo environment</small></span><ChevronDown size={15} /></div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="side-nav">
          {navigation.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? "nav-active" : ""}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{label === "Analyze content" && <span className="nav-add"><Plus size={14} /></span>}</NavLink>)}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-note"><div className="note-icon"><Info size={16} /></div><div><b>Evidence, not verdicts.</b><p>Warnings are prompts to investigate, not proof of falsehood.</p></div></div>
        <NavLink to="/app/settings" className="profile-link"><span className="profile-avatar">{user?.name?.slice(0, 1).toUpperCase() ?? "G"}</span><span><b>{user?.name ?? "Guest researcher"}</b><small>{user?.email ?? "Local demo account"}</small></span><ChevronDown size={15} /></NavLink>
        <div className="sidebar-account"><Link to="/login" className="muted-link"><LogIn size={15} /> Sign in</Link><button className="muted-link" onClick={signOut}><LogOut size={15} /> Sign out</button></div>
      </aside>
      {menuOpen && <button className="mobile-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
      <main className="main-area">
        <header className="topbar"><button className="icon-btn menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={20} /></button><div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><span className="crumb-current">Research desk</span></div><div className="topbar-actions"><span className="demo-pill"><span /> DEMO MODE</span><Link to="/app/analyze" className="button button-primary button-small"><Plus size={15} /> New analysis</Link></div></header>
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}

function Landing() {
  return <div className="landing">
    <header className="landing-nav"><Logo /><nav><a href="#features">Platform</a><a href="#how">How it works</a><Link to="/app/learning">Learn</Link></nav><div className="landing-auth"><Link to="/login" className="text-link">Sign in</Link><Link to="/register" className="button button-dark button-small">Create account <ArrowRight size={15} /></Link></div></header>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> A calmer way to check what you read</div><h1>Think clearly.<br /><span>Check carefully.</span></h1><p className="hero-subtitle">Make sense of the claims in your feed. VerityAI helps you slow down, examine evidence, and decide what deserves a closer look.</p><div className="hero-actions"><Link to="/app/analyze" className="button button-primary">Analyze a story <ArrowRight size={17} /></Link><a className="button button-light" href="#how"><span className="play-mark">▶</span> See how it works</a></div><div className="hero-footnote"><ShieldCheck size={16} /> Evidence-first analysis <span className="tiny-divider" /> <span>No paid API needed for demo</span></div></div>
      <div className="hero-visual"><div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" /><div className="hero-card"><div className="report-head"><div className="report-icon"><FileCheck2 size={20} /></div><div><b>Claim review</b><small>Example report · demo</small></div><span className="dots">•••</span></div><div className="report-claim">“A new study proves that a daily walk can improve wellbeing.”</div><div className="claim-status"><span className="status-dot dot-neutral" /> Needs more evidence</div><div className="report-rule" /><div className="evidence-label"><span>WHAT WE FOUND</span><span>01</span></div><div className="evidence-line"><span className="source-icon">i</span><p><b>No live source attached</b><small>Check the original research and methodology.</small></p></div><div className="report-foot"><span><Info size={14} /> Uncertainty is part of the answer</span><ArrowRight size={15} /></div></div><div className="floating-chip chip-one"><span className="chip-check"><Check size={13} /></span> Claims, not headlines</div><div className="floating-chip chip-two"><span className="chip-spark"><Sparkles size={14} /></span> Evidence with context</div><div className="hero-stamp">V<span>AI</span></div></div>
    </section>
    <div className="trust-strip"><span>BUILT FOR CURIOSITY, NOT CERTAINTY</span><div><span><ShieldCheck size={15} /> Evidence-first</span><span><Globe2 size={15} /> Source-aware</span><span><CircleHelp size={15} /> Transparent about uncertainty</span></div></div>
    <section className="landing-section features-section" id="features"><div className="section-heading"><span className="eyebrow-text">YOUR RESEARCH COMPANION</span><h2>More context. Less guesswork.</h2><p>Understand what a story is claiming and what it would take to verify it.</p></div><div className="feature-grid"><Feature icon={<FileCheck2 />} number="01" title="Break down claims" text="Separate checkable statements from opinions, predictions, and rhetoric." /><Feature icon={<Globe2 />} number="02" title="Follow the evidence" text="Review retrieved sources and excerpts when a search integration is connected." /><Feature icon={<TriangleAlert />} number="03" title="Spot warning signs" text="Notice urgency, sensational language, and missing attribution—without mistaking them for proof." /></div></section>
    <section className="how-section" id="how"><div className="how-visual"><div className="how-visual-card"><div className="mini-kicker">A BETTER WAY TO PAUSE</div><div className="mini-headline">Before you share,<br />take a closer look.</div><div className="mini-check"><Check size={15} /><span>What exactly is being claimed?</span></div><div className="mini-check"><Check size={15} /><span>Where does the evidence come from?</span></div><div className="mini-check"><Check size={15} /><span>What is still uncertain?</span></div><div className="mini-scribble">Think it through <ArrowRight size={15} /></div></div></div><div className="how-copy"><span className="eyebrow-text">HOW IT WORKS</span><h2>Curiosity is a good place to start.</h2><p>VerityAI is a research assistant, not a truth machine. It helps organize a careful first look at a post, forwarded message, or article.</p><ol className="steps"><li><span>1</span><div><b>Bring a story</b><small>Paste text or a public article URL.</small></div></li><li><span>2</span><div><b>Examine the claims</b><small>See factual statements separated from opinion.</small></div></li><li><span>3</span><div><b>Explore what’s known</b><small>Review sources, gaps, and next steps.</small></div></li></ol><Link to="/app/analyze" className="text-link text-link-green">Try an analysis <ArrowRight size={15} /></Link></div></section>
    <section className="closing-cta"><div><span className="eyebrow-text">A LITTLE MORE CLARITY GOES A LONG WAY</span><h2>Make room for a better question.</h2><p>Start with a story. Leave with a clearer picture of what to check next.</p></div><Link to="/app/analyze" className="button button-white">Analyze a story <ArrowRight size={16} /></Link></section>
    <footer className="landing-footer"><Logo small /><span>Think clearly. Check carefully.</span><span>© 2026 VerityAI · A college AI Club demonstration</span><Link to="/app/learning">Media literacy</Link></footer>
  </div>;
}

function Feature({ icon, number, title, text }: { icon: ReactNode; number: string; title: string; text: string }) {
  return <article className="feature-card"><div className="feature-top"><span className="feature-icon">{icon}</span><span className="feature-number">{number}</span></div><h3>{title}</h3><p>{text}</p></article>;
}

function PageHeader({ eyebrow, title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="page-header"><div>{eyebrow && <span className="eyebrow-text">{eyebrow}</span>}<h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</div>;
}

function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { api<Stats>("/stats").then(setStats).catch((e) => setError(e.message)); }, []);
  const colors = ["#187c64", "#c95c51", "#c69a50", "#8a9b91", "#a9b1ac"];
  const chartData = useMemo(() => stats?.distribution.filter((item) => item.count > 0) ?? [], [stats]);
  return <><PageHeader eyebrow="YOUR RESEARCH DESK" title="A clearer view of the stories." subtitle="A workspace for looking closer, keeping context, and knowing what to check next." action={<Link to="/app/analyze" className="button button-primary"><Plus size={16} /> Analyze content</Link>} />
    {error && <ErrorBanner message={error} />}
    {!stats ? <LoadingCard label="Gathering your research..." /> : <>
      <div className="stat-grid"><StatCard label="Articles analyzed" value={stats.articles_analyzed} icon={<FileText />} caption="Saved reports" /><StatCard label="Claims extracted" value={stats.claims_extracted} icon={<Activity />} caption="Across your reports" /><StatCard label="Supported" value={stats.supported} icon={<Check />} caption="By available evidence" tone="green" /><StatCard label="Need a closer look" value={stats.insufficient_evidence + stats.partially_supported} icon={<CircleHelp />} caption="More verification needed" tone="amber" /></div>
      <div className="dashboard-grid"><section className="panel chart-panel"><div className="panel-heading"><div><h2>Verification landscape</h2><p>Claim statuses across your saved analyses</p></div><span className="subtle-badge">ALL TIME</span></div>{chartData.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={chartData} dataKey="count" nameKey="label" innerRadius={69} outerRadius={98} paddingAngle={4} stroke="none">{chartData.map((item, index) => <Cell key={item.status} fill={colors[index % colors.length]} />)}</Pie><Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e8ebe7", fontSize: 12 }} /></PieChart></ResponsiveContainer><div className="chart-center"><b>{stats.claims_extracted}</b><span>claims</span></div></div> : <EmptyState icon={<Activity />} title="Your chart is ready" text="Analyze a story or load a sample to see claim statuses here." />}<div className="chart-legend">{stats.distribution.map((item, index) => <span key={item.status}><i style={{ background: colors[index % colors.length] }} />{item.label}<b>{item.count}</b></span>)}</div></section>
      <section className="panel recent-panel"><div className="panel-heading"><div><h2>Recent analyses</h2><p>Your latest fact-check reports</p></div><Link to="/app/history" className="text-link text-link-green">View all <ArrowRight size={14} /></Link></div>{stats.recent.length ? <div className="recent-list">{stats.recent.map((report) => <RecentItem key={report.id} report={report} />)}</div> : <EmptyState icon={<FileText />} title="Your research starts here" text="Run an analysis or try one of the classroom examples." action={<Link to="/app/analyze" className="text-link text-link-green">Start an analysis <ArrowRight size={14} /></Link>} />}</section></div>
      <div className="dashboard-bottom"><div className="info-card"><div className="info-card-icon"><Info size={18} /></div><div><b>A note about demo mode</b><p>Sample verification outcomes are simulated for learning. Real submitted claims stay unverified unless evidence and comparison services are configured.</p></div><Link to="/app/settings" aria-label="Settings"><ArrowRight size={16} /></Link></div><Link to="/app/learning" className="learning-promo"><span className="promo-icon"><BookOpen size={19} /></span><span><b>Build your media literacy</b><small>Short lessons and a quick quiz</small></span><ArrowRight size={16} /></Link></div>
    </>}</>;
}

function StatCard({ label, value, icon, caption, tone = "" }: { label: string; value: number; icon: ReactNode; caption: string; tone?: string }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}>{icon}</span></div><strong>{value}</strong><small>{caption}</small></div>;
}

function RecentItem({ report }: { report: Report }) {
  const firstClaim = report.claims[0];
  return <Link to={`/app/report/${report.id}`} className="recent-item"><span className="recent-file"><FileText size={17} /></span><span className="recent-copy"><b>{report.article.title}</b><small>{formatDate(report.created_at)} <span>·</span> {report.claims.length} {report.claims.length === 1 ? "claim" : "claims"}</small></span><span className={`status-tag ${statusClass[firstClaim?.status ?? ""] ?? "status-insufficient"}`}>{firstClaim?.status_label ?? "Needs review"}</span><ArrowRight className="recent-arrow" size={16} /></Link>;
}

function AnalyzePage() {
  const [samples, setSamples] = useState<{ id: string; title: string; category: string; content: string }[]>([]);
  const [sampleId, setSampleId] = useState("");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("article");
  const [tab, setTab] = useState<"paste" | "url">("paste");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useEffect(() => { api<typeof samples>("/demo/samples").then(setSamples).catch(() => setSamples([])); }, []);
  function chooseSample(id: string) {
    setSampleId(id);
    const sample = samples.find((item) => item.id === id);
    if (sample) { setText(sample.content); setCategory(sample.category); setTab("paste"); }
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const report = await api<Report>("/analyze", {
        method: "POST",
        body: JSON.stringify({ text: tab === "paste" ? text : "", url: tab === "url" ? url : null, category, demo_id: sampleId || null }),
      });
      navigate(`/app/report/${report.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed. Please try again.");
    } finally { setLoading(false); }
  }
  return <><PageHeader eyebrow="ANALYZER" title="Bring a story into focus." subtitle="Separate checkable claims from framing, then see what evidence is available." />
    <div className="analyzer-layout"><form className="panel analyzer-panel" onSubmit={submit}><div className="form-section-head"><div><span className="step-count">01</span><div><h2>Choose what to examine</h2><p>Text stays in your workspace; URLs are fetched without bypassing restrictions.</p></div></div><span className="privacy-chip"><ShieldCheck size={14} /> Isolated workspace</span></div>
      <div className="sample-picker"><div><span className="sample-label">NEED SOMETHING TO TRY?</span><p>Use a clearly labeled classroom example to explore the workflow.</p></div><select value={sampleId} onChange={(e) => chooseSample(e.target.value)} aria-label="Load demo sample"><option value="">Load sample article…</option>{samples.map((sample) => <option key={sample.id} value={sample.id}>{sample.title}</option>)}</select></div>
      <div className="input-tabs"><button type="button" className={tab === "paste" ? "tab-active" : ""} onClick={() => { setTab("paste"); setSampleId(""); }}>Paste text</button><button type="button" className={tab === "url" ? "tab-active" : ""} onClick={() => { setTab("url"); setSampleId(""); }}>Article URL</button></div>
      {tab === "paste" ? <div className="field"><label htmlFor="article-text">Article, post, or forwarded message</label><textarea id="article-text" value={text} onChange={(e) => { setText(e.target.value); setSampleId(""); }} maxLength={20000} placeholder="Paste the text you'd like to examine. Include the headline and source if available…" rows={10} /><div className="textarea-meta"><span>Do not include private or sensitive information.</span><span>{text.length.toLocaleString()} / 20,000</span></div></div> : <div className="field"><label htmlFor="article-url">Public article URL</label><input id="article-url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/article" /><p className="field-hint"><Info size={14} /> Pages behind sign-in, redirects, or access restrictions are not fetched. You can paste text instead.</p></div>}
      <div className="field category-field"><label htmlFor="category">Content category</label><select id="category" value={category} onChange={(e) => setCategory(e.target.value)}><option value="article">News article</option><option value="social">Social media post</option><option value="forward">Forwarded message</option></select></div>
      {error && <ErrorBanner message={error} />}
      {loading && <div className="analysis-progress"><div className="spinner" /><div><b>Looking more closely…</b><small>Extracting claims and checking available sources</small></div><div className="progress-track"><span /></div></div>}
      <div className="analyzer-submit"><span><ShieldCheck size={15} /> Saved to your workspace. Avoid sensitive information.</span><button className="button button-primary" type="submit" disabled={loading || (tab === "paste" ? !text.trim() : !url.trim())}>{loading ? "Analyzing…" : <>Analyze content <ArrowRight size={16} /></>}</button></div>
    </form>
    <aside className="analyzer-aside"><div className="aside-card aside-green"><span className="aside-symbol"><Activity size={18} /></span><h3>What you’ll get</h3><ul><li><Check size={14} /> Claims separated from opinions</li><li><Check size={14} /> Evidence and source links, if available</li><li><Check size={14} /> Clear gaps and suggested next steps</li></ul></div><div className="aside-card"><div className="aside-card-title"><TriangleAlert size={17} /><b>Warnings ≠ verdicts</b></div><p>Sensational wording or missing attribution can be worth a second look, but neither proves a claim is inaccurate.</p><Link to="/app/learning" className="text-link text-link-green">Learn to verify <ArrowRight size={14} /></Link></div><div className="aside-micro"><ShieldCheck size={15} /><span>Fetched page text is treated as untrusted content. Scripts are never run.</span></div></aside></div>
  </>;
}

function StatusBadge({ status, label }: { status: string; label?: string }) {
  return <span className={`status-tag ${statusClass[status] ?? "status-insufficient"}`}><span className="status-dot" />{label ?? statusLabel[status] ?? "Needs review"}</span>;
}

function ReportPage() {
  const { id } = useParams();
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { if (id) api<Report>(`/reports/${id}`).then(setReport).catch((e) => setError(e.message)); }, [id]);
  if (error) return <ErrorBanner message={error} />;
  if (!report) return <LoadingCard label="Preparing your report..." />;
  const counts = report.claims.reduce<Record<string, number>>((acc, claim) => { acc[claim.status] = (acc[claim.status] ?? 0) + 1; return acc; }, {});
  return <><div className="report-toolbar"><Link to="/app/history" className="back-link"><ArrowLeft size={15} /> Back to history</Link><button className="button button-light button-small" onClick={() => window.print()}><ArrowDownToLine size={15} /> Export / print</button></div>
    <div className="report-title-row"><div><span className="eyebrow-text">FACT-CHECK REPORT · {formatDate(report.created_at).toUpperCase()}</span><h1>{report.article.title}</h1><div className="report-meta"><span><FileText size={14} /> {report.article.category}</span>{report.article.source_name && <span><Globe2 size={14} /> {report.article.source_name}</span>}{report.article.url && <a href={report.article.url} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Original article</a>}<span className="subtle-badge">{report.mode === "demo" ? "DEMO VERIFICATION" : "EVIDENCE-ASSISTED"}</span></div></div></div>
    <div className="report-layout"><div className="report-main"><section className="panel summary-panel"><div className="section-icon"><FileCheck2 size={19} /></div><div><div className="summary-label">OVERALL SUMMARY</div><p>{report.summary}</p>{report.article.is_demo && <div className="demo-disclaimer"><Info size={15} /> Sample outcomes are simulated for classroom demonstration; no external source is attached.</div>}</div></section>
      <div className="claims-heading"><div><span className="eyebrow-text">CLAIM-BY-CLAIM</span><h2>What the story is saying</h2></div><span className="claims-count">{report.claims.length} {report.claims.length === 1 ? "claim" : "claims"}</span></div>
      <div className="claim-list">{report.claims.map((claim, index) => <ClaimCard key={claim.id ?? index} claim={claim} index={index + 1} />)}</div>
      {report.warnings.length > 0 && <section className="panel warning-panel"><div className="warning-heading"><span className="warning-icon"><TriangleAlert size={18} /></span><div><h2>Signals to examine</h2><p>These are prompts for further checking—not proof that a claim is wrong.</p></div></div><div className="warning-list">{report.warnings.map((warning, index) => <div key={index}><b>{warning.label}</b><p>{warning.explanation}</p></div>)}</div></section>}
    </div><aside className="report-aside"><section className="panel aside-panel"><h3>At a glance</h3><div className="glance-list">{Object.entries(counts).map(([status, count]) => <div key={status}><StatusBadge status={status} /><b>{count}</b></div>)}</div></section><section className="panel aside-panel"><h3>What to do next</h3><ul className="action-list"><li><Check size={15} /> Check the original source</li><li><Check size={15} /> Compare multiple publications</li><li><Check size={15} /> Review dates and context</li><li><Check size={15} /> Look for primary documents</li></ul><Link to="/app/assistant" className="button button-outline button-full"><Sparkles size={15} /> Ask the assistant</Link></section><section className="assistant-nudge"><Sparkles size={17} /><p>Need a plain-language explanation of this report?</p><Link to="/app/assistant" className="text-link text-link-green">Ask a question <ArrowRight size={14} /></Link></section></aside></div>
  </>;
}

function ClaimCard({ claim, index }: { claim: Claim; index: number }) {
  return <article className="panel claim-card"><div className="claim-card-top"><span className="claim-index">CLAIM {String(index).padStart(2, "0")}</span><span className="claim-category">{claim.category}</span><StatusBadge status={claim.status} label={claim.status_label} /></div><h3>“{claim.text}”</h3><div className="claim-evidence"><b>Evidence summary</b><p>{claim.evidence_summary}</p></div><div className="claim-explanation"><Info size={15} /><p>{claim.explanation}</p></div>{claim.evidence.length > 0 && <div className="evidence-section"><div className="evidence-section-heading"><b>Retrieved sources</b><span>{claim.evidence.length} source{claim.evidence.length !== 1 ? "s" : ""}</span></div>{claim.evidence.map((evidence) => <EvidenceCard key={evidence.id ?? evidence.url} evidence={evidence} />)}</div>}</article>;
}

function EvidenceCard({ evidence }: { evidence: Evidence }) {
  const publisher = evidence.publisher || evidence.url;
  return (
    <a className="evidence-card" href={evidence.url} target="_blank" rel="noreferrer">
      <span className="evidence-source-icon"><Globe2 size={15} /></span>
      <span className="evidence-content">
        <b>{evidence.title}</b>
        <small>{publisher}{evidence.published_at && <> - {evidence.published_at}</>}</small>
        {evidence.excerpt && <span className="evidence-excerpt">{evidence.excerpt}</span>}
      </span>
      <ExternalLink size={14} className="evidence-open" />
    </a>
  );
}

function HistoryPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  async function refresh() {
    try { setReports(await api<Report[]>(`/reports?q=${encodeURIComponent(query)}${status ? `&status=${status}` : ""}`)); setError(""); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not load reports."); }
  }
  useEffect(() => { refresh(); }, [query, status]);
  async function remove(id: number) {
    if (!window.confirm("Delete this saved report? This cannot be undone.")) return;
    try { await api(`/reports/${id}`, { method: "DELETE" }); await refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not delete report."); }
  }
  return <><PageHeader eyebrow="YOUR ARCHIVE" title="Analysis history." subtitle="Search and revisit saved reports from this workspace." action={<Link to="/app/analyze" className="button button-primary"><Plus size={15} /> New analysis</Link>} />
    {error && <ErrorBanner message={error} />}
    <section className="panel history-panel"><div className="history-filters"><label className="search-field"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reports…" /></label><select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by verification status"><option value="">All statuses</option>{Object.entries(statusLabel).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></div>
      {reports.length ? <div className="history-table-wrap"><table className="history-table"><thead><tr><th>REPORT</th><th>CLAIMS</th><th>STATUS</th><th>ANALYZED</th><th></th></tr></thead><tbody>{reports.map((report) => <tr key={report.id}><td><Link to={`/app/report/${report.id}`} className="history-title"><span className="recent-file"><FileText size={16} /></span><span><b>{report.article.title}</b><small>{report.article.category}{report.article.is_demo ? " · Demo sample" : ""}</small></span></Link></td><td>{report.claims.length}</td><td><StatusBadge status={report.claims[0]?.status ?? "insufficient_evidence"} /></td><td>{formatDate(report.created_at)}</td><td><button className="icon-btn delete-btn" onClick={() => remove(report.id)} aria-label={`Delete ${report.article.title}`}><Trash2 size={16} /></button></td></tr>)}</tbody></table></div> : <EmptyState icon={<Search />} title="No reports found" text={query || status ? "Try a different search or filter." : "Your analyzed stories will show up here."} action={!query && !status ? <Link to="/app/analyze" className="text-link text-link-green">Analyze your first story <ArrowRight size={14} /></Link> : undefined} />}
    </section></>;
}

function SourcesPage() {
  const [sources, setSources] = useState<Evidence[]>([]);
  const [error, setError] = useState("");
  useEffect(() => { api<Evidence[]>("/sources").then(setSources).catch((e) => setError(e.message)); }, []);
  return <><PageHeader eyebrow="SOURCE LIBRARY" title="Sources, in context." subtitle="Original links and excerpts retrieved during claim reviews. VerityAI does not assign credibility ratings." />
    {error && <ErrorBanner message={error} />}
    <section className="panel source-library">{sources.length ? <div className="source-grid">{sources.map((source) => <EvidenceCard key={source.id} evidence={source} />)}</div> : <EmptyState icon={<Globe2 />} title="No retrieved sources yet" text="When a search service is configured, results and original links will appear here. Sample reports are simulated and include no sources." action={<Link to="/app/settings" className="text-link text-link-green">View integration setup <ArrowRight size={14} /></Link>} />}</section>
  </>;
}

function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [reports, setReports] = useState<Report[]>([]);
  const [reportId, setReportId] = useState("");
  const [answer, setAnswer] = useState<{ answer: string; mode: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { api<Report[]>("/reports").then(setReports).catch(() => setReports([])); }, []);
  const prompts = ["Why was a claim marked this way?", "What should I verify next?", "How can I check a source?"];
  async function ask(e: FormEvent) {
    e.preventDefault(); if (!question.trim()) return;
    setLoading(true); setError(""); setAnswer(null);
    try { setAnswer(await api("/assistant", { method: "POST", body: JSON.stringify({ question, report_id: reportId ? Number(reportId) : null }) })); }
    catch (err) { setError(err instanceof Error ? err.message : "The assistant could not respond."); }
    finally { setLoading(false); }
  }
  return <><PageHeader eyebrow="EXPLANATION ASSISTANT" title="Ask for a clearer explanation." subtitle="Get a plain-language guide to a report. Explanations are not evidence." />
    <div className="assistant-layout"><section className="panel assistant-chat"><div className="chat-welcome"><div className="assistant-mark"><Sparkles size={20} /></div><h2>Hi, what would you like to understand?</h2><p>I can help explain a report or suggest ways to verify a claim independently.</p></div><div className="suggestion-row">{prompts.map((prompt) => <button key={prompt} onClick={() => setQuestion(prompt)}>{prompt} <ArrowRight size={13} /></button>)}</div>{answer && <div className="assistant-answer"><span className="answer-label"><Sparkles size={13} /> {answer.mode}</span><p>{answer.answer}</p></div>}{error && <ErrorBanner message={error} />}<form onSubmit={ask} className="assistant-form"><select aria-label="Report context" value={reportId} onChange={(e) => setReportId(e.target.value)}><option value="">General fact-checking help</option>{reports.map((report) => <option key={report.id} value={report.id}>{report.article.title}</option>)}</select><div className="assistant-input"><input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask about evidence, uncertainty, or next steps…" maxLength={1000} /><button className="button button-primary" disabled={loading || !question.trim()}>{loading ? "Thinking…" : <>Ask <ArrowRight size={15} /></>}</button></div></form></section><aside className="assistant-side"><div className="aside-card"><span className="aside-symbol"><Info size={17} /></span><h3>How this assistant works</h3><p>It explains the content already in a report. AI-generated explanations are clearly labeled and kept separate from source evidence.</p></div><div className="aside-card aside-warm"><span className="aside-symbol"><ShieldCheck size={17} /></span><h3>Keep your own judgment</h3><p>Always follow original links and read sources in context. If there are no sources, treat the claim as unverified.</p></div></aside></div>
  </>;
}

const quizQuestions = [
  { question: "A headline says “Share before they delete it!” What is a good first step?", answers: ["Forward it quickly", "Look for the original source and evidence", "Assume it is false"], correct: 1, explain: "Urgency can be a warning sign, but it does not prove a claim false. Pause and find the original source." },
  { question: "A post gives a precise statistic but no source. What does that tell you?", answers: ["The statistic is definitely false", "It needs a source before you can assess it", "The author is an expert"], correct: 1, explain: "Missing attribution means you need more information; it is not proof of inaccuracy." },
  { question: "Which is the strongest starting point for checking a scientific claim?", answers: ["An anonymous repost", "A primary study or official research institution", "A headline screenshot"], correct: 1, explain: "Primary research and official records are useful starting points. Check methods and independent context too." },
  { question: "What should you check when a story may be old?", answers: ["The publication date and original context", "Only the number of shares", "Whether the image looks dramatic"], correct: 0, explain: "Older stories and images can be recirculated without their original date or context." },
];

function LearningPage() {
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [progress, setProgress] = useState<{ id: number; quiz_name: string; score: number; total: number }[]>([]);
  const [error, setError] = useState("");
  useEffect(() => { api<typeof progress>("/learning/progress").then(setProgress).catch(() => setProgress([])); }, []);
  const current = quizQuestions[questionIndex];
  function nextQuestion() {
    const nextScore = score + (selected === current.correct ? 1 : 0);
    setScore(nextScore);
    if (questionIndex === quizQuestions.length - 1) {
      setFinished(true);
      api("/learning/quiz", { method: "POST", body: JSON.stringify({ quiz_name: "Everyday fact-checking", score: nextScore, total: quizQuestions.length }) }).then(() => api<typeof progress>("/learning/progress").then(setProgress)).catch((e) => setError(e.message));
    } else { setQuestionIndex(questionIndex + 1); setSelected(null); }
  }
  function restart() { setStarted(false); setQuestionIndex(0); setSelected(null); setScore(0); setFinished(false); }
  return <><PageHeader eyebrow="LEARNING CENTER" title="Practice a thoughtful pause." subtitle="Short, practical lessons for navigating news, forwarded messages, and images." />
    <div className="learning-intro"><div><div className="learning-tag"><BookOpen size={15} /> MEDIA LITERACY, MADE PRACTICAL</div><h2>Be curious. Check the context.</h2><p>Use these guides to ask better questions—not to sort information into easy “true” and “false” buckets.</p></div><div className="learning-illustration"><BookOpen size={43} strokeWidth={1.2} /><span>read · question · verify</span></div></div>
    <div className="lesson-grid">{[
      ["Misinformation & disinformation", "Misinformation is inaccurate information shared without necessarily intending harm. Disinformation is deliberately created or shared to deceive.", "Understand intent"],
      ["Fake news & misleading headlines", "“Fake news” is an imprecise label. Examine the specific claim, source, evidence, and context instead of relying on the label.", "Inspect the claim"],
      ["Deepfakes & altered media", "Synthetic or edited media can mislead. Look for the earliest upload, credible reporting, and corroborating original footage.", "Verify the media"],
      ["Sources & publication dates", "Check who published a story, what evidence it cites, when it was published, and whether later updates change its context.", "Trace the source"],
      ["Reverse image search", "Use an image search tool to find earlier appearances of an image. Similar images do not establish where or when it was taken.", "Check image context"],
      ["A quick verification checklist", "Find the original source, compare independent coverage, inspect primary documents, and note what remains unknown.", "Take a next step"],
    ].map(([title, text, label]) => <article key={title} className="lesson-card"><span className="lesson-icon"><Globe2 size={17} /></span><h3>{title}</h3><p>{text}</p><span className="lesson-footer">{label} <ArrowRight size={14} /></span></article>)}</div>
    <section className="panel quiz-panel"><div className="quiz-heading"><span className="quiz-icon"><GraduationCap size={19} /></span><div><span className="eyebrow-text">QUICK PRACTICE</span><h2>Everyday fact-checking</h2><p>Four short questions to practice spotting what needs a closer look.</p></div>{progress.length > 0 && <span className="quiz-progress-count">{progress.length} quiz{progress.length === 1 ? "" : "zes"} completed</span>}</div>
      {!started ? <div className="quiz-start-row"><div><b>Ready to try?</b><p>Each answer includes a short explanation. Your score is saved in this browser workspace.</p></div><button className="button button-primary" onClick={() => setStarted(true)}>Start the quiz <ArrowRight size={15} /></button></div> : finished ? <div className="quiz-result"><div className="score-circle">{score}<span>/{quizQuestions.length}</span></div><div><h3>{score === quizQuestions.length ? "Great work—keep asking questions." : "Good practice. Keep building the habit."}</h3><p>You got {score} of {quizQuestions.length} correct. The goal is to investigate thoughtfully, not jump to a verdict.</p>{error && <ErrorBanner message={error} />}<button className="button button-outline" onClick={restart}>Try again</button></div></div> : <div className="quiz-question"><div className="quiz-progress"><span style={{ width: `${((questionIndex + 1) / quizQuestions.length) * 100}%` }} /></div><div className="question-count">QUESTION {questionIndex + 1} OF {quizQuestions.length}</div><h3>{current.question}</h3><div className="quiz-answers">{current.answers.map((answer, index) => <button key={answer} className={`${selected === index ? "answer-selected" : ""} ${selected !== null && index === current.correct ? "answer-correct" : ""}`} onClick={() => setSelected(index)}>{answer}{selected !== null && index === current.correct && <Check size={16} />}</button>)}</div>{selected !== null && <div className="answer-explanation"><Info size={15} />{current.explain}</div>}<button className="button button-primary" onClick={nextQuestion} disabled={selected === null}>{questionIndex === quizQuestions.length - 1 ? "See my score" : "Next question"} <ArrowRight size={15} /></button></div>}
      {progress.length > 0 && !started && <div className="quiz-history">Recent practice {progress.slice(0, 4).map((result) => <span key={result.id}>{result.score}/{result.total}</span>)}</div>}
    </section>
    <div className="exercise-callout"><span><Sparkles size={17} /></span><div><b>Try a classroom example</b><p>Explore a simulated report and see how evidence summaries are presented.</p></div><Link to="/app/analyze" className="text-link text-link-green">Load a sample <ArrowRight size={14} /></Link></div>
  </>;
}

function SettingsPage() {
  const [dark, setDark] = useState(localStorage.getItem("verityai_theme") === "dark");
  const [health, setHealth] = useState<{ integrations: { ai: boolean; search: boolean } } | null>(null);
  useEffect(() => { api<typeof health>("/health").then(setHealth).catch(() => setHealth(null)); }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; localStorage.setItem("verityai_theme", dark ? "dark" : "light"); }, [dark]);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  useEffect(() => { if (localStorage.getItem("verityai_token")) api<{ name: string; email: string }>("/auth/me").then(setUser).catch(() => setUser(null)); }, []);
  return <><PageHeader eyebrow="PREFERENCES" title="Settings & profile." subtitle="Manage your appearance and see which optional services are connected." />
    <div className="settings-stack"><section className="panel settings-card"><div className="settings-heading"><span className="settings-icon"><Sun size={18} /></span><div><h2>Appearance</h2><p>Choose the look that works best for you.</p></div></div><button className={`theme-toggle ${dark ? "theme-on" : ""}`} onClick={() => setDark(!dark)}><span className="theme-option"><Sun size={15} /> Light</span><span className="theme-option"><Moon size={15} /> Dark</span></button></section>
    <section className="panel settings-card"><div className="settings-heading"><span className="settings-icon"><LogIn size={18} /></span><div><h2>Profile</h2><p>Reports are available locally without signing in.</p></div></div>{user ? <div className="profile-details"><span className="profile-avatar">{user.name[0].toUpperCase()}</span><span><b>{user.name}</b><small>{user.email}</small></span></div> : <div className="profile-details"><span className="profile-avatar">G</span><span><b>Guest researcher</b><small>Local demo session</small></span><Link to="/login" className="button button-outline button-small">Sign in</Link></div>}</section>
    <section className="panel settings-card"><div className="settings-heading"><span className="settings-icon"><Globe2 size={18} /></span><div><h2>Optional integrations</h2><p>Configured by the person running the backend. Keys are never exposed in this screen.</p></div></div><div className="integration-list"><div><span><b>Search provider</b><small>{health?.integrations.search ? "Tavily search is configured" : "Not configured — demo mode active"}</small></span><span className={`integration-state ${health?.integrations.search ? "connected" : ""}`}><i />{health?.integrations.search ? "Connected" : "Demo only"}</span></div><div><span><b>AI explanations</b><small>{health?.integrations.ai ? "OpenAI-compatible explanation is configured" : "Not configured — rule-based fallback active"}</small></span><span className={`integration-state ${health?.integrations.ai ? "connected" : ""}`}><i />{health?.integrations.ai ? "Connected" : "Demo only"}</span></div></div></section>
    <div className="settings-footnote"><Info size={15} /> Demo verification outcomes are simulated. No source credibility scores are inferred.</div></div>
  </>;
}

function AuthPage({ mode }: { mode: "login" | "register" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  async function submit(event: FormEvent) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const data = await api<{ token: string }>(mode === "login" ? "/auth/login" : "/auth/register", {
        method: "POST",
        body: JSON.stringify(mode === "login" ? { email, password } : { name, email, password }),
      });
      localStorage.setItem("verityai_token", data.token);
      navigate("/app/dashboard");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not sign in."); }
    finally { setLoading(false); }
  }
  return <div className="auth-page"><div className="auth-side"><Logo /><div className="auth-quote"><span className="eyebrow-text">THINK CLEARLY. CHECK CAREFULLY.</span><h1>Good questions<br />make better<br /><span>information.</span></h1><p>VerityAI helps you examine claims and evidence without rushing to a verdict.</p></div><span className="auth-side-foot">A college AI Club demonstration</span></div><div className="auth-main"><Link to="/" className="auth-back"><ArrowLeft size={15} /> Back home</Link><form className="auth-form" onSubmit={submit}><div className="auth-icon"><ShieldCheck size={21} /></div><h2>{mode === "login" ? "Welcome back" : "Create your workspace"}</h2><p>{mode === "login" ? "Sign in to save your research across sessions." : "Your account keeps your reports together."}</p>{error && <ErrorBanner message={error} />}{mode === "register" && <div className="field"><label htmlFor="name">Name</label><input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required maxLength={120} /></div>}<div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></div><div className="field"><label htmlFor="password">Password</label><input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required /><small className="field-hint">{mode === "register" ? "Use at least 8 characters." : ""}</small></div><button className="button button-primary button-full" disabled={loading}>{loading ? "Please wait…" : mode === "login" ? <>Sign in <ArrowRight size={15} /></> : <>Create account <ArrowRight size={15} /></>}</button><p className="auth-switch">{mode === "login" ? "New to VerityAI?" : "Already have an account?"} <Link to={mode === "login" ? "/register" : "/login"}>{mode === "login" ? "Create an account" : "Sign in"}</Link></p><p className="auth-demo-note"><Info size={14} /> You can use the demo without an account.</p></form></div></div>;
}

function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return <div className="empty-state"><span className="empty-icon">{icon}</span><h3>{title}</h3><p>{text}</p>{action}</div>;
}

function LoadingCard({ label }: { label: string }) {
  return <div className="loading-card"><div className="spinner" />{label}</div>;
}

function ErrorBanner({ message }: { message: string }) {
  return <div className="error-banner"><TriangleAlert size={16} /><span>{message}</span></div>;
}

function NotFound() {
  return <div className="not-found"><span className="eyebrow-text">404 · PAGE NOT FOUND</span><h1>That page isn’t here.</h1><p>Let’s get you back to your research desk.</p><Link to="/app/dashboard" className="button button-primary">Go to dashboard <ArrowRight size={15} /></Link></div>;
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<AuthPage mode="login" />} />
    <Route path="/register" element={<AuthPage mode="register" />} />
    <Route path="/app" element={<AppLayout><Dashboard /></AppLayout>} />
    <Route path="/app/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
    <Route path="/app/analyze" element={<AppLayout><AnalyzePage /></AppLayout>} />
    <Route path="/app/history" element={<AppLayout><HistoryPage /></AppLayout>} />
    <Route path="/app/report/:id" element={<AppLayout><ReportPage /></AppLayout>} />
    <Route path="/app/sources" element={<AppLayout><SourcesPage /></AppLayout>} />
    <Route path="/app/assistant" element={<AppLayout><AssistantPage /></AppLayout>} />
    <Route path="/app/learning" element={<AppLayout><LearningPage /></AppLayout>} />
    <Route path="/app/settings" element={<AppLayout><SettingsPage /></AppLayout>} />
    <Route path="*" element={<NotFound />} />
  </Routes>;
}
