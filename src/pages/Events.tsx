import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Users, Tag } from "lucide-react";
import bonaluFestivalImg from "@/assets/bonalu-festival.png";

const events = [
    {
        id: 1,
        title: "Deccan Festival",
        date: "February 25-26, 2025",
        time: "10:00 AM - 8:00 PM",
        location: "Shilparamam Arts & Crafts Village",
        category: "Cultural",
        attendees: "5000+",
        description: "A vibrant celebration of Hyderabad's rich cultural heritage featuring traditional dance, music, handicrafts, and authentic Hyderabadi cuisine.",
        image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
        price: "Free Entry"
    },
    {
        id: 2,
        title: "Hyderabad Literary Festival",
        date: "March 15-17, 2025",
        time: "9:00 AM - 7:00 PM",
        location: "Taj Falaknuma Palace",
        category: "Literature",
        attendees: "3000+",
        description: "Three days of literary discussions, book launches, poetry readings, and interactions with renowned authors from around the world.",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
        price: "₹500 per day"
    },
    {
        id: 3,
        title: "Bonalu Festival",
        date: "July 20-28, 2025",
        time: "All Day",
        location: "Various Temples across Hyderabad",
        category: "Religious",
        attendees: "100,000+",
        description: "The grand festival honoring Goddess Mahakali with colorful processions, traditional music, and devotees carrying decorated pots.",
        image: bonaluFestivalImg,
        price: "Free"
    },
    {
        id: 4,
        title: "Hyderabad Food & Music Festival",
        date: "April 5-7, 2025",
        time: "5:00 PM - 11:00 PM",
        location: "Necklace Road",
        category: "Food & Music",
        attendees: "10,000+",
        description: "Experience the best of Hyderabadi cuisine with live music performances, food stalls from top restaurants, and celebrity chef demonstrations.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
        price: "₹300 entry"
    },
    {
        id: 5,
        title: "Bathukamma Festival",
        date: "October 2-10, 2025",
        time: "Evening",
        location: "Hussain Sagar Lake & Various Locations",
        category: "Cultural",
        attendees: "50,000+",
        description: "Telangana's floral festival where women create beautiful flower stacks and perform traditional dances around them.",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80",
        price: "Free"
    },
    {
        id: 6,
        title: "Hyderabad International Film Festival",
        date: "November 20-27, 2025",
        time: "Various Showtimes",
        location: "Multiple Venues - Ramoji Film City",
        category: "Film",
        attendees: "8000+",
        description: "Week-long celebration of cinema featuring international and Indian films, masterclasses, and interactions with filmmakers.",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
        price: "₹200-1000"
    },
    {
        id: 7,
        title: "Numaish Exhibition",
        date: "January 1 - February 15, 2025",
        time: "3:00 PM - 11:00 PM",
        location: "Exhibition Grounds, Nampally",
        category: "Shopping",
        attendees: "3 Million+",
        description: "India's largest exhibition with over 2500 stalls offering handicrafts, textiles, jewelry, electronics, and street food.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
        price: "₹20 entry"
    },
    {
        id: 8,
        title: "Golconda Music & Dance Festival",
        date: "December 15-20, 2025",
        time: "7:00 PM - 10:00 PM",
        location: "Golconda Fort",
        category: "Performing Arts",
        attendees: "2000+",
        description: "Classical music and dance performances against the majestic backdrop of the illuminated Golconda Fort.",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
        price: "₹500-2000"
    },
    {
        id: 9,
        title: "Hyderabad Marathon",
        date: "August 25, 2025",
        time: "5:00 AM Start",
        location: "Gachibowli Stadium",
        category: "Sports",
        attendees: "15,000+",
        description: "Annual marathon event with 5K, 10K, half marathon, and full marathon categories through the city's scenic routes.",
        image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&q=80",
        price: "₹500-1500"
    }
];

export default function Events() {
    return (
        <div className="min-h-screen">
            <Header />
            <main className="pb-dock">
                {/* Hero Section */}
                <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=80"
                            alt="Events in Hyderabad"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/70 via-brand-dark/50 to-background" />
                    </div>
                    <div className="relative z-10 section-container text-center">
                        <motion.h1
                            className="text-h1 font-display font-bold text-primary-foreground mb-4"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            Events in Hyderabad
                        </motion.h1>
                        <motion.p
                            className="text-xl text-primary-foreground/90 max-w-2xl mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Discover festivals, cultural celebrations, and exciting happenings in the Pearl City
                        </motion.p>
                    </div>
                </section>

                {/* Events Grid */}
                <section className="section-container py-16 lg:py-20">
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {events.map((event, index) => (
                            <motion.article
                                key={event.id}
                                className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-card-hover transition-all duration-300"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                {/* Event Image */}
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                                        {event.category}
                                    </div>
                                </div>

                                {/* Event Content */}
                                <div className="p-6">
                                    <h3 className="text-xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                                        {event.title}
                                    </h3>

                                    <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-primary" />
                                            <span>{event.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-primary" />
                                            <span>{event.time}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-primary" />
                                            <span>{event.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users className="w-4 h-4 text-primary" />
                                            <span>{event.attendees} Expected</span>
                                        </div>
                                    </div>

                                    <p className="text-sm text-foreground/70 mb-4 line-clamp-3">
                                        {event.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-border">
                                        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                                            <Tag className="w-4 h-4" />
                                            {event.price}
                                        </div>
                                        <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                                            Learn More →
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
