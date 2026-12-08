"use client";

import { useEffect, useState } from "react";
import { fetchPortfolioRepos, GITHUB_USER, type Repo } from "@/lib/github";
import { SITE } from "@/lib/site";

// UTC, so the HTML from the build and the browser agree on the month
const updated = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export default function Repos({ initial }: { initial: Repo[] | null }) {
  const [repos, setRepos] = useState(initial);

  // The list baked in at build time can be days old: refresh it from GitHub on every visit.
  useEffect(() => {
    let cancelled = false;
    fetchPortfolioRepos()
      .then((fresh) => {
        if (!cancelled) setRepos(fresh);
      })
      .catch(() => {
        // offline or rate-limited: keep the build-time list
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="code" className="gutter scroll-mt-8 pb-24">
      <div className="flex items-baseline justify-between gap-6 text-[15px]">
        <h2 className="text-[color:var(--muted)]">Code</h2>
        <a className="link" href={SITE.github} target="_blank" rel="noopener noreferrer">
          github.com/{GITHUB_USER}
        </a>
      </div>
      {repos?.length ? (
        <ul className="mt-4 border-t border-[color:var(--line)]">
          {repos.map((repo) => (
            <li
              key={repo.name}
              className="relative grid gap-x-8 gap-y-1 border-b border-[color:var(--line)] py-4 text-[15px] transition-colors duration-150 hover:bg-[color:var(--hover)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_10rem]"
            >
              {/* the name's ::after stretches over the row, so the whole row opens the repo */}
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mono break-all text-[14px] after:absolute after:inset-0 after:content-['']"
              >
                {repo.name}
              </a>
              <span className="text-[color:var(--muted)]">{repo.description}</span>
              <span className="mono flex flex-wrap gap-x-3 text-[12px] leading-[1.9] text-[color:var(--muted)]">
                {repo.language && <span>{repo.language}</span>}
                <span>{updated(repo.pushedAt)}</span>
                {repo.homepage && (
                  <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="link relative z-10 text-[color:var(--ink)]">
                    Live
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 border-t border-[color:var(--line)] pt-4 text-[15px] text-[color:var(--muted)]">
          Code, experiments and side projects live on my GitHub.
        </p>
      )}
    </section>
  );
}
