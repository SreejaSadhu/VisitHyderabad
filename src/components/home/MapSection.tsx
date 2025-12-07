import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import mapImage from "@/assets/map-bg.jpg";

export default function MapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-32 bg-secondary">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 0.9, 0.31, 1] }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Image */}
          <div className="relative">
            <div className="featured-card aspect-square rounded-2xl overflow-hidden shadow-lg">
              <img
                src={mapImage}
                alt="Map of Hyderabad"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <h2 className="text-h2 font-display font-bold text-foreground mb-6">
              Map Your Hyderabad Journey
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Are you ready to explore the City of Pearls? Our interactive map
              will help you plan the perfect trip! Discover the best heritage
              sites, restaurants, and experiences along your personalized route
              with just a few clicks.
            </p>
            <Link
              to="/map"
              className="btn-hero inline-flex"
            >
              <span>Start Planning</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
