import { ExternalLinkIcon, GitHubIcon, StarIcon } from "./Icons";

export function ProjectCard({ repo }) {
  return (
    <li className="project-card">
      <div>
        <div className="project-card-top">
          <h3 className="project-title">{repo.displayTitle}</h3>
          <div className="project-links">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer noopener"
              className="icon-link"
            >
              <GitHubIcon size={16} />
              <span className="visually-hidden">
                View {repo.displayTitle} on GitHub
              </span>
            </a>

            {repo.liveUrl ? (
              <a
                href={repo.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="icon-link"
              >
                <ExternalLinkIcon size={15} />
                <span className="visually-hidden">
                  Open live demo for {repo.displayTitle}
                </span>
              </a>
            ) : null}
          </div>
        </div>

        <p className="project-description">{repo.displayDescription}</p>
      </div>

      <div className="project-meta">
        {repo.displayLanguage ? (
          <span className="meta-item">
            <span
              className="lang-dot"
              style={{ backgroundColor: repo.languageColor }}
              aria-hidden="true"
            />
            {repo.displayLanguage}
          </span>
        ) : null}

        {repo.stargazers_count > 0 ? (
          <span className="meta-item">
            <StarIcon size={13} />
            {repo.stargazers_count}
          </span>
        ) : null}

        {repo.formattedDate ? (
          <span className="meta-item">Updated {repo.formattedDate}</span>
        ) : null}
      </div>
    </li>
  );
}
