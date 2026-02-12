import { motion } from "framer-motion";
import { Linkedin, Crown } from "lucide-react";
import wyattPhoto from "@/assets/wyatt-photo.jpeg";
import apolloPhoto from "@/assets/apollo-photo.jpeg";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const team = [
  {
    name: "Wyatt Gierer",
    photo: wyattPhoto,
    role: "CEO",
    bio: "Detail-oriented senior at John Jay Cross River High School, passionate about helping businesses elevate their online presence. Designs clean, modern websites using strategic design and proven psychological principles to attract and convert customers. Grew a social media account from 0 to 19K followers in 2 years.",
    linkedin: "https://www.linkedin.com/in/wyattjgierer",
  },
  {
    name: "Apollo Alvarez",
    photo: apolloPhoto,
    role: undefined,
    bio: "A motivated and hardworking senior at Walter Panas High School. Brings experience in customer service, strong communication skills, and a growing passion for motor mechanics. Seeking opportunities to further develop technical abilities while contributing positively to a team-oriented workplace.",
    linkedin: undefined,
  },
];

const TeamSection = () => {
  return (
    <section id="team" className="py-32 relative">
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-primary/[0.04] blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-20"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-[0.2em] mb-4 block">
            Our Team
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Meet the <span className="gradient-text">team</span>
          </h2>
          <p className="text-muted-foreground text-lg font-light">
            The people behind your next great website.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 gap-8 w-full"
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <motion.div
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
                  className="relative"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full aspect-[3/4] object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent rounded-2xl" />
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-primary/0 group-hover:border-primary/30 transition-all duration-500"
                    whileHover={{ boxShadow: "0 0 40px hsl(160 84% 39% / 0.2)" }}
                  />
                </motion.div>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <h3 className="font-display text-2xl font-extrabold tracking-tight flex items-center gap-2">
                  {member.name}
                  {member.role === "CEO" && (
                    <Crown className="w-5 h-5 text-primary" />
                  )}
                </h3>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed font-light">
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
