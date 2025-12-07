import { Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-background to-brand-dark/5">
      {/* Wavy Layers Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top wave - lightest */}
        <motion.svg
          className="absolute top-0 w-full h-24 text-primary/5"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <path
            fill="currentColor"
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </motion.svg>

        {/* Middle wave - medium */}
        <motion.svg
          className="absolute top-6 w-full h-24 text-primary/10"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <path
            fill="currentColor"
            d="M0,32L48,42.7C96,53,192,75,288,74.7C384,75,480,53,576,42.7C672,32,768,32,864,42.7C960,53,1056,75,1152,74.7C1248,75,1344,53,1392,42.7L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </motion.svg>

        {/* Bottom wave - darkest */}
        <motion.svg
          className="absolute top-12 w-full h-24 text-primary/20"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <path
            fill="currentColor"
            d="M0,96L48,90.7C96,85,192,75,288,74.7C384,75,480,85,576,90.7C672,96,768,96,864,90.7C960,85,1056,75,1152,74.7C1248,75,1344,85,1392,90.7L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </motion.svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 section-container py-12 lg:py-16">
        {/* Social Icons */}
        <motion.div
          className="flex justify-center gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="https://linkedin.com/in/SreejaSadhu"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-all group"
            aria-label="LinkedIn"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Linkedin className="w-5 h-5 text-primary group-hover:text-primary transition-colors" />
          </motion.a>
          <motion.a
            href="https://github.com/SreejaSadhu"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-all group"
            aria-label="GitHub"
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5 text-primary group-hover:text-primary transition-colors" />
          </motion.a>
        </motion.div>

        {/* Large Brand Text with Wavy Effect */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-black tracking-tight mb-2">
            <span className="inline-block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              HYDERABAD
            </span>
          </h2>
          <motion.p
            className="text-lg md:text-xl font-light text-muted-foreground tracking-wide"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            THE PEARL CITY
          </motion.p>
        </motion.div>

        {/* Tagline */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-sm md:text-base text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Discover the timeless beauty where ancient heritage meets modern marvels.
            Experience the rich culture, majestic monuments, and warm hospitality of Hyderabad.
          </p>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-6 border-t border-border/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs md:text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Hyderabad Voyage. All rights reserved.
            </p>

          </div>
        </motion.div>
      </div>
    </footer>
  );
}
