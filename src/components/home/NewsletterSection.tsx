import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Check } from "lucide-react";
import heroImage from "@/assets/hero-charminar.jpg";

export default function NewsletterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name && agreed) {
      setSubmitted(true);
    }
  };

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 to-brand-dark/80" />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.8, ease: [0.22, 0.9, 0.31, 1] }}
        className="relative z-10 section-container"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-h2 font-display font-bold text-primary-foreground mb-4">
            Get Travel Insights
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-10">
            Sign up for our newsletter and receive the best tips for exploring
            Hyderabad
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                <Check className="w-8 h-8 text-accent-foreground" />
              </div>
              <p className="text-xl text-primary-foreground font-medium">
                Thank you for subscribing!
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-5 py-4 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground/40 transition-colors"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="w-full px-5 py-4 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground/40 transition-colors"
                />
              </div>

              <label className="flex items-start gap-3 text-left cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 w-5 h-5 rounded border-primary-foreground/30 bg-transparent text-accent focus:ring-accent"
                  required
                />
                <span className="text-sm text-primary-foreground/70">
                  I have read and agreed to the{" "}
                  <a
                    href="/privacy"
                    className="underline hover:text-primary-foreground"
                  >
                    privacy policy
                  </a>
                  . I accept to receive newsletters and information from Visit
                  Hyderabad.
                </span>
              </label>

              <button
                type="submit"
                className="btn-hero w-full sm:w-auto justify-center"
              >
                <span>Subscribe</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
