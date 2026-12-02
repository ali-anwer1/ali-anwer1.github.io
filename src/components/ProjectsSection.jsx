import { portfolioConfig } from "../config/portfolioConfig";
import { useGitHubRepos } from "../hooks/useGitHubRepos";
import { ArrowUpRightIcon } from "./Icons";
import { ProjectCard } from "./ProjectCard";
import { ProjectCardSkeleton } from "./ProjectCardSkeleton";

const STATUS_LABEL = {
  loading: "Syncing with GitHub…",
  live: "Synced with GitHub",
  fallback: "Cached snapshot",
};

export function ProjectsSection() {
  const { repos, isLoading, source } = useGitHubRepos();
  const { profile, projects } = portfolioConfig;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-title-group">
            <span className="section-index">01 /</span>
            <h2 className="section-heading">Projects</h2>
          </div>

          <span className={`status-badge status-badge--${source}`}>
            <span className="status-dot" aria-hidden="true" />
            {STATUS_LABEL[source]}
          </span>
        </div>

        <ul className="projects-grid" role="list">
          {isLoading
            ? Array.from({ length: projects.maxDisplayed }, (_, index) => (
                <ProjectCardSkeleton key={index} />
              ))
            : repos.map((repo) => <ProjectCard key={repo.name} repo={repo} />)}
        </ul>

        <a
          href={`${profile.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noreferrer noopener"
          className="section-footer-link"
        >
          View all repositories on GitHub
          <ArrowUpRightIcon size={14} />
        </a>
      </div>
    </section>
  );
}
