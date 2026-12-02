import { portfolioConfig } from "../config/portfolioConfig";

export function StackSection() {
  const { stack } = portfolioConfig;

  return (
    <section id="stack" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-title-group">
            <span className="section-index">02 /</span>
            <h2 className="section-heading">Languages &amp; Stack</h2>
          </div>
        </div>

        <ul className="stack-grid" role="list">
          {stack.map((item) => (
            <li
              key={item.name}
              className={`stack-card${item.isPrimary ? " stack-card--primary" : ""}`}
            >
              <div className="stack-card-header">
                <span className="stack-name-wrap">
                  <span
                    className="lang-dot"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <h3 className="stack-name">{item.name}</h3>
                </span>

                <span
                  className={`stack-level${
                    item.isPrimary ? " stack-level--primary" : ""
                  }`}
                >
                  {item.level}
                </span>
              </div>

              <p className="stack-note">{item.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
