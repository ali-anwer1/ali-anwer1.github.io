export function ProjectCardSkeleton() {
  return (
    <li className="project-card skeleton-card" aria-hidden="true">
      <div>
        <div className="skeleton-bar skeleton-title" />
        <div className="skeleton-bar skeleton-line" />
        <div className="skeleton-bar skeleton-line skeleton-line--short" />
      </div>
      <div className="project-meta">
        <div className="skeleton-bar skeleton-meta" />
      </div>
    </li>
  );
}
