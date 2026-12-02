import { useEffect, useState } from "react";
import { portfolioConfig } from "../config/portfolioConfig";
import { selectDisplayRepos } from "../utils/repoHelpers";

/**
 * Fetches public GitHub repositories for the configured handle, applies
 * curation/filtering rules, and falls back cleanly on offline or rate-limit errors.
 */
export function useGitHubRepos() {
  const { profile, projects, fallbackRepos } = portfolioConfig;

  const [state, setState] = useState(() => ({
    repos: [],
    isLoading: true,
    source: "loading",
  }));

  useEffect(() => {
    const controller = new AbortController();
    const endpoint = `https://api.github.com/users/${encodeURIComponent(
      profile.githubHandle
    )}/repos?sort=pushed&direction=desc&per_page=50`;

    async function loadRepos() {
      try {
        const response = await fetch(endpoint, {
          signal: controller.signal,
          headers: {
            Accept: "application/vnd.github+json",
          },
        });

        if (!response.ok) {
          throw new Error(`GitHub API responded with ${response.status}`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Unexpected GitHub API payload");
        }

        const curated = selectDisplayRepos(data, projects, fallbackRepos);
        if (curated.length === 0) {
          throw new Error("No eligible repositories returned");
        }

        setState({
          repos: curated,
          isLoading: false,
          source: "live",
        });
      } catch (error) {
        if (error.name === "AbortError") return;

        setState({
          repos: selectDisplayRepos(fallbackRepos, projects, fallbackRepos),
          isLoading: false,
          source: "fallback",
        });
      }
    }

    loadRepos();
    return () => controller.abort();
  }, [profile.githubHandle, projects, fallbackRepos]);

  return state;
}
