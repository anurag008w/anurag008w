// Refreshes src/data/github-snapshot.json from the public GitHub API before a
// build. If GitHub is unreachable or rate-limited the committed snapshot is
// kept, so the page always ships real numbers that were fetched at some point.
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "src/data/github-snapshot.json";
const previous = JSON.parse(readFileSync(PATH, "utf8"));
const user = previous.user || "anurag008w";
// Repos he asked to keep off the page. Excluded here, in the script that feeds
// the page, so a nightly refresh cannot put them back.
const EXCLUDED = new Set(["likhawat-studio"]);

const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-build" };

const get = async (url, accept) => {
  const res = await fetch(url, { headers: accept ? { ...headers, Accept: accept } : headers });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
};

const snapshot = { ...previous, generatedAt: new Date().toISOString() };

try {
  const since = new Date(Date.now() - 365 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  const [userData, reposData] = await Promise.all([
    get(`https://api.github.com/users/${user}`),
    get(`https://api.github.com/users/${user}/repos?per_page=100`),
  ]);
  const list = Array.isArray(reposData) ? reposData : [];

  snapshot.repos = userData.public_repos ?? list.length;
  snapshot.projects = list.filter((r) => !r.fork).length;
  snapshot.stars = list.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  snapshot.followers = userData.followers ?? 0;
  snapshot.following = userData.following ?? 0;

  try {
    const commits = await get(
      `https://api.github.com/search/commits?q=author:${user}+author-date:>=${since}&per_page=1`,
      "application/vnd.github.cloak-preview+json"
    );
    if (typeof commits.total_count === "number") snapshot.commitsLastYear = commits.total_count;
  } catch (error) {
    console.log("commit count kept from the previous build:", error.message);
  }

  const byName = new Map(list.map((r) => [r.name, r]));
  snapshot.reposSnapshot = previous.reposSnapshot
    .filter((entry) => !EXCLUDED.has(entry.name))
    .map((entry) => {
      const repo = byName.get(entry.name);
      if (!repo) return entry;
      return {
        name: repo.name,
        description: repo.description || "",
        language: repo.language || "",
        topics: (repo.topics || []).slice(0, 4),
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        url: repo.html_url,
      };
    });

  writeFileSync(PATH, JSON.stringify(snapshot, null, 2) + "\n");
  console.log("snapshot refreshed:", snapshot.repos, "repos,", snapshot.projects, "projects,", snapshot.commitsLastYear, "commits");
} catch (error) {
  console.log("GitHub API unavailable, building with the committed snapshot:", error.message);
}
