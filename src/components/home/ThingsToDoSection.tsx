import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Clock, Star } from "lucide-react";

import golcondaImage from "@/assets/golconda-fort.jpg";
import biryaniImage from "@/assets/biryani.jpg";
import hussainSagarImage from "@/assets/hussain-sagar.jpg";
import ramojiImage from "@/assets/ramoji.jpg";

const experiences = [
  {
    id: 1,
    title: "Golconda Fort Sound & Light Show",
    description:
      "Experience the dramatic history of the Qutb Shahi dynasty through a spectacular evening show at the ancient fortress.",
    image: golcondaImage,
    location: "Golconda",
    duration: "2-3 hours",
    rating: 4.8,
    href: "/experience/golconda-show",
  },
  {
    id: 2,
    title: "Authentic Biryani Food Walk",
    description:
      "Join local foodies on a culinary journey through the Old City, tasting legendary biryanis and hidden gems.",
    image: biryaniImage,
    location: "Old City",
    duration: "3 hours",
    rating: 4.9,
    href: "/experience/biryani-walk",
  },
  {
    id: 3,
    title: "Sunset Boat Ride on Hussain Sagar",
    description:
      "Cruise past the iconic Buddha statue as the sun sets over the lake, with the city skyline as your backdrop.",
    image: hussainSagarImage,
    location: "Tank Bund",
    duration: "1 hour",
    rating: 4.7,
    href: "/experience/boat-ride",
  },
  {
    id: 4,
    title: "Ramoji Film City Adventure",
    description:
      "Explore the world's largest film studio complex with guided tours, live shows, and behind-the-scenes experiences.",
    image: ramojiImage,
    location: "Hayathnagar",
    duration: "Full day",
    rating: 4.6,
    href: "/experience/ramoji",
  },
];

function ExperienceCard({
  experience,
  index,
}: {
  experience: (typeof experiences)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 0.9, 0.31, 1],
      }}
      className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-normal"
    >
      <Link to={experience.href}>
        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={experience.image}
            alt={experience.title}
            className="w-full h-full object-cover transition-transform duration-slow ease-smooth group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-lg font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {experience.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {experience.description}
          </p>

          {/* Meta */}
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
  );
}

export default function ThingsToDoSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-32 bg-muted">
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.22, 0.9, 0.31, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <h2 className="text-h2 font-display font-bold text-foreground mb-3">
              Things to Do
            </h2>
            <p className="text-lg text-muted-foreground">
              Unforgettable experiences await you in Hyderabad
            </p>
          </div>
          <Link
            to="/things-to-do"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            Explore more
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
