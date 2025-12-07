import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Clock, Star, ArrowRight } from "lucide-react";

// Existing images
import charminarImage from "@/assets/hero-charminar.jpg";
import golcondaImage from "@/assets/golconda-fort.jpg";
import ramojiImage from "@/assets/ramoji.jpg";
import hussainSagarImage from "@/assets/hussain-sagar.jpg";
import salarJungImage from "@/assets/salar-jung.jpg";
import chowmahallaImage from "@/assets/chowmahalla.jpg";
import laadBazaarImage from "@/assets/laad-bazaar.jpg";
import biryaniImage from "@/assets/biryani.jpg";
import pearlsImage from "@/assets/pearls.jpg";
import heritageWalkImage from "@/assets/heritage-walk.jpg";

// New destination images
import qutbShahiImage from "@/assets/qutb-shahi-tombs.jpg";
import meccaMasjidImage from "@/assets/mecca-masjid.jpg";
import birlaMandirImage from "@/assets/birla-mandir.jpg";
import zooImage from "@/assets/nehru-zoo.jpg";
import shilparamamImage from "@/assets/shilparamam.jpg";
import parkImage from "@/assets/sanjeevaiah-park.jpg";


const experiences = [
  {
    id: 1,
    title: "Charminar",
    description: "Visit the iconic 16th-century monument built by Sultan Muhammad Quli Qutb Shah, symbol of Hyderabad",
    image: charminarImage,
    location: "Old City",
    duration: "1-2 hours",
    rating: 4.9,
    category: "Culture",
    href: "/experience/charminar",
  },
  {
    id: 2,
    title: "Golconda Fort",
    description: "Explore the historic fortress with ingenious acoustic architecture and spectacular sound & light show",
    image: golcondaImage,
    location: "Golconda",
    duration: "3-4 hours",
    rating: 4.8,
    category: "Culture",
    href: "/experience/golconda",
  },
  {
    id: 3,
    title: "Ramoji Film City",
    description: "Experience the world's largest film studio complex with guided tours, live shows, and magical sets",
    image: ramojiImage,
    location: "Hayathnagar",
    duration: "Full day",
    rating: 4.7,
    category: "Entertainment",
    href: "/experience/ramoji",
  },
  {
    id: 4,
    title: "Hussain Sagar Lake & Buddha Statue",
    description: "Boat ride to the world's tallest monolithic Buddha statue in the heart-shaped lake",
    image: hussainSagarImage,
    location: "Tank Bund",
    duration: "2 hours",
    rating: 4.6,
    category: "Leisure",
    href: "/experience/hussain-sagar",
  },
  {
    id: 5,
    title: "Salar Jung Museum",
    description: "Discover one of the world's largest one-man collections of antiques, art, and artifacts",
    image: salarJungImage,
    location: "Darulshifa",
    duration: "3 hours",
    rating: 4.7,
    category: "Culture",
    href: "/experience/salar-jung",
  },
  {
    id: 6,
    title: "Chowmahalla Palace",
    description: "Tour the magnificent seat of the Asaf Jahi dynasty showcasing Nizam grandeur and elegance",
    image: chowmahallaImage,
    location: "Khilwat",
    duration: "2 hours",
    rating: 4.8,
    category: "Culture",
    href: "/experience/chowmahalla",
  },
  {
    id: 7,
    title: "Qutb Shahi Tombs",
    description: "Visit the architectural marvel with 30 tombs showcasing Persian and Islamic influences",
    image: qutbShahiImage,
    location: "Ibrahim Bagh",
    duration: "2 hours",
    rating: 4.5,
    category: "Culture",
    href: "/experience/qutb-shahi-tombs",
  },
  {
    id: 8,
    title: "Laad Bazaar Shopping",
    description: "Shop for colorful bangles, pearls, semi-precious stones at the historic market near Charminar",
    image: laadBazaarImage,
    location: "Charminar",
    duration: "2-3 hours",
    rating: 4.4,
    category: "Shopping",
    href: "/experience/laad-bazaar",
  },
  {
    id: 9,
    title: "Mecca Masjid",
    description: "Visit one of India's largest mosques with bricks brought from Mecca during construction",
    image: meccaMasjidImage,
    location: "Charminar",
    duration: "1 hour",
    rating: 4.6,
    category: "Culture",
    href: "/experience/mecca-masjid",
  },
  {
    id: 10,
    title: "Birla Mandir",
    description: "Visit the stunning white marble temple on a hilltop offering panoramic city views",
    image: birlaMandirImage,
    location: "Naubat Pahad",
    duration: "1-2 hours",
    rating: 4.7,
    category: "Culture",
    href: "/experience/birla-mandir",
  },
  {
    id: 11,
    title: "Nehru Zoological Park",
    description: "Explore one of India's largest zoos with diverse wildlife including white tigers and elephants",
    image: zooImage,
    location: "Bahadurpura",
    duration: "4-5 hours",
    rating: 4.3,
    category: "Leisure",
    href: "/experience/zoo",
  },
  {
    id: 12,
    title: "Hyderabad Biryani Trail",
    description: "Culinary journey through legendary biryani restaurants in Old City, tasting authentic flavors",
    image: biryaniImage,
    location: "Old City",
    duration: "3-4 hours",
    rating: 4.9,
    category: "Food",
    href: "/experience/biryani-trail",
  },
  {
    id: 13,
    title: "Pearl Shopping Experience",
    description: "Learn about Hyderabad's pearl heritage and shop for authentic pearls with expert guides",
    image: pearlsImage,
    location: "Pathergatti",
    duration: "2 hours",
    rating: 4.5,
    category: "Shopping",
    href: "/experience/pearl-shopping",
  },
  {
    id: 14,
    title: "Heritage Walking Tour",
    description: "Walk through centuries of history in the enchanting lanes of Old City with expert historians",
    image: heritageWalkImage,
    location: "Old City",
    duration: "4 hours",
    rating: 4.8,
    category: "Culture",
    href: "/experience/heritage-walk",
  },
  {
    id: 15,
    title: "Shilparamam Arts & Crafts Village",
    description: "Explore beautiful showcase of Indian art, craft, and traditional items from artisans across India",
    image: shilparamamImage,
    location: "Hi-Tech City",
    duration: "2-3 hours",
    rating: 4.3,
    category: "Shopping",
    href: "/experience/shilparamam",
  },
  {
    id: 16,
    title: "Sanjeevaiah Park",
    description: "Relax in the large well-maintained park on Hussain Sagar Lake banks with rose gardens",
    image: parkImage,
    location: "Necklace Road",
    duration: "1-2 hours",
    rating: 4.2,
    category: "Leisure",
    href: "/experience/sanjeevaiah-park",
  },
];


export default function ThingsToDoPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end pb-16">
        <div className="absolute inset-0">
          <img
            src={heritageWalkImage}
            alt="Things to do in Hyderabad"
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
            Things to Do
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.9, 0.31, 1] }}
            className="text-xl text-primary-foreground/80 mt-4 max-w-xl"
          >
            Unforgettable experiences await you in the City of Pearls
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease: [0.22, 0.9, 0.31, 1],
                }}
                className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <Link to={experience.href}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={experience.image}
                      alt={experience.title}
                      className="w-full h-full object-cover transition-transform duration-slow group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-medium text-primary uppercase tracking-wider">
                      {experience.category}
                    </span>
                    <h3 className="text-lg font-display font-semibold text-foreground mt-2 mb-2 group-hover:text-primary transition-colors">
                      {experience.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {experience.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {experience.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {experience.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        {experience.rating}
                      </span>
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
