import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Layers,
  Menu,
  X,
} from 'lucide-react';
import { AnimatedCounter } from './components/AnimatedCounter';
import { HeroPrism } from './components/HeroPrism';
import { CvModal, ProjectModal } from './components/Modals';
import { ProjectActionLinks } from './components/ProjectActions';
import { ProjectVisual } from './components/ProjectVisuals';
import { RevealSection } from './components/RevealSection';
import { TiltCard } from './components/TiltCard';
import {
  CORE_STACK,
  EDUCATION,
  MARQUEE_ITEMS,
  PROFILE,
  PROJECTS,
  PROOF_METRICS,
  ProjectItem,
  SKILL_GROUPS,
  SKILL_TABS,
  SkillCategory,
} from './data/portfolio';

const NAV_LINKS = [
  { id: 'about', href: '#about', label: 'About' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export function App() {
  const [scrollPct, setScrollPct] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeSkillTab, setActiveSkillTab] = useState<SkillCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const featuredProject = PROJECTS[0];
  const otherProjects = PROJECTS.slice(1);
  const visibleSkillGroups =
    activeSkillTab === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeSkillTab);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? (doc.scrollTop / max) * 100 : 0);
      setShowBackToTop(doc.scrollTop > 280);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...NAV_LINKS.map((l) => l.id)];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2400);
  };

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2000);
    showToast(`Copied ${PROFILE.email}`);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Subtle Ambient Porcelain Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-400/10 blur-3xl ambient-orb"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 -right-28 w-80 h-80 rounded-full bg-rose-400/10 blur-3xl ambient-orb"
        style={{ animationDelay: '-5s' }}
      />

      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-stone-200/50">
        <div
          id="scroll-progress"
          className="h-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Sticky Porcelain Navbar */}
      <header className="sticky top-0 z-40 glass-nav border-b border-stone-200/90 shadow-[0_4px_20px_-14px_rgba(28,25,23,0.12)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 group-hover:bg-indigo-500 text-white flex items-center justify-center text-xs font-bold shadow-sm transition-colors">
              {PROFILE.initials}
            </div>
            <span className="text-sm font-semibold tracking-tight text-stone-950">
              {PROFILE.name}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1.5 text-xs font-medium text-stone-600">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full transition-colors ${
                    active
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'hover:text-indigo-600 hover:bg-stone-100/70'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="px-3.5 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-semibold shadow-sm hover:bg-indigo-500 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Resume / CV ↗
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-1.5 rounded-lg border border-stone-200 bg-white text-stone-700 hover:text-indigo-600 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-stone-200/80 px-4 py-3 flex flex-wrap gap-2 text-xs font-medium text-stone-700 bg-white/95">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  activeSection === link.id
                    ? 'bg-indigo-50 text-indigo-700 font-semibold'
                    : 'hover:bg-indigo-50 hover:text-indigo-600'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="relative max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-20">
        {/* HERO SECTION */}
        <RevealSection
          id="home"
          initiallyVisible
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-5">
            {/* Animated Availability Badge */}
            <div className="availability-pill inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-emerald-200/80 shadow-xs text-xs font-semibold text-stone-800">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="sonar-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="tracking-wide uppercase text-[11px] text-stone-800">
                Available for Opportunities
              </span>
              <span className="text-[11px] font-medium text-emerald-700 hidden sm:inline">
                · Immediate / Open
              </span>
            </div>

            {/* Personal Greeting + Name + Role */}
            <div className="space-y-1.5">
              <p className="text-sm sm:text-base font-medium text-stone-600">
                {PROFILE.greeting} <span className="text-stone-400">—</span>{' '}
                <span className="text-indigo-600 font-semibold">{PROFILE.role}</span>
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-stone-950">
                {PROFILE.displayName}
              </h1>
            </div>

            <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-stone-900 leading-snug">
              I Build Software That Solves{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent">
                Real Problems.
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-2xl">
              {PROFILE.heroBio}
            </p>

            {/* Open-to Target Role Chips (including Software Engineer) */}
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Open to Roles
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {PROFILE.openToRoles.map((role, idx) => (
                  <span
                    key={role}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                      idx < 2
                        ? 'bg-indigo-50/90 border border-indigo-200/80 text-indigo-700'
                        : 'bg-white/95 border border-stone-200/90 text-stone-700'
                    }`}
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-sm hover:bg-indigo-500 hover:-translate-y-0.5 transition-all"
              >
                Explore Projects ↓
              </a>
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-white/95 border border-stone-200 text-stone-800 text-xs font-medium hover:border-indigo-300 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                View Resume / CV
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs text-stone-600">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-indigo-400 text-stone-800 font-medium transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-stone-400" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-indigo-400 text-stone-800 font-medium transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-stone-400" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-indigo-400 text-stone-800 font-medium transition-colors cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-700">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-stone-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Full-Stack 3D Architecture Prism */}
          <div className="lg:col-span-5">
            <TiltCard
              intensity={9}
              className="glass-panel rounded-3xl border border-stone-200/90 p-5 sm:p-6 shadow-[0_26px_55px_-22px_rgba(79,70,229,0.24)] flex flex-col items-center gap-3.5"
            >
              <div className="depth-layer-1 w-full flex items-center justify-between text-xs text-stone-500">
                <span className="inline-flex items-center gap-1.5 font-semibold text-stone-800">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Interactive Stack Prism</span>
                </span>
                <span className="font-mono text-[11px] text-indigo-600">Drag to spin</span>
              </div>

              <HeroPrism />
            </TiltCard>
          </div>
        </RevealSection>

        {/* UNIFIED CREDENTIALS & PROOF STRIP (replaces 3 bulky boxes) */}
        <RevealSection>
          <div className="glass-panel rounded-3xl border border-stone-200/90 shadow-xs p-2 sm:p-3 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200/80">
            {PROOF_METRICS.map((metric) => (
              <a
                key={metric.label}
                href={metric.href}
                className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl sm:rounded-none sm:first:rounded-l-2xl sm:last:rounded-r-2xl hover:bg-indigo-50/50 transition-colors"
              >
                <div className="space-y-0.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-indigo-600">
                      <AnimatedCounter
                        target={metric.target}
                        suffix={metric.suffix}
                        text={metric.text}
                      />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-stone-900">
                      {metric.label}
                    </span>
                  </div>
                  <div className="text-[11px] text-stone-500">{metric.sublabel}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            ))}
          </div>
        </RevealSection>

        {/* ABOUT SECTION */}
        <RevealSection id="about" className="space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-600">
              ENGINEERING APPROACH
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
              About Me
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <TiltCard className="glass-panel rounded-3xl border border-stone-200/90 border-l-4 border-l-indigo-600 p-6 sm:p-8 shadow-xs">
              <div className="depth-layer-1">
                <div className="text-2xl font-serif text-indigo-300 leading-none mb-2">“</div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {PROFILE.aboutParagraph}
                </p>
              </div>
            </TiltCard>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {PROFILE.aboutPillars.map((pillar) => (
                <TiltCard
                  key={pillar.label}
                  intensity={6}
                  className="glass-panel rounded-2xl border border-stone-200/80 p-4 shadow-2xs"
                >
                  <div className="depth-layer-1 space-y-1">
                    <div className="text-xs font-semibold text-indigo-600">{pillar.label}</div>
                    <div className="text-xs text-stone-700 leading-relaxed">{pillar.value}</div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* EDUCATION SECTION */}
        <RevealSection id="education" className="space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-600">
              ACADEMIC BACKGROUND
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {EDUCATION.map((edu) => (
              <TiltCard
                key={edu.degree}
                className={`glass-panel rounded-3xl border p-6 shadow-xs space-y-3 ${
                  edu.featured ? 'border-indigo-200/90' : 'border-stone-200/90'
                }`}
              >
                <div className="depth-layer-1 flex items-center justify-between gap-2">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${
                      edu.featured
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-indigo-50 border border-indigo-100 text-indigo-600'
                    }`}
                  >
                    🎓
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      edu.featured
                        ? 'bg-indigo-50 border border-indigo-200 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {edu.badge}
                  </span>
                </div>
                <div className="depth-layer-1 space-y-1">
                  <h3 className="text-base sm:text-lg font-semibold text-stone-950">
                    {edu.degree}
                  </h3>
                  <p
                    className={`text-sm font-medium ${
                      edu.featured ? 'text-indigo-600' : 'text-stone-800'
                    }`}
                  >
                    {edu.institution}
                  </p>
                  <p className="text-xs text-stone-500">{edu.location}</p>
                  <p className="text-xs text-stone-600 pt-1.5 leading-relaxed">{edu.summary}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </RevealSection>

        {/* TECHNICAL SKILLS SECTION */}
        <RevealSection id="skills" className="space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-600">
              CORE CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
              Technical Skills
            </h2>
          </div>

          {/* Core Production Stack Highlight */}
          <div className="glass-panel rounded-2xl border border-indigo-200/80 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs">
            <div className="text-xs font-semibold text-indigo-700 shrink-0">
              ★ Core Production Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CORE_STACK.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Domain Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {SKILL_TABS.map((tab) => {
              const active = activeSkillTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSkillTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white/90 border border-stone-200 text-stone-600 hover:border-indigo-300 hover:text-indigo-600'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleSkillGroups.map((group) => (
              <TiltCard
                key={group.number}
                intensity={7}
                className={`glass-panel rounded-2xl border p-5 shadow-xs space-y-3 ${
                  group.featured ? 'border-indigo-200/80' : 'border-stone-200/90'
                }`}
              >
                <div className="depth-layer-1 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-mono text-xs font-semibold">
                      {group.number}
                    </span>
                    <h3 className="text-sm font-semibold text-stone-950">{group.title}</h3>
                  </div>
                  {group.featured && (
                    <span className="text-[10px] font-mono uppercase text-indigo-600 font-semibold">
                      Core
                    </span>
                  )}
                </div>
                <div className="depth-layer-1 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-1 rounded-lg bg-stone-100/85 border border-stone-200/60 text-[11px] text-stone-700 font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Tech Marquee */}
          <div className="marquee-wrap overflow-hidden rounded-2xl border border-stone-200/90 bg-white/85 py-3">
            <div className="marquee-track gap-6 px-4 text-xs font-mono text-stone-600">
              {[0, 1].map((dup) => (
                <React.Fragment key={dup}>
                  {MARQUEE_ITEMS.map((item) => (
                    <React.Fragment key={`${dup}-${item}`}>
                      <span>{item}</span>
                      <span className="text-indigo-400">•</span>
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* FEATURED / FLAGSHIP PROJECT SECTION */}
        <RevealSection id="projects" className="space-y-6">
          <div className="text-center space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-600">
              FLAGSHIP SPOTLIGHT
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
              Featured Project
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Designing full-stack software built for clarity, performance, and real-world workflows.
            </p>
          </div>

          <TiltCard
            intensity={6}
            className="glass-panel rounded-3xl border border-indigo-200/90 p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-5">
              <ProjectVisual
                projectId={featuredProject.id}
                projectName={featuredProject.name}
                gradient={featuredProject.previewGradient}
                screenshot={featuredProject.screenshot}
              />
            </div>

            <div className="depth-layer-1 md:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold">
                  01 · Flagship Project
                </span>
                {featuredProject.status && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
                    {featuredProject.status}
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-stone-950">
                  {featuredProject.name}
                </h3>
                <div className="text-sm font-medium text-indigo-600">
                  {featuredProject.subtitle}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {featuredProject.description}
              </p>

              <ul className="space-y-1 text-xs text-stone-600">
                {featuredProject.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">›</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {featuredProject.tags.map((tag, idx) => (
                  <span
                    key={tag}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                      idx === 0 ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedProject(featuredProject)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-10px_rgba(79,70,229,0.55)] cursor-pointer transition-all duration-200"
                >
                  View Case Study →
                </button>
                {(featuredProject.githubUrl || featuredProject.liveUrl) && (
                  <div className="inline-flex">
                    <ProjectActionLinks
                      githubUrl={featuredProject.githubUrl}
                      liveUrl={featuredProject.liveUrl}
                      size="md"
                    />
                  </div>
                )}
              </div>
            </div>
          </TiltCard>
        </RevealSection>

        {/* OTHER PROJECTS SECTION */}
        <RevealSection className="space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-600">
              SELECTED APPLICATIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
              Other Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {otherProjects.map((project) => (
              <TiltCard
                key={project.id}
                intensity={7}
                className="glass-panel rounded-3xl border border-stone-200/90 p-6 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <ProjectVisual
                    projectId={project.id}
                    projectName={project.name}
                    gradient={project.previewGradient}
                    screenshot={project.screenshot}
                  />

                  <div className="depth-layer-1 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-indigo-600 font-semibold">
                      {project.number}. {project.name}
                    </span>
                    {project.status && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <div className="depth-layer-1">
                    <h3 className="text-base font-semibold text-stone-950">{project.subtitle}</h3>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="depth-layer-1 flex flex-wrap gap-1.5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 rounded-md text-xs ${
                          idx === 0
                            ? 'bg-indigo-50 text-indigo-700 font-medium'
                            : 'bg-stone-100 text-stone-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="depth-layer-1 pt-3 border-t border-stone-200/70">
                  <ProjectActionLinks
                    githubUrl={project.githubUrl}
                    liveUrl={project.liveUrl}
                    onCaseStudy={() => setSelectedProject(project)}
                  />
                </div>
              </TiltCard>
            ))}
          </div>
        </RevealSection>

        {/* CONTACT SECTION */}
        <RevealSection id="contact" className="space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-600">
              LET'S CONNECT
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
              Contact
            </h2>
          </div>

          <TiltCard
            intensity={6}
            className="max-w-xl mx-auto glass-panel rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs space-y-3 text-center text-xs sm:text-sm"
          >
            <div className="depth-layer-1 p-3 rounded-2xl bg-white/90 border border-stone-200/70 font-medium text-stone-800">
              📍 {PROFILE.location}
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="depth-layer-1 w-full p-3 rounded-2xl bg-white/90 border border-stone-200/70 hover:border-indigo-300 font-medium text-stone-800 transition-colors cursor-pointer"
            >
              📧 {PROFILE.email}{' '}
              <span className="text-xs text-indigo-600 ml-1">
                {emailCopied ? '(Copied ✓)' : '(Click to copy)'}
              </span>
            </button>
            <a
              href={PROFILE.phoneHref}
              className="depth-layer-1 block p-3 rounded-2xl bg-white/90 border border-stone-200/70 hover:border-indigo-300 font-medium text-stone-800 transition-colors"
            >
              📱 {PROFILE.phone}
            </a>
            <div className="depth-layer-1 grid grid-cols-2 gap-3 pt-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200/80 text-indigo-700 font-semibold hover:bg-indigo-100 transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </TiltCard>
        </RevealSection>

        {/* CTA BANNER SECTION */}
        <RevealSection>
          <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 text-white p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-semibold">
                Let's build something meaningful together
              </h3>
              <p className="text-xs sm:text-sm text-indigo-100">
                Open to Software Engineer, Software Developer, Full-Stack &amp; Frontend roles.
              </p>
            </div>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-xl bg-white text-indigo-700 text-xs font-semibold shadow-sm hover:bg-indigo-50 transition-colors shrink-0 text-center"
            >
              Get In Touch →
            </a>
          </div>
        </RevealSection>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200/80 py-6 text-center text-xs text-stone-500">
        © 2026 {PROFILE.name} · Software Developer &amp; Engineer
      </footer>

      {/* Floating Back-to-Top Button (appears after scrolling) */}
      <a
        href="#home"
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full bg-indigo-600 text-white shadow-lg flex items-center justify-center hover:bg-indigo-500 transition-all ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </a>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} onNotify={showToast} />

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-5 left-5 z-50 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-medium shadow-xl"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}

export default App;
