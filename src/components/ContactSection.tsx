import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle, AlertCircle, MessageSquare } from "lucide-react"; // Added MessageSquare for WhatsApp
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string;

const isConfigured =
  EMAILJS_SERVICE_ID  && EMAILJS_SERVICE_ID  !== "your_service_id_here"  &&
  EMAILJS_TEMPLATE_ID && EMAILJS_TEMPLATE_ID !== "your_template_id_here" &&
  EMAILJS_PUBLIC_KEY  && EMAILJS_PUBLIC_KEY  !== "your_public_key_here";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "bhargav.gmtechsolutions@gmail.com",
    accent: "#f59e0b",
    link: "mailto:bhargav.gmtechsolutions@gmail.com",
  },
  {
    icon: MessageSquare, // Using MessageSquare for WhatsApp
    label: "WhatsApp",
    value: "+91 98208 62013",
    accent: "#22c55e", // WhatsApp Green
    link: "https://wa.me/919820862013", // Direct link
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

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill in all fields.", variant: "destructive" });
      return;
    }

    setStatus("loading");
    if (!isConfigured) {
      toast({ title: "⚙️ EmailJS setup needed", variant: "destructive" });
      setStatus("idle");
      return;
    }

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
        reply_to: form.email,
      }, EMAILJS_PUBLIC_KEY);

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      toast({ title: "🚀 Message sent successfully!" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("error");
      toast({ title: "Failed to send message", variant: "destructive" });
    }
  };

  const isLoading = status === "loading";
  const isSuccess = status === "success";

  return (
    <section id="contact" className="relative py-20 md:py-28 px-4 sm:px-6 overflow-hidden">
      <div
        className="absolute bottom-0 left-0 right-0 h-72 pointer-events-none opacity-40 md:opacity-100"
        style={{
          backgroundImage: "linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          transform: "perspective(500px) rotateX(55deg)",
          transformOrigin: "bottom",
        }}
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <div className="glow-line w-24 mx-auto mb-6" />
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
            Ready to start your next project with GM Tech Solutions?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          
          {/* Contact Info */}
          <motion.div className="flex flex-col space-y-3 md:space-y-4 order-2 md:order-1 w-full">
            {contactItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl p-4 md:p-5 group transition-all w-full"
                style={{
                  background: "rgba(10,12,22,0.6)",
                  border: `1px solid ${item.accent}20`,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                  backdropFilter: "blur(16px)",
                }}
                whileHover={{ x: 5, borderColor: `${item.accent}50` }}
              >
                <div
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `${item.accent}15`,
                    border: `1px solid ${item.accent}35`,
                  }}
                >
                  <item.icon size={18} className="md:size-5" style={{ color: item.accent }} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                  <p className="text-foreground font-medium text-sm md:text-base truncate">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="w-full space-y-4 order-1 md:order-2 rounded-2xl p-6 md:p-8"
            style={{
              background: "rgba(10,12,22,0.7)",
              border: "1px solid rgba(255,255,255,0.06)",
              backdropFilter: "blur(20px)",
            }}
          >
            <input
              type="text"
              placeholder="Your Name *"
              className="w-full px-4 py-3 md:py-4 rounded-xl bg-white/5 border border-white/10 text-foreground focus:border-sky-500/50 focus:outline-none transition-all"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your Email *"
              className="w-full px-4 py-3 md:py-4 rounded-xl bg-white/5 border border-white/10 text-foreground focus:border-sky-500/50 focus:outline-none transition-all"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              rows={4}
              placeholder="Your Message *"
              className="w-full px-4 py-3 md:py-4 rounded-xl bg-white/5 border border-white/10 text-foreground focus:border-sky-500/50 focus:outline-none transition-all resize-none"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            <motion.button
              type="submit"
              disabled={isLoading || isSuccess}
              className="w-full inline-flex items-center justify-center gap-3 px-6 py-3 md:py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all"
              style={{
                background: isSuccess
                  ? "linear-gradient(135deg, #22c55e, #16a34a)"
                  : "linear-gradient(135deg, #38bdf8, #a78bfa)",
                color: "#0f172a",
              }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? "Sending..." : isSuccess ? "Sent!" : "Send Message"}
              {!isLoading && !isSuccess && <Send size={16} />}
              {isSuccess && <CheckCircle size={16} />}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;