import { useState, useEffect, useRef } from "react";

const B = {
  red: "#C8102E", redDark: "#9B0D23", redLight: "#E8354B",
  navy: "#1A1A2E", deep: "#0F0F1A", steel: "#4A4A5A",
  gray: "#8A8A9A", white: "#FFFFFF",
};

const makeSvgBg = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const PHASE_VISUALS = [
  {
    bg: `linear-gradient(170deg, #1a2744 0%, #2d3a52 30%, #8B4513 65%, #A0522D 100%)`,
    overlay: makeSvgBg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="none"/><rect x="0" y="500" width="1200" height="300" fill="#8B4513" opacity="0.4"/><rect x="0" y="480" width="1200" height="40" fill="#A0522D" opacity="0.3"/><line x1="150" y1="200" x2="150" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.7"/><line x1="350" y1="250" x2="350" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.7"/><line x1="550" y1="180" x2="550" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.7"/><line x1="750" y1="230" x2="750" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.7"/><line x1="950" y1="200" x2="950" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.7"/><line x1="100" y1="200" x2="1000" y2="200" stroke="#3a3a4e" stroke-width="6" opacity="0.5"/><line x1="100" y1="350" x2="1000" y2="350" stroke="#3a3a4e" stroke-width="4" opacity="0.4"/><polygon points="80,520 200,520 140,470" fill="#D2691E" opacity="0.3"/><polygon points="800,520 920,520 860,480" fill="#D2691E" opacity="0.25"/><rect x="400" y="490" width="80" height="30" fill="#4a6741" opacity="0.3" rx="2"/></svg>`),
  },
  {
    bg: `linear-gradient(175deg, #1e2d4a 0%, #263650 25%, #3a4a5e 60%, #6B4226 100%)`,
    overlay: makeSvgBg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="none"/><rect x="0" y="520" width="1200" height="280" fill="#5C3317" opacity="0.35"/><path d="M0 100 L600 40 L1200 100 L1200 160 L600 100 L0 160Z" fill="#2a3448" opacity="0.6"/><path d="M0 160 L600 100 L1200 160 L1200 200 L600 140 L0 200Z" fill="#3a4458" opacity="0.5"/><line x1="100" y1="160" x2="100" y2="540" stroke="#2a2a3e" stroke-width="14" opacity="0.6"/><line x1="400" y1="130" x2="400" y2="540" stroke="#2a2a3e" stroke-width="14" opacity="0.6"/><line x1="700" y1="120" x2="700" y2="540" stroke="#2a2a3e" stroke-width="14" opacity="0.6"/><line x1="1000" y1="140" x2="1000" y2="540" stroke="#2a2a3e" stroke-width="14" opacity="0.6"/><line x1="100" y1="300" x2="400" y2="280" stroke="#4a5a6e" stroke-width="4" opacity="0.4"/><line x1="400" y1="280" x2="700" y2="270" stroke="#4a5a6e" stroke-width="4" opacity="0.4"/><line x1="700" y1="270" x2="1000" y2="290" stroke="#4a5a6e" stroke-width="4" opacity="0.4"/><circle cx="300" cy="350" r="18" fill="#FFD700" opacity="0.15"/><circle cx="600" cy="320" r="18" fill="#FFD700" opacity="0.15"/><circle cx="900" cy="340" r="18" fill="#FFD700" opacity="0.15"/></svg>`),
  },
  {
    bg: `linear-gradient(172deg, #222e40 0%, #2d3d52 30%, #5a5a6a 55%, #808080 100%)`,
    overlay: makeSvgBg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="none"/><rect x="0" y="500" width="1200" height="300" fill="#A9A9A9" opacity="0.3"/><rect x="0" y="400" width="1200" height="100" fill="#8B4513" opacity="0.2"/><path d="M0 60 L600 20 L1200 60 L1200 120 L0 120Z" fill="#2a3040" opacity="0.7"/><line x1="80" y1="120" x2="80" y2="500" stroke="#333" stroke-width="10" opacity="0.5"/><line x1="380" y1="120" x2="380" y2="500" stroke="#333" stroke-width="10" opacity="0.5"/><line x1="680" y1="120" x2="680" y2="500" stroke="#333" stroke-width="10" opacity="0.5"/><line x1="980" y1="120" x2="980" y2="500" stroke="#333" stroke-width="10" opacity="0.5"/><circle cx="230" cy="180" r="12" fill="#FFF8DC" opacity="0.25"/><circle cx="530" cy="170" r="12" fill="#FFF8DC" opacity="0.25"/><circle cx="830" cy="175" r="12" fill="#FFF8DC" opacity="0.25"/><circle cx="1080" cy="180" r="12" fill="#FFF8DC" opacity="0.2"/><rect x="100" y="500" width="400" height="4" fill="#C0C0C0" opacity="0.4"/><rect x="600" y="504" width="500" height="4" fill="#C0C0C0" opacity="0.35"/></svg>`),
  },
  {
    bg: `linear-gradient(168deg, #1a2640 0%, #253552 20%, #3d4d62 50%, #556B7A 100%)`,
    overlay: makeSvgBg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="none"/><rect x="0" y="520" width="1200" height="280" fill="#B8B8B8" opacity="0.25"/><path d="M0 50 L600 10 L1200 50 L1200 90 L0 90Z" fill="#3a4458" opacity="0.8"/><rect x="0" y="90" width="1200" height="430" fill="#3a4458" opacity="0.15"/><line x1="60" y1="90" x2="60" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.5"/><line x1="300" y1="90" x2="300" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.5"/><line x1="600" y1="90" x2="600" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.5"/><line x1="900" y1="90" x2="900" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.5"/><line x1="1140" y1="90" x2="1140" y2="520" stroke="#2a2a3e" stroke-width="12" opacity="0.5"/><circle cx="180" cy="200" r="14" fill="#FFFACD" opacity="0.35"/><circle cx="450" cy="195" r="14" fill="#FFFACD" opacity="0.35"/><circle cx="750" cy="198" r="14" fill="#FFFACD" opacity="0.35"/><circle cx="1020" cy="200" r="14" fill="#FFFACD" opacity="0.35"/><rect x="80" y="360" width="160" height="160" fill="#4a5a6e" opacity="0.2" rx="3"/><rect x="340" y="380" width="120" height="140" fill="#4a5a6e" opacity="0.15" rx="3"/><rect x="80" y="520" width="1060" height="6" fill="#D4D4D4" opacity="0.35"/><text x="600" y="700" text-anchor="middle" font-size="28" fill="#C8102E" opacity="0.15" font-family="sans-serif" font-weight="bold">ROCA</text></svg>`),
  },
];

const PHASES = [
  { tag: "FASE 01", title: "A Fundação", sub: "Estrutura Metálica & Terraplanagem", body: "Tudo começa com a preparação do terreno e a montagem da imponente estrutura metálica. Treliças de aço de alta resistência são erguidas sobre o solo vermelho do Paraná, formando a espinha dorsal dos barracões industriais — projetados para máxima flexibilidade operacional." },
  { tag: "FASE 02", title: "Cobertura & Escala", sub: "Fechamento e Dimensão Industrial", body: "Com a estrutura erguida, a cobertura em telhas metálicas ganha forma, revelando a verdadeira escala dos galpões. Iluminação industrial de alto rendimento e fechamento em alvenaria transformam o canteiro em um complexo empresarial de padrão superior." },
  { tag: "FASE 03", title: "Acabamento & Concreto", sub: "Pisos, Alvenaria e Infraestrutura", body: "O piso industrial em concreto armado é executado com precisão, garantindo resistência para operações de alto tráfego. Refeitório completo, vestiários e áreas administrativas preparam o condomínio para receber as primeiras empresas." },
  { tag: "FASE 04", title: "Pronto para Operar", sub: "Seu Negócio Começa Aqui", body: "O ROCA entrega espaços prontos para uso — infraestrutura completa, segurança 24h, estacionamento amplo e áreas de convivência. Tudo pensado para que sua empresa tenha o melhor ambiente para crescer." },
];

const N = PHASES.length;

function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    const tick = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const total = ref.current.scrollHeight - window.innerHeight;
        if (total > 0) setProgress(Math.max(0, Math.min(1, -rect.top / total)));
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [ref]);
  return progress;
}

function useSmooth(target, speed = 0.1) {
  const [val, setVal] = useState(target);
  const cur = useRef(target);
  const raf = useRef(null);
  useEffect(() => {
    const tick = () => {
      cur.current += (target - cur.current) * speed;
      setVal(cur.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, speed]);
  return val;
}

// Tracks element visibility: returns 0→1 as element scrolls into view
// Uses the element's CENTER vs the viewport — much more intuitive timing
// Progress 0 = center of element is at the very bottom of viewport
// Progress 1 = center of element has reached the center of viewport
function useElementReveal(ref) {
  const [p, setP] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    const tick = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const wh = window.innerHeight;
        const elCenter = rect.top + rect.height / 2;
        // When elCenter === wh → just entering → 0
        // When elCenter === wh * 0.5 → centered in viewport → 1
        const raw = (wh - elCenter) / (wh * 0.5);
        setP(Math.max(0, Math.min(1, raw)));
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [ref]);
  return p;
}

function phaseOpacity(p, i) {
  const s = 1 / N, st = i * s, en = (i + 1) * s, f = s * 0.18;
  if (i === 0) return p <= en - f ? 1 : p >= en ? 0 : 1 - (p - (en - f)) / f;
  if (i === N - 1) return p <= st ? 0 : p >= st + f ? 1 : (p - st) / f;
  if (p <= st || p >= en) return 0;
  if (p < st + f) return (p - st) / f;
  if (p > en - f) return 1 - (p - (en - f)) / f;
  return 1;
}

function textProps(p, i) {
  const s = 1 / N, st = i * s, en = (i + 1) * s;
  const iS = st + s * 0.14, iE = st + s * 0.32, oS = en - s * 0.32, oE = en - s * 0.14;
  let op = 0;
  if (p >= iS && p <= oE) {
    if (p < iE) op = (p - iS) / (iE - iS);
    else if (p > oS) op = 1 - (p - oS) / (oE - oS);
    else op = 1;
  }
  const norm = (p - st) / (en - st);
  const y = 60 - norm * 100;
  return { opacity: op, y: Math.max(-40, Math.min(60, y)) };
}

function Counter({ target, suffix = "" }) {
  const [c, setC] = useState(0);
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true;
        const t0 = performance.now();
        const go = (now) => {
          const p = Math.min((now - t0) / 2000, 1);
          setC(Math.round((1 - Math.pow(1 - p, 3)) * target));
          if (p < 1) requestAnimationFrame(go);
        };
        requestAnimationFrame(go);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{c.toLocaleString("pt-BR")}{suffix}</span>;
}

// ─── Scroll-driven animated stat card ────────────────────────────────
function StatCard({ value, suffix, label, index, parentScroll }) {
  // Stagger each card slightly — animation starts at different points
  const staggerDelay = index * 0.12;
  const cardProgress = Math.max(0, Math.min(1, (parentScroll - staggerDelay) / (1 - staggerDelay)));
  // Ease out cubic
  const eased = 1 - Math.pow(1 - cardProgress, 3);

  return (
    <div style={{
      textAlign: "center",
      opacity: eased,
      transform: `translateY(${(1 - eased) * 50}px)`,
      willChange: "opacity, transform",
    }}>
      <div style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(44px,6vw,68px)",
        color: B.red, lineHeight: 1,
        transform: `scale(${0.85 + eased * 0.15})`,
      }}>
        <Counter target={value} suffix={suffix} />
      </div>
      <div style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: 12,
        color: B.gray, letterSpacing: 2, textTransform: "uppercase", marginTop: 10,
        opacity: Math.max(0, (eased - 0.3) / 0.7),
      }}>{label}</div>
      {/* Accent underline that grows in */}
      <div style={{
        width: `${eased * 40}px`, height: 2,
        background: B.red, margin: "14px auto 0",
        borderRadius: 1,
      }} />
    </div>
  );
}

// ─── Scroll-driven CTA section ───────────────────────────────────────
function CTAContent({ scrollP }) {
  // Main content fades in over the full scroll range
  const mainEased = 1 - Math.pow(1 - Math.max(0, Math.min(1, scrollP)), 3);
  // Staggered elements start at different progress points
  const tagP = Math.max(0, Math.min(1, scrollP / 0.6));
  const tagEased = 1 - Math.pow(1 - tagP, 3);
  const titleP = Math.max(0, Math.min(1, (scrollP - 0.1) / 0.6));
  const titleEased = 1 - Math.pow(1 - titleP, 3);
  const textP = Math.max(0, Math.min(1, (scrollP - 0.25) / 0.6));
  const textEased = 1 - Math.pow(1 - textP, 3);
  const btnP = Math.max(0, Math.min(1, (scrollP - 0.4) / 0.6));
  const btnEased = 1 - Math.pow(1 - btnP, 3);

  return (
    <div style={{
      position: "relative", zIndex: 1, maxWidth: 660, margin: "0 auto",
    }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
        letterSpacing: 5, color: B.red, marginBottom: 22,
        opacity: tagEased,
        transform: `translateX(${(1 - tagEased) * -30}px)`,
        willChange: "opacity, transform",
      }}>OPORTUNIDADE</div>
      <h2 style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(38px,5.5vw,64px)",
        color: B.white, lineHeight: 1.05, margin: "0 0 22px 0",
        opacity: titleEased,
        transform: `translateY(${(1 - titleEased) * 40}px)`,
        willChange: "opacity, transform",
      }}>
        Reserve Seu Espaço<br /><span style={{ color: B.red }}>no ROCA</span>
      </h2>
      <p style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: 16,
        color: "rgba(240,240,242,0.55)", lineHeight: 1.7, marginBottom: 40,
        opacity: textEased,
        transform: `translateY(${(1 - textEased) * 30}px)`,
        willChange: "opacity, transform",
      }}>
        Garanta a melhor localização para sua empresa em um condomínio empresarial com infraestrutura de primeiro nível. Unidades limitadas disponíveis.
      </p>
      <div style={{
        opacity: btnEased,
        transform: `translateY(${(1 - btnEased) * 25}px) scale(${0.92 + btnEased * 0.08})`,
        willChange: "opacity, transform",
      }}>
        <a href="#contato" style={{
          display: "inline-block", fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
          fontSize: 14, letterSpacing: 2, textTransform: "uppercase",
          color: B.white, background: B.red, padding: "18px 50px",
          textDecoration: "none", borderRadius: 2, transition: "all 0.35s",
          boxShadow: `0 0 ${20 + btnEased * 30}px rgba(200,16,46,${0.15 + btnEased * 0.25})`,
        }}
          onMouseEnter={e => { e.currentTarget.style.background = B.redDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = B.red; e.currentTarget.style.transform = "translateY(0)"; }}
        >Fale Conosco</a>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════
export default function ROCALanding() {
  const [loaded, setLoaded] = useState(false);
  const tlRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);

  const rawP = useScrollProgress(tlRef);
  const p = useSmooth(rawP, 0.12);
  const phase = Math.max(0, Math.min(1, (p - 0.12) / 0.78));

  const statsScroll = useSmooth(useElementReveal(statsRef), 0.12);
  const ctaScroll = useSmooth(useElementReveal(ctaRef), 0.12);

  const heroOp = Math.max(0, 1 - p * 10);
  const heroY = p * -160;

  useEffect(() => { setTimeout(() => setLoaded(true), 200); }, []);

  // Smooth scroll to CTA on "Contato" click
  const scrollToCTA = (e) => {
    e.preventDefault();
    const el = document.getElementById("reservar");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div style={{ background: B.navy, color: B.white, fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=JetBrains+Mono:wght@400;700&display=swap');
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:auto!important}
        body{margin:0;background:${B.navy};overflow-x:hidden}
        ::selection{background:${B.red};color:#fff}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-track{background:${B.deep}}
        ::-webkit-scrollbar-thumb{background:${B.red};border-radius:2px}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "16px 5vw", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: p > 0.02 ? "rgba(15,15,26,0.92)" : "transparent",
        backdropFilter: p > 0.02 ? "blur(16px)" : "none",
        WebkitBackdropFilter: p > 0.02 ? "blur(16px)" : "none",
        borderBottom: `1px solid rgba(200,16,46,${p > 0.02 ? 0.12 : 0})`,
        transition: "background 0.4s, border-bottom 0.4s",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 2, background: B.red,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Bebas Neue', sans-serif", fontSize: 19, fontWeight: 700, color: "#fff",
          }}>R</div>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: 3 }}>ROCA</span>
        </div>
        <a href="#reservar" onClick={scrollToCTA} style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700,
          letterSpacing: 2, textTransform: "uppercase", color: B.white,
          textDecoration: "none", padding: "9px 22px",
          border: `1px solid ${B.red}`, borderRadius: 2, transition: "all 0.3s",
          cursor: "pointer",
        }}
          onMouseEnter={e => e.currentTarget.style.background = B.red}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >Contato</a>
      </nav>

      {/* 500vh TIMELINE */}
      <div ref={tlRef} style={{ position: "relative", height: "500vh" }}>
        <div style={{
          position: "sticky", top: 0, height: "100vh", width: "100%", overflow: "hidden",
          background: B.deep,
        }}>
          {/* PHASE BACKGROUNDS */}
          {PHASES.map((_, i) => {
            const op = phaseOpacity(phase, i);
            const vis = PHASE_VISUALS[i];
            return (
              <div key={`bg-${i}`} style={{
                position: "absolute", inset: 0, zIndex: i + 2,
                opacity: Math.max(0, Math.min(1, op)),
                transform: `scale(${1 + (1 - op) * 0.06})`,
                willChange: "opacity, transform",
              }}>
                <div style={{ position: "absolute", inset: 0, background: vis.bg }} />
                <div style={{
                  position: "absolute", inset: 0,
                  backgroundImage: vis.overlay, backgroundSize: "cover", backgroundPosition: "center",
                }} />
                <div style={{
                  position: "absolute", inset: 0,
                  background: `radial-gradient(circle at ${30 + i * 15}% ${40 + i * 10}%, rgba(255,255,255,0.03) 0%, transparent 50%)`,
                }} />
              </div>
            );
          })}

          {/* Overlays */}
          <div style={{ position: "absolute", inset: 0, zIndex: 30, background: "linear-gradient(180deg, rgba(15,15,26,0.3) 0%, rgba(15,15,26,0.05) 35%, rgba(15,15,26,0.4) 100%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", inset: 0, zIndex: 31, background: "radial-gradient(ellipse at center, transparent 40%, rgba(15,15,26,0.5) 100%)", pointerEvents: "none" }} />

          {/* HERO TEXT */}
          <div style={{
            position: "absolute", inset: 0, zIndex: 50,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            textAlign: "center", padding: "0 5vw",
            opacity: heroOp, transform: `translateY(${heroY}px)`,
            pointerEvents: heroOp < 0.1 ? "none" : "auto", willChange: "opacity, transform",
          }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
              letterSpacing: 7, color: B.red, marginBottom: 24,
              opacity: loaded ? 1 : 0, transform: `translateY(${loaded ? 0 : 20}px)`,
              transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s",
            }}>CONDOMÍNIO EMPRESARIAL</div>
            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(64px,14vw,160px)", lineHeight: 0.9, margin: 0,
              opacity: loaded ? 1 : 0, transform: `translateY(${loaded ? 0 : 50}px)`,
              transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.5s",
            }}>
              <span style={{ color: B.red }}>R</span>OCA
            </h1>
            <p style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(15px,2vw,19px)",
              color: "rgba(240,240,242,0.5)", maxWidth: 480, marginTop: 20, lineHeight: 1.6,
              opacity: loaded ? 1 : 0, transform: `translateY(${loaded ? 0 : 20}px)`,
              transition: "all 0.8s ease 0.8s",
            }}>Uma base sólida para o seu negócio.</p>
            <a href="#reservar" onClick={scrollToCTA} style={{
              marginTop: 36, fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
              fontSize: 13, letterSpacing: 3, textTransform: "uppercase",
              color: B.white, background: B.red, padding: "16px 44px",
              textDecoration: "none", borderRadius: 2, cursor: "pointer",
              boxShadow: "0 0 30px rgba(200,16,46,0.25)", transition: "all 0.3s ease",
              opacity: loaded ? 1 : 0, transitionDelay: "1s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = B.redDark; e.currentTarget.style.boxShadow = "0 0 50px rgba(200,16,46,0.45)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = B.red; e.currentTarget.style.boxShadow = "0 0 30px rgba(200,16,46,0.25)"; }}
            >Reserve Seu Espaço</a>

            <div style={{
              position: "absolute", bottom: 32, display: "flex", flexDirection: "column",
              alignItems: "center", gap: 8,
              opacity: loaded ? 0.5 : 0, transition: "opacity 1s ease 1.4s",
              animation: "float 2.5s ease-in-out infinite",
            }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: 4, color: B.gray }}>SCROLL</div>
              <div style={{ width: 1, height: 32, background: `linear-gradient(180deg, ${B.red}, transparent)` }} />
            </div>
          </div>

          {/* PHASE TEXT OVERLAYS */}
          {PHASES.map((ph, i) => {
            const { opacity: op, y } = textProps(phase, i);
            const left = i % 2 === 0;
            return (
              <div key={`t-${i}`} style={{
                position: "absolute", inset: 0, zIndex: 60 + i,
                display: "flex", alignItems: "center",
                justifyContent: left ? "flex-start" : "flex-end",
                padding: "0 clamp(20px,5vw,72px)",
                opacity: Math.max(0, Math.min(1, op)),
                transform: `translateY(${y}px)`,
                pointerEvents: "none", willChange: "opacity, transform",
              }}>
                <div style={{ maxWidth: 500, position: "relative" }}>
                  <div style={{
                    background: "rgba(15,15,26,0.84)",
                    backdropFilter: "blur(20px) saturate(130%)",
                    WebkitBackdropFilter: "blur(20px) saturate(130%)",
                    borderRadius: 4,
                    padding: "clamp(24px,3.5vw,44px) clamp(20px,3vw,40px)",
                    border: "1px solid rgba(200,16,46,0.15)",
                    boxShadow: "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)",
                  }}>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
                      letterSpacing: 5, color: B.red, fontWeight: 700,
                      marginBottom: 14, display: "flex", alignItems: "center", gap: 12,
                    }}>
                      <span style={{ width: 20, height: 1, background: B.red, display: "inline-block" }} />
                      {ph.tag}
                    </div>
                    <h2 style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "clamp(30px,4vw,52px)",
                      color: B.white, lineHeight: 1, margin: "0 0 6px 0",
                    }}>{ph.title}</h2>
                    <h3 style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "clamp(10px,1.1vw,13px)", fontWeight: 500,
                      color: B.redLight, letterSpacing: 1.5,
                      textTransform: "uppercase", margin: "0 0 18px 0",
                    }}>{ph.sub}</h3>
                    <p style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "clamp(13px,1.2vw,15px)",
                      lineHeight: 1.75, color: "rgba(240,240,242,0.7)", margin: 0,
                    }}>{ph.body}</p>
                    <div style={{
                      width: 44, height: 2, borderRadius: 1, marginTop: 24,
                      background: `linear-gradient(90deg, ${B.red}, transparent)`,
                    }} />
                  </div>
                  <div style={{
                    position: "absolute", top: -24,
                    [left ? "right" : "left"]: -16,
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(90px,12vw,160px)",
                    color: "rgba(200,16,46,0.04)", lineHeight: 1,
                    userSelect: "none", zIndex: -1,
                  }}>0{i + 1}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SCROLL RAIL */}
      <div style={{
        position: "fixed", right: 18, top: "50%", transform: "translateY(-50%)",
        zIndex: 200, height: 150,
      }}>
        <div style={{
          width: 2, height: "100%", background: "rgba(255,255,255,0.06)",
          borderRadius: 1, position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, width: "100%",
            height: `${phase * 100}%`,
            background: B.red, borderRadius: 1, boxShadow: `0 0 8px ${B.red}`,
          }} />
        </div>
        {PHASES.map((_, i) => {
          const seg = 1 / N, mid = (i + 0.5) * seg;
          const active = Math.abs(phase - mid) < seg * 0.4;
          return (
            <div key={i} style={{
              position: "absolute", top: `${(i / (N - 1)) * 100}%`,
              left: "50%", transform: "translate(-50%,-50%)",
              width: 5, height: 5, borderRadius: "50%", background: B.red,
              opacity: active ? 1 : 0.2, transition: "all 0.3s ease",
            }} />
          );
        })}
      </div>

      {/* STATS — scroll-driven */}
      <section style={{
        padding: "110px 5vw", background: B.navy, position: "relative",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: `linear-gradient(90deg, transparent, ${B.red}, transparent)`,
          opacity: statsScroll,
        }} />
        <div ref={statsRef} style={{
          maxWidth: 1100, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 40,
        }}>
          {[
            { v: 12000, s: "m²", l: "Área Total Construída" },
            { v: 24, s: "h", l: "Segurança e Vigilância" },
            { v: 100, s: "%", l: "Infraestrutura Completa" },
          ].map((st, i) => (
            <StatCard
              key={i}
              value={st.v}
              suffix={st.s}
              label={st.l}
              index={i}
              parentScroll={statsScroll}
            />
          ))}
        </div>
      </section>

      {/* CTA — scroll-driven */}
      <section id="reservar" style={{
        padding: "130px 5vw",
        background: `linear-gradient(180deg, ${B.navy} 0%, ${B.deep} 100%)`,
        textAlign: "center", position: "relative",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at center, rgba(200,16,46,${0.03 + ctaScroll * 0.05}) 0%, transparent 70%)`,
        }} />
        <div ref={ctaRef}>
          <CTAContent scrollP={ctaScroll} />
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contato" style={{ padding: "56px 5vw", background: "#08081A", borderTop: "1px solid rgba(200,16,46,0.1)" }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap",
          justifyContent: "space-between", alignItems: "flex-start", gap: 36,
        }}>
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: B.white }}>
              <span style={{ color: B.red }}>ROCA</span> Condomínio Empresarial
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: B.gray, fontStyle: "italic", marginTop: 4 }}>
              Qualidade que Transforma Espaços.
            </div>
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(240,240,242,0.45)", lineHeight: 2.2, textAlign: "right" }}>
            <div style={{ color: B.gray }}>contato@condominiorca.com.br</div>
            <div style={{ color: B.gray }}>(44) 9 9999-0000</div>
            <div style={{ color: "rgba(240,240,242,0.2)", fontSize: 11, marginTop: 6 }}>© 2025 ROCA — Todos os direitos reservados.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
