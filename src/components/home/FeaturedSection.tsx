import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import salarJungImage from "@/assets/salar-jung.jpg";
import chowmahallaImage from "@/assets/chowmahalla.jpg";

const featuredItems = [
  {
    id: 1,
    title: "The Nizams' Legacy",
    description:
      "For over two centuries (1724-1948), the Nizams of Hyderabad ruled one of the world's wealthiest princely states. Their patronage created architectural marvels like Chowmahalla Palace, the Falaknuma Palace, and the Osmania University. The Nizam's treasury once held the legendary Jacob Diamond and the seventh Nizam was the richest man in the world in his time.",
    image: chowmahallaImage,
    href: "/heritage/nizams",
    cta: "Explore Nizam heritage",
  },
  {
    id: 2,
    title: "Salar Jung Museum",
    description:
      "Home to one of the world's largest one-man collections of antiques and art objects, the Salar Jung Museum houses over 43,000 artifacts. Founded by Mir Yousuf Ali Khan (Salar Jung III), the collection spans Indian art, Middle Eastern manuscripts, European sculptures, and the famous Veiled Rebecca marble statue. The museum's prized possessions include the double statue of Mephistopheles and Margaretta, jade daggers, and an exquisite collection of miniature paintings.",
    image: salarJungImage,
    href: "/heritage/salar-jung",
    cta: "Discover the museum",
  },
];

function FeaturedCard({
  item,
  index,
  reversed = false,
}: {
  item: (typeof featuredItems)[0];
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
      className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${reversed ? "lg:flex-row-reverse" : ""
        }`}
    >
      {/* Image */}
      <div className={reversed ? "lg:order-2" : ""}>
        <Link to={item.href} className="block">
          <div className="featured-card aspect-square rounded-2xl overflow-hidden shadow-lg">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </Link>
      </div>

      {/* Content */}
      <div className={reversed ? "lg:order-1 lg:text-right" : ""}>
        <h2 className="text-h2 font-display font-bold text-foreground mb-6">
          {item.title}
        </h2>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          {item.description}
        </p>
        <Link
          to={item.href}
          className={`inline-flex items-center gap-3 text-primary font-medium text-lg hover:gap-4 transition-all ${reversed ? "flex-row-reverse" : ""
            }`}
        >
          {reversed && <ArrowRight className="w-5 h-5 rotate-180" />}
          <span>{item.cta}</span>
          {!reversed && <ArrowRight className="w-5 h-5" />}
        </Link>
      </div>
    </motion.div>
  );
}

export default function FeaturedSection() {
  return (
    <section className="py-12 lg:py-16 bg-background">
      <div className="section-container space-y-12 lg:space-y-16">
        {featuredItems.map((item, index) => (
          <FeaturedCard
            key={item.id}
            item={item}
            index={index}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
