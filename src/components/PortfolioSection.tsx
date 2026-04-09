import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import projectWeb from "@/assets/project-web.jpg";
import projectMobile from "@/assets/project-mobile.jpg";
import projectEcommerce from "@/assets/project-ecommerce.jpg";

const projects = [
  {
    title: "Analytics Dashboard",
    category: "Web Application",
    image: projectWeb,
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    accent: "#38bdf8",
  },
  {
    title: "FinTech Mobile App",
    category: "Mobile Application",
    image: projectMobile,
    tech: ["Flutter", "Firebase", "Dart", "REST API"],
    accent: "#a78bfa",
  },
  {
    title: "E-Commerce Platform",
    category: "Web Application",
    image: projectEcommerce,
    tech: ["Next.js", "Stripe", "MongoDB", "TypeScript"],
    accent: "#22d3ee",
  },
];

interface CardProps {
  project: (typeof projects)[0];
  index: number;
}

const PortfolioCard = ({ project, index }: CardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -12;
    const rotY = ((x - cx) / cx) * 12;
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px) scale(1.03)`;
    card.style.boxShadow = `
      ${-rotY * 1.5}px ${rotX * 1.5}px 50px rgba(0,0,0,0.6),
      0 0 40px ${project.accent}25
    `;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateZ(0) scale(1)";
    card.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, rotateX: -15 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: "900px" }}
    >
      <div
        ref={cardRef}
        className="portfolio-card-3d glass-card rounded-2xl overflow-hidden cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setHovered(true)}
        style={{
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          border: `1px solid ${hovered ? project.accent + "30" : "rgba(255,255,255,0.06)"}`,
          transition: "border-color 0.3s, box-shadow 0.15s ease-out, transform 0.15s ease-out",
        }}
      >
        {/* Image */}
        <div className="relative overflow-hidden h-52">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.1)" : "scale(1)" }}
            loading="lazy"
            width={800}
            height={600}
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 transition-opacity duration-400"
            style={{
              background: `linear-gradient(to top, rgba(6,8,18,0.9) 0%, transparent 60%)`,
            }}
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
            style={{
              background: "rgba(6,8,18,0.7)",
              backdropFilter: "blur(4px)",
              opacity: hovered ? 1 : 0,
            }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{
                background: project.accent + "25",
                border: `2px solid ${project.accent}60`,
                boxShadow: `0 0 30px ${project.accent}40`,
              }}
            >
              <ExternalLink style={{ color: project.accent }} size={22} />
            </div>
          </div>

          {/* Category badge */}
          <div
            className="absolute top-4 left-4 text-xs px-3 py-1.5 rounded-full font-medium"
            style={{
              background: project.accent + "20",
              border: `1px solid ${project.accent}40`,
              color: project.accent,
            }}
          >
            {project.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-heading text-lg font-bold text-foreground mb-4">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2.5 py-1 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "hsl(var(--muted-foreground))",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const PortfolioSection = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="relative py-28 px-6 overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Portfolio</span>
          </h2>
          <div className="glow-line w-24 mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            A showcase of our recent work and digital experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <PortfolioCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
