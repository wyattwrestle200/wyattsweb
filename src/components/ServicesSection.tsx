import { motion } from "framer-motion";
import { Globe, RefreshCw, Instagram, Video, MapPin, Sparkles, MessageSquareText, Star, ArrowUpRight } from "lucide-react";
import InteractiveCard from "./InteractiveCard";

const services = [
  { icon: Globe, title: "New Websites", description: "No website yet? I design and build a clean, fast site that tells customers who you are and how to reach you.", num: "01" },
  { icon: RefreshCw, title: "Website Redesigns", description: "Outdated or hard to use on a phone? I rebuild it so it looks current and turns visitors into calls and bookings.", num: "02" },
  { icon: Instagram, title: "Social Media Management", description: "I run your Instagram, Facebook and TikTok: planning, posting, captions and replying, so your page stays active.", num: "03" },
  { icon: Video, title: "Short-Form Video", description: "Reels and TikToks shot and edited for your business, using what I learned growing my own TikTok.", num: "04" },
  { icon: MapPin, title: "Local Search", description: "Google Business Profile and on-site SEO so people nearby find you when they search.", num: "05" },
  { icon: Sparkles, title: "AI Tools Setup", description: "Simple AI tools for everyday tasks like answering common questions, drafting emails and booking.", num: "06" },
  { icon: MessageSquareText, title: "Missed-Call Text-Back", description: "Can't always pick up? When you miss a call, the caller gets a text from you within a minute with a way to book, so they don't call the next business.", num: "07" },
  { icon: Star, title: "Google Review Help", description: "I make it easy for happy customers to leave a Google review, and I write a reply to every review so you look great when people search.", num: "08" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="editorial-line" />
              <span className="text-primary text-xs font-medium uppercase tracking-[0.3em]">What I Do</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tighter">
              Websites and social media
              <br />
              <span className="gradient-text">that bring in customers.</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-base max-w-sm">
            Everything a local business needs to look good online, from one person you can actually reach.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border/20 rounded-lg overflow-hidden"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants} className="group">
              <InteractiveCard>
                <motion.div
                  className="h-full p-8 bg-card/60 hover:bg-card transition-all duration-500 relative overflow-hidden"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex items-start justify-between mb-6">
                    <motion.div
                      className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <service.icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <span className="font-display text-3xl font-black text-border/60 group-hover:text-primary/15 transition-colors duration-300 mono-text">
                      {service.num}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold mb-2 tracking-tight group-hover:text-foreground transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors duration-300" />
                </motion.div>
              </InteractiveCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
