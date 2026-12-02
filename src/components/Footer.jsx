import { portfolioConfig } from "../config/portfolioConfig";
import { ArrowUpRightIcon } from "./Icons";

export function Footer() {
  const { profile, contact = {} } = portfolioConfig;
  const currentYear = new Date().getFullYear();
  const hasContactLinks = Boolean(
    contact.email || contact.linkedin || contact.resumeUrl
  );

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {currentYear} {profile.name}
        </p>

        {hasContactLinks ? (
          <div className="footer-links">
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="footer-link">
                Email
              </a>
            ) : null}

            {contact.linkedin ? (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="footer-link"
              >
                LinkedIn
                <ArrowUpRightIcon size={14} />
              </a>
            ) : null}

            {contact.resumeUrl ? (
              <a
                href={contact.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="footer-link"
              >
                Resume
                <ArrowUpRightIcon size={14} />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </footer>
  );
}
