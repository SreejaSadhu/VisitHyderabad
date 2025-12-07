import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import hussainSagarImage from "@/assets/hussain-sagar.jpg";
import golcondaImage from "@/assets/golconda-fort.jpg";

const destinations = [
  {
    id: 1,
    title: "Beyond the Old City",
    description:
      "While Charminar and Golconda are must-visits, Hyderabad's charm extends far beyond. Explore the serene Durgam Cheruvu (Secret Lake) hidden among granite rocks, the lush KBR National Park where peacocks roam freely, or the stunning Birla Mandir perched on a hilltop offering panoramic city views. Each neighborhood tells its own story.",
    image: hussainSagarImage,
    href: "/destinations/hidden-gems",
    cta: "Find hidden treasures",
  },
  {
    id: 2,
    title: "The Deccan Experience",
    description:
      "Venture beyond city limits to discover the Deccan Plateau's wonders. Visit the ancient Buddhist site of Nagarjunakonda, the magnificent Thousand Pillar Temple in Warangal, or the prehistoric rock paintings at Bhimbetka. Day trips reveal layers of history spanning millennia, from Buddhist stupas to Kakatiya dynasty temples.",
    image: golcondaImage,
    href: "/destinations/deccan-plateau",
    cta: "Explore the Deccan",
  },
];

function DestinationCard({
  destination,
  index,
  reversed = false,
}: {
  destination: (typeof destinations)[0];
  index: number;
  reversed?: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{
        duration: 0.8,
        delay: 0.1,
        ease: [0.22, 0.9, 0.31, 1],
      }}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center`}
    >
      {/* Image */}
      <div className={reversed ? "lg:order-2" : ""}>
        <Link to={destination.href} className="block">
          <div className="featured-card aspect-square rounded-2xl overflow-hidden shadow-lg">
            <img
              src={destination.image}
              alt={destination.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </Link>
      </div>

      {/* Content */}
      <div className={reversed ? "lg:order-1 lg:text-right" : ""}>
        <h2 className="text-h2 font-display font-bold text-foreground mb-6">
          {destination.title}
        </h2>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          {destination.description}
        </p>
        <Link
          to={destination.href}
          className={`inline-flex items-center gap-3 text-primary font-medium text-lg hover:gap-4 transition-all ${reversed ? "flex-row-reverse" : ""
            }`}
        >
          {reversed && <ArrowRight className="w-5 h-5 rotate-180" />}
          <span>{destination.cta}</span>
          {!reversed && <ArrowRight className="w-5 h-5" />}
        </Link>
      </div>
    </motion.div>
  );
}

export default function DestinationsSection() {
  return (
    <section className="py-12 lg:py-16 bg-background">
      <div className="section-container space-y-12 lg:space-y-16">
        {destinations.map((destination, index) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            index={index}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
