'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronRight,
  CircleDot, Code2, Command, Copy, Globe2, HardDrive,
  Layers3, LockKeyhole, Mail, Menu, Monitor, Play, Search,
  Send, Server, ShieldCheck, Sparkles, Terminal, X,
} from 'lucide-react';
import { Github, Linkedin } from '@/components/brand-icons';
import { expertise, projects, site, type Project } from '@/lib/site';

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -30px 0px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

function SectionEyebrow({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-eyebrow"><span className="eyebrow-no">{number}</span><span className="eyebrow-line" />{children}</div>;
}

function Navbar({ onPalette }: { onPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const sections = ['work', 'expertise', 'about', 'experience', 'contact']
      .map((id) => document.getElementById(id))
      .filter((x): x is HTMLElement => Boolean(x));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(`#${visible[0].target.id}`);
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.3, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-wrap container">
        <a href="#home" className="brand" aria-label="Sukhad Sahay — Home" onClick={() => setMenuOpen(false)}>
          <span className="brand-prompt" aria-hidden="true">~/</span>
          <span className="brand-wordmark">sukhad<span>.online</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => <a key={item.href} className={active === item.href ? 'nav-active' : ''} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="quick-button" type="button" onClick={onPalette} aria-label="Open quick navigation" title="Quick navigation (Ctrl/⌘ + K)">
            <Search size={15} /><span className="shortcut">⌘ K</span>
          </button>
          <a className="nav-contact" href={`mailto:${site.email}`}>Let&apos;s talk <ArrowUpRight size={16}/></a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((x) => !x)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-menu" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}>
            {nav.map((item, i) => <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}><span>0{i + 1}</span>{item.label}<ArrowUpRight size={18}/></a>)}
            <a href={site.github} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}><span>06</span>GitHub<ArrowUpRight size={18}/></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroArt() {
  const lines = [
    <><span className="token-violet">const</span> <span className="token-blue">developer</span> = {'{'}</>,
    <>  name: <span className="token-string">'Sukhad Sahay'</span>,</>,
    <>  focus: [<span className="token-string">'Web'</span>, <span className="token-string">'Systems'</span>],</>,
    <>  mindset: <span className="token-string">'build & ship'</span>,</>,
    <>  infrastructure: <span className="token-blue">true</span>,</>,
    <>{'}'};</>,
    <></>,
    <><span className="token-violet">async function</span> <span className="token-blue">create</span>() {'{'}</>,
    <>  <span className="token-violet">return await</span> <span className="token-blue">turnIdeasIntoProducts</span>();</>,
    <>{'}'}</>,
  ];
  return (
    <div className="hero-art developer-workspace" aria-label="Illustrated code editor and terminal showing my developer workflow" role="img">
      <div className="hero-art-top"><div className="art-dots"><i/><i/><i/></div><span>~/workspace/portfolio</span><Terminal size={16} className="art-corner"/></div>
      <div className="editor-tabs"><span className="editor-tab-active"><Code2 size={14}/> developer.ts</span><span>deployment.log</span><span className="editor-branch">main <CircleDot size={12}/></span></div>
      <div className="editor-code">{lines.map((line, index) => <div className="editor-line" key={index}><span className="editor-line-no">{String(index + 1).padStart(2, '0')}</span><code>{line}</code></div>)}</div>
      <div className="terminal-box"><div className="terminal-heading"><span><Terminal size={13}/> TERMINAL</span><span>● &nbsp; ZSH</span></div><div className="terminal-line"><span className="terminal-path">➜</span> <span className="terminal-location">~/workspace</span> npm run build</div><div className="terminal-output"><Check size={13}/> Compiled successfully <span className="terminal-cursor">▌</span></div></div>
      <div className="art-footer"><span><span className="green-blip"/> ALWAYS LEARNING</span><span>BUILD. DEBUG. DEPLOY. ↗</span></div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section-grid">
      <div className="hero-glow" aria-hidden="true"/>
      <div className="container hero-content">
        <div className="hero-copy">
          <Reveal><div className="availability"><span className="availability-indicator"/> OPEN TO INTERESTING OPPORTUNITIES <span className="availability-plus">↗</span></div></Reveal>
          <Reveal delay={0.08}><div className="hero-micro">FULL-STACK DEVELOPER <span className="micro-slash">/</span> SYSTEMS BUILDER</div></Reveal>
          <Reveal delay={0.13}><h1>Building things<br/>that <em>work<span className="hero-period">.</span></em></h1></Reveal>
          <Reveal delay={0.2}><p className="hero-description">I&apos;m <strong>Sukhad Sahay</strong> — I turn ideas into thoughtful web products, backend tools, and the infrastructure that keeps them running.</p></Reveal>
          <Reveal delay={0.25} className="hero-buttons"><a href="#work" className="button button-primary">Explore my work <ArrowUpRight size={19}/></a><a href="#about" className="button button-text">More about me <ArrowRight size={18}/></a></Reveal>
          <Reveal delay={0.3} className="hero-socials"><span>FIND ME ELSEWHERE</span><a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18}/></a><a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href={`mailto:${site.email}`} aria-label="Email"><Mail size={18}/></a></Reveal>
        </div>
        <Reveal className="hero-visual" delay={0.27}><HeroArt /></Reveal>
      </div>
      <div className="container hero-bottom"><a className="scroll-cue" href="#work"><span className="scroll-icon"><ArrowDown size={16}/></span> SCROLL TO EXPLORE</a><div className="hero-bottom-detail"><span className="green-blip"/> DESIGN-MINDED. ENGINEERING-DRIVEN.</div></div>
    </section>
  );
}

function ToolStrip() {
  const labels = ['TypeScript', 'React / Next.js', 'Python', 'Linux', 'Node.js', 'Cloudflare', 'C++', 'REST APIs'];
  return (
    <div className="tool-strip" aria-label="Technologies I work with"><div className="tool-strip-label">MY TOOLKIT <ArrowRight size={14}/></div>
      <div className="ticker-window"><div className="ticker-track">{[0, 1].map((pass) => <div className="ticker-segment" key={pass} aria-hidden={pass === 1}>{labels.map((name) => <span key={`${pass}-${name}`} className="ticker-item"><span className="ticker-star">✳</span>{name}</span>)}</div>)}</div></div>
    </div>
  );
}

function MediaVisual() {
  return <div className="visual-shell visual-media"><div className="mini-window media-window"><div className="mini-top"><div className="mini-dots"><i/><i/><i/></div><span>MEDIA / WORKSPACE</span><span>↗</span></div><div className="media-body"><div className="media-kicker"><span className="media-ready"/> READY TO PROCESS <span>01 / 02</span></div><div className="media-title">Bring your media.<br/><span>Choose your format.</span></div><div className="media-url"><Globe2 size={15}/><span>https://video-source.example/...</span><ArrowRight size={14}/></div><div className="format-row"><span className="format-selected"><Play size={11} fill="currentColor"/> MP4 · VIDEO</span><span>MP3 · AUDIO</span><span>WEBM</span></div><div className="media-progress-label"><span>PROCESSING</span><span>FORMATS READY</span></div><div className="media-progress"><span/></div><div className="waveform">{Array.from({ length: 29 }, (_, i) => <i key={i} style={{ height: `${12 + ((i * 17 + 9) % 29)}px` }}/>)}</div></div></div><div className="visual-watermark">01 / MEDIA</div></div>;
}

function ServerVisual() {
  return <div className="visual-shell visual-servers"><div className="infra-grid" aria-hidden="true"/><div className="infra-header"><span><span className="green-blip"/> INFRASTRUCTURE / TOPOLOGY</span><span>↗</span></div><div className="infra-diagram"><div className="infra-branch branch-left"/><div className="infra-branch branch-right"/><div className="infra-proxy"><Globe2 size={18}/><span>GATEWAY / PROXY</span><i/></div><div className="infra-server server-a"><Server size={20}/><span>APP SERVER</span><small>LINUX</small></div><div className="infra-server server-b"><HardDrive size={20}/><span>STORAGE</span><small>BACKUPS</small></div></div><div className="infra-status"><span><CircleDot size={13}/> CONNECTED SYSTEMS</span><div className="infra-leds"><i/><i/><i/><i/></div></div><div className="visual-watermark">02 / SYSTEMS</div></div>;
}

function SecureVisual() {
  return <div className="visual-shell visual-secure"><div className="secure-halo"/><div className="secure-window"><div className="secure-top"><LockKeyhole size={15}/> SECUREX <span className="secure-pill">LIVE DEMO</span></div><div className="secure-main"><span>// EDUCATIONAL TEXT TOOL</span><div className="secure-in">Hello, world! <ArrowRight size={14}/></div><div className="secure-out">9#kP!7aX*0<span className="cursor-bar"/></div><div className="secure-caption"><ShieldCheck size={14}/> REVERSIBLE TEXT TRANSFORMATION</div></div></div><div className="visual-watermark">03 / EXPERIMENT</div></div>;
}

function BotVisual() {
  return <div className="visual-shell visual-bot"><div className="bot-terminal"><div className="bot-top"><div className="mini-dots"><i/><i/><i/></div><span>BOT / CONSOLE</span><span>●</span></div><div className="bot-lines"><p><span className="prompt">~ $</span> python bot.py</p><p><span className="log-green">[ready]</span> Connected to gateway</p><p><span className="log-muted">[event]</span> Command received</p><p><span className="log-muted">[task]</span> Running workflow ...</p><p><span className="log-green">[done]</span> Response delivered <Check size={13}/></p><p><span className="prompt">~ $</span><span className="cursor-bar"/></p></div><div className="bot-footer"><Activity size={13}/> EVENT-DRIVEN AUTOMATION <span>PYTHON</span></div></div><div className="visual-watermark">04 / AUTOMATION</div></div>;
}

function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'media') return <MediaVisual/>;
  if (type === 'servers') return <ServerVisual/>;
  if (type === 'securex') return <SecureVisual/>;
  return <BotVisual/>;
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const before = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const dialog = document.querySelector<HTMLElement>('[data-project-dialog]');
        if (!dialog) return;
        const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href]'));
        if (!focusable.length) return;
        const first = focusable[0]; const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', keydown);
    return () => { document.body.style.overflow = before; window.removeEventListener('keydown', keydown); previousFocus?.focus(); };
  }, [onClose]);

  return <motion.div className="modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
    <motion.div className="project-dialog" data-project-dialog role="dialog" aria-modal="true" aria-labelledby="project-dialog-heading" initial={{ y: 30, scale: 0.98, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 20, scale: 0.98, opacity: 0 }} transition={{ duration: 0.25 }}>
      <div className="dialog-head"><span className="eyebrow">SELECTED WORK / {project.number}</span><button className="icon-button" ref={closeRef} type="button" onClick={onClose} aria-label="Close project details"><X size={20}/></button></div>
      <div className="dialog-visual"><ProjectVisual type={project.visual}/></div>
      <div className="dialog-content"><div className="dialog-tag">{project.category}</div><h2 id="project-dialog-heading">{project.title}</h2><p>{project.description}</p><h3>Behind the build</h3><ul>{project.highlights.map((highlight) => <li key={highlight}><Check size={17}/>{highlight}</li>)}</ul><div className="dialog-tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="dialog-actions">{project.link && <a href={project.link} className="button button-primary" target="_blank" rel="noopener noreferrer">{project.linkLabel ?? 'View project'} <ArrowUpRight size={18}/></a>}<button type="button" className="button button-secondary" onClick={onClose}>Close <X size={16}/></button></div></div>
    </motion.div>
  </motion.div>;
}

function Work({ onOpen }: { onOpen: (project: Project) => void }) {
  return <section id="work" className="work-section section-pad"><div className="container">
    <Reveal><SectionEyebrow number="01">SELECTED WORK</SectionEyebrow></Reveal>
    <Reveal className="section-heading work-heading"><div><h2>Real projects.<br/><span>Real curiosity.</span></h2></div><p>A selection of things I&apos;ve built, explored and shipped — from browser experiences to the systems running behind them.</p></Reveal>
    <div className="project-grid">{projects.map((project, i) => <Reveal className="project-reveal" key={project.id} delay={i % 2 ? 0.08 : 0}><article className="project-card"><button className="project-visual-button" type="button" onClick={() => onOpen(project)} aria-label={`View ${project.title} project details`}><ProjectVisual type={project.visual}/><span className="project-hover-arrow"><ArrowUpRight size={25}/></span></button><div className="project-meta"><span>{project.number} / {project.category}</span><span className="project-status"><span className="status-dot"/>{project.status}</span></div><div className="project-card-bottom"><div><h3>{project.title}</h3><p>{project.subtitle}</p></div><button type="button" className="project-detail-button" onClick={() => onOpen(project)} aria-label={`Read about ${project.title}`}><ArrowUpRight size={22}/></button></div><div className="project-stack">{project.stack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div></article></Reveal>)}</div>
    <Reveal className="work-more"><p>There&apos;s more in the repository.</p><a href={site.github} target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={18}/></a></Reveal>
  </div></section>;
}

function Expertise() {
  return <section id="expertise" className="expertise-section section-pad"><div className="container"><Reveal><SectionEyebrow number="02">MY TOOLKIT</SectionEyebrow></Reveal><Reveal className="section-heading expertise-heading"><h2>The right tools.<br/><span>For the right problem.</span></h2><p>Comfortable moving between interfaces, application logic and the machines those applications run on.</p></Reveal><div className="expertise-grid">{expertise.map((group, i) => <Reveal key={group.number} delay={i * 0.08}><div className="expertise-card"><div className="expertise-top"><span className="expertise-number">/ {group.number}</span>{i === 0 ? <Monitor size={28}/> : i === 1 ? <Code2 size={28}/> : <Server size={28}/>}</div><h3>{group.title}</h3><p>{group.description}</p><div className="expertise-divider"/><div className="expertise-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></Reveal>)}</div></div></section>;
}

function About() {
  return <section id="about" className="about-section section-pad"><div className="container about-layout"><div><Reveal><SectionEyebrow number="03">A LITTLE ABOUT ME</SectionEyebrow></Reveal><Reveal><h2>I like the <em>whole</em><br/>picture.</h2></Reveal><Reveal><div className="about-terminal" aria-label="Developer profile summary"><div className="about-terminal-top"><span className="terminal-dots"><i/><i/><i/></span><span>PROFILE / README.md</span></div><div className="about-terminal-body"><span className="readme-comment">// beyond the interface</span><div><span className="terminal-prefix">$</span> whoami</div><strong>Builder. Operator. Problem solver.</strong><div><span className="terminal-prefix">$</span> cat interests.txt</div><p>Software engineering<br/>Linux &amp; infrastructure<br/>Automation &amp; tooling</p><span className="readme-cursor">▌</span></div></div></Reveal></div><div className="about-right"><Reveal><p className="about-statement">I&apos;m not interested in code just for the sake of code. <span>I care about what it makes possible.</span></p></Reveal><Reveal><p className="about-paragraph">My work sits at the intersection of full-stack development, backend automation and infrastructure. I enjoy the details that users never see — clean application logic, sensible deployments, networking, and figuring out why something isn&apos;t working.</p><p className="about-paragraph">Whether I&apos;m building a web tool in Python, configuring a Linux server, or working through a difficult programming problem, I like to understand a system end to end.</p></Reveal><Reveal><div className="about-principles"><div><span>01</span><div><strong>Build with purpose</strong><p>Useful first. Beautiful and fast, too.</p></div><ArrowUpRight size={18}/></div><div><span>02</span><div><strong>Understand the system</strong><p>Go deeper than the surface.</p></div><ArrowUpRight size={18}/></div><div><span>03</span><div><strong>Keep getting better</strong><p>Experiment, learn, refine, repeat.</p></div><ArrowUpRight size={18}/></div></div></Reveal></div></div></section>;
}

function Experience() {
  const roles = [
    {
      icon: <HardDrive size={22}/>,
      title: 'Founder & Hosting Operator',
      context: 'Formerly · Independent business',
      detail: 'Founded and ran an independent game-server hosting company, provisioning Linux/VPS infrastructure, configuring Pterodactyl panels, and handling setup, performance tuning and technical support.',
      tags: ['Linux', 'VPS', 'Pterodactyl', 'Hosting operations'],
    },
    {
      icon: <Server size={22}/>,
      title: 'Minecraft Systems Administrator',
      context: 'Freelance · 2023–2024',
      detail: 'Administered multiple Minecraft servers and custom SMP setups, including server configuration, plugin management, proxy/networking setup, performance optimization and troubleshooting for community requirements.',
      tags: ['Paper / Spigot', 'Server administration', 'Networking', 'Performance'],
    },
    {
      icon: <Code2 size={22}/>,
      title: 'Independent Software Developer',
      context: 'Personal projects · Ongoing',
      detail: 'Build web tools, automation scripts and practical backend integrations while deploying and maintaining services across Linux and cloud environments.',
      tags: ['Python', 'Flask', 'Automation', 'Cloudflare'],
    },
  ];
  return <section id="experience" className="experience-section section-pad"><div className="container"><Reveal><SectionEyebrow number="04">EXPERIENCE</SectionEyebrow></Reveal><Reveal className="section-heading"><h2>Built in the <br/><span>real world.</span></h2><p>Before polished interfaces came real servers, real configuration, and a lot of learning by doing.</p></Reveal><div className="experience-list">{roles.map((role, i) => <Reveal key={role.title}><article className="experience-row"><div className="experience-icon">{role.icon}</div><span className="experience-index">0{i + 1}</span><div className="experience-title"><div className="experience-context">{role.context}</div><h3>{role.title}</h3><p>{role.detail}</p><div className="experience-tags">{role.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="experience-arrow" size={20}/></article></Reveal>)}</div></div></section>;
}

function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'draft'>('idle');
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;
    setState('sending'); setError('');
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, message, website }) });
      const payload: { error?: string } = await response.json().catch(() => ({}));
      if (response.status === 503) {
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        setState('draft');
        return;
      }
      if (!response.ok) throw new Error(payload.error || 'Unable to send your message.');
      setState('sent'); setName(''); setEmail(''); setMessage('');
    } catch (err) {
      setState('error'); setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit}>
    <div className="contact-form-head"><span>NEW MESSAGE</span><span>↗</span></div>
    <div className="form-double"><label>Your name<input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={100} placeholder="Jane Doe" autoComplete="name"/></label><label>Email address<input value={email} onChange={(event) => setEmail(event.target.value)} required type="email" maxLength={254} placeholder="jane@example.com" autoComplete="email"/></label></div>
    <label>Your message<textarea value={message} onChange={(event) => setMessage(event.target.value)} required minLength={10} maxLength={5000} rows={4} placeholder="Tell me a little about your project or idea..."/></label>
    <div className="honeypot" aria-hidden="true"><label>Website<input value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off"/></label></div>
    {state === 'sent' && <div className="form-message form-success" role="status"><CheckCircle2 size={17}/> Message sent successfully. Thanks for reaching out!</div>}
    {state === 'draft' && <div className="form-message form-success" role="status"><Mail size={17}/> Your email app should open with a draft. Please send it there to complete the message.</div>}
    {state === 'error' && <div className="form-message form-error" role="alert">{error} <a href={`mailto:${site.email}`}>Email me directly instead <ArrowUpRight size={13}/></a></div>}
    <button className="button button-primary contact-submit" disabled={state === 'sending'} type="submit">{state === 'sending' ? 'Sending...' : 'Send a message'}<Send size={17}/></button>
    <span className="form-small">Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a></span>
  </form>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); if (timeout.current) clearTimeout(timeout.current); timeout.current = setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = `mailto:${site.email}`; }
  };
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  return <section id="contact" className="contact-section section-pad"><div className="container"><Reveal><SectionEyebrow number="05">LET&apos;S CONNECT</SectionEyebrow></Reveal><div className="contact-layout"><div className="contact-copy"><Reveal><h2>Have something<br/><em>in mind?</em><span className="contact-asterisk">✳</span></h2><p>Interesting idea, collaboration, or just want to say hello? My inbox is open.</p></Reveal><Reveal><button className="email-copy" type="button" onClick={copy} aria-label="Copy my email address"><span>{site.email}</span>{copied ? <Check size={22}/> : <Copy size={21}/>}</button><span className="copy-hint" aria-live="polite">{copied ? 'Copied to clipboard' : 'CLICK TO COPY EMAIL'}</span></Reveal><Reveal className="contact-socials"><a href={site.github} target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={16}/></a><a href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={16}/></a></Reveal></div><Reveal className="contact-form-reveal" delay={0.12}><ContactForm/></Reveal></div></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-top"><a className="footer-wordmark" href="#contact">Let's build<span> something.</span></a><a href="#home" className="back-to-top">BACK TO TOP <ArrowUpRight size={17}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SUKHAD SAHAY. BUILT WITH INTENTION.</span><span>CRAFTED WITH CODE &amp; CURIOSITY <span className="footer-spark">✳</span></span></div></div></footer>;
}

type PaletteItem = { label: string; description: string; href: string; icon: React.ReactNode; external?: boolean };
function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const items: PaletteItem[] = [
    { label: 'Selected work', description: 'View my projects', href: '#work', icon: <Layers3 size={18}/> },
    { label: 'Expertise', description: 'Technologies I work with', href: '#expertise', icon: <Code2 size={18}/> },
    { label: 'About me', description: 'My approach', href: '#about', icon: <Sparkles size={18}/> },
    { label: 'Experience', description: 'Hosting and server administration', href: '#experience', icon: <Server size={18}/> },
    { label: 'Get in touch', description: 'Send a message', href: '#contact', icon: <Mail size={18}/> },
    { label: 'GitHub', description: 'Explore my code', href: site.github, icon: <Github size={18}/>, external: true },
    { label: 'LinkedIn', description: 'Connect with me', href: site.linkedin, icon: <Linkedin size={18}/>, external: true },
  ];
  const filtered = items.filter((item) => `${item.label} ${item.description}`.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);
  const go = (item: PaletteItem) => {
    onClose(); setQuery('');
    if (item.external) window.open(item.href, '_blank', 'noopener,noreferrer');
    else { window.location.hash = item.href; document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' }); }
  };
  return <AnimatePresence>{open && <motion.div className="palette-overlay" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.div className="palette" role="dialog" aria-modal="true" aria-label="Quick navigation" initial={{ opacity: 0, y: -14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.16 }}><div className="palette-input"><Search size={21}/><input ref={inputRef} aria-label="Search navigation" placeholder="Where would you like to go?" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && filtered[0]) go(filtered[0]); }}/><button type="button" onClick={onClose} aria-label="Close quick navigation">ESC</button></div><div className="palette-list">{filtered.length ? filtered.map((item) => <button type="button" className="palette-item" key={item.label} onClick={() => go(item)}><span className="palette-item-icon">{item.icon}</span><span><strong>{item.label}</strong><small>{item.description}</small></span><ChevronRight size={17}/></button>) : <div className="palette-empty">No results for “{query}”.</div>}</div><div className="palette-foot"><span><Command size={13}/> + K TO OPEN</span><span>ESC TO CLOSE</span></div></motion.div></motion.div>}</AnimatePresence>;
}


/** Decorative pointer aura: native cursor remains visible; no React state updates per move. */
function CursorAura() {
  const aura = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = aura.current;
    if (!node) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;
    let raf = 0;
    let latestX = -100;
    let latestY = -100;
    const update = () => {
      node.style.transform = `translate3d(${latestX}px, ${latestY}px, 0) translate(-50%, -50%)`;
      raf = 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      latestX = event.clientX;
      latestY = event.clientY;
      if (!raf) raf = requestAnimationFrame(update);
      node.classList.add('cursor-aura-visible');
      const hovered = event.target instanceof Element && Boolean(event.target.closest('a, button, input, textarea, [role="button"]'));
      node.classList.toggle('cursor-aura-active', hovered);
    };
    const hide = () => node.classList.remove('cursor-aura-visible');
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, []);
  return <div className="cursor-aura" ref={aura} aria-hidden="true"><span /></div>;
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 32, restDelta: 0.001 });
  const [selected, setSelected] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const closeProject = useCallback(() => setSelected(null), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setPaletteOpen((v) => !v); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return <>
    <CursorAura/>
    <a href="#main" className="skip-link">Skip to main content</a>
    <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true"/>
    <Navbar onPalette={() => setPaletteOpen(true)}/>
    <main id="main"><Hero/><ToolStrip/><Work onOpen={setSelected}/><Expertise/><About/><Experience/><Contact/></main>
    <Footer/>
    <AnimatePresence>{selected && <ProjectModal key={selected.id} project={selected} onClose={closeProject}/>}</AnimatePresence>
    <CommandPalette open={paletteOpen} onClose={closePalette}/>
  </>;
}
