import HomePage from "@/components/site/HomePage";
import { fetchPortfolioRepos, type Repo } from "@/lib/github";

// Fetched once at build time so the rows are in the HTML; Repos refreshes them live.
async function buildTimeRepos(): Promise<Repo[] | null> {
  // Optional: a read-only token lifts GitHub's limit from 60 to 5,000 calls an hour.
  const token = process.env.GITHUB_TOKEN;
  try {
    return await fetchPortfolioRepos({
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    });
  } catch (err) {
    // A GitHub hiccup must not fail the deploy: the browser fetch fills the section in.
    console.warn("Code section: repos unavailable at build time,", err);
    return null;
  }
}

export default async function Home() {
  return <HomePage home repos={await buildTimeRepos()} />;
}
