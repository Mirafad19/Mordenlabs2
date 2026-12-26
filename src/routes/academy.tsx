import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Code2, ShieldCheck, Video, Cloud, Users } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "motion/react";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Morden Labs Academy | Learn. Build. Get selected." },
      { name: "description", content: "Live, practical training in AI automation, custom systems, AI video, cybersecurity, cloud, and modern software delivery." },
    ],
    links: [{ rel: "canonical", href: "https://mordenlabs.com.ng/academy" }],
  }),
  component: AcademyPage,
});

const tracks = [
  { icon: Bot, title: "AI Automation", text: "Build agents, workflows, RAG systems, and automations that do useful work." },
  { icon: Code2, title: "Custom Systems", text: "Turn a real business problem into a reliable product with architecture, APIs, and interfaces." },
  { icon: Video, title: "AI Video Studio", text: "Create explainers, product demos, short-form campaigns, and visual stories with modern AI tools." },
  { icon: ShieldCheck, title: "Cybersecurity", text: "Learn threat modelling, secure development, web testing, and practical remediation." },
  { icon: Cloud, title: "Cloud & DevOps", text: "Ship safely with deployments, infrastructure, observability, and release discipline." },
  { icon: Users, title: "Career Delivery", text: "Present your work, collaborate professionally, and build a portfolio that earns trust." },
];

function AcademyPage() {
  return <div className="min-h-screen bg-background text-foreground"><Header /><main>
    <section className="relative overflow-hidden border-b-2 border-ink py-24 lg:py-36">
      <div className="absolute inset-0 opacity-[.04] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8"><div className="max-w-4xl">
        <div className="mb-5 font-mono text-xs uppercase tracking-[.28em] text-accent-brand">Morden Labs Academy / 001</div>
        <h1 className="font-display text-5xl font-black leading-[.95] md:text-7xl lg:text-8xl">Learn skills that<br /><span className="text-accent-brand">ship.</span></h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">Live, practical classes for people who want to build real AI products, secure systems, useful media, and cloud-ready software—not just collect another certificate.</p>
        <div className="mt-10 flex flex-wrap gap-4"><a href="mailto:academy@mordenlabs.com.ng?subject=Academy interest" className="inline-flex items-center gap-3 bg-accent-brand px-6 py-4 font-bold text-white hover:bg-orange-600">Join the next cohort <ArrowRight className="h-4 w-4" /></a><a href="#tracks" className="inline-flex items-center gap-3 border border-white/20 px-6 py-4 font-bold text-white hover:border-accent-brand">Explore the tracks</a></div>
      </div></div>
    </section>
    <section id="tracks" className="border-b-2 border-ink py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="mb-12 max-w-2xl"><div className="font-mono text-xs uppercase tracking-[.25em] text-accent-brand">What you can learn</div><h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">A studio curriculum, built around real work.</h2></div><div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{tracks.map(({ icon: Icon, title, text }, i) => <motion.article key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }} className="border-t border-white/15 pt-5"><Icon className="h-7 w-7 text-accent-brand" /><h3 className="mt-5 text-2xl font-bold text-white">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></motion.article>)}</div></div></section>
    <section className="border-b-2 border-ink bg-card py-20 lg:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8"><div><div className="font-mono text-xs uppercase tracking-[.25em] text-emerald-400">The path</div><h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">Classroom to opportunity.</h2></div><div className="space-y-8 text-muted-foreground"><div><b className="text-white">01 / Live classes</b><p className="mt-2">Instructor-led sessions, demonstrations, office hours, and a place to ask the questions that tutorials skip.</p></div><div><b className="text-white">02 / Build and submit</b><p className="mt-2">You complete practical briefs and a final project. We assess the thinking, execution, security, and communication—not memorisation.</p></div><div><b className="text-white">03 / Get considered</b><p className="mt-2">Top performers can be considered for Morden Labs freelance assignments, internships, collaborations, and future job opportunities.</p></div></div></div></section>
    <section className="py-20 text-center lg:py-28"><h2 className="font-display text-4xl font-bold md:text-6xl">Build something worth selecting.</h2><p className="mx-auto mt-5 max-w-xl text-muted-foreground">The first cohort will be announced soon. Tell us what you want to learn and we’ll send the next update.</p><a href="mailto:academy@mordenlabs.com.ng?subject=Academy cohort interest" className="mt-8 inline-flex items-center gap-3 bg-accent-brand px-7 py-4 font-bold text-white hover:bg-orange-600">Register your interest <ArrowRight className="h-4 w-4" /></a></section>
  </main><Footer /></div>;
}

