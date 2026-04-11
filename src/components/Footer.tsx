import { motion } from "framer-motion";
import { Linkedin, Instagram, ArrowUp } from "lucide-react";
import gmLogo from "@/assets/gm-logo.png";

const footerLinks = {
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ],
  Services: [
    { label: "Web Development", href: "#services" },
    { label: "Mobile Apps", href: "#services" },
    { label: "Software Development", href: "#services" },
    { label: "Cybersecurity & DevOps", href: "#services" },
    { label: "Consulting", href: "#contact" },
  ],
};

const socials = [
  { icon: Linkedin, href: "#", label: "LinkedIn", color: "#0077b5" },
  { icon: Instagram, href: "https://www.instagram.com/gm.tech.solutions/?utm_source=ig_web_button_share_sheet", label: "Instagram", color: "#e1306c" },
];

const Footer = () => (
  <footer className="relative border-t pt-16 pb-8 px-6 overflow-hidden"
    style={{ borderColor: "rgba(255,255,255,0.05)" }}
  >
    {/* 3D depth top glow */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px"
      style={{
        background: "linear-gradient(90deg, transparent, rgba(251,191,36,0.4), rgba(56,189,248,0.3), transparent)",
      }}
    />
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-20 pointer-events-none"
      style={{
        background: "radial-gradient(ellipse at 50% 0%, rgba(56,189,248,0.06) 0%, transparent 70%)",
      }}
    />

    {/* Background grid */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          "linear-gradient(rgba(56,189,248,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.02) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    />

    <div className="container mx-auto max-w-6xl relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
        {/* Brand */}
        <div className="md:col-span-1">
          <motion.img
            src={gmLogo}
            alt="GMtechSolutions"
            width={140}
            height={48}
            loading="lazy"
            className="mb-5"
            style={{
              filter: "brightness(1.6) drop-shadow(0 0 20px rgba(200,160,60,0.5)) drop-shadow(0 0 40px rgba(56,189,248,0.25))",
            }}
            whileHover={{ scale: 1.05, filter: "brightness(2) drop-shadow(0 0 30px rgba(56,189,248,0.6))" }}
            transition={{ duration: 0.4 }}
          />
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            Building digital experiences that matter. We turn your ideas into
            powerful, scalable solutions.
          </p>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "#22c55e", boxShadow: "0 0 8px #22c55e" }}
            />
            <span className="text-xs text-muted-foreground">Available for new projects</span>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([title, links], colIdx) => (
          <div key={title}>
            <h4 className="font-heading font-semibold text-foreground mb-5 text-xs uppercase tracking-widest"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              {title}
            </h4>
            <ul className="space-y-3">
              {links.map((link, i) => (
                <motion.li key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: colIdx * 0.05 + i * 0.05 }}
                  viewport={{ once: true }}
                >
                  <a
                    href={link.href}
                    className="text-muted-foreground text-sm transition-all duration-200 hover:translate-x-1 inline-block"
                    style={{}}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "hsl(var(--neon-gold))";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "";
                    }}
                  >
                    → {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact & Social */}
        <div>
          <h4 className="font-heading font-semibold mb-5 text-xs uppercase tracking-widest"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Get in Touch
          </h4>
          <p className="text-muted-foreground text-sm mb-1">bhargav.gmtechsolutions@gmail.com</p>
          <p className="text-muted-foreground text-sm mb-6">+91 98208 62013</p>

          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label, color }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                whileHover={{
                  scale: 1.2,
                  y: -4,
                  color,
                  borderColor: color + "50",
                  boxShadow: `0 0 20px ${color}40, 0 8px 20px rgba(0,0,0,0.4)`,
                  background: color + "15",
                }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} GMtechSolutions. All rights reserved. Built with ❤️ in India.
        </p>
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          whileHover={{
            scale: 1.15,
            y: -3,
            borderColor: "rgba(251,191,36,0.4)",
            color: "#fbbf24",
            boxShadow: "0 0 20px rgba(251,191,36,0.25)",
          }}
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </motion.button>
      </div>
    </div>
  </footer>
);

export default Footer;
