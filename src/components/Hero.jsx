import { portfolioConfig } from "../config/portfolioConfig";

export function Hero() {
  const { profile } = portfolioConfig;

  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="hero-eyebrow">$ {profile.role}</p>
        <h1 id="main-content" tabIndex={-1} className="hero-title">
          {profile.name}
        </h1>
        <p className="hero-bio">{profile.bio}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}
