import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Building2, Users, TrendingUp, MapPin, Briefcase, Award, Rocket, Target } from "lucide-react";
import { ThreeDImageRing } from "@/components/ui/draggable-3d-image-ring";


import hitecCityRealImg from "@/assets/hitec-city-real.jpg";
import cyberTowersImg from "@/assets/cyber-towers.png";
import itParkEveningImg from "@/assets/it-park-evening.jpg";
import techCampusNightImg from "@/assets/tech-campus-night.png";
import waverockSezImg from "@/assets/waverock-sez.jpg";
import techBuildingImg from "@/assets/tech-building.png";
import officeWorkspace1Img from "@/assets/office-workspace-1.jpg";
import officeWorkspace2Img from "@/assets/office-workspace-2.png";

const techHubs = [
    {
        id: 1,
        name: "HITEC City",
        description: "Hyderabad's premier IT hub featuring sprawling campuses and tech parks like Raheja Mindspace and Waverock SEZ, offering state-of-the-art facilities.",
        area: "12.5 km radius",
        features: "Tech Parks, Corporate Campuses",
        image: cyberTowersImg
    },
    {
        id: 2,
        name: "Financial District",
        description: "Hub for major financial institutions and IT/ITeS companies, featuring large corporate offices for companies like Microsoft and Amazon.",
        area: "Nanakramguda, 15.8 km",
        features: "Corporate Offices, Financial Centers",
        image: hitecCityRealImg
    },
    {
        id: 3,
        name: "Gachibowli & Madhapur",
        description: "Fast-growing tech corridor with major IT parks, startups, and innovation centers, forming the backbone of Cyberabad.",
        area: "Extended IT Corridor",
        features: "Startups, Innovation Hubs",
        image: waverockSezImg
    }
];

const majorCompanies = [
    {
        name: "Microsoft",
        sector: "Software & Cloud",
        highlight: "One of Microsoft's largest R&D campuses outside the US"
    },
    {
        name: "Amazon",
        sector: "E-commerce & Cloud",
        highlight: "Largest campus building globally (opened 2019)"
    },
    {
        name: "Google",
        sector: "Technology",
        highlight: "Major development center in Financial District"
    },
    {
        name: "Apple",
        sector: "Technology",
        highlight: "Largest development center outside US headquarters"
    },
    {
        name: "TCS",
        sector: "IT Services",
        highlight: "Major operations and delivery centers"
    },
    {
        name: "Infosys",
        sector: "IT Services",
        highlight: "Significant presence with multiple campuses"
    },
    {
        name: "Wipro",
        sector: "IT Services",
        highlight: "Large-scale development and service centers"
    },
    {
        name: "Tech Mahindra",
        sector: "IT Services",
        highlight: "Major IT services and consulting operations"
    },
    {
        name: "Deloitte",
        sector: "Consulting",
        highlight: "Extensive consulting and technology services"
    },
    {
        name: "Cognizant",
        sector: "IT Services",
        highlight: "Large delivery and development centers"
    },
    {
        name: "IBM",
        sector: "Technology",
        highlight: "Research and development operations"
    },
    {
        name: "Oracle",
        sector: "Enterprise Software",
        highlight: "Development and support centers"
    }
];

const stats = [
    {
        icon: TrendingUp,
        value: "₹2.68L Cr",
        label: "IT Exports FY 23-24",
        description: "Total state IT/ITeS exports"
    },
    {
        icon: Building2,
        value: "₹1.43L Cr",
        label: "STPI Exports FY 24-25",
        description: "Software exports from STPI units"
    },
    {
        icon: Users,
        value: "9.46 Lakh+",
        label: "IT Professionals",
        description: "Employed in IT/ITeS sector"
    },
    {
        icon: Award,
        value: "#2",
        label: "IT Hub in India",
        description: "Known as 'Cyberabad'"
    }
];

const innovations = [
    {
        icon: Rocket,
        title: "T-Hub",
        description: "One of India's premier innovation and startup catalysts, playing a vital role in nurturing the entrepreneurial ecosystem."
    },
    {
        icon: Target,
        title: "RICH Initiative",
        description: "Research & Innovation Circle of Hyderabad focuses on diagnostics, agri-nutri, and drone technologies, fostering academia-industry collaboration."
    },
    {
        icon: Building2,
        title: "Centers of Excellence",
        description: "STPI-Hyderabad's CoEs including IMAGE (Gaming, Animation, VFX, AI) and Kalpataru (Industry 4.0), nurturing numerous startups."
    }
];

export default function ITHub() {
    return (
        <div className="min-h-screen">
            <Header />
            <main className="pb-dock">
                {/* Hero Section */}
                <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&q=80"
                            alt="IT Hub Hyderabad"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/60 to-background" />
                    </div>
                    <div className="relative z-10 section-container text-center">
                        <motion.h1
                            className="text-h1 font-display font-bold text-primary-foreground mb-4"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            Cyberabad: India's IT Powerhouse
                        </motion.h1>
                        <motion.p
                            className="text-xl text-primary-foreground/90 max-w-3xl mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Hyderabad has firmly established itself as one of India's premier IT hubs, consistently outperforming national growth averages
                        </motion.p>
                    </div>
                </section>

                {/* 3D Image Ring Section */}
                <section className="w-full min-h-[80vh] flex items-center justify-center bg-background">
                    <ThreeDImageRing
                        images={[
                            hitecCityRealImg,
                            cyberTowersImg,
                            itParkEveningImg,
                            techCampusNightImg,
                            waverockSezImg,
                            techBuildingImg,
                            officeWorkspace1Img,
                            officeWorkspace2Img,
                        ]}
                        width={400}
                        perspective={2500}
                        imageDistance={600}
                        initialRotation={180}
                        animationDuration={1.8}
                        staggerDelay={0.12}
                        hoverOpacity={0.4}
                        draggable={true}
                        mobileBreakpoint={768}
                        mobileScaleFactor={0.7}
                        inertiaPower={0.9}
                        inertiaTimeConstant={350}
                        inertiaVelocityMultiplier={25}
                        containerClassName="min-h-[80vh]"
                    />
                </section>

                {/* Stats Section */}
                <section className="section-container py-16 lg:py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-h2 font-display font-bold mb-4">Key Statistics & Growth</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            FY 2024-25: Demonstrating robust growth and significant economic contribution
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                                    <stat.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-3xl lg:text-4xl font-display font-bold text-primary mb-2">
                                    {stat.value}
                                </h3>
                                <p className="text-lg font-semibold mb-1">{stat.label}</p>
                                <p className="text-sm text-muted-foreground">{stat.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Tech Hubs Section */}
                <section className="section-container py-16 lg:py-20 bg-muted/30">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-h2 font-display font-bold mb-4">Major IT Hubs & Infrastructure</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Well-developed areas with state-of-the-art facilities and tech parks
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {techHubs.map((hub, index) => (
                            <motion.div
                                key={hub.id}
                                className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-card-hover transition-all duration-300"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={hub.image}
                                        alt={hub.name}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-primary mb-3">
                                        <MapPin className="w-5 h-5" />
                                        <h3 className="text-xl font-display font-bold">{hub.name}</h3>
                                    </div>
                                    <p className="text-muted-foreground mb-4">{hub.description}</p>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Building2 className="w-4 h-4 text-primary" />
                                            <span>{hub.area}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Award className="w-4 h-4 text-primary" />
                                            <span>{hub.features}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>



                {/* Innovation & Startups Section */}
                <section className="section-container py-16 lg:py-20 bg-muted/30">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-h2 font-display font-bold mb-4">Fostering Innovation & Startups</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            A thriving ecosystem supporting new ventures and emerging technologies
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 mb-12">
                        {innovations.map((item, index) => (
                            <motion.div
                                key={index}
                                className="bg-card p-8 rounded-xl text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                                    <item.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                                <p className="text-muted-foreground">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="bg-card p-8 rounded-xl"
                    >
                        <h3 className="text-2xl font-display font-bold mb-4 text-center">Focus Areas & Emerging Technologies</h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-center">
                            {["Cloud Computing", "Artificial Intelligence", "Cybersecurity", "Semiconductor Design", "Data Sciences", "Industry 4.0"].map((tech, i) => (
                                <div key={i} className="px-4 py-3 bg-primary/5 rounded-lg border border-primary/20">
                                    <span className="font-medium text-primary">{tech}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* Future Outlook Section */}
                <section className="section-container py-16 lg:py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-h2 font-display font-bold mb-8 text-center">Future Outlook</h2>
                        <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8 lg:p-12 rounded-2xl border border-primary/10">
                            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                                The outlook for Hyderabad's IT sector is highly positive, driven by supportive government policies including <strong className="text-primary">100% FDI allowance under the automatic route</strong> for software development and significant investments in data center infrastructure.
                            </p>
                            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                                With <strong className="text-primary">growth rates substantially higher than the national average</strong>, Hyderabad continues to attract multinational corporations and foster a vibrant startup ecosystem.
                            </p>
                            <p className="text-lg text-foreground/80 leading-relaxed">
                                The city is poised for continued expansion, cementing its status as a <strong className="text-primary">global tech destination</strong> and maintaining its position as India's second-largest IT hub.
                            </p>
                        </div>
                    </motion.div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
