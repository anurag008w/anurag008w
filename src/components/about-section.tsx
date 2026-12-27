"use client";

import { motion } from "framer-motion";
import { StarIcon, GitCommitIcon, FolderGit2Icon, ActivityIcon, TrendingUpIcon, UsersIcon, UserPlusIcon, LayersIcon } from "lucide-react";
import snapshot from "@/data/github-snapshot.json";

const GITHUB_USER = snapshot.user;

// Baked in at build time from the GitHub API (refreshed by the deploy workflow
// before every build, including the nightly rebuild). No client-side fetch, so
// a blocked or rate-limited API can never leave a tile blank on a phone.
const show = (value: number): string => value.toLocaleString("en-IN");

export const AboutSection = () => {
  const stats = [
    { icon: FolderGit2Icon, label: "Public Repositories", value: show(snapshot.repos), color: "text-blue-400", bg: "bg-blue-400/10" },
    { icon: LayersIcon, label: "Projects Built", value: show(snapshot.projects), color: "text-cyan-400", bg: "bg-cyan-400/10" },
    { icon: GitCommitIcon, label: "Commits (Last Year)", value: show(snapshot.commitsLastYear), color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { icon: StarIcon, label: "Stars Earned", value: show(snapshot.stars), color: "text-yellow-400", bg: "bg-yellow-400/10" },
    { icon: UsersIcon, label: "Followers", value: show(snapshot.followers), color: "text-violet-400", bg: "bg-violet-400/10" },
    { icon: UserPlusIcon, label: "Following", value: show(snapshot.following), color: "text-rose-400", bg: "bg-rose-400/10" },
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
          >
            <TrendingUpIcon size={16} />
            <span>About Me</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Who Am I
          </h2>
          <p className="text-lg text-secondary max-w-3xl mx-auto leading-relaxed">
            I'm <span className="text-primary font-semibold">Anurag Wankhede</span>, a Class 12 student
            from Maharashtra who builds apps by directing AI. The idea, the features and the interface
            are mine, the code comes from models. I build the tools I need first: study planners, a
            wallpaper studio, small web experiments. All of it public on GitHub.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="glass-card glass-card-hover rounded-2xl p-6 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3.5 rounded-xl ${stat.bg}`}>
                  <stat.icon size={24} className={stat.color} />
                </div>
                <div className="flex-1">
                  <p className="text-3xl font-bold mb-1 tracking-tight">{stat.value}</p>
                  <p className="text-sm text-secondary">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex items-center justify-center gap-2 text-sm text-secondary"
        >
          <ActivityIcon size={16} className="text-primary" />
          <span>Numbers come from the GitHub API for @{GITHUB_USER}, baked into the page at build time and refreshed daily.</span>
        </motion.div>
      </div>
    </section>
  );
};
