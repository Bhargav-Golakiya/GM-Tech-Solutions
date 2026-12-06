import { useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Wifi } from "lucide-react";

/* ── Animated starfield canvas ─────────────────────────────── */
function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.2,
      speed: Math.random() * 0.3 + 0.05,
      opacity: Math.random() * 0.7 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.opacity})`;
        ctx.fill();
        s.y += s.speed;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

/* ── Glitching 404 number ──────────────────────────────────── */
function GlitchText({ text }: { text: string }) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 180);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative select-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Main text */}
      <span
        className="block font-bold leading-none"
        style={{
          fontSize: "clamp(7rem, 25vw, 16rem)",
          color: "transparent",
          WebkitTextStroke: "2px rgba(56,189,248,0.5)",
          textShadow: glitch
            ? "4px 0 #a78bfa, -4px 0 #38bdf8"
            : "0 0 60px rgba(56,189,248,0.25), 0 0 120px rgba(56,189,248,0.1)",
          transition: "text-shadow 0.05s",
        }}
      >
        {text}
      </span>
      {/* Glitch layer 1 */}
      {glitch && (
        <span
          className="absolute inset-0 block font-bold leading-none pointer-events-none"
          style={{
            fontSize: "clamp(7rem, 25vw, 16rem)",
            color: "rgba(167,139,250,0.45)",
            clipPath: "polygon(0 30%, 100% 30%, 100% 50%, 0 50%)",
            transform: "translate(-6px, 2px)",
          }}
          aria-hidden
        >
          {text}
        </span>
      )}
      {/* Glitch layer 2 */}
      {glitch && (
        <span
          className="absolute inset-0 block font-bold leading-none pointer-events-none"
          style={{
            fontSize: "clamp(7rem, 25vw, 16rem)",
            color: "rgba(56,189,248,0.4)",
            clipPath: "polygon(0 60%, 100% 60%, 100% 75%, 0 75%)",
            transform: "translate(5px, -2px)",
          }}
          aria-hidden
        >
          {text}
        </span>
      )}
    </div>
  );
}

/* ── Floating orbit ring decoration ───────────────────────── */
function OrbitRing({ size, duration, reverse = false }: { size: number; duration: number; reverse?: boolean }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        border: "1px solid rgba(56,189,248,0.08)",
        animation: `${reverse ? "spin3d-reverse" : "spin3d"} ${duration}s linear infinite`,
        top: "50%",
        left: "50%",
        marginTop: -size / 2,
        marginLeft: -size / 2,
      }}
    />
  );
}

/* ── Main 404 page ─────────────────────────────────────────── */
const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "hsl(230 30% 5%)" }}
    >
      {/* Starfield */}
      <Starfield />

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <div
          className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(167,139,250,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Orbit decoration rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 1 }}>
        <OrbitRing size={340} duration={18} />
        <OrbitRing size={520} duration={28} reverse />
        <OrbitRing size={700} duration={40} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-5">
        {/* Lost in space badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-xs font-medium"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.25)",
            color: "#fca5a5",
          }}
        >
          <Wifi size={12} className="opacity-60" />
          Signal Lost — You're Drifting in Deep Space
        </motion.div>

        {/* Glitch 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlitchText text="404" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="font-bold text-2xl sm:text-3xl md:text-4xl mb-4"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            background: "linear-gradient(135deg, #e2e8f0, rgba(255,255,255,0.6))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Page Not Found
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.7 }}
          className="text-sm sm:text-base max-w-md leading-relaxed mb-10"
          style={{ color: "hsl(215 20% 55%)" }}
        >
          The page at{" "}
          <code
            className="px-1.5 py-0.5 rounded text-xs"
            style={{
              background: "rgba(56,189,248,0.1)",
              border: "1px solid rgba(56,189,248,0.2)",
              color: "#7dd3fc",
            }}
          >
            {location.pathname}
          </code>{" "}
          doesn't exist. It may have been moved, deleted, or you might have typed the URL incorrectly.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, hsl(199 89% 48%), hsl(270 60% 55%))",
              color: "hsl(230 25% 7%)",
              boxShadow: "0 0 28px rgba(56,189,248,0.3), 0 12px 32px rgba(0,0,0,0.4)",
            }}
          >
            <Home size={16} />
            Back to Home
          </a>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(14,16,28,0.7)",
              border: "1px solid rgba(56,189,248,0.2)",
              color: "hsl(210 40% 85%)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </motion.div>

        {/* Footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-14 text-xs"
          style={{ color: "hsl(215 20% 35%)" }}
        >
          GMtechSolutions © {new Date().getFullYear()} — Building Digital Experiences that Matter
        </motion.p>
      </div>
    </div>
  );
};

export default NotFound;
