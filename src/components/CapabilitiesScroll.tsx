import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { Code2, Smartphone, Bot, Search, Database, ShieldCheck, CloudCog, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { N8nWorkflowBlock } from "./N8nWorkflowBlock";
import { WebVisual, MobileVisual, AIVisual, SEOVisual, SecurityVisual, CloudVisual, CMSVisual } from "./ServiceVisuals";
import { FaApple, FaAndroid } from "react-icons/fa";

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  short: string;
  icon: LucideIcon;
  description: string;
  deliverables: string[];
  stack: string[];
  image: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "web-dev",
    number: "01",
    title: "Web Development",
    short: "Clean code. Real performance.",
    icon: Code2,
    description:
      "We build web platforms engineered for speed, stability, and scale. By avoiding bloated page builders, we ship custom web applications with pristine Core Web Vitals, resilient serverless APIs, and global edge caching.",
    deliverables: [
      "Semantic HTML & accessible component architecture",
      "Sub-second global page loads & zero layout shift",
      "Scalable React 19 & TypeScript edge frontend",
      "Custom design system tailored to brand rules",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Cloud Run"],
    image:
      "https://www.image2url.com/r2/default/images/1786012399483-f4c0a214-cfbd-4866-a2c6-567e3ecedfeb.png",
  },
  {
    id: "mobile-apps",
    number: "02",
    title: "Mobile Apps",
    short: "iOS & Android, done properly.",
    icon: Smartphone,
    description:
      "Smooth, responsive, native-feeling mobile applications built for iOS and Android simultaneously. We construct tactile layouts with optimized memory management, offline sync support, and crisp interactions.",
    deliverables: [
      "Single high-performance codebase for iOS & Android",
      "Offline-first database sync & local storage engines",
      "Push notifications, biometric auth & camera flows",
      "Complete App Store & Google Play launch compliance",
    ],
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Firebase Auth"],
    image:
      "https://www.image2url.com/r2/default/images/1786012465140-f8b62bc9-ee53-47ba-ac54-0d4d18fd7742.png",
  },
  {
    id: "ai-solutions-automation",
    number: "03",
    title: "AI Solutions & Automation",
    short: "Your tools talking to each other and your clients.",
    icon: Bot,
    description:
      "We build the AI layer for your business, from custom conversational agents and voice interfaces to background automations that connect your tools, parse documents, and keep data moving without manual work.",
    deliverables: [
      "Domain-trained conversational text & voice agents",
      "Workflow & API automation across CRM, Slack, Email, and DBs",
      "Vector search / RAG for accurate, source-cited responses",
      "Automated document parsing, structuring & alerting",
    ],
    stack: ["Google Gemini API", "Node.js", "RAG Vector DB", "Webhooks", "TypeScript"],
    image:
      "https://www.image2url.com/r2/default/images/1785759868043-9b252c53-69fb-4dcf-be2e-145af1f3ed48.png",
  },
  {
    id: "seo-speed",
    number: "04",
    title: "SEO & Speed Optimization",
    short: "Fast pages. Better rankings.",
    icon: Search,
    description:
      "Performance is a fundamental growth metric. We run deep technical audits on existing codebases, optimize asset delivery pipelines, eliminate render-blocking scripts, and structure micro-data for maximum search indexing.",
    deliverables: [
      "Optimized Core Web Vitals across mobile & desktop",
      "Dynamic WebP/AVIF image compression & lazy loading",
      "Structured JSON-LD schema markup for search snippets",
      "Canonical routing, sitemaps, & crawler efficiency fixes",
    ],
    stack: ["Lighthouse", "Schema.org", "Vite SSG", "Cloudflare Edge"],
    image:
      "https://www.image2url.com/r2/default/images/1786020310457-85681786-ffdc-48d4-b3e7-3656534733ff.png",
  },
  {
    id: "cybersecurity",
    number: "05",
    title: "Cybersecurity & Testing",
    short: "Find the weak points before someone else does.",
    icon: ShieldCheck,
    description: "We test websites, APIs, and business systems like an attacker would, then give your team a clear path to fix and retest the findings.",
    deliverables: ["Website and API penetration testing", "Auth and access-control reviews", "Secure code and dependency review", "Remediation guidance and retesting"],
    stack: ["OWASP", "Burp Suite", "Threat Modeling", "Cloud Security"],
    image: "",
  },
  {
    id: "cloud-devops",
    number: "06",
    title: "Cloud Architecture & DevOps",
    short: "Infrastructure that stays calm under pressure.",
    icon: CloudCog,
    description: "We design cloud foundations and delivery pipelines that make releases safer, environments observable, and growth easier to operate.",
    deliverables: ["Cloud architecture and migration planning", "CI/CD pipelines with safe rollbacks", "Infrastructure as code and environment setup", "Monitoring, logging, and reliability practices"],
    stack: ["AWS", "GCP", "Docker", "Terraform", "GitHub Actions"],
    image: "",
  },
  {
    id: "cms-integration",
    number: "07",
    title: "CMS Integration",
    short: "Content systems your team can use.",
    icon: Database,
    description:
      "Empower non-technical marketing and content teams to publish articles, adjust landing page sections, and launch campaigns independently, without breaking site layout or requiring developer intervention.",
    deliverables: [
      "Tailored visual editor configured strictly to brand rules",
      "Role-based permission workflows & draft previews",
      "Headless API integration with automatic edge revalidation",
      "Modular component blocks for rapid landing page builds",
    ],
    stack: ["Sanity.io", "Strapi", "Contentful", "Decoupled React"],
    image:
      "https://www.image2url.com/r2/default/images/1786019038737-a87c4090-a413-47d8-9702-b5493b288441.png",
  },
];

function CapabilityVisualFrame({ cap }: { cap: CapabilityItem }) {
  const [aiView, setAiView] = useState<"orb" | "workflow">("orb");
  const [showAfter, setShowAfter] = useState(false);
  useEffect(() => {
    if (cap.id !== "web-dev") return;
    const timer = setInterval(() => setShowAfter((value) => !value), 2600);
    return () => clearInterval(timer);
  }, [cap.id]);
  const suppliedVisuals = {
    "web-dev": <WebVisual />,
    "mobile-apps": <MobileVisual iosIcon={<FaApple />} androidIcon={<FaAndroid />} />,
    "ai-solutions-automation": <AIVisual />,
    "seo-speed": <SEOVisual />,
    cybersecurity: <SecurityVisual />,
    "cloud-devops": <CloudVisual />,
    "cms-integration": <CMSVisual />,
  } as const;
  return suppliedVisuals[cap.id as keyof typeof suppliedVisuals];
  if (cap.id === "ai-solutions-automation" && aiView === "workflow") {
    return <div className="relative w-full"><N8nWorkflowBlock /><button onClick={() => setAiView("orb")} className="absolute right-3 top-3 z-20 font-mono text-[10px] uppercase tracking-wider text-neutral-400 hover:text-white">← orb</button></div>;
  }
  if (cap.id === "ai-solutions-automation") {
    return <div className="relative flex min-h-[330px] w-full flex-col items-center justify-center"><div className="relative h-56 w-56 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffd7bd_0,#ff7a3d_20%,#c84316_48%,#170604_78%)] shadow-[0_0_100px_rgba(255,92,35,.5)] animate-[pulse_4s_ease-in-out_infinite]" /><button onClick={() => setAiView("workflow")} className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-orange-200 transition-colors hover:text-white">next view <span>→</span></button></div>;
  }
  const bars = [42, 68, 54, 82, 61, 91, 73];
  const scene = cap.id === "web-dev" ? "browser" : cap.id === "mobile-apps" ? "mobile" : cap.id === "seo-speed" ? "speed" : "cms";
  return (
    <div className="relative isolate h-full min-h-[280px] w-full bg-transparent px-6 py-7 sm:px-10">
      <div className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full border border-accent-brand/30 shadow-[0_0_90px_rgba(224,86,31,.15)]" />
      <div className="absolute -right-8 top-8 -z-10 h-40 w-40 rounded-full border border-white/10" />
      <div className="flex items-start justify-between pb-5">
        <div><p className="font-mono text-[10px] uppercase tracking-[.28em] text-accent-brand">Live system / {cap.number}</p><p className="mt-2 max-w-[16rem] text-xl font-semibold tracking-tight text-white">{cap.title}</p></div>
        <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
      </div>
      {scene === "browser" && <div className="mt-8 bg-[#080909] font-mono text-[10px] text-neutral-400"><div className="flex items-center justify-between pb-3 text-neutral-600"><span>components/cta.tsx</span><span className="text-accent-brand">{showAfter ? "AFTER" : "BEFORE"}</span></div><div className="space-y-1 py-3 text-[11px] leading-6"><p><span className="mr-4 text-neutral-700">01</span><span className="text-violet-300">{showAfter ? "import { motion } from 'framer-motion';" : "export function CTA({ label }) {"}</span></p><p><span className="mr-4 text-neutral-700">02</span><span className={showAfter ? "text-emerald-300" : "text-red-300"}>{showAfter ? "return <motion.a whileHover={{ scale: 1.03 }}>" : "return <button className='bg-neutral-200'>"}</span></p><p><span className="mr-4 text-neutral-700">03</span><span className="text-white">{showAfter ? "  {label}" : "  {label}"}</span></p><p><span className="mr-4 text-neutral-700">04</span><span className="text-neutral-500">&#125;</span></p></div><div className="mt-3 h-px w-full bg-gradient-to-r from-accent-brand via-emerald-400 to-transparent" /><p className="mt-3 text-[9px] uppercase tracking-[.2em] text-neutral-600">inline diff · auto preview</p></div>}
      {scene === "mobile" && <div className="mt-7 flex items-end justify-center gap-12"><div className="flex flex-col items-center gap-3 text-white"><svg viewBox="0 0 24 24" className="h-28 w-28 fill-current" aria-label="Apple"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.1.8 1.21-.25 2.37-.94 3.66-.84 1.55.13 2.72.74 3.5 1.8-3.2 1.92-2.44 6.14.5 7.32-.59 1.55-1.36 3.09-2.77 3.9ZM12.03 7.25C11.88 4.95 13.74 3.06 15.87 2.9c.3 2.65-2.4 4.64-3.84 4.35Z" /></svg><span className="font-mono text-[10px] uppercase tracking-[.24em] text-neutral-500">iOS</span></div><div className="flex flex-col items-center gap-3 text-emerald-400"><svg viewBox="0 0 24 24" className="h-28 w-28 fill-current" aria-label="Android"><path d="M7.2 8.4 5.6 5.7a.5.5 0 0 1 .86-.5l1.66 2.86a7.4 7.4 0 0 1 7.76 0l1.66-2.86a.5.5 0 1 1 .86.5L16.8 8.4c1.3 1.05 2.1 2.64 2.1 4.43v.67H5.1v-.67c0-1.79.8-3.38 2.1-4.43ZM8.2 10.8a.65.65 0 1 0 0-1.3.65.65 0 0 0 0 1.3Zm7.6 0a.65.65 0 1 0 0-1.3.65.65 0 0 0 0 1.3ZM5.1 14.5h13.8v4.7a1.2 1.2 0 0 1-1.2 1.2h-.8v1.6a.6.6 0 0 1-1.2 0v-1.6h-7.4v1.6a.6.6 0 0 1-1.2 0v-1.6h-.8a1.2 1.2 0 0 1-1.2-1.2v-4.7Z" /></svg><span className="font-mono text-[10px] uppercase tracking-[.24em] text-emerald-400/70">Android</span></div></div>}
      {scene === "speed" && <div className="mt-8 space-y-4 border-y border-white/10 py-5 font-mono text-[10px] uppercase tracking-wider"><div className="flex items-center gap-3"><span className="w-16 text-neutral-500">LCP</span><div className="h-2 flex-1 bg-neutral-800"><div className="h-full w-[84%] bg-emerald-400" /></div><b className="text-emerald-300">0.8s</b></div><div className="flex items-center gap-3"><span className="w-16 text-neutral-500">SEO</span><div className="h-2 flex-1 bg-neutral-800"><div className="h-full w-[96%] bg-accent-brand" /></div><b className="text-white">96</b></div><div className="flex items-center gap-3"><span className="w-16 text-neutral-500">SHIFT</span><div className="h-2 flex-1 bg-neutral-800"><div className="h-full w-[8%] bg-emerald-400" /></div><b className="text-emerald-300">0.01</b></div></div>}
      {scene === "cms" && <div className="mt-8 grid grid-cols-[.8fr_1.2fr] gap-3 border border-white/10 bg-[#090a0a] p-3 font-mono text-[10px]"><div className="space-y-2 border-r border-white/10 pr-3 text-neutral-500"><p className="text-accent-brand">CONTENT MODEL</p><p>Landing page</p><p>Article</p><p>Campaign</p><p>Author</p></div><div className="space-y-3 pl-2 text-neutral-400"><p className="text-white">Landing page / Hero</p><div className="h-2 w-full bg-white/10" /><div className="h-2 w-3/4 bg-white/10" /><div className="mt-5 border-l-2 border-accent-brand p-2 text-accent-brand">Draft saved · Preview</div></div></div>}
      <div className="mt-5 grid grid-cols-3 gap-3 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
        <span><b className="block text-lg font-medium text-white">{cap.deliverables.length}</b>outputs</span><span><b className="block text-lg font-medium text-white">{cap.stack.length}</b>tools</span><span><b className="block text-lg font-medium text-white">99.9%</b>uptime</span>
      </div>
    </div>
  );
}

export function CapabilitiesScroll() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const viewportHeight = window.innerHeight;
      const targetY = viewportHeight * 0.4; // Trigger line at 40% from top of viewport

      let currentBest = 0;
      let minDistance = Infinity;

      sectionRefs.current.forEach((ref, index) => {
        if (!ref) return;
        const rect = ref.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height * 0.3 - targetY);
        if (distance < minDistance) {
          minDistance = distance;
          currentBest = index;
        }
      });

      setActiveIdx(currentBest);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const activeCapability = CAPABILITIES[activeIdx];

  return (
    <section className="border-b-2 border-ink py-20 lg:py-28 bg-background relative">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end text-left">
          <div>
            <div className="mb-2 text-xs font-mono font-bold uppercase tracking-wider text-accent-brand">
              OUR CAPABILITIES
            </div>
            <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] md:text-5xl lg:text-6xl text-white">
              Digital products built to last.
            </h2>
          </div>
          <Link to="/services">
            <motion.button
              whileHover={{ x: 2, y: -2 }}
              className="inline-flex items-center gap-2 brutal-border bg-card px-5 py-3 font-bold text-foreground transition-all duration-300 hover:brutal-shadow-sm cursor-pointer hover:border-neutral-700"
            >
              View all services <ArrowUpRight className="h-4 w-4 text-accent-brand" />
            </motion.button>
          </Link>
        </div>

        {/* Scroll-Driven Pinned Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN: Scrolling Items */}
          <div className="lg:col-span-6 flex flex-col gap-16 lg:gap-24 text-left">
            {CAPABILITIES.map((cap, idx) => {
              const IconComp = cap.icon;
              const isActive = idx === activeIdx;

              return (
                <div
                  key={cap.id}
                  id={cap.id}
                  ref={(el) => {
                    sectionRefs.current[idx] = el;
                  }}
                  className={`transition-all duration-500 py-6 sm:py-8 lg:py-12 border-b lg:border-b-0 border-neutral-800 ${
                    isActive ? "opacity-100 scale-[1.01]" : "opacity-50 lg:opacity-60"
                  }`}
                >
                  {/* Badge & Number */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs font-bold text-accent-brand bg-accent-brand/10 border border-accent-brand/20 px-2.5 py-1 rounded-md">
                      {cap.number} / {CAPABILITIES.length}
                    </span>
                    <span className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider">
                      {cap.short}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-9 w-9 rounded-lg bg-card border border-neutral-800 text-white flex items-center justify-center shrink-0">
                      <IconComp className="h-5 w-5 text-accent-brand" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                      {cap.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal mb-6">
                    {cap.description}
                  </p>

                  {/* Key Deliverables */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground block">
                      KEY DELIVERABLES
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {cap.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 border-l border-accent-brand/60 py-2 pl-3 text-xs text-neutral-200 font-medium"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {cap.stack.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono font-bold text-neutral-400 border-b border-white/15 px-0.5 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Mobile Inline Visual (shown only on mobile/tablet) */}
                  <div className="mt-6 block lg:hidden"><CapabilityVisualFrame cap={cap} /></div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Sticky Pinned Visual Container (Desktop only) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-[144px]">
            <div
              className="relative flex min-h-[480px] max-h-[calc(100vh-170px)] flex-col justify-between bg-transparent p-8"
            >
              {/* Sticky Card Top Header */}
              <div className="flex items-center justify-between gap-4 mb-4 z-10 shrink-0">
                <div className="inline-flex items-center gap-2 border-b border-white/15 pb-2 text-white font-mono text-xs font-semibold uppercase tracking-widest">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{activeCapability.title}</span>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-neutral-400 tracking-wider">
                  <span>DISCIPLINE</span>
                  <span className="text-accent-brand font-bold">{activeCapability.number}</span>
                  <span>/ {CAPABILITIES.length}</span>
                </div>
              </div>

              {/* Visual Container */}
              <div className="relative my-2 flex w-full flex-1 items-center justify-center bg-transparent">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCapability.id}
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full flex flex-col items-center justify-center relative"
                  >
                    <CapabilityVisualFrame cap={activeCapability} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Integrated Footer Bar */}
              <div className="pt-6 flex items-center justify-between gap-4 z-10 shrink-0 mt-2">
                <div className="text-left min-w-0">
                  <span className="text-[10px] font-mono font-bold text-accent-brand uppercase tracking-widest block truncate mb-0.5">
                    MORDEN LABS CAPABILITY
                  </span>
                  <span className="text-base font-bold text-white block truncate tracking-tight">
                    {activeCapability.title}
                  </span>
                </div>

                <a href={`/contact?service=${activeCapability.id}`} className="inline-flex h-[52px] shrink-0 items-center gap-2 bg-accent-brand px-6 text-xs font-bold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(224,86,31,0.25)] transition-all duration-300 hover:bg-orange-600 hover:shadow-[0_6px_28px_rgba(224,86,31,0.4)]">
                    <span>Start a service request</span>
                    <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

