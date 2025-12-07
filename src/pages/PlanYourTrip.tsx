import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Plane, Train, Car, Calendar, Sun, Cloud, Droplets } from "lucide-react";

import heroImage from "@/assets/hero-charminar.jpg";
import golcondaImage from "@/assets/golconda-fort.jpg";

export default function PlanYourTrip() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end pb-16">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Plan your trip to Hyderabad"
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
            Plan Your Trip
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.9, 0.31, 1] }}
            className="text-xl text-primary-foreground/80 mt-4 max-w-xl"
          >
            Everything you need to know for your Hyderabad adventure
          </motion.p>
        </div>
      </section>

      {/* Getting There */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-h2 font-display font-bold text-foreground mb-8">
              How to Get There
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 bg-muted rounded-2xl">
                <Plane className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-display font-semibold mb-3">By Air</h3>
                <p className="text-muted-foreground mb-4">
                  Rajiv Gandhi International Airport (HYD) is one of India's busiest airports with flights from major global destinations.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• 30 km from city center</li>
                  <li>• Metro, taxi & app cabs available</li>
                  <li>• 45-60 min to Old City</li>
                </ul>
              </div>

              <div className="p-8 bg-muted rounded-2xl">
                <Train className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-display font-semibold mb-3">By Train</h3>
                <p className="text-muted-foreground mb-4">
                  Secunderabad and Hyderabad stations connect to all major Indian cities with excellent rail services.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Multiple daily trains from Delhi, Mumbai, Chennai</li>
                  <li>• Centrally located stations</li>
                  <li>• Well connected to metro</li>
                </ul>
              </div>

              <div className="p-8 bg-muted rounded-2xl">
                <Car className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-display font-semibold mb-3">By Road</h3>
                <p className="text-muted-foreground mb-4">
                  Well-connected by national highways. Self-drive and luxury bus services available.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• NH44, NH65 connect major cities</li>
                  <li>• 6 hrs from Bangalore</li>
                  <li>• 8 hrs from Mumbai</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Best Time to Visit */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-h2 font-display font-bold text-foreground mb-8">
              Best Time to Visit
            </h2>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="p-6 bg-background rounded-xl text-center">
                <Sun className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Winter</h3>
                <p className="text-sm text-muted-foreground mb-2">Oct - Feb</p>
                <p className="text-xs text-primary font-medium">Best Time</p>
                <p className="text-sm text-muted-foreground mt-2">15°C - 28°C</p>
              </div>

              <div className="p-6 bg-background rounded-xl text-center">
                <Sun className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Summer</h3>
                <p className="text-sm text-muted-foreground mb-2">Mar - May</p>
                <p className="text-xs text-muted-foreground font-medium">Hot</p>
                <p className="text-sm text-muted-foreground mt-2">25°C - 40°C</p>
              </div>

              <div className="p-6 bg-background rounded-xl text-center">
                <Droplets className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Monsoon</h3>
                <p className="text-sm text-muted-foreground mb-2">Jun - Sep</p>
                <p className="text-xs text-muted-foreground font-medium">Rainy</p>
                <p className="text-sm text-muted-foreground mt-2">22°C - 32°C</p>
              </div>

              <div className="p-6 bg-background rounded-xl text-center">
                <Calendar className="w-8 h-8 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Festivals</h3>
                <p className="text-sm text-muted-foreground mb-2">Year-round</p>
                <p className="text-xs text-primary font-medium">Special Events</p>
                <p className="text-sm text-muted-foreground mt-2">Bonalu, Dussehra, Eid</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trip Suggestions */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-h2 font-display font-bold text-foreground mb-6">
                Trip Suggestions
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Whether you have a weekend or a week, we have the perfect itinerary for you. Explore our curated trips designed by local experts.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="p-4 border border-border rounded-lg hover:border-primary transition-colors">
                  <h4 className="font-semibold">Weekend Heritage Explorer</h4>
                  <p className="text-sm text-muted-foreground">2 days • Old City focus • Culture & Food</p>
                </div>
                <div className="p-4 border border-border rounded-lg hover:border-primary transition-colors">
                  <h4 className="font-semibold">Complete Hyderabad Experience</h4>
                  <p className="text-sm text-muted-foreground">5 days • All highlights • Family friendly</p>
                </div>
                <div className="p-4 border border-border rounded-lg hover:border-primary transition-colors">
                  <h4 className="font-semibold">Foodie Trail</h4>
                  <p className="text-sm text-muted-foreground">3 days • Culinary focused • Street food to fine dining</p>
                </div>
              </div>

              <Link
                to="/trip-suggestions"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              >
                View all itineraries
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="featured-card aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={golcondaImage}
                  alt="Trip suggestions"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
