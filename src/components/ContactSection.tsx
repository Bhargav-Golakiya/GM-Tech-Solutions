import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";

// ─── EmailJS config from environment variables ───────────────────────────────
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string;

const isConfigured =
  EMAILJS_SERVICE_ID  && EMAILJS_SERVICE_ID  !== "your_service_id_here"  &&
  EMAILJS_TEMPLATE_ID && EMAILJS_TEMPLATE_ID !== "your_template_id_here" &&
  EMAILJS_PUBLIC_KEY  && EMAILJS_PUBLIC_KEY  !== "your_public_key_here";

// ─── Contact info cards ───────────────────────────────────────────────────────
const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "bhargav.gmtechsolutions@gmail.com",
    accent: "#f59e0b",
    link: "mailto:bhargav.gmtechsolutions@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98208 62013",
    accent: "#38bdf8",
    link: "tel:+919820862013",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Mumbai, India",
    accent: "#a78bfa",
    link: "https://maps.google.com/?q=Mumbai,India",
  },
];

// ─── Status type ──────────────────────────────────────────────────────────────
type Status = "idle" | "loading" | "success" | "error";

const ContactSection = () => {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ── Validation ────────────────────────────────────────────────────────────
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      toast({ title: "Please enter a valid email address.", variant: "destructive" });
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    // ── EmailJS not yet configured → show setup instructions ─────────────────
    if (!isConfigured) {
      toast({
        title: "⚙️ EmailJS setup needed",
        description: "See the setup guide below the form. Your .env keys are not yet configured.",
        variant: "destructive",
      });
      setStatus("idle");
      return;
    }

    try {
      // EmailJS sendForm uses the HTML form's `name` attributes as template variables
      // Template variables mapped: {{from_name}}, {{from_email}}, {{message}}
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          message:    form.message,
          reply_to:   form.email,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      toast({
        title: "🚀 Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });

      // Reset status after 4s
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err: unknown) {
      console.error("EmailJS error:", err);
      const message =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setStatus("error");
      setErrorMsg(message);
      toast({
        title: "Failed to send message",
        description: message,
        variant: "destructive",
      });
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const isLoading = status === "loading";
  const isSuccess = status === "success";

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      {/* 3D grid floor */}
      <div
        className="absolute bottom-0 left-0 right-0 h-72 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          transform: "perspective(500px) rotateX(55deg)",
          transformOrigin: "bottom",
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <div className="glow-line w-24 mx-auto mb-6" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Let's build something amazing together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* ── Contact Info ───────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: 20 }}
            animate={titleInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col space-y-4 order-2 md:order-1"
          >
            {contactItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.link}
                target={item.label === "Location" ? "_blank" : undefined}
                rel={item.label === "Location" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -40 }}
                animate={titleInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.35 + i * 0.12, duration: 0.7 }}
                className="flex items-center gap-4 rounded-2xl p-5 group cursor-pointer"
                style={{
                  background: "rgba(10,12,22,0.6)",
                  border: `1px solid ${item.accent}20`,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                  backdropFilter: "blur(16px)",
                  transition: "all 0.3s ease",
                  textDecoration: "none",
                }}
                whileHover={{
                  x: 4,
                  borderColor: `${item.accent}45`,
                  boxShadow: `0 0 30px ${item.accent}15, 0 20px 40px rgba(0,0,0,0.5)`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `${item.accent}15`,
                    border: `1px solid ${item.accent}35`,
                    boxShadow: `0 0 20px ${item.accent}20`,
                  }}
                >
                  <item.icon size={20} style={{ color: item.accent }} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                  <p className="text-foreground font-medium text-sm">{item.value}</p>
                </div>
                <div
                  className="ml-auto w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: item.accent, boxShadow: `0 0 8px ${item.accent}` }}
                />
              </motion.a>
            ))}

            {/* Response time badge */}
            <div
              className="mt-4 p-5 rounded-2xl text-center"
              style={{
                background: "rgba(56,189,248,0.04)",
                border: "1px solid rgba(56,189,248,0.1)",
                animation: "float3d 7s ease-in-out infinite",
              }}
            >
              <p className="text-muted-foreground text-sm">
                ⚡ Typically responds within{" "}
                <span style={{ color: "#38bdf8" }}>24 hours</span>
              </p>
            </div>

            {/* EmailJS not configured warning */}
            {!isConfigured && (
              <div
                className="p-4 rounded-xl text-sm"
                style={{
                  background: "rgba(245,158,11,0.08)",
                  border: "1px solid rgba(245,158,11,0.25)",
                  color: "#fbbf24",
                }}
              >
                <p className="font-semibold mb-1">⚙️ Email service not configured</p>
                <p className="text-xs opacity-80">
                  Set your EmailJS keys in <code className="text-yellow-300">.env</code> to
                  enable real email delivery. See the setup guide in the project root.
                </p>
              </div>
            )}
          </motion.div>

          {/* ── Form ─────────────────────────────────────────────────────────── */}
          <motion.form
            ref={formRef}
            initial={{ opacity: 0, x: 60, rotateY: -20 }}
            animate={titleInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            noValidate
            className="form-3d space-y-4 order-1 md:order-2 rounded-2xl p-8"
            style={{
              background: "rgba(10,12,22,0.7)",
              border: "1px solid rgba(255,255,255,0.06)",
              backdropFilter: "blur(20px)",
            }}
          >
            <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
              Send a Message
            </h3>

            {/* Name */}
            <div>
              <input
                type="text"
                id="contact-name"
                name="from_name"
                placeholder="Your Name *"
                required
                disabled={isLoading || isSuccess}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-3d w-full px-5 py-4 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
              />
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                id="contact-email"
                name="from_email"
                placeholder="Your Email *"
                required
                disabled={isLoading || isSuccess}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-3d w-full px-5 py-4 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
              />
            </div>

            {/* Message */}
            <div>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Your Message *"
                required
                disabled={isLoading || isSuccess}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-3d w-full px-5 py-4 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none resize-none disabled:opacity-50"
              />
            </div>

            {/* Error message */}
            {status === "error" && errorMsg && (
              <div
                className="flex items-center gap-2 p-3 rounded-xl text-sm"
                style={{
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.25)",
                  color: "#fca5a5",
                }}
              >
                <AlertCircle size={16} className="shrink-0" />
                {errorMsg}
              </div>
            )}

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={isLoading || isSuccess}
              className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold text-sm transition-all duration-300 disabled:cursor-not-allowed"
              style={{
                background: isSuccess
                  ? "linear-gradient(135deg, #22c55e, #16a34a)"
                  : "linear-gradient(135deg, hsl(199 89% 48%), hsl(270 60% 55%))",
                boxShadow: isSuccess
                  ? "0 0 30px rgba(34,197,94,0.3)"
                  : "0 0 30px rgba(56,189,248,0.25), 0 10px 30px rgba(0,0,0,0.4)",
                color: "hsl(230 25% 7%)",
                opacity: isLoading ? 0.85 : 1,
              }}
              whileHover={!isLoading && !isSuccess ? {
                scale: 1.02,
                boxShadow: "0 0 50px rgba(56,189,248,0.4), 0 15px 40px rgba(0,0,0,0.5)",
              } : {}}
              whileTap={!isLoading && !isSuccess ? { scale: 0.97 } : {}}
            >
              {isLoading && (
                <span className="animate-spin rounded-full w-5 h-5 border-2 border-current border-t-transparent" />
              )}
              {isSuccess && <CheckCircle size={18} />}
              {!isLoading && !isSuccess && <Send size={18} />}

              {isLoading ? "Sending…" : isSuccess ? "Message Sent!" : "Send Message"}
            </motion.button>

            <p className="text-xs text-center text-muted-foreground">
              * Required fields. Your information is kept private.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
