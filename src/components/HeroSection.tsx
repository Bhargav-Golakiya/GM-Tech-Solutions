import { useRef, useState, useEffect, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";

const ThreeBackground = lazy(() => import("./ThreeBackground"));

const HeroSection = () => {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current = { x, y };
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 60, rotateX: -15 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { delay: i * 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* ── Three.js WebGL canvas ── */}
      <Suspense fallback={null}>
        <ThreeBackground mouse={mouse} />
      </Suspense>

      {/* ── Deep space gradient overlays ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        {/* Ambient glow blobs — hidden on mobile to reduce visual noise */}
        <div
          className="hidden sm:block absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px] animate-pulse-glow"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)" }}
        />
        <div
          className="hidden sm:block absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] animate-pulse-glow"
          style={{
            background: "radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%)",
            animationDelay: "1.5s",
          }}
        />
        {/* Vignette — stronger on mobile so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/20 to-background/80 sm:from-background/30 sm:via-transparent sm:to-background/80" />
        {/* Extra left/right fade on mobile to keep text centered */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40 sm:hidden" />
      </div>

      {/* ── Hero Content ── */}
      <div
        className="relative z-10 text-center w-full max-w-5xl mx-auto px-5 sm:px-8"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 glass-card px-4 sm:px-5 py-2 sm:py-2.5 mb-6 sm:mb-8 text-xs sm:text-sm text-muted-foreground neon-border"
          style={{ transformStyle: "preserve-3d" }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse-glow"
            style={{ background: "hsl(var(--neon-cyan))" }}
          />
          🚀 Web &amp; Mobile App Development
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-heading text-4xl sm:text-6xl md:text-8xl font-bold leading-tight mb-5 sm:mb-6"
          style={{ transformStyle: "preserve-3d", textShadow: "0 0 60px rgba(56,189,248,0.15)" }}
        >
          Building Digital
          <br />
          <span
            className="text-gradient"
            style={{ filter: "drop-shadow(0 0 30px rgba(56,189,248,0.4))" }}
          >
            Experiences
          </span>{" "}
          that
          <br />
          <span style={{ color: "rgba(255,255,255,0.9)" }}>Matter</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 sm:mb-12 leading-relaxed px-2 sm:px-0"
        >
          We craft cutting-edge web and mobile applications that transform ideas
          into powerful digital solutions — delivered with pixel-perfect precision.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#portfolio"
            className="group inline-flex items-center gap-3 px-7 sm:px-9 py-3.5 sm:py-4 rounded-2xl font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 w-full sm:w-auto justify-center"
            style={{
              background: "linear-gradient(135deg, hsl(199 89% 48%), hsl(270 60% 55%))",
              boxShadow: "0 0 30px rgba(56,189,248,0.3), 0 20px 40px rgba(0,0,0,0.4)",
            }}
          >
            <Eye size={20} className="group-hover:rotate-12 transition-transform" />
            View Our Work
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 px-7 sm:px-9 py-3.5 sm:py-4 rounded-2xl glass-card neon-border font-semibold text-foreground transition-all duration-300 hover:scale-105 w-full sm:w-auto justify-center"
          >
            Start a Project
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* ── 3D floating accent shapes — hidden on mobile ── */}
        <div
          className="hidden sm:block absolute -bottom-8 left-8 w-16 h-16 border border-neon-blue/20 rounded-lg rotate-45"
          style={{ animation: "float3d 6s ease-in-out infinite" }}
        />
        <div
          className="hidden sm:block absolute top-16 right-8 w-10 h-10 border border-neon-purple/20 rounded-full"
          style={{ animation: "float3d 8s ease-in-out infinite", animationDelay: "2s" }}
        />
        <div
          className="hidden sm:block absolute bottom-16 right-16 w-6 h-6 rounded-sm rotate-12"
          style={{
            background: "hsl(var(--neon-cyan) / 0.15)",
            animation: "float3d 5s ease-in-out infinite",
            animationDelay: "4s",
          }}
        />
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div
          className="w-px h-10 sm:h-12 relative overflow-hidden"
          style={{ background: "rgba(56,189,248,0.2)" }}
        >
          <div
            className="absolute top-0 w-full"
            style={{
              height: "40%",
              background: "linear-gradient(hsl(var(--neon-blue)), transparent)",
              animation: "scanline 2s ease-in-out infinite",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
