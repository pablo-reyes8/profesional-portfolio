import { useRef, useState, type CSSProperties } from "react";
import AmbientParticleBackground from "./AmbientParticleBackground";
import { useLanguage } from "../i18n";

interface Paper {
  id: string;
  title: string;
  /** Co-authors besides Pablo, in byline order. */
  coauthors: string[];
  venue: string;
  series: string;
  /** Short document type for the map card. */
  kind: string;
  year: string;
  /** Language the paper itself is written in. */
  language: "en" | "es" | "bilingual";
  finding: string;
  abstract: string;
  methods: string[];
  jel?: string;
  href: string;
  /** Local PDFs (the poster) open in a new tab like the CV; external links leave the site. */
  linkLabel: string;
}

const papers: Paper[] = [
  {
    id: "auctions",
    title: "Pushed Out and Bidding Back: Real-Time Feedback in Multi-Unit Auctions",
    coauthors: ["Mauricio Villamizar-Villegas"],
    venue: "Banco de la República",
    series: "Borradores de Economía",
    kind: "Working paper",
    year: "2026",
    language: "bilingual",
    finding: "Dealers pushed out of full allocation become 22 percentage points more likely to lower their rate within 20 seconds.",
    abstract:
      "Central bank auction platforms often let bidders revise their bids and tell them, in real time, whether their bid is inside the cutoff. Using second-by-second order books from Colombia's 2014 uniform-price dollar purchase auctions and a regression discontinuity at the allocation frontier, we find that displaced dealers cut their rate mostly when it sits above the spot rate or they are long in dollars, and their cuts lower the price. What the platform shows matters more than how fast it shows it.",
    methods: ["Regression discontinuity", "Order-book data", "Auction design", "FX intervention"],
    jel: "D44 · D83 · E58 · F31 · G14",
    href: "https://www.banrep.gov.co/es/publicaciones-investigaciones/borradores-economia/desplazados-retroalimentacion-subastas-multiunidad",
    linkLabel: "Read at Banco de la República"
  },
  {
    id: "household-default",
    title: "The Hierarchy of Household Default: Products and Creditors",
    coauthors: ["Yasin Kürşat Önder", "Mauricio Villamizar-Villegas"],
    venue: "Banco de la República",
    series: "Borradores de Economía",
    kind: "Working paper",
    year: "2026",
    language: "bilingual",
    finding: "When a borrower leaves formal employment, personal loans fall behind first: 30-day delinquency rises 1.1 points more than on cards and 1.4 more than on mortgages.",
    abstract:
      "Which debts fall behind when a borrower leaves formal employment? Linking Colombian payroll and credit records, we compare mortgages, personal loans, and credit cards held by the same borrower. Card and mortgage responses are statistically indistinguishable, and the loan–card gap widens with losses in formal earnings. It averages 1.6 points when different lenders hold the two accounts and 0.5 points when one lender holds both: the delinquency hierarchy varies with how debts are distributed across creditors.",
    methods: ["Administrative microdata", "Within-borrower design", "Household credit", "Payroll records"],
    jel: "D14 · G21 · G51",
    href: "https://www.banrep.gov.co/es/publicaciones-investigaciones/borradores-economia/jerarquia-incumplimiento-hogares-productos",
    linkLabel: "Read at Banco de la República"
  },
  {
    id: "sparse-networks",
    title: "When Dense Networks Diffuse Sparsely: A Stochastic Propagation Operator for Weighted Directed Networks",
    coauthors: ["Germán Combariza"],
    venue: "Zenodo",
    series: "Preprint",
    kind: "Preprint",
    year: "2026",
    language: "en",
    finding: "On Colombia's input–output network, letting only some links transmit each round reorders the middle of the centrality ranking; retention explains 58% of that reordering.",
    abstract:
      "Resolvent centralities assume every observed link transmits at every step. We study propagation where only a random subset of links is active each round, impulses persist, and nodes may saturate. The annealed operator governs expected propagation exactly and factorizes into emitter-level retention and within-row reallocation; a link-level second-moment operator orders quenched, annealed, and second-moment growth rates, admitting an intermittent regime with finite mean and divergent variance. Across 79 OECD input–output tables, retention is the dominant channel in every economy.",
    methods: ["Stochastic processes", "Random matrices", "Network centrality", "Input–output tables"],
    href: "https://zenodo.org/records/23755381",
    linkLabel: "Read on Zenodo"
  },
  {
    id: "fed-shadow",
    title: "Under the Fed's Shadow: Colombia's Macro Vulnerability to U.S. Rate Shocks",
    coauthors: [],
    venue: "Bayes Plurinacional",
    series: "Poster",
    kind: "Poster",
    year: "2025",
    language: "es",
    finding: "A rise in the U.S. 5-year yield lifts TES yields and the policy rate and depreciates the peso: monetary autonomy is bounded and the exchange-rate channel dominates.",
    abstract:
      "How do U.S. yield-curve shocks reach a small open economy? A structural Bayesian VAR with agnostic sign restrictions, derived from an IS–LM–BP scheme calibrated to Colombia, traces a 5-year Treasury shock through TES yields, the exchange rate, inflation, the policy rate, and unemployment. Rate effects fade within 18–24 months, the policy rate peaks after 6–8 months, and local projections reproduce the signs and timing of the impulse responses.",
    methods: ["Structural BVAR", "Sign restrictions", "Local projections", "International spillovers"],
    jel: "E43 · E44 · E52 · F32 · F41",
    href: "/research/sbvar-poster-bayes-plurinacional.pdf",
    linkLabel: "View poster"
  },
  {
    id: "tourism",
    title: "From Data to Destinations: A Machine Learning Approach to Estimating Foreign Tourism in Colombia",
    coauthors: [],
    venue: "Universidad Externado de Colombia",
    series: "Bulletin · AI Applied to Economics",
    kind: "Bulletin",
    year: "2025",
    language: "es",
    finding: "XGBoost beats classical econometric models at forecasting monthly foreign arrivals across Colombia's 81 main cities, and LIME shows what drives each forecast.",
    abstract:
      "Traditional econometric methods struggle with the nonlinear, interrelated dynamics of tourism panel data. Comparing machine learning techniques to predict monthly foreign tourists in Colombia's 81 main cities, XGBoost performs best; instead of stopping at a black box, a LIME analysis interprets each variable's influence, giving cities a sharper tool for planning tourism strategy.",
    methods: ["XGBoost", "LIME", "Panel data", "Forecasting"],
    href: "https://www.uexternado.edu.co/wp-content/uploads/2025/07/Boleti%CC%81n-1-Inteligencia-artificial-aplicada-a-economi%CC%81a.pdf#page=87",
    linkLabel: "Read in the bulletin"
  }
];

function ArrowIcon() {
  return (
    <svg className="research-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Research() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(papers[0].id);
  const selected = papers.find((paper) => paper.id === selectedId) ?? papers[0];
  const selectedIsLocal = selected.href.startsWith("/");
  const readerRef = useRef<HTMLElement>(null);

  // On narrow screens the reader sits below the whole list, so bring it into view.
  const handleSelect = (id: string): void => {
    setSelectedId(id);

    if (!window.matchMedia("(max-width: 900px)").matches) {
      return;
    }

    window.requestAnimationFrame(() => {
      const reader = readerRef.current;
      if (!reader) {
        return;
      }

      const navbarHeight = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--navbar-height")
      ) || 64;

      window.dispatchEvent(
        new CustomEvent("portfolio:smooth-scroll-to", {
          detail: { top: reader.getBoundingClientRect().top + window.scrollY - navbarHeight - 16 }
        })
      );
    });
  };

  return (
    <section id="research" className="research-section">
      <AmbientParticleBackground variant="research" />

      <div className="research-container">
        <header className="section-head" data-reveal style={{ "--reveal-i": 0 } as CSSProperties}>
          <h2 className="section-title">
            {t("Research")}
            <sup className="section-count">{papers.length}</sup>
          </h2>
          <p className="section-lead">
            {t("Working papers and preprints on central banking, household credit, networks, and macro-finance.")}
          </p>
        </header>

        {/* One line of nodes; papers alternate above and below it, like stops on a map. */}
        <ol className="research-map" aria-label={t("Research papers")} data-reveal style={{ "--reveal-i": 1 } as CSSProperties}>
          {papers.map((paper, index) => {
            const isSelected = paper.id === selected.id;

            return (
              <li
                key={paper.id}
                className={`research-stop ${index % 2 === 0 ? "is-above" : "is-below"} ${isSelected ? "is-selected" : ""}`}
                data-field-anchor
                style={{ "--stop-i": index } as CSSProperties}
              >
                <button
                  type="button"
                  className="research-stop-button"
                  aria-pressed={isSelected}
                  aria-controls="research-reader"
                  onClick={() => handleSelect(paper.id)}
                >
                  <span className="research-stop-venue">{t(paper.venue)}</span>
                  <span className="research-stop-title">{t(paper.title)}</span>
                  <span className="research-stop-foot">
                    <span>{t(paper.kind)}</span>
                    <span className="research-year">{paper.year}</span>
                  </span>
                  <span className="research-node" data-anchor-x data-anchor-y aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ol>

        <article className="research-reader" id="research-reader" ref={readerRef} aria-live="polite" data-reveal style={{ "--reveal-i": 2 } as CSSProperties}>
          <div className="research-reader-body" key={selected.id}>
            <div className="research-reader-lead">
              <p className="research-reader-venue">
                <strong>{t(selected.venue)}</strong>
                <span>
                  {t(selected.series)} · <span className="research-year">{selected.year}</span>
                </span>
              </p>
              <h3 className="research-reader-title">{t(selected.title)}</h3>
              <p className="research-byline">
                Pablo Reyes-Granados
                {selected.coauthors.length > 0 ? `, ${selected.coauthors.join(", ")}` : ""}
                {selected.language !== "en" ? (
                  <span className="research-language">
                    {" · "}
                    {selected.language === "bilingual" ? t("English and Spanish") : t("Written in Spanish")}
                  </span>
                ) : null}
              </p>
              <a className="research-link" href={selected.href} target="_blank" rel="noreferrer">
                <span>{t(selected.linkLabel)}</span>
                {selectedIsLocal ? <span className="research-link-kind">PDF</span> : null}
                <ArrowIcon />
              </a>
            </div>

            <div className="research-reader-text">
              <p className="research-finding">{t(selected.finding)}</p>
              <p className="research-abstract">{t(selected.abstract)}</p>
              <ul className="research-methods" aria-label={t("Methods")}>
                {selected.methods.map((method) => (
                  <li key={method}>{t(method)}</li>
                ))}
              </ul>
              {selected.jel ? (
                <p className="research-jel">
                  <span>JEL</span> {selected.jel}
                </p>
              ) : null}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Research;
