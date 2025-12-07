import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import InfiniteMenu from "@/components/ui/InfiniteMenu";

import charminarImage from "@/assets/hero-charminar.jpg";
import golcondaImage from "@/assets/golconda-fort.jpg";
import biryaniImage from "@/assets/biryani.jpg";
import hussainSagarImage from "@/assets/hussain-sagar.jpg";
import pearlsImage from "@/assets/pearls.jpg";
import heritageWalkImage from "@/assets/heritage-walk.jpg";
import ramojiImage from "@/assets/ramoji.jpg";
import salarJungImage from "@/assets/salar-jung.jpg";

const items = [
  {
    image: charminarImage,
    link: "/destinations/charminar",
    title: "Charminar",
    description: "The iconic monument that defines Hyderabad"
  },
  {
    image: golcondaImage,
    link: "/destinations/golconda",
    title: "Golconda Fort",
    description: "Ancient fortress with legendary acoustics"
  },
  {
    image: biryaniImage,
    link: "/experiences/biryani-trail",
    title: "Biryani Trail",
    description: "Culinary journey through legendary biryani lanes"
  },
  {
    image: hussainSagarImage,
    link: "/destinations/hussain-sagar",
    title: "Hussain Sagar",
    description: "Heart-shaped lake with Buddha statue"
  },
  {
    image: pearlsImage,
    link: "/experiences/pearl-shopping",
    title: "Pearl Capital",
    description: "Discover Hyderabad's pearl heritage"
  },
  {
    image: heritageWalkImage,
    link: "/experiences/heritage-walk",
    title: "Heritage Walk",
    description: "Walk through centuries of history"
  },
  {
    image: ramojiImage,
    link: "/destinations/ramoji",
    title: "Ramoji Film City",
    description: "World's largest film studio complex"
  },
  {
    image: salarJungImage,
    link: "/destinations/salar-jung",
    title: "Salar Jung Museum",
    description: "Treasures of art and antiques"
  }
];

export default function ExploreSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-12 lg:py-16 bg-background">
      {/* Header */}
      <div className="section-container">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.22, 0.9, 0.31, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-h2 font-display font-bold text-foreground mb-3">
            Explore Hyderabad
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the timeless beauty and rich heritage of the City of Pearls through our immersive 3D gallery
          </p>
        </motion.div>
      </div>

      {/* 3D Infinite Menu - Full Width */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isHeaderInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.9, 0.31, 1] }}
        style={{ height: '600px', position: 'relative', width: '100%' }}
      >
        <InfiniteMenu items={items} />
      </motion.div>
    </section>
  );
}
