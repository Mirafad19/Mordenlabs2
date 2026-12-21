import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { Database, Mail, Slack, Users, Mic, FileText, Sparkles, Search, ShieldCheck, Check, MousePointer2, GitBranch, Box, Rocket, Activity, Bell, Fingerprint } from "lucide-react";

const O = "#F0541E", G = "#00D18F";
const css = `
.sv{width:100%;max-width:600px;margin:auto;position:relative;color:#eee;font:13px/1.4 inherit;text-align:left}
.sv-s{position:absolute;left:0;top:0;width:560px;height:460px;transform-origin:0 0}
.sv-t{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .25s ease-out}
.sv .p{position:absolute;box-sizing:border-box;background:linear-gradient(160deg,#1d1d21,#111113);border-radius:16px;box-shadow:inset 0 1px 0 #ffffff1c,0 30px 60px -20px #000,0 0 0 1px #ffffff0d}
.sv .f{animation:svf 6s ease-in-out infinite}.sv-paused *{animation-play-state:paused!important}@keyframes svf{50%{translate:0 -10px}}
.sv .row{display:flex;align-items:center;gap:10px}
.sv .bar{height:8px;border-radius:4px;background:#ffffff1a}
.sv .m{font-family:ui-monospace,monospace;font-size:12px;white-space:pre}
.sv .in{animation:svi .5s both}@keyframes svi{from{opacity:0;translate:0 10px}}
.sv path.beam{stroke-dasharray:40 400;animation:svb 2.2s linear infinite}@keyframes svb{from{stroke-dashoffset:440}to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.sv *{animation:none!important;transition:none!important}}
`;

// A looping clock that drives each scene
function useTick(n, ms = 700) {
  const [t, set] = useState(n - 1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => set((v) => (v + 1) % n), ms);
    return () => clearInterval(id);
  }, [n, ms]);
  return t;
}

// Scales the scene to its column and tilts it toward the pointer
function Stage({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), [k, setK] = useState(1), [r, setR] = useState<[number, number]>([0, 0]), [visible, setVisible] = useState(true);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / 560));
    ro.observe(node);
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    io.observe(node);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);
  const move = (e) => {
    const node = ref.current;
    if (!node) return;
    const b = node.getBoundingClientRect();
    setR([((e.clientY - b.top) / b.height - 0.5) * -8, ((e.clientX - b.left) / b.width - 0.5) * 10]);
  };
  return (
    <div ref={ref} className={`sv${visible ? "" : " sv-paused"}`} role="img" aria-label={label} style={{ height: 460 * k }} onPointerMove={move} onPointerLeave={() => setR([0, 0])}>
      <style>{css}</style>
      <div className="sv-s" style={{ transform: `scale(${k})`, perspective: 1100 }}>
        <div className="sv-t" style={{ transform: `rotateX(${r[0]}deg) rotateY(${r[1]}deg)` }}>{children}</div>
      </div>
    </div>
  );
}
const P = ({ x, y, w, h, z = 0, className = "", style, children }: { x: number; y: number; w: number | string; h: number | string; z?: number; className?: string; style?: CSSProperties; children?: ReactNode }) => (
  <div className={`p ${className}`} style={{ left: x, top: y, width: w, height: h, transform: `translateZ(${z}px)`, ...style }}>{children}</div>
);
const Bar = ({ w, c, h }: { w: number | string; c?: string; h?: number }) => <div className="bar" style={{ width: w, background: c, height: h }} />;
const Dots = () => <div className="row" style={{ gap: 6, padding: 14 }}>{["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} style={{ width: 9, height: 9, borderRadius: 9, background: c }} />)}</div>;

export function WebVisual() {
  const t = useTick(10);
  const code = ["export default function Hero() {", "  return (", "    <Section>", "      <Title>Ship fast</Title>", "      <Button>Start</Button>", "    </Section>", "  );", "}"];
  return (
    <Stage label="Code becoming a live website">
      <P x={20} y={20} w={480} h={320}>
        <Dots />
        <div style={{ padding: "8px 28px" }}>
          <div style={{ fontSize: 38, fontWeight: 800, opacity: t > 2 ? 1 : 0.1, transition: ".5s" }}>Ship fast</div>
          <Bar w={260} />
          <div style={{ margin: "18px 0", padding: "9px 22px", width: 50, borderRadius: 9, background: O, fontWeight: 700, scale: t > 3 ? "1" : "0", transition: ".4s" }}>Start</div>
          <div className="row">{[O, G, "#7c6cff"].map((c, i) => <div key={c} style={{ width: 130, height: 90, borderRadius: 12, background: `linear-gradient(135deg,${c}55,#ffffff08)`, opacity: t > 4 + i ? 1 : 0, transition: ".5s" }} />)}</div>
        </div>
      </P>
      <P x={230} y={235} w={320} h={205} z={60} className="f" style={{ padding: 16 }}>
        {code.map((l, i) => <div key={i} className="m" style={{ color: /</.test(l) ? G : "#b9a6ff", opacity: i <= t ? 1 : 0, height: 21 }}>{l}</div>)}
      </P>
    </Stage>
  );
}

// Pass the official logos in as iosIcon and androidIcon
export function MobileVisual({ iosIcon = "iOS", androidIcon = "Android" }: { iosIcon?: ReactNode; androidIcon?: ReactNode }) {
  const t = useTick(8, 800);
  const phone = (x, y, z, body, delay) => (
    <P x={x} y={y} w={210} h={420} z={z} className="f" style={{ borderRadius: 40, padding: 14, animationDelay: delay, background: "#08080a", boxShadow: "0 0 0 3px #3a3a40,0 40px 70px -20px #000" }}>
      <div style={{ width: 70, height: 20, borderRadius: 20, background: "#000", margin: "0 auto 18px", boxShadow: "0 0 0 1px #222" }} />{body}
    </P>
  );
  const badge = (x, y, c, icon) => <P x={x} y={y} w={76} h={76} z={90} className="f row" style={{ justifyContent: "center", color: c, fontSize: typeof icon === "string" ? 15 : 38, fontWeight: 700 }}>{icon}</P>;
  return (
    <Stage label="The same app running on iOS and Android">
      {phone(70, 10, 0, <>
        <b style={{ fontSize: 20 }}>Good morning</b>
        <div style={{ margin: "14px 0", height: 110, borderRadius: 18, background: `linear-gradient(135deg,${O},#8a2405)`, padding: 14, boxSizing: "border-box" }}>Weekly activity<div className="row" style={{ alignItems: "flex-end", gap: 8, height: 60 }}>{[24, 40, 30, 52, 38, 58, 46].map((h, i) => <i key={i} style={{ width: 14, height: i <= t ? h : 6, borderRadius: 4, background: "#fff", transition: ".5s" }} />)}</div></div>
        {["New order", "Payment sent", "Delivery set"].map((s) => <div key={s} className="row" style={{ padding: "9px 0" }}><i style={{ width: 30, height: 30, borderRadius: 10, background: "#ffffff14" }} />{s}</div>)}
      </>, "0s")}
      {phone(285, 30, 40, <div style={{ textAlign: "center" }}>
        <Fingerprint size={76} color={t > 3 ? G : "#666"} style={{ margin: "70px auto 16px" }} />
        <b>{t > 3 ? "Signed in" : "Touch to sign in"}</b>
        <div className="row p" style={{ position: "relative", marginTop: 70, padding: 12, opacity: t > 5 ? 1 : 0, transition: ".4s" }}><Bell size={18} color={O} />Order confirmed</div>
      </div>, "-3s")}
      {badge(12, 250, "#fff", iosIcon)}
      {badge(470, 90, G, androidIcon)}
    </Stage>
  );
}

export function AIVisual() {
  const t = useTick(9, 900);
  const nodes = [[Database, 40, 30], [Mail, 20, 160], [Slack, 40, 290], [Users, 450, 30], [Mic, 470, 160], [FileText, 450, 290]];
  return (
    <Stage label="An AI agent connected to business tools">
      <svg width="560" height="460" style={{ position: "absolute" }} fill="none" strokeWidth="2">
        {nodes.map(([, x, y], i) => {
          const d = `M${x + 35} ${y + 35} Q280 ${y + 35} 280 195`;
          return <g key={i}><path d={d} stroke="#ffffff17" /><path className="beam" d={d} stroke={i < 3 ? O : G} style={{ animationDelay: `-${i * 0.37}s` }} /></g>;
        })}
      </svg>
      {nodes.map(([I, x, y], i) => <P key={i} x={x} y={y} w={70} h={70} z={30} className="row" style={{ justifyContent: "center" }}><I size={28} /></P>)}
      <P x={232} y={147} w={96} h={96} z={60} className="row f" style={{ justifyContent: "center", borderRadius: 48, background: `radial-gradient(circle at 30% 25%,#ffa37f,${O} 45%,#7a1f04)`, boxShadow: `0 0 70px ${O}88` }}><Sparkles size={40} /></P>
      <P x={130} y={330} w={300} h={118} z={70} style={{ padding: 14 }}>
        <div style={{ background: "#ffffff12", padding: "8px 12px", borderRadius: 12, width: "fit-content", marginLeft: "auto" }}>Send Ada her invoice</div>
        {t > 2 && <div className="in row" style={{ marginTop: 12 }}>{t > 4 ? <><Check size={16} color={G} />Invoice emailed and logged in CRM</> : <><Sparkles size={16} color={O} />Finding the invoice…</>}</div>}
      </P>
    </Stage>
  );
}

export function SEOVisual() {
  const t = useTick(12, 600), q = "software studio lagos";
  const rank = t < 4 ? 2 : t < 6 ? 1 : 0;
  return (
    <Stage label="A website moving up search results">
      <P x={40} y={20} w={480} h={56} z={40} className="row" style={{ padding: "0 20px", borderRadius: 30, fontSize: 17 }}><Search size={20} color={O} />{q.slice(0, (t + 1) * 6)}<span style={{ color: O }}>|</span></P>
      {["Your website", "Another result", "Another result"].map((n, i) => {
        const pos = i === 0 ? rank : i - 1 < rank ? i - 1 : i;
        return (
          <P key={i} x={40} y={100 + pos * 108} w={480} h={94} z={i ? 0 : 50} style={{ padding: 18, transition: "top .6s cubic-bezier(.3,1.4,.5,1)", ...(i ? { opacity: 0.55 } : { boxShadow: `0 0 0 1.5px ${O},0 20px 50px -15px ${O}88` }) }}>
            <b style={{ fontSize: 16, color: i ? "#aaa" : "#fff" }}>{n}</b><div style={{ margin: "10px 0 8px" }}><Bar w={380} /></div><Bar w={260} />
          </P>
        );
      })}
    </Stage>
  );
}

function Log({ title, lines, t, x, y, w, h }) {
  return (
    <P x={x} y={y} w={w} h={h}>
      <Dots />
      <div style={{ padding: "0 18px" }}>
        <div className="m" style={{ color: "#888", marginBottom: 12 }}>{title}</div>
        {lines.map(([a, b], i) => i < t && <div key={a} className="m in row" style={{ justifyContent: "space-between", padding: "7px 0" }}><span>{a}</span><span style={{ color: t > i + 4 ? G : O }}>{t > i + 4 ? "fixed" : b}</span></div>)}
      </div>
    </P>
  );
}

export function SecurityVisual() {
  const t = useTick(12);
  return (
    <Stage label="Security findings being fixed and retested">
      <Log t={t} x={20} y={30} w={420} h={310} title="$ security scan --target staging" lines={[["Login rate limit", "missing"], ["Admin access rule", "open"], ["Old dependency", "at risk"], ["Upload file check", "weak"]]} />
      <P x={350} y={260} w={180} h={180} z={80} className="f" style={{ textAlign: "center", paddingTop: 30, borderRadius: 30 }}>
        <ShieldCheck size={84} color={t > 7 ? G : O} style={{ margin: "auto", transition: ".5s" }} /><b>{t > 7 ? "Retest passed" : "Testing…"}</b>
      </P>
    </Stage>
  );
}

export function CloudVisual() {
  const t = useTick(10);
  const steps = [[GitBranch, "Push"], [Box, "Build"], [Rocket, "Deploy"], [Activity, "Monitor"]];
  return (
    <Stage label="A release moving through a deployment pipeline">
      {steps.map(([I, n], i) => (
        <P key={n} x={50 + i * 55} y={20 + i * 100} w={300} h={76} z={i * 20} className="row" style={{ padding: "0 20px", gap: 16, fontSize: 16 }}>
          <I size={28} color={t > i * 2 ? G : "#666"} /><b style={{ flex: 1 }}>{n}</b>
          {t > i * 2 + 1 ? <Check color={G} /> : <div style={{ width: 70 }}><Bar w={t > i * 2 ? "100%" : "10%"} c={O} /></div>}
        </P>
      ))}
    </Stage>
  );
}

export function CMSVisual() {
  const t = useTick(12, 600), title = "December sale".slice(0, t * 2), live = t > 8;
  return (
    <Stage label="An editor publishing a page without a developer">
      <P x={10} y={40} w={220} h={330} z={40} style={{ padding: 18 }}>
        <div style={{ color: "#999", marginBottom: 6 }}>Headline</div>
        <div style={{ padding: 10, borderRadius: 9, background: "#ffffff10", height: 38, boxSizing: "border-box" }}>{title}|</div>
        <div style={{ color: "#999", margin: "18px 0 6px" }}>Cover</div>
        <div style={{ height: 90, borderRadius: 10, background: `linear-gradient(120deg,${O},#7c6cff)` }} />
        <div style={{ marginTop: 40, padding: 11, textAlign: "center", borderRadius: 10, fontWeight: 700, background: live ? G : O, color: "#000" }}>{live ? "Published" : "Publish"}</div>
      </P>
      <P x={250} y={20} w={300} h={420}>
        <Dots />
        <div style={{ padding: 18 }}>
          <div style={{ height: 170, borderRadius: 14, background: `linear-gradient(120deg,${O},#7c6cff)`, opacity: t > 6 ? 1 : 0.15, transition: ".6s" }} />
          <div style={{ fontSize: 28, fontWeight: 800, height: 40, margin: "16px 0" }}>{title}</div>
          <Bar w="100%" /><div style={{ height: 10 }} /><Bar w="75%" />
        </div>
      </P>
      <MousePointer2 size={30} fill="#fff" color="#000" style={{ position: "absolute", left: t > 7 ? 130 : 300, top: t > 7 ? 320 : 180, transform: "translateZ(90px)", transition: ".7s" }} />
    </Stage>
  );
}



