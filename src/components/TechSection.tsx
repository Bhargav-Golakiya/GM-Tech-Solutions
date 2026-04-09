import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

// ── Responsive width hook ────────────────────────────────────────
function useWindowWidth() {
  const [width, setWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

const technologies = [
  { name: "React", icon: "⚛️", color: "#61dafb" },
  { name: "Next.js", icon: "▲", color: "#ffffff" },
  { name: "Node.js", icon: "🟢", color: "#68a063" },
  { name: "TypeScript", icon: "🔷", color: "#3178c6" },
  { name: "Flutter", icon: "🦋", color: "#54c5f8" },
  { name: "React Native", icon: "📱", color: "#61dafb" },
  { name: "PostgreSQL", icon: "🐘", color: "#336791" },
  { name: "MongoDB", icon: "🍃", color: "#13aa52" },
  { name: "Firebase", icon: "🔥", color: "#ffca28" },
  { name: "Tailwind CSS", icon: "🎨", color: "#38bdf8" },
  { name: "Docker", icon: "🐳", color: "#2496ed" },
  { name: "AWS", icon: "☁️", color: "#ff9900" },
];

interface OrbitalRingProps {
  items: typeof technologies;
  radius: number;
  duration: number;
  reverse?: boolean;
  tiltX?: number;
  tiltY?: number;
}

const OrbitalRing = ({
  items,
  radius,
  duration,
  reverse = false,
  tiltX = 70,
  tiltY = 0,
}: OrbitalRingProps) => {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ perspective: "600px" }}
    >
      {/* Ring border */}
      <div
        className="absolute rounded-full border pointer-events-none"
        style={{
          width: radius * 2,
          height: radius * 2,
          borderColor: "rgba(56,189,248,0.1)",
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          animation: `${reverse ? "spin3d-reverse" : "spin3d"} ${duration * 1.4}s linear infinite`,
          animationPlayState: "paused",
        }}
      />

      {/* Orbiting items */}
      {items.map((tech, i) => {
        const angle = (i / items.length) * 360;
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        const delay = (i / items.length) * -duration;
        const iconSize = Math.max(32, Math.min(56, radius * 0.38));

        return (
          <div
            key={tech.name}
            className="absolute flex items-center justify-center"
            style={{
              animation: `${reverse ? "spin3d-reverse" : "spin3d"} ${duration}s linear ${delay}s infinite`,
              transformOrigin: "center center",
              width: radius * 2,
              height: radius * 2,
              transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
              WebkitAnimation: `${reverse ? "spin3d-reverse" : "spin3d"} ${duration}s linear ${delay}s infinite`,
            }}
          >
            <div
              className="absolute group cursor-pointer"
              style={{
                left: `calc(50% + ${x}px - ${iconSize / 2}px)`,
                top: `calc(50% + ${y}px - ${iconSize / 2}px)`,
                animation: `${reverse ? "spin3d" : "spin3d-reverse"} ${duration}s linear ${delay}s infinite`,
              }}
            >
              <div
                className="rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-300 hover:scale-125 hover:z-50"
                style={{
                  width: iconSize,
                  height: iconSize,
                  background: "rgba(10,12,22,0.85)",
                  border: `1px solid ${tech.color}30`,
                  boxShadow: `0 0 15px ${tech.color}20, inset 0 1px 0 rgba(255,255,255,0.06)`,
                  backdropFilter: "blur(8px)",
                }}
              >
                <span style={{ fontSize: Math.max(12, iconSize * 0.38) }}>{tech.icon}</span>
              </div>
              <div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-center whitespace-nowrap text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                style={{ color: tech.color }}
              >
                {tech.name}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const TechSection = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });
  const orbitRef = useRef<HTMLDivElement>(null);
  const orbitInView = useInView(orbitRef, { once: true, margin: "-100px" });

  // Reactive viewport width — recalculates on resize
  const windowWidth = useWindowWidth();
  const containerSize = Math.min(520, windowWidth * 0.88);
  const scale = containerSize / 520;
  const innerRadius = Math.round(130 * scale);
  const outerRadius = Math.round(220 * scale);

  const ring1 = technologies.slice(0, 6);
  const ring2 = technologies.slice(6, 12);

  return (
    <section id="tech" className="relative py-28 px-6 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(56,189,248,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Tech Stack</span>
          </h2>
          <div className="glow-line w-24 mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            We work with the latest and most powerful technologies.
          </p>
        </motion.div>

        {/* 3D Orbital Rings — fully responsive */}
        <motion.div
          ref={orbitRef}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={orbitInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto"
          style={{ width: containerSize, height: containerSize }}
        >
          {/* Center sphere */}
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div
              className="rounded-full flex items-center justify-center font-bold font-heading"
              style={{
                width: Math.round(80 * scale),
                height: Math.round(80 * scale),
                minWidth: 48,
                minHeight: 48,
                background:
                  "radial-gradient(circle at 30% 30%, rgba(56,189,248,0.3), rgba(167,139,250,0.2))",
                border: "1px solid rgba(56,189,248,0.3)",
                boxShadow:
                  "0 0 40px rgba(56,189,248,0.3), 0 0 80px rgba(56,189,248,0.1), inset 0 1px 0 rgba(255,255,255,0.2)",
                animation: "float3d 6s ease-in-out infinite",
              }}
            >
              <span className="text-gradient" style={{ fontSize: Math.max(12, 18 * scale) }}>
                GM
              </span>
            </div>
          </div>

          {/* Inner ring */}
          <OrbitalRing
            items={ring1}
            radius={innerRadius}
            duration={22}
            tiltX={65}
            tiltY={5}
          />

          {/* Outer ring */}
          <OrbitalRing
            items={ring2}
            radius={outerRadius}
            duration={34}
            reverse
            tiltX={60}
            tiltY={-10}
          />
        </motion.div>

        {/* Static grid legend */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={orbitInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3"
        >
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              animate={orbitInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.04, duration: 0.5 }}
              className="glass-card p-3 rounded-xl flex flex-col items-center justify-center gap-1.5 cursor-pointer group transition-all duration-300"
              style={{ border: `1px solid ${tech.color}15` }}
              whileHover={{
                scale: 1.12,
                y: -6,
                boxShadow: `0 0 25px ${tech.color}25, 0 10px 30px rgba(0,0,0,0.5)`,
                borderColor: `${tech.color}40`,
              }}
            >
              <span className="text-2xl group-hover:scale-125 transition-transform duration-200">
                {tech.icon}
              </span>
              <span
                className="text-xs text-center leading-tight"
                style={{ color: "hsl(var(--muted-foreground))" }}
              >
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechSection;
