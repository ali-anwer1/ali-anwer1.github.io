import { portfolioConfig } from "../config/portfolioConfig";
import { ArrowUpRightIcon, MoonIcon, SunIcon } from "./Icons";

export function Navbar({ theme, onToggleTheme }) {
  const { profile } = portfolioConfig;
  const isDark = theme === "dark";
  const nextLabel = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container navbar-inner">
          <a href="#top" className="nav-brand">
            {profile.brandPrompt}
          </a>

          <div className="nav-controls">
            <nav aria-label="Primary">
              <ul className="nav-links" role="list">
                <li>
                  <a href="#projects" className="nav-link">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#stack" className="nav-link">
                    Stack
                  </a>
                </li>
                <li>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="nav-link"
                  >
                    GitHub
                    <ArrowUpRightIcon size={14} />
                  </a>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={nextLabel}
              aria-pressed={isDark}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
