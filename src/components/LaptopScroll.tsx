import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

type Props = { titleComponent?: ReactNode; src?: string; alt?: string; children?: ReactNode };
const metal = "linear-gradient(180deg,#8d8f94,#55575c)";
const rows = [14, 14, 13, 12, 8];

function Screen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.6);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const ro = new ResizeObserver(([entry]) => setK(entry.contentRect.width / 1000));
    ro.observe(node);
    return () => ro.disconnect();
  }, []);
  return <div ref={ref} className="relative h-full w-full overflow-hidden"><div className="absolute left-0 top-0 h-[625px] w-[1000px] origin-top-left" style={{ transform: `scale(${k})` }}>{children}</div></div>;
}

export function LaptopScroll({ titleComponent, src, alt = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const lid = useTransform(p, [0.05, 0.65], [-88, 0]);
  const tilt = useTransform(p, [0.05, 0.65], [-22, -10]);
  const scale = useTransform(p, [0, 0.65, 1], [0.82, 1, 1.05]);
  const titleY = useTransform(p, [0, 0.65], [30, 0]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={(reduce ? "relative py-20" : "relative h-[260vh]") + " hidden md:block"}>
      <div className={(reduce ? "" : "sticky top-0 h-screen ") + "flex flex-col items-center justify-center px-4"}>
        <motion.div style={{ y: reduce ? 0 : titleY }} className="mb-8 text-center">{titleComponent}</motion.div>
        <div style={{ width: "min(1100px, 92vw, 125vh)", perspective: 1800 }}>
          <motion.div className="relative aspect-[16/10]" style={{ transformStyle: "preserve-3d", rotateX: reduce ? -10 : tilt, scale: reduce ? 1 : scale }}>
            <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d", transformOrigin: "50% 100%", rotateX: reduce ? 0 : lid }}>
              <div className="absolute inset-0 rounded-t-[18px] bg-black p-[1.6%]" style={{ backfaceVisibility: "hidden", boxShadow: "0 0 0 2px #77797e" }}>
                <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-zinc-950">
                  {children ? <Screen>{children}</Screen> : src && <img src={src} alt={alt} className="h-full w-full object-cover" />}
                </div>
                <div className="absolute left-1/2 top-0 h-[3%] w-[12%] -translate-x-1/2 rounded-b-lg bg-black" />
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-t-[18px]" style={{ background: metal, transform: "rotateY(180deg) translateZ(1px)", backfaceVisibility: "hidden" }} />
            </motion.div>
            <div className="absolute left-0 top-full flex h-full w-full flex-col items-center rounded-b-[22px] pt-[3%]" style={{ background: metal, transformOrigin: "50% 0", transform: "rotateX(90deg)" }}>
              <div className="flex h-[52%] w-[86%] flex-col gap-[3%] rounded-lg bg-black/25 p-[1%]">
                {rows.map((n, r) => <div key={r} className="flex flex-1 gap-[0.8%]">{Array.from({ length: n }, (_, i) => <i key={i} className="rounded-[4px] bg-[#111]" style={{ flex: r === 4 && i === 3 ? 6 : 1 }} />)}</div>)}
              </div>
              <div className="mt-[3%] h-[30%] w-[38%] rounded-xl bg-white/10" />
            </div>
          </motion.div>
          <div style={{ height: "clamp(180px, 24vw, 300px)" }} />
        </div>
      </div>
    </section>
  );
}

