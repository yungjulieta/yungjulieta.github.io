/* ==========================================================================
   JULIETA YUNG, Ph.D. — INTERACTIVE RESEARCH CATALOG & UI CONTROLS
   ========================================================================== */

const PUBLICATIONS = [
  // --- PEER-REVIEWED JOURNAL ARTICLES ---
  {
    category: "journal",
    badge: "Peer-Reviewed Journal",
    year: "2025",
    title: "Analysis of Upstream, Downstream, and Common Firm Shocks Using a Large Factor-Augmented Vector Autoregressive Approach",
    authors: "with Everett Grant",
    venue: "Journal of Applied Econometrics, 40(2): 111–130",
    url: "https://doi.org/10.1002/jae.3100",
    tags: ["Financial Networks", "FAVAR", "Econometrics"],
    extras: [
      {
        label: "Online Appendix",
        url: "https://onlinelibrary.wiley.com/action/downloadSupplement?doi=10.1002%2Fjae.3100&file=jae3100-sup-0001-GrantYung_UpOrDownStream_JAE_appendix.pdf",
        type: "doc"
      },
      {
        label: "Data & Code",
        url: "https://journaldata.zbw.eu/dataset/upstream-downstream-and-common-firm-shocks-replication-files",
        type: "code"
      },
      {
        label: "Blog Post (Dallas Fed)",
        url: "https://www.dallasfed.org/research/economics/2019/0514",
        type: "blog"
      }
    ],
    abstract: "We evaluate the roles of upstream (supplier-to-user), downstream (user-to-supplier), and common factor shock transmission across firms by deriving interfirm networks and common factors from U.S. equities over 1989–2017. We overcome the econometric challenges of estimating the large factor-augmented vector autoregressive (FAVAR) system by developing two alternative approaches: one prioritizing computational efficiency and the other providing the full posterior distribution of all model parameters and factors. We find that (i) common factors drive an increasing variance share of returns, (ii) supplier shocks are more evident in equity price movements than downstream exposures, and (iii) removing the impact of common factors is increasingly important for revealing interfirm connections.",
    bibtex: `@article{grant2025analysis,
  author  = {Grant, Everett and Yung, Julieta},
  title   = {Analysis of Upstream, Downstream, and Common Firm Shocks Using a Large Factor-Augmented Vector Autoregressive Approach},
  journal = {Journal of Applied Econometrics},
  volume  = {40},
  number  = {2},
  pages   = {111--130},
  year    = {2025},
  doi     = {10.1002/jae.3100}
}`
  },
  {
    category: "journal",
    badge: "Peer-Reviewed Journal",
    year: "2021",
    title: "The Double-Edged Sword of Global Integration: Robustness, Fragility & Contagion in the International Firm Network",
    authors: "with Everett Grant",
    venue: "Journal of Applied Econometrics, 36(6): 760–783",
    url: "https://doi.org/10.1002/jae.2839",
    tags: ["Financial Networks", "Contagion", "Systemic Risk"],
    extras: [
      {
        label: "Online Appendix",
        url: "http://qed.econ.queensu.ca/jae/datasets/grant002/GY-appendix.pdf",
        type: "doc"
      },
      {
        label: "Code (R & Stata)",
        url: "http://qed.econ.queensu.ca/jae/datasets/grant002/",
        type: "code"
      }
    ],
    abstract: "Increased global integration of firm, production, and financial networks has the potential to benefit growth but also amplify the transmission of crises. We test whether higher global connectedness is associated with robust (beneficial) or fragile (harmful) behavior using networks derived from firm equity returns across all industries (1991–2016). More globally connected firms are less likely to be in distress, with higher profit, revenue, and equity price growth; however, they are more exposed to direct contagion from distressed neighboring firms. Our analysis reveals the centrality of finance, increased globalization, and greater potential for crises to spread globally when they do occur.",
    bibtex: `@article{grant2021double,
  author  = {Grant, Everett and Yung, Julieta},
  title   = {The Double-Edged Sword of Global Integration: Robustness, Fragility \\& Contagion in the International Firm Network},
  journal = {Journal of Applied Econometrics},
  volume  = {36},
  number  = {6},
  pages   = {760--783},
  year    = {2021},
  doi     = {10.1002/jae.2839}
}`
  },
  {
    category: "journal",
    badge: "Peer-Reviewed Journal",
    year: "2021",
    title: "Can Interest Rate Factors Explain Exchange Rate Fluctuations?",
    authors: "Solo-authored",
    venue: "Journal of Empirical Finance, 61: 34–56",
    url: "https://doi.org/10.1016/j.jempfin.2021.01.005",
    tags: ["Asset Pricing", "Term Structure", "Exchange Rates"],
    extras: [
      {
        label: "Online Appendix (PDF)",
        url: "assets/JY%20-%20Interest%20Rate%20Factors%20and%20Exchange%20Rates%20-%20Appendix.pdf",
        type: "doc"
      },
      {
        label: "Code (Python)",
        url: "https://github.com/asaficontact/FX_forecasting_model",
        type: "code"
      }
    ],
    abstract: "Investigates the empirical link between sovereign yield curves and foreign exchange dynamics by extracting latent term structure factors—level, slope, and curvature—across international bond markets. Shows how relative interest rate factors capture risk premia and macroeconomic expectations that drive exchange rate fluctuations across currencies and maturities.",
    bibtex: `@article{yung2021can,
  author  = {Yung, Julieta},
  title   = {Can Interest Rate Factors Explain Exchange Rate Fluctuations?},
  journal = {Journal of Empirical Finance},
  volume  = {61},
  pages   = {34--56},
  year    = {2021},
  doi     = {10.1016/j.jempfin.2021.01.005}
}`
  },
  {
    category: "journal",
    badge: "Peer-Reviewed Journal",
    year: "2021",
    title: "Improving Estimates of Job Matching Efficiency with Different Measures of Unemployment",
    authors: "with Andrew Crawley and Sara Welch",
    venue: "Journal of Macroeconomics, 67, Article 103282",
    url: "https://doi.org/10.1016/j.jmacro.2020.103282",
    tags: ["Macroeconomics", "Labor Markets"],
    abstract: "Traditional measures of unemployment can mask important changes in the labor market across time. We use broader definitions of unemployment and alternative margins of labor market slack—such as underemployment and marginally attached workers—to estimate time-varying job-matching efficiency rates that are robust to changes in labor force composition over business cycles.",
    bibtex: `@article{crawley2021improving,
  author  = {Crawley, Andrew and Welch, Sara and Yung, Julieta},
  title   = {Improving Estimates of Job Matching Efficiency with Different Measures of Unemployment},
  journal = {Journal of Macroeconomics},
  volume  = {67},
  pages   = {103282},
  year    = {2021},
  doi     = {10.1016/j.jmacro.2020.103282}
}`
  },
  {
    category: "journal",
    badge: "Peer-Reviewed Journal",
    year: "2018",
    title: "A Machine Learning Approach to Identifying Different Types of Uncertainty",
    authors: "with Bennett Saltzman",
    venue: "Economics Letters, 171: 58–62",
    url: "https://doi.org/10.1016/j.econlet.2018.07.003",
    tags: ["Machine Learning", "NLP", "Macroeconomic Uncertainty"],
    extras: [
      {
        label: "Online Appendix (PDF)",
        url: "assets/JY_BS_uncertainty_2018_appendix.pdf",
        type: "doc"
      },
      {
        label: "Data (Excel)",
        url: "assets/SY_uncertainty_data.xlsx",
        type: "data",
        download: true
      }
    ],
    abstract: "Applies natural language processing and machine learning techniques to Federal Reserve Beige Book texts to parse and disentangle distinct dimensions of macroeconomic uncertainty—separating business and economic uncertainty from political and policy-related uncertainty—and evaluates their differential effects on macroeconomic activity.",
    bibtex: `@article{saltzman2018machine,
  author  = {Saltzman, Bennett and Yung, Julieta},
  title   = {A Machine Learning Approach to Identifying Different Types of Uncertainty},
  journal = {Economics Letters},
  volume  = {171},
  pages   = {58--62},
  year    = {2018},
  doi     = {10.1016/j.econlet.2018.07.003}
}`
  },

  // --- POLICY REPORTS & WORKING PAPERS ---
  {
    category: "policy",
    badge: "BIS / BCBS Working Paper",
    year: "2025",
    title: "Bank Capital and Balance Sheet Management During Times of Distress: International Evidence",
    authors: "with S. Da-Rocha-Lopes, D. Foos, A. Janowski, S. Schmitz, and M. Tomova",
    venue: "BCBS Working Paper No. 46, Bank for International Settlements",
    url: "https://www.bis.org/bcbs/publ/wp46.htm",
    tags: ["Bank Capital", "Basel III", "Financial Stability"],
    abstract: "We test whether bank capital is endogenous in the short run by studying how banks manage Common Equity Tier 1 (CET1) capital over six months, including during bank-specific distress. Using semi-annual data on 172 banks across 26 countries from the Basel Committee’s Quantitative Impact Study, we estimate bank-specific target capital-asset ratios and employ a simultaneous-equations model to analyze the joint determination of management action on capital and Risk-Weighted Asset (RWA) growth. We find that banks actively adjust CET1 capital in the short run, even under distress—challenging the assumption that bank capital is exogenous in the short run.",
    bibtex: `@techreport{bcbs2025wp46,
  author      = {Da-Rocha-Lopes, Samuel and Foos, Daniel and Janowski, Aaron and Schmitz, Stefan W. and Tomova, Mariana and Yung, Julieta},
  title       = {Bank Capital and Balance Sheet Management During Times of Distress: International Evidence},
  institution = {Basel Committee on Banking Supervision, Bank for International Settlements},
  type        = {BCBS Working Paper},
  number      = {46},
  year        = {2025}
}`
  },
  {
    category: "policy",
    badge: "FDIC Policy Report",
    year: "2023",
    title: "Options for Deposit Insurance Reform",
    authors: "Contributing Author",
    venue: "Federal Deposit Insurance Corporation Report, May 2023",
    url: "https://www.fdic.gov/analysis/options-deposit-insurance-reform/",
    tags: ["Deposit Insurance", "Banking Regulation", "Financial Stability"],
    abstract: "Comprehensive FDIC report examining the history and structure of the U.S. deposit insurance system following the Spring 2023 bank failures. Evaluates vulnerabilities associated with uninsured deposits and analyzes three primary policy reform options—Limited Coverage, Unlimited Coverage, and Targeted Coverage for business payment accounts—balancing financial stability, moral hazard, and systemic cost.",
    bibtex: `@techreport{fdic2023options,
  author      = {{Federal Deposit Insurance Corporation}},
  title       = {Options for Deposit Insurance Reform},
  institution = {Federal Deposit Insurance Corporation},
  month       = {May},
  year        = {2023}
}`
  },
  {
    category: "policy",
    badge: "Working Paper",
    year: "2022",
    title: "Back to the Real Economy: The Effects of Risk Mispricing on the Term Premium and Bank Lending",
    authors: "with Kristina Bluwstein",
    venue: "FDIC Center for Financial Research Working Paper No. 2022-03",
    url: null,
    tags: ["DSGE", "Term Premium", "Bank Lending"],
    extras: [
      {
        label: "Blog Post (Bank Underground)",
        url: "https://bankunderground.co.uk/2019/10/02/perceiving-risk-wrong-what-happens-when-markets-misprice-risk/",
        type: "blog"
      }
    ],
    abstract: "Bond markets can plummet or rally on sentiment-driven reactions unrelated to fundamentals, reflecting mispricing of long-term assets that feeds back into credit supply. We construct a DSGE model with heterogeneous banks and time-varying term premiums to study bond risk mispricing shocks. Overpricing risk raises the term premium and lowers output as banks tighten lending standards, whereas underpricing risk compresses the term premium and fuels a credit boom that leads to a deeper recession upon snapback.",
    bibtex: `@techreport{bluwstein2022back,
  author      = {Bluwstein, Kristina and Yung, Julieta},
  title       = {Back to the Real Economy: The Effects of Risk Mispricing on the Term Premium and Bank Lending},
  institution = {FDIC Center for Financial Research},
  type        = {Working Paper},
  number      = {2022-03},
  year        = {2022}
}`
  },
  {
    category: "policy",
    badge: "Working Paper",
    year: "2020",
    title: "Riding the Yield Curve: Risk Taking Behavior in a Low Interest Rate Environment",
    authors: "with Ralph Chami, Thomas Cosimano, and Celine Rochon",
    venue: "International Monetary Fund Working Paper No. WP/20/53",
    url: null,
    tags: ["Monetary Policy", "Asset Pricing", "Risk-Taking"],
    abstract: "Investors seek to hedge against interest rate risk by taking long or short positions on bonds of different maturities. We study changes in risk-taking behavior in a low interest rate environment by estimating a non-linear market stochastic discount factor consistent with empirical cashflow valuations, demonstrating how capital losses are amplified when rates rise after investors extend maturity.",
    bibtex: `@techreport{chami2020riding,
  author      = {Chami, Ralph and Cosimano, Thomas and Rochon, Celine and Yung, Julieta},
  title       = {Riding the Yield Curve: Risk Taking Behavior in a Low Interest Rate Environment},
  institution = {International Monetary Fund},
  type        = {IMF Working Paper},
  number      = {WP/20/53},
  year        = {2020}
}`
  },

  // --- ECONOMIC COMMENTARY (DALLAS FED) ---
  {
    category: "commentary",
    badge: "Dallas Fed Economic Letter",
    year: "2018",
    title: "Global Inter-Firm Network Reveals Centrality of U.S. and Financial Sector",
    authors: "with Everett Grant",
    venue: "Federal Reserve Bank of Dallas Economic Letter 13(2), February 2018",
    url: "https://fraser.stlouisfed.org/title/economic-letter-6362/global-interfirm-network-reveals-centrality-us-financial-sector-607742",
    tags: ["Financial Networks", "Global Markets"],
    abstract: "Analyzes global equity co-movements across more than a thousand major firms to map the international corporate network, highlighting the central role of U.S. institutions and the global financial sector in shock transmission."
  },
  {
    category: "commentary",
    badge: "Dallas Fed Economic Letter",
    year: "2017",
    title: "Impact of Macroeconomic Surprises Changed After Zero Lower Bound",
    authors: "with Christoffer Koch",
    venue: "Federal Reserve Bank of Dallas Economic Letter 12(8), July 2017",
    url: "https://fraser.stlouisfed.org/title/economic-letter-6362/impact-macroeconomic-surprises-changed-zero-lower-bound-607733",
    tags: ["Monetary Policy", "Zero Lower Bound"],
    abstract: "Examines how domestic and international bond and equity markets responded to U.S. macroeconomic data surprises before, during, and after the federal funds rate reached the zero lower bound."
  },
  {
    category: "commentary",
    badge: "Dallas Fed Economic Letter",
    year: "2016",
    title: "Stock Market Provides Imperfect View of Real U.S. Economy",
    authors: "Solo-authored",
    venue: "Federal Reserve Bank of Dallas Economic Letter 11(4), May 2016",
    url: "https://fraser.stlouisfed.org/title/economic-letter-6362/stock-market-provides-imperfect-view-real-us-economy-607717",
    tags: ["Financial Markets", "Macroeconomics"],
    abstract: "Evaluates the divergence between U.S. equity market indices and domestic economic fundamentals, highlighting how global revenue exposure and sector composition complicate using stock prices as a real-time economic gauge."
  },
  {
    category: "commentary",
    badge: "Dallas Fed Annual Report",
    year: "2015",
    title: "Spillovers of Conventional and Unconventional Monetary Policy: The Role of Real and Financial Linkages",
    authors: "with Mark A. Wynne",
    venue: "Globalization Institute 2015 Annual Report, pp. 22–27",
    url: "https://fraser.stlouisfed.org/title/annual-report-globalization-monetary-policy-institute-6346/2015-annual-report-606586",
    tags: ["Monetary Policy", "International Spillovers"],
    abstract: "Reviews the trade and financial channels through which conventional interest rate adjustments and unconventional balance sheet policies transmit across borders."
  }
];

// Micro-icons for resource pills
const ICONS = {
  doc: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  code: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  data: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  blog: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
};

// --- DOM Elements ---
const pubList = document.getElementById("pubList");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("researchSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const toast = document.getElementById("toast");

let activeFilter = "all";
let searchQuery = "";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function renderPublications() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = PUBLICATIONS.filter((p) => {
    const matchesCat = activeFilter === "all" || p.category === activeFilter;
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = [
      p.title,
      p.authors,
      p.venue,
      p.abstract || "",
      ...(p.tags || []),
      ...((p.extras || []).map((e) => e.label))
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  pubList.innerHTML = "";
  emptyState.hidden = filtered.length > 0;

  filtered.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = "pub-card";

    const titleHtml = p.url
      ? `<a href="${p.url}" target="_blank" rel="noopener">${p.title}</a>`
      : p.title;

    const tagsHtml = (p.tags || [])
      .map((t) => `<span class="pub-tag">${t}</span>`)
      .join("");

    const linkBtnHtml = p.url
      ? `<a href="${p.url}" target="_blank" rel="noopener" class="pub-btn pub-btn-primary">
           ${p.category === "commentary" ? "Read Article" : "Publication"}
           ${ICONS.external}
         </a>`
      : "";

    const extrasHtml = (p.extras || [])
      .map((item) => {
        const icon = ICONS[item.type] || ICONS.doc;
        const dlAttr = item.download ? " download" : "";
        return `<a href="${item.url}" target="_blank" rel="noopener"${dlAttr} class="pub-btn pub-btn-link">${icon}${item.label}</a>`;
      })
      .join("");

    const bibBtnHtml = p.bibtex
      ? `<button type="button" class="pub-btn copy-bib-btn" data-index="${idx}">Copy BibTeX</button>`
      : "";

    const absBtnHtml = p.abstract
      ? `<button type="button" class="pub-btn toggle-abs-btn" aria-expanded="false">Read Abstract &#9662;</button>`
      : "";

    card.innerHTML = `
      <div class="pub-top">
        <span class="pub-badge">${p.badge}</span>
        <span class="pub-year">${p.year}</span>
      </div>
      <h3 class="pub-title">${titleHtml}</h3>
      <p class="pub-meta">${p.authors} &middot; <em>${p.venue}</em></p>
      <div class="pub-tags-row">${tagsHtml}</div>
      <div class="pub-actions">
        ${linkBtnHtml}
        ${extrasHtml}
        ${absBtnHtml}
        ${bibBtnHtml}
      </div>
      ${p.abstract ? `<div class="pub-abstract">${p.abstract}</div>` : ""}
    `;

    // Wire up Abstract Toggle
    const absBtn = card.querySelector(".toggle-abs-btn");
    const absDiv = card.querySelector(".pub-abstract");
    if (absBtn && absDiv) {
      absBtn.addEventListener("click", () => {
        const isOpen = absDiv.classList.toggle("open");
        absBtn.setAttribute("aria-expanded", String(isOpen));
        absBtn.innerHTML = isOpen ? "Hide Abstract &#9652;" : "Read Abstract &#9662;";
      });
    }

    // Wire up BibTeX Copy
    const bibBtn = card.querySelector(".copy-bib-btn");
    if (bibBtn && p.bibtex) {
      bibBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(p.bibtex);
          showToast("BibTeX citation copied to clipboard");
        } catch {
          const ta = document.createElement("textarea");
          ta.value = p.bibtex;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          showToast("BibTeX citation copied to clipboard");
        }
      });
    }

    pubList.appendChild(card);
  });
}

// Filter Tab Clicks
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeFilter = btn.dataset.filter;
    renderPublications();
  });
});

// Live Search
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderPublications();
});

// Mobile Nav Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Theme Toggle (Light / Dark)
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("jy-theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
}
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("jy-theme", next);
});

// Footer Year & Initial Render
document.getElementById("year").textContent = new Date().getFullYear();
renderPublications();
