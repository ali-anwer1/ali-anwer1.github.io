const LANGUAGE_COLORS = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  C: "#555555",
  "C++": "#f34b7d",
  Assembly: "#6E4C13",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Rust: "#dea584",
  Go: "#00ADD8",
};

const LOWERCASE_WORDS = new Set(["and", "or", "of", "the", "in", "on", "to", "for", "a"]);
const UPPERCASE_TOKENS = new Set(["AI", "API", "CLI", "UI", "SQL", "MCU", "FPGA", "LLM", "RARS"]);

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Converts a GitHub slug (e.g., `RISC-V-Encoder-and-Decoder` or
 * `Outlook-Drafting-Automation-`) into a clean display title.
 */
export function formatRepoName(rawName) {
  if (!rawName) return "";

  const trimmed = rawName.replace(/^[-_]+|[-_]+$/g, "");
  // Preserve hyphenated architecture names like RISC-V as a single token.
  const preserved = trimmed.replace(/\bRISC-V\b/gi, "RISC\u2011V");
  const words = preserved.split(/[-_]+/).filter(Boolean);

  return words
    .map((word, index) => {
      if (word.includes("\u2011")) {
        return word.toUpperCase().replace("\u2011", "-");
      }
      const upper = word.toUpperCase();
      if (UPPERCASE_TOKENS.has(upper)) {
        return upper;
      }
      const lower = word.toLowerCase();
      if (index > 0 && LOWERCASE_WORDS.has(lower)) {
        return lower;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/**
 * Formats an ISO timestamp into `Mon YYYY` (UTC).
 */
export function formatMonthYear(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return monthYearFormatter.format(date);
}

/**
 * Returns the Linguist dot color for a given language, or a neutral fallback.
 */
export function getLanguageColor(language) {
  if (!language) return "#71717a";
  return LANGUAGE_COLORS[language] ?? "#71717a";
}

/**
 * Normalizes an optional homepage URL, returning null when blank.
 */
export function normalizeHomepage(homepage) {
  if (typeof homepage !== "string") return null;
  const trimmed = homepage.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Applies curation rules (`featuredRepos`, `hiddenRepos`, `repoOverrides`)
 * and enriches repository objects with formatted display fields.
 */
export function selectDisplayRepos(rawRepos, projectsConfig, fallbackRepos = []) {
  const {
    maxDisplayed = 3,
    featuredRepos = [],
    hiddenRepos = [],
    repoOverrides = {},
  } = projectsConfig;

  const combinedLookup = new Map();
  for (const repo of [...fallbackRepos, ...rawRepos]) {
    if (repo?.name) {
      combinedLookup.set(repo.name.toLowerCase(), repo);
    }
  }

  let selected = [];

  if (Array.isArray(featuredRepos) && featuredRepos.length > 0) {
    selected = featuredRepos
      .map((name) => combinedLookup.get(String(name).toLowerCase()))
      .filter(Boolean);
  } else {
    const hiddenSet = new Set(hiddenRepos.map((name) => name.toLowerCase()));
    selected = [...rawRepos]
      .filter(
        (repo) =>
          repo &&
          !repo.fork &&
          Number(repo.size) > 0 &&
          !hiddenSet.has(repo.name.toLowerCase())
      )
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, maxDisplayed);
  }

  return selected.map((repo) => {
    const override = repoOverrides[repo.name] ?? {};
    const language = override.language ?? repo.language ?? null;
    const liveUrl = normalizeHomepage(override.homepage ?? repo.homepage);

    return {
      ...repo,
      displayTitle: override.title ?? formatRepoName(repo.name),
      displayDescription:
        override.description ??
        repo.description ??
        "Practical utility repository on GitHub.",
      displayLanguage: language,
      languageColor: getLanguageColor(language),
      formattedDate: formatMonthYear(repo.pushed_at),
      liveUrl,
    };
  });
}
