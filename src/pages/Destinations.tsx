import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import charminarImage from "@/assets/hero-charminar.jpg";
import golcondaImage from "@/assets/golconda-fort.jpg";
import salarJungImage from "@/assets/salar-jung.jpg";
import hussainSagarImage from "@/assets/hussain-sagar.jpg";
import laadBazaarImage from "@/assets/laad-bazaar.jpg";
import chowmahallaImage from "@/assets/chowmahalla.jpg";
import ramojiImage from "@/assets/ramoji.jpg";
import biryaniImage from "@/assets/biryani.jpg";

const destinations = [
  {
    id: 1,
    title: "Charminar",
    description: "The iconic 16th-century monument and symbol of Hyderabad, built in 1591 by Sultan Muhammad Quli Qutb Shah",
    category: "Heritage",
    image: charminarImage,
    href: "/destinations/charminar",
  },
  {
    id: 2,
    title: "Golconda Fort",
    description: "Historic fortress famous for its ingenious acoustic architecture, diamond heritage, and spectacular sound & light show",
    category: "Heritage",
    image: golcondaImage,
    href: "/destinations/golconda",
  },
  {
    id: 3,
    title: "Ramoji Film City",
    description: "World's largest integrated film studio complex certified by Guinness World Records, offering magical cinematic experiences",
    category: "Entertainment",
    image: ramojiImage,
    href: "/destinations/ramoji",
  },
  {
    id: 4,
    title: "Hussain Sagar Lake",
    description: "Heart-shaped lake with the world's tallest monolithic Buddha statue in its center, accessible by boat from Lumbini Park",
    category: "Nature",
    image: hussainSagarImage,
    href: "/destinations/hussain-sagar",
  },
  {
    id: 5,
    title: "Salar Jung Museum",
    description: "One of the world's largest one-man collections of antiques, art, and artifacts from across the globe",
    category: "Museums",
    image: salarJungImage,
    href: "/destinations/salar-jung",
  },
  {
    id: 6,
    title: "Chowmahalla Palace",
    description: "The magnificent seat of the Asaf Jahi dynasty, showcasing the grandeur and elegance of the Nizams",
    category: "Heritage",
    image: chowmahallaImage,
    href: "/destinations/chowmahalla",
  },
  {
    id: 7,
    title: "Qutb Shahi Tombs",
    description: "Architectural marvel with 30 tombs showcasing Persian and Islamic influences, the largest being Mohammed Quli Qutub Shah's tomb",
    category: "Heritage",
    image: golcondaImage,
    href: "/destinations/qutb-shahi-tombs",
  },
  {
    id: 8,
    title: "Laad Bazaar",
    description: "Historic shopping street near Charminar, famous for colorful bangles, pearls, semi-precious stones, and traditional crafts",
    category: "Markets",
    image: laadBazaarImage,
    href: "/destinations/laad-bazaar",
  },
  {
    id: 9,
    title: "Mecca Masjid",
    description: "One of India's largest mosques located opposite Charminar, with bricks brought from Mecca during its construction",
    category: "Heritage",
    image: charminarImage,
    href: "/destinations/mecca-masjid",
  },
  {
    id: 10,
    title: "Birla Mandir",
    description: "Stunning white marble temple perched on a hilltop, offering panoramic views of the city and serene spiritual atmosphere",
    category: "Heritage",
    image: hussainSagarImage,
    href: "/destinations/birla-mandir",
  },
  {
    id: 11,
    title: "Nehru Zoological Park",
    description: "One of India's largest zoos spread over 380 acres, home to diverse wildlife including white tigers and African elephants",
    category: "Nature",
    image: hussainSagarImage,
    href: "/destinations/zoo",
  },
  {
    id: 12,
    title: "Hyderabad Biryani Trail",
    description: "Culinary journey through legendary biryani restaurants in the Old City, experiencing authentic Hyderabadi flavors",
    category: "Food",
    image: biryaniImage,
    href: "/destinations/biryani-trail",
  },
];


export default function DestinationsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end pb-16">
        <div className="absolute inset-0">
          <img
            src={charminarImage}
            alt="Hyderabad destinations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />
        </div>
        <div className="relative z-10 section-container">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 0.9, 0.31, 1] }}
            className="text-h1 font-display font-bold text-primary-foreground"
          >
            Destinations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.9, 0.31, 1] }}
            className="text-xl text-primary-foreground/80 mt-4 max-w-xl"
          >
            Explore the iconic landmarks and hidden gems of Hyderabad
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {destinations.map((destination, index) => (
              <motion.article
                key={destination.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease: [0.22, 0.9, 0.31, 1],
                }}
                className="group"
              >
                <Link to={destination.href}>
                  <div className="article-card rounded-xl overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-slow group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary-foreground/90 text-brand-dark text-xs font-medium rounded-full">
                        {destination.category}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-lg font-display font-semibold text-primary-foreground mb-1">
                        {destination.title}
                      </h3>
                      <p className="text-sm text-primary-foreground/70 line-clamp-2">
                        {destination.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
