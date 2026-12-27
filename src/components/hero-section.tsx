"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { GithubIcon, ArrowRightIcon, ChevronDownIcon, Code2Icon, PaletteIcon, LightbulbIcon, RocketIcon, GlobeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import snapshot from "@/data/github-snapshot.json";

const GITHUB_URL = "https://github.com/anurag008w";
const AVATAR_URL = "https://avatars.githubusercontent.com/u/202967512?v=4";
const STUDIO_URL = "https://anurag008w.github.io/likhawat-studio/";

const roles = ["App Builder", "AI-Assisted Developer", "Student", "Open Source Tinkerer"];
const roleColors = ["from-pink-500 to-rose-500", "from-violet-500 to-purple-500", "from-emerald-500 to-teal-500", "from-amber-500 to-orange-500"];

const highlights = [
  { icon: Code2Icon, title: "Built With AI", desc: "Idea, features and UI are mine; the code comes from models" },
  { icon: PaletteIcon, title: "UI First", desc: "How it looks and feels gets decided before it gets built" },
  { icon: LightbulbIcon, title: "Real Problems", desc: "Every project started as something I needed myself" },
  { icon: RocketIcon, title: "Shipped Public", desc: "Finished and pushed to GitHub, not left sitting in a folder" },
];

// These numbers are baked in at build time from the GitHub API (see
// .github/workflows/deploy.yml, which refreshes src/data/github-snapshot.json
// before every build, including the nightly rebuild). Nothing is fetched in the
// browser, so a rate-limited or blocked API can never leave a tile empty.
const statCards = [
  { value: snapshot.repos.toLocaleString("en-IN"), label: "Public Repositories", color: "text-blue-400" },
  { value: snapshot.projects.toLocaleString("en-IN"), label: "Projects Built", color: "text-emerald-400" },
  { value: snapshot.commitsLastYear.toLocaleString("en-IN"), label: "Commits (Last Year)", color: "text-yellow-400" },
  { value: snapshot.followers.toLocaleString("en-IN"), label: "Followers", color: "text-violet-400" },
];

export const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentRole((r) => (r + 1) % roles.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-zinc-950">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />
        
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
        
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px h-px bg-white/30 rounded-full"
              initial={{ x: Math.random() * 100 + "%", y: Math.random() * 100 + "%", opacity: 0 }}
              animate={{ 
                opacity: [0, 0.5, 0],
                y: `${Math.random() * 100}%`,
                scale: [1, 2, 1]
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="relative z-10 container mx-auto flex flex-1 flex-col justify-center px-6 py-14 lg:py-20">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm">
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="relative flex h-2.5 w-2.5"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </motion.span>
              <span className="text-sm font-medium text-secondary">Building in public</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-6"
          >
            <div className="relative w-24 h-24 md:w-36 md:h-36">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-accent to-violet-500 animate-spin" style={{ animationDuration: "8s" }} />
              <div className="absolute inset-[4px] md:inset-[6px] rounded-full bg-zinc-950" />
              <div className="absolute inset-[10px] md:inset-[14px] rounded-full overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={AVATAR_URL}
                  alt="Anurag Wankhede"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
          >
            <span className="text-foreground">Anurag</span>
            <span className="gradient-text"> Wankhede</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-6 h-10 flex items-center justify-center"
          >
            <div className="flex items-center gap-3 text-lg md:text-2xl">
              <span className="text-secondary">I'm a</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                  transition={{ duration: 0.5 }}
                  className={`font-bold bg-gradient-to-r ${roleColors[currentRole]} bg-clip-text text-transparent`}
                >
                  {roles[currentRole]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed"
          >
            I build apps by directing AI. The idea, the features and the interface are mine,
            the code comes from models. Mostly study tools and small experiments, and all of
            it is public here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-10"
          >
            <Button size="lg" className="h-12 md:h-14 px-6 md:px-8 rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-lg shadow-primary/25 group">
              <a href="#projects" className="flex items-center gap-2">
                <span className="font-semibold">View Projects</span>
                <ArrowRightIcon size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-12 md:h-14 px-6 md:px-8 rounded-xl border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <GithubIcon size={18} />
                <span className="font-semibold">GitHub</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-12 md:h-14 px-6 md:px-8 rounded-xl border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10">
              <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <GlobeIcon size={18} />
                <span className="font-semibold">Wallpaper Studio</span>
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-3xl mb-6 md:mb-10"
          >
            {statCards.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <Card className="rounded-2xl p-4 md:p-5 text-center bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300">
                  <div className={`text-xl md:text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-3xl"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <Card className="rounded-2xl p-3 md:p-4 text-center bg-white/5 backdrop-blur-sm border-white/10 hover:border-primary/30 transition-all duration-300 group">
                  <item.icon className="w-5 h-5 md:w-6 md:h-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-xs md:text-sm font-semibold mb-1">{item.title}</div>
                  <div className="text-[11px] md:text-xs text-muted-foreground">{item.desc}</div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="relative z-10 flex flex-col items-center gap-2 pb-6"
      >
        <span className="text-xs text-muted-foreground">Scroll Down</span>
        <ChevronDownIcon size={20} className="text-secondary animate-bounce" />
      </motion.div>
    </section>
  );
};
