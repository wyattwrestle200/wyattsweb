import { motion } from "framer-motion";
import { Linkedin, Crown } from "lucide-react";
import wyattPhoto from "@/assets/wyatt-photo.jpeg";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const team = [
  {
    name: "Wyatt Gierer",
    photo: wyattPhoto,
    role: "Founder",
    bio: "College freshman from North Salem, NY who builds websites and runs social media for local businesses. Grew a TikTok account to 16K followers and 800K+ likes, filming and editing every video himself in CapCut. Manages the Instagram for Open Stable Foundation, and ran a 200-person consumer survey on marketing trends as an intern at a beverage startup.",
    linkedin: "https://www.linkedin.com/in/wyattjgierer",
  },
];

const TeamSection = () => {
  return (
    <section id="team" className="py-28 relative">
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] rounded-full bg-primary/[0.03] blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="editorial-line" />
            <span className="text-primary text-xs font-medium uppercase tracking-[0.3em]">Who You'll Work With</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-4 tracking-tighter">
            Meet <span className="gradient-text">Wyatt</span>
          </h2>
          <p className="text-muted-foreground text-base">
            You work directly with me, from the first call to launch day.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="w-full max-w-sm"
        >
          {team.map((member) => (
            <motion.div key={member.name} variants={itemVariants} className="group relative">
              <div className="relative overflow-hidden rounded-lg mb-5">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/8 via-accent/4 to-transparent rounded-xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
                  className="relative"
                >
                  <img src={member.photo} alt={member.name} className="w-full aspect-[3/4] object-cover rounded-lg" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent rounded-lg" />
                  <motion.div
                    className="absolute inset-0 rounded-lg border border-primary/0 group-hover:border-primary/20 transition-all duration-500"
                  />
                </motion.div>
              </div>

              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-display text-xl font-bold tracking-tight flex items-center gap-2">
                  {member.name}
                  {member.role === "Founder" && <Crown className="w-4 h-4 text-primary" />}
                </h3>
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
