import { Globe, Smartphone, Palette, CodeXml, ShieldCheck, Cloud } from "lucide-react";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom web applications built with modern frameworks like React, Next.js, and Node.js. Performant, scalable, and beautiful.",
    color: "var(--neon-blue)",
    colorHsl: "199 89% 48%",
    gradient: "from-sky-500/20 to-blue-600/10",
    accent: "#38bdf8",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Cross-platform mobile apps using Flutter and React Native. Native performance with a single codebase.",
    color: "var(--neon-purple)",
    colorHsl: "270 60% 55%",
    gradient: "from-purple-500/20 to-violet-600/10",
    accent: "#a78bfa",
  },
 {
    icon: CodeXml, // or Blocks
    title: "Software Development",
    description:
      "Custom software solutions tailored to your business needs. Built with modern technologies for performance and scalability.",
    color: "var(--neon-purple)",
    colorHsl: "270 60% 55%",
    gradient: "from-purple-500/20 to-violet-600/10",
    accent: "#a78bfa",
  },
  {
    icon: Cloud,
    title: "Cloud & Backend Infrastructure",
    description:
      "Scalable server-side logic and cloud architecture. We build robust APIs and database systems using Firebase, Python, and Node.js.",
    color: "var(--neon-blue)",
    colorHsl: "210 100% 50%",
    gradient: "from-blue-500/20 to-indigo-600/10",
    accent: "#3b82f6",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity & DevOps",
    description:
      "Securing your digital assets with advanced threat protection and automated deployment pipelines for maximum uptime and safety.",
    color: "var(--neon-green)",
    colorHsl: "142 70% 45%",
    gradient: "from-emerald-500/20 to-teal-600/10",
    accent: "#10b981",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design that delights. From wireframes to polished interfaces, we create experiences that users love.",
    color: "var(--neon-cyan)",
    colorHsl: "180 70% 50%",
    gradient: "from-cyan-500/20 to-teal-600/10",
    accent: "#22d3ee",
  },
];

const ServiceCard = ({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, rotateX: -20 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        delay: index * 0.18,
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="service-card-3d h-full"
    >
      <div
        className="service-card-3d-inner glass-card p-8 rounded-2xl h-full relative overflow-hidden"
        style={{
          background: "rgba(10, 12, 22, 0.7)",
          border: `1px solid ${service.accent}22`,
        }}
      >
        {/* Radial gradient background */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(circle at 30% 40%, ${service.accent}10 0%, transparent 60%)`,
          }}
        />

        {/* Corner accent */}
        <div
          className="absolute top-0 right-0 w-24 h-24 rounded-tr-2xl"
          style={{
            background: `radial-gradient(circle at 100% 0%, ${service.accent}12 0%, transparent 60%)`,
          }}
        />

        {/* Icon */}
        <div
          className="icon-3d w-16 h-16 rounded-2xl flex items-center justify-center mb-7 relative z-10"
          style={{
            background: `${service.accent}15`,
            border: `1px solid ${service.accent}35`,
            boxShadow: `0 0 20px ${service.accent}25, inset 0 1px 0 rgba(255,255,255,0.08)`,
          }}
        >
          <service.icon size={30} style={{ color: service.accent }} />
        </div>

        {/* Number badge */}
        <div
          className="absolute top-6 right-6 text-5xl font-bold font-heading opacity-[0.06] select-none"
          style={{ color: service.accent }}
        >
          0{index + 1}
        </div>

        <h3 className="font-heading text-xl font-bold mb-4 text-foreground relative z-10">
          {service.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
          {service.description}
        </p>

        {/* Bottom glow line */}
        <div
          className="absolute bottom-0 left-8 right-8 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${service.accent}40, transparent)`,
          }}
        />
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-28 px-6 overflow-hidden">
      {/* Floating ambient orbs */}
      <div
        className="absolute top-1/3 left-0 w-96 h-96 rounded-full blur-[140px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.05) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)" }}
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
            Our <span className="text-gradient">Services</span>
          </h2>
          <div className="glow-line w-24 mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            End-to-end digital solutions tailored to your business needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6" style={{ perspective: "1200px" }}>
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
