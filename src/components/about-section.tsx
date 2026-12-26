"use client";

import { motion } from "framer-motion";
import { StarIcon, GitCommitIcon, FolderGit2Icon, ActivityIcon, TrendingUpIcon, UsersIcon, UserPlusIcon, LayersIcon } from "lucide-react";
import { useEffect, useState } from "react";

const GITHUB_USER = "anurag008w";

interface GithubNumbers {
  stars: number;
  commits: number;
  repos: number;
  projects: number;
  followers: number;
  following: number;
}

export const AboutSection = () => {
  const [numbers, setNumbers] = useState<GithubNumbers | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadNumbers = async () => {
      try {
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
        const dateQuery = oneYearAgo.toISOString().split("T")[0];

        const [userRes, reposRes, commitsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}`, {
            headers: { Accept: "application/vnd.github.v3+json" },
          }),
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`, {
            headers: { Accept: "application/vnd.github.v3+json" },
          }),
          fetch(
            `https://api.github.com/search/commits?q=author:${GITHUB_USER}+author-date:>=${dateQuery}&per_page=1`,
            { headers: { Accept: "application/vnd.github.cloak-preview+json" } }
          ),
        ]);

        const user = userRes.ok ? await userRes.json() : null;
        const repos = reposRes.ok ? await reposRes.json() : [];
        const commits = commitsRes.ok ? await commitsRes.json() : null;
        if (cancelled) return;

        const list = Array.isArray(repos) ? repos : [];
        setNumbers({
          stars: list.reduce(
            (sum: number, repo: { stargazers_count: number }) => sum + (repo.stargazers_count || 0),
            0
          ),
          commits: commits && typeof commits.total_count === "number" ? commits.total_count : 0,
          repos: user && typeof user.public_repos === "number" ? user.public_repos : list.length,
          projects: list.filter((repo: { fork: boolean }) => !repo.fork).length,
          followers: user && typeof user.followers === "number" ? user.followers : 0,
          following: user && typeof user.following === "number" ? user.following : 0,
        });
      } catch {
        // Leave the tiles showing dots rather than a made-up number.
      }
    };

    loadNumbers();
    return () => {
      cancelled = true;
    };
  }, []);

  const show = (value: number | undefined): string =>
    typeof value === "number" ? value.toLocaleString("en-IN") : "…";

  const stats = [
    { icon: FolderGit2Icon, label: "Public Repositories", value: show(numbers?.repos), color: "text-blue-400", bg: "bg-blue-400/10" },
    { icon: LayersIcon, label: "Projects Built", value: show(numbers?.projects), color: "text-cyan-400", bg: "bg-cyan-400/10" },
    { icon: GitCommitIcon, label: "Commits (Last Year)", value: show(numbers?.commits), color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { icon: StarIcon, label: "Stars Earned", value: show(numbers?.stars), color: "text-yellow-400", bg: "bg-yellow-400/10" },
    { icon: UsersIcon, label: "Followers", value: show(numbers?.followers), color: "text-violet-400", bg: "bg-violet-400/10" },
    { icon: UserPlusIcon, label: "Following", value: show(numbers?.following), color: "text-rose-400", bg: "bg-rose-400/10" },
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
          <span>All numbers above are read live from the GitHub API for @{GITHUB_USER}.</span>
        </motion.div>
      </div>
    </section>
  );
};
