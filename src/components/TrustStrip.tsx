import { motion } from "framer-motion";
import { Building2, Users, Rocket } from "lucide-react";

const trustItems = [
  {
    icon: Building2,
    text: "Built for local businesses",
  },
  {
    icon: Users,
    text: "19k+ social reach",
  },
  {
    icon: Rocket,
    text: "2–4 week launches",
  },
];

const TrustStrip = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-primary text-primary-foreground py-4 md:py-5"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {trustItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm md:text-base font-medium"
            >
              <item.icon className="w-4 h-4 md:w-5 md:h-5 text-accent" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default TrustStrip;
