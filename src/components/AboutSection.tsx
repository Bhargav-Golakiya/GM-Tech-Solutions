import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import bhargavImg from "@/assets/bhargav.jpg";
import shubhamImg from "@/assets/shubham.jpg";

interface FlipCardProps {
  image: string;
  name: string;
  role: string;
  description: string;
  linkedin: string; // Dynamic LinkedIn prop
  delay?: number;
}

const FlipCard = ({ image, name, role, description, linkedin, delay = 0 }: FlipCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateY: -20 }}
      animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
      transition={{ delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`flip-card h-[340px] sm:h-[380px]${flipped ? " flipped" : ""}`}
      style={{ transformStyle: "preserve-3d" }}
      onClick={() => setFlipped((f) => !f)}
    >
      <div className="flip-card-inner">
        {/* ── Front ── */}
        <div className="flip-card-front glass-card flex flex-col items-center justify-center p-6 sm:p-8 h-full">
          <div
            className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-700 rounded-2xl"
            style={{
              background: "radial-gradient(circle at 50% 40%, rgba(56,189,248,0.08) 0%, transparent 70%)",
            }}
          />
          <div
            className="w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-5 rounded-full overflow-hidden relative"
            style={{
              border: "2px solid rgba(56,189,248,0.3)",
              boxShadow: "0 0 30px rgba(56,189,248,0.2), 0 0 60px rgba(56,189,248,0.08)",
            }}
          >
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
              loading="lazy"
              width={176}
              height={176}
            />
          </div>
          <h3 className="font-heading text-xl font-bold text-center text-foreground mb-1">
            {name}
          </h3>
          <p className="text-sm text-center mb-4" style={{ color: "hsl(var(--neon-cyan))" }}>
            {role}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            <span className="hidden sm:inline">Hover</span>
            <span className="sm:hidden">Tap</span>
            <span>&nbsp;to learn more</span>
          </div>
        </div>

        {/* ── Back ── */}
        <div
          className="flip-card-back flex flex-col items-center justify-center p-6 sm:p-8 h-full"
          style={{
            background: "linear-gradient(135deg, rgba(14,16,28,0.95) 0%, rgba(30,22,60,0.95) 100%)",
            border: "1px solid rgba(167,139,250,0.25)",
            boxShadow: "0 0 40px rgba(167,139,250,0.15), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl mb-4 sm:mb-5 flex items-center justify-center text-2xl sm:text-3xl"
            style={{
              background: "rgba(167,139,250,0.12)",
              border: "1px solid rgba(167,139,250,0.3)",
              boxShadow: "0 0 20px rgba(167,139,250,0.2)",
            }}
          >
            {name.includes("Bhargav") ? "⚡" : "🎨"}
          </div>
          <h3 className="font-heading text-xl font-bold text-center mb-2" style={{ color: "#e9d5ff" }}>
            {name}
          </h3>
          <p className="text-xs text-center mb-3 sm:mb-4" style={{ color: "hsl(var(--neon-purple))" }}>
            {role}
          </p>
          <p className="text-muted-foreground text-sm text-center leading-relaxed">{description}</p>

          <div className="mt-4 sm:mt-6 flex justify-center">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-4 py-2 rounded-lg transition-all duration-200 hover:brightness-125"
              style={{
                background: "rgba(167,139,250,0.12)",
                border: "1px solid rgba(167,139,250,0.25)",
                color: "hsl(var(--neon-purple))",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AboutSection = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      {/* Background 3D grid */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.03) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          transform: "perspective(600px) rotateX(55deg)",
          transformOrigin: "bottom",
          opacity: 0.8,
        }}
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Us</span>
          </h2>
          <div className="glow-line w-24 mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            GMtechSolutions is a forward-thinking tech company dedicated to
            building innovative digital products. We combine creativity with
            cutting-edge technology to deliver exceptional results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-3xl mx-auto">
          <FlipCard
            image={bhargavImg}
            name="Bhargav Golakiya"
            role="Co-Founder & Developer"
            description="Passionate full-stack developer with expertise in building scalable web applications and modern mobile solutions."
            linkedin="https://www.linkedin.com/in/bhargav-golakiya"
            delay={0.1}
          />
          <FlipCard
            image={shubhamImg}
            name="Shubham Mehta"
            role="Co-Founder & Developer"
            description="Creative technologist specializing in UI/UX design and mobile app development with a keen eye for detail."
            linkedin="https://www.linkedin.com/in/shubham-mehta-link" // Update with Shubham's actual link
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;