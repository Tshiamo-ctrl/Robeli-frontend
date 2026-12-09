/* =========================================================
   ROBELI — COMPLETE SHARED APPLICATION
   Vanilla JavaScript. No build tools or dependencies.

   Prototype boundaries:
   - No accounts, checkout, hosting or publishing.
   - Drafts are saved only when explicitly requested.
   - Bio Assistant uses a local writing template, not AI.
   - Example identities and projects are fictional.
========================================================= */

(() => {
  "use strict";

  /* -------------------------------------------------------
     UTILITIES
  ------------------------------------------------------- */

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const 
$$
= (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);

  const icons = {
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',

    close: '<path d="m6 6 12 12M18 6 6 18"/>',

    person: `
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
    `,

    folder: `
      <path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7
      a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5
      a2 2 0 0 1-2-2Z"/>
    `,

    link: `
      <path d="m10 13 4-4"/>
      <path d="m8 16-2 2a4.24 4.24 0 0 1-6-6l5-5
      a4.24 4.24 0 0 1 6 0"/>
      <path d="m16 8 2-2a4.24 4.24 0 0 1 6 6l-5 5
      a4.24 4.24 0 0 1-6 0" transform="translate(-2 0)"/>
    `,

    mail: `
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="m3 6 9 7 9-7"/>
    `,

    edit: `
      <path d="m15 5 4 4M4 20l4-1L20 7a2.83 2.83 0 0 0-4-4L4 15Z"/>
    `,

    publish: `
      <path d="M12 16V3m-5 5 5-5 5 5"/>
      <path d="M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>
    `,

    check: '<path d="m5 12 4 4L19 6"/>'
  };

  function icon(name, extraClass = "") {
    return `
      <svg
        class="icon ${escapeHTML(extraClass)}"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        ${icons[name] || icons.arrow}
      </svg>
    `;
  }

  function logo(variant = "default") {
  const treatment = variant === "reversed" ? "reversed" : "default";

  return `
    <span class="robeli-wordmark robeli-wordmark--${treatment}">
      <svg
        class="robeli-wordmark__svg"
        xmlns="http://www.w3.org/2000/svg"
        width="320"
        height="84"
        viewBox="28 38 320 84"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="xMinYMid meet"
      >
        <!--
          Transparent background.
          The Living Page symbol supplies the R in Robeli.
        -->

        <g transform="translate(37 47) scale(.58) translate(-49 -45)">
          <path
            d="M49 155V45H106
               C137 45 154 60 154 84
               C154 101 145 113 130 119
               L166 155H131L100 123H77V155Z
               M77 71V98H104
               C119 98 127 94 127 84
               C127 75 119 71 104 71Z"
            fill="currentColor"
            fill-rule="evenodd"
          />

          <path
            class="robeli-wordmark__fold"
            d="M111 45V74
               C111 82 117 88 125 88H154Z"
          />

          <path
            class="robeli-wordmark__page"
            d="M111 45H154V88Z"
          />
        </g>

        <text
          x="108"
          y="111"
          fill="currentColor"
          font-family="Manrope, Arial, sans-serif"
          font-size="80"
          font-weight="700"
          letter-spacing="-3"
        >obeli</text>
      </svg>
    </span>
  `;
}

  function initials(name) {
    return String(name)
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => Array.from(part)[0] || "")
      .join("")
      .toUpperCase() || "YN";
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function debounce(callback, delay = 120) {
    let timer;

    return (...args) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => callback(...args), delay);
    };
  }

  /* -------------------------------------------------------
     DATA
  ------------------------------------------------------- */

  const portraits = [
    {
      label: "Portrait one — studio headshot",
      url: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=85"
    },
    {
      label: "Portrait two — warm editorial",
      url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85"
    },
    {
      label: "Portrait three — outdoor natural light",
      url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85"
    },
    {
      label: "Portrait four — creative studio",
      url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85"
    },
    {
      label: "Portrait five — relaxed portrait",
      url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85"
    },
    {
      label: "Portrait six — modern workspace",
      url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=85"
    }
  ];

  const themes = {
    paper: {
      name: "Paper",
      bg: "#fffefa",
      ink: "#17231f",
      accent: "#d6f266",
      stage: "#e2e8d7"
    },
    clay: {
      name: "Clay",
      bg: "#fbf4ed",
      ink: "#422c29",
      accent: "#efb796",
      stage: "#e8d6c8"
    },
    coast: {
      name: "Coast",
      bg: "#f2f7fa",
      ink: "#163445",
      accent: "#b8dcd9",
      stage: "#d7e5e7"
    },
    midnight: {
      name: "Midnight",
      bg: "#192b39",
      ink: "#f7f5ef",
      accent: "#36586a",
      stage: "#cad7df"
    },
    sand: {
      name: "Sand & Sage",
      bg: "#f6f3e8",
      ink: "#1f2a24",
      accent: "#b7cf9a",
      stage: "#dfe6d5"
    }
  };

  const examples = [
    {
      id: "naledi",
      name: "Naledi Mokoena",
      shortName: "Naledi",
      role: "Brand designer",
      category: "Creative",
      location: "Johannesburg",
      headline: "Thoughtful brands.\nMade human.",
      bio: "I help independent businesses find their voice through clear ideas and considered design.",
      description: "Three projects. One clear introduction.",
      project1: "A fresh perspective",
      project2: "Everyday, considered",
      theme: "paper",
      portrait: "0",
      features: ["A personal introduction", "Selected design projects", "A clear next step"]
    },
    {
      id: "thabo",
      name: "Thabo Dlamini",
      shortName: "Thabo",
      role: "Operations professional",
      category: "Professional",
      location: "Pretoria",
      headline: "Good systems.\nBetter working days.",
      bio: "I bring structure to complex work, helping teams turn plans into practical progress.",
      description: "Experience, improvements and a practical point of view.",
      project1: "A smoother handover",
      project2: "Making progress visible",
      theme: "midnight",
      portrait: "1",
      features: ["An experience-led introduction", "Practical project summaries", "Professional contact details"]
    },
    {
      id: "amina",
      name: "Aisha Khan",
      shortName: "Aisha",
      role: "Independent writer",
      category: "Creative",
      location: "Cape Town",
      headline: "The right words.\nA clearer story.",
      bio: "I write useful, thoughtful stories for organisations with something meaningful to say.",
      description: "Selected writing, a distinct voice and room for context.",
      project1: "Stories worth telling",
      project2: "A useful field guide",
      theme: "clay",
      portrait: "0",
      features: ["A writing-focused introduction", "Selected editorial work", "An enquiry next step"]
    },
    {
      id: "sipho",
      name: "Sipho Nkosi",
      shortName: "Sipho",
      role: "Independent consultant",
      category: "Services",
      location: "Durban",
      headline: "A clearer plan.\nA practical next step.",
      bio: "I work with small teams to clarify priorities and make their next stage more manageable.",
      description: "Explain your services without the complicated pitch.",
      project1: "From idea to action",
      project2: "A focused workshop",
      theme: "paper",
      portrait: "2",
      features: ["A service-led introduction", "Examples of your approach", "A straightforward enquiry"]
    },
    {
      id: "lerato",
      name: "Lerato Molefe",
      shortName: "Lerato",
      role: "Early-career researcher",
      category: "Early career",
      location: "Bloemfontein",
      headline: "Curious thinking.\nCareful research.",
      bio: "I turn questions into structured research, clear findings and useful recommendations.",
      description: "Show the thinking and practical work behind your CV.",
      project1: "Listening to communities",
      project2: "Making findings useful",
      theme: "clay",
      portrait: "0",
      features: ["A confident introduction", "Academic and personal projects", "Space for transferable skills"]
    },
    {
      id: "daniel",
      name: "Daniel Petersen",
      shortName: "Daniel",
      role: "Web developer",
      category: "Professional",
      location: "Gqeberha",
      headline: "Useful websites.\nCarefully built.",
      bio: "I build straightforward digital experiences with an emphasis on clarity and reliable execution.",
      description: "Put your projects, process and technical work in context.",
      project1: "A simpler booking flow",
      project2: "A community resource",
      theme: "midnight",
      portrait: "1",
      features: ["A project-first introduction", "Technical work in context", "An approachable contact section"]
    }
  ];

 /*
  Pricing from the supplied GTM document.

  USD amounts are annual planning prices.
  R17/USD is an illustrative modelling assumption,
  not a live exchange rate or an approved checkout rate.
*/

const RAND_MODEL_RATE = 17;

const planData = [
  {
    name: "Personal",
    price: 30,
    icon: "person",
    description:
      "A starting point for presenting your experience and work.",

    features: [
      "Platform website address",
      "Included hosting and service limits",
      "Page and content limits",
      "Robeli branding treatment",
      "Editing access and support scope"
    ]
  },

  {
    name: "Professional",
    price: 50,
    icon: "folder",
    featured: true,
    description:
      "A professional website plan with domain arrangements to be confirmed.",

    features: [
      "Customer-supplied domain requirements",
      "Whether domain registration is included",
      "Domain renewal costs and responsibilities",
      "DNS setup assistance",
      "Domain ownership and transfer arrangements"
    ]
  },

  {
    name: "Professional + Email",
    price: 65,
    icon: "mail",
    description:
      "A website and email plan, subject to confirmed email delivery and support.",

    features: [
      "Actual mailbox versus email forwarding",
      "Storage and sending limits",
      "Email setup and account recovery",
      "Email support scope",
      "Renewal and cancellation consequences"
    ]
  }
];

/*
  One formatter for cards and dialogs.
  Keeping the currency symbol out of template placeholders
  also avoids the earlier broken dollar-sign expression.
*/

function formatPlanPrice(plan, currency = "ZAR") {
  const isRand = currency === "ZAR";
  const amount = isRand
    ? plan.price * RAND_MODEL_RATE
    : plan.price;

  const symbol = isRand ? "R" : "$";

  return symbol + amount.toLocaleString("en-US", {
    maximumFractionDigits: 0
  });
}

  const page = document.body.dataset.page || "discover";

  const pageNames = {
    discover: "Discover",
    explore: "Explore",
    studio: "Your Studio",
    plans: "Plans"
  };

  const STORAGE_KEY = "robeli-studio-draft-v1";

  const emptyDraft = () => ({
    name: "",
    role: "",
    headline: "",
    bio: "",
    project1: "",
    project2: "",
    email: "",
    theme: "paper",
    portrait: "none"
  });

  let studioState = emptyDraft();
  let currentFilter = "All";
  let currentQuery = "";
  let currentExampleIndex = 0;
  let activeDialog = null;
  let dialogOpener = null;
  let toastTimer;

  /* -------------------------------------------------------
     CUSTOMER WEBSITE COMPONENT
  ------------------------------------------------------- */

  function portfolio(data, options = {}) {
    const theme = themes[data.theme] || themes.paper;
    const name = data.name || "Your name";
    const role = data.role || "Your professional introduction";
    const headline = data.headline || "Your work.\nIn good company.";
    const bio = data.bio ||
      "A short introduction to what you do, how you work and what matters to you.";

    const firstProject = data.project1 || "Your first project";
    const secondProject = data.project2 || "Another piece of work";

    const portraitIndex = Number(data.portrait);
    const hasPortrait =
      data.portrait !== "none" &&
      data.portrait !== "" &&
      Number.isInteger(portraitIndex) &&
      Boolean(portraits[portraitIndex]);

    const contact = options.interactive && validEmail(data.email || "")
      ? `
        <a
          class="portfolio-contact"
          href="mailto:${escapeHTML(data.email)}"
        >
          Get in touch
        </a>
      `
      : `<span class="portfolio-contact">Let’s talk</span>`;

    return `
      <article
        class="portfolio ${options.compact ? "compact" : ""}
        ${hasPortrait ? "" : "without-photo"}"
        style="
          --site-bg:${theme.bg};
          --site-ink:${theme.ink};
          --site-accent:${theme.accent};
        "
        aria-label="${escapeHTML(name)} website preview"
      >
        <div class="portfolio-nav">
          <span class="portfolio-monogram">${escapeHTML(initials(name))}.</span>
          <span>About &nbsp; / &nbsp; Work &nbsp; / &nbsp; Contact</span>
        </div>

        <div class="portfolio-body">
          <div>
            <p class="portfolio-role">${escapeHTML(role)}</p>
            <h2 class="portfolio-title">${escapeHTML(headline)}</h2>
            <p class="portfolio-bio">${escapeHTML(bio)}</p>
            ${contact}
          </div>

          ${hasPortrait ? `
            <div class="portfolio-photo">
              <img
                src="${portraits[portraitIndex].url}"
                alt="Illustrative stock portrait"
                loading="${options.eager ? "eager" : "lazy"}"
                decoding="async"
                referrerpolicy="no-referrer"
              >
            </div>
          ` : ""}
        </div>

        <div class="portfolio-work-heading">
          <span>Selected work</span>
          <span>01 — 02</span>
        </div>

        <div class="portfolio-work">
          <section class="portfolio-project">
            <div class="project-image">
              <small>PROJECT / 01</small>
              <strong>${escapeHTML(firstProject)}</strong>
            </div>
            <h3>${escapeHTML(firstProject)}</h3>
            <p>A little context. A clearer picture.</p>
          </section>

          <section class="portfolio-project">
            <div class="project-image alt">
              <small>PROJECT / 02</small>
              <strong>${escapeHTML(secondProject)}</strong>
            </div>
            <h3>${escapeHTML(secondProject)}</h3>
            <p>The thinking behind the work.</p>
          </section>
        </div>

        <div class="portfolio-footer">
          <span>${escapeHTML(name)}</span>
          <span>${escapeHTML(data.location || "Your work. Your perspective.")}</span>
        </div>
      </article>
    `;
  }

  /* -------------------------------------------------------
     SHARED PAGE ELEMENTS
  ------------------------------------------------------- */

  function breadcrumb() {
    return `
      <div class="breadcrumb wrap">
        <span>
          <a href="./index.html">Robeli</a>
          <i aria-hidden="true"></i>
          ${escapeHTML(pageNames[page] || "Discover")}
        </span>
        <span>Personal websites for your professional work.</span>
      </div>
    `;
  }

  function cta() {
    return `
      <div class="wrap">
        <section class="cta" aria-labelledby="cta-title">
          <div>
            <h2 id="cta-title">Make your next<br>introduction clearer.</h2>
            <p>Start with your work. Find a presentation that feels like you.</p>
          </div>
          <a class="button" href="./studio.html">
            Create your preview ${icon("arrow")}
          </a>
        </section>
      </div>
    `;
  }

  function renderHeader() {
    const links = [
      ["discover", "Discover", "./index.html"],
      ["explore", "Explore", "./explore.html"],
      ["studio", "Your Studio", "./studio.html"],
      ["plans", "Plans", "./plans.html"]
    ];

    $("#site-header").innerHTML = `
      <header class="header">
        <nav class="nav wrap" aria-label="Main navigation">
          <a href="./index.html" aria-label="Robeli home">
            ${logo()}
          </a>

          <div class="nav-links">
            ${links.map(([key, label, href]) => `
              <a
                href="${href}"
                ${key === page ? 'aria-current="page"' : ""}
              >
                ${label}
              </a>
            `).join("")}
          </div>

          <a class="button small" href="./studio.html">
            Create your preview ${icon("arrow")}
          </a>
        </nav>
      </header>
    `;
  }

  function renderFooter() {
    $("#site-footer").innerHTML = `
      <footer class="footer">
        <div class="wrap">
          <div class="footer-main">
            <div class="footer-brand">
              <a href="./index.html" aria-label="Robeli home">
                ${logo()}
              </a>
              <p>Your work. Well presented.</p>
            </div>

            <div class="footer-links">
              <a href="./explore.html">Explore</a>
              <a href="./plans.html">Plans</a>
              <button type="button" data-notice="privacy">Privacy</button>
              <button type="button" data-notice="about">About this preview</button>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} Robeli. Design prototype.</span>
            <span>No account, payment or publishing is available here.</span>
          </div>
        </div>
      </footer>
    `;
  }

  /* -------------------------------------------------------
     DISCOVER
  ------------------------------------------------------- */

  function renderDiscover() {
    const people = [examples[0], examples[1], examples[3]];

    $("#main").innerHTML = `
      ${breadcrumb()}

      <div class="wrap">
        <section class="hero" aria-labelledby="hero-title">
          <div class="hero-copy">
            <span class="pill">
              <span class="status-dot" aria-hidden="true"></span>
              Your work. Well presented.
            </span>

            <h1 id="hero-title">
              Give your<br>
              work a place<br>
              <span class="marked">of its own.</span>
            </h1>

            <p>
              Create a personal website for your experience, projects and
              services—without designing from scratch.
            </p>

            <div class="hero-actions">
              <a class="button" href="./studio.html">
                Create your preview ${icon("arrow")}
              </a>
              <a class="text-link" href="./explore.html">
                See example websites ${icon("arrow")}
              </a>
            </div>

            <p class="hero-note">
              A working local preview. No account needed.
            </p>
          </div>

          <div class="hero-scene">
            <div class="scene-dots" aria-hidden="true"></div>
            <div class="scene-shape" aria-hidden="true"></div>

            <span class="float-label float-top">
              ${icon("folder")} The work, in focus.
            </span>

            <div class="hero-browser">
              <div class="browser-bar" aria-hidden="true">
                <i></i><i></i><i></i>
                <span>your-name.example</span>
              </div>
              <div id="hero-preview">
                ${portfolio(examples[0], { compact: true, eager: true })}
              </div>
            </div>

            <span class="float-label float-bottom">
              ${icon("link")} One link. A fuller picture.
            </span>

            <div class="scene-switch" role="group" aria-label="Choose a demonstration">
              ${people.map((person, index) => `
                <button
                  type="button"
                  data-scene="${person.id}"
                  aria-pressed="${index === 0}"
                >
                  ${escapeHTML(person.category)}
                </button>
              `).join("")}
            </div>

            <div class="scene-switch" role="group" aria-label="Try a palette variation" style="margin-top: 8px;">
              ${Object.entries(themes).map(([key, item], index) => `
                <button
                  type="button"
                  data-discover-palette="${key}"
                  aria-pressed="${index === 0}"
                >
                  ${escapeHTML(item.name)}
                </button>
              `).join("")}
            </div>
          </div>
        </section>

        <div class="path-grid">
          <a class="path-card card lime-card lift" href="./explore.html">
            <span class="path-index">01 / FIND YOUR STARTING POINT</span>
            <div class="path-title">
              <h2>A little inspiration.</h2>
              <span class="round-arrow">${icon("arrow")}</span>
            </div>
            <p>Explore different ways to introduce your work.</p>
          </a>

          <a class="path-card card lift" href="./studio.html">
            <span class="path-index">02 / MAKE IT YOURS</span>
            <div class="path-title">
              <h2>Your words. Your work.</h2>
              <span class="round-arrow">${icon("arrow")}</span>
            </div>
            <p>Try a real preview with your own introduction.</p>
          </a>

          <a class="path-card card dark-card lift" href="./plans.html">
            <span class="path-index">03 / LOOK AHEAD</span>
            <div class="path-title">
              <h2>Simple possibilities.</h2>
              <span class="round-arrow">${icon("arrow")}</span>
            </div>
            <p>See the proposed plans and what still needs confirming.</p>
          </a>
        </div>
      </div>

      <section class="section">
        <div class="editorial-grid wrap">
          <div class="editorial-photo card">
            <img
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85"
              alt="Notebook, laptop and materials arranged on a working desk"
              loading="lazy"
              decoding="async"
              referrerpolicy="no-referrer"
            >
            <span class="photo-caption">
              Your experience deserves more than a list.
            </span>
          </div>

          <div class="editorial-copy card">
            <span class="eyebrow">A fuller picture</span>
            <h2>There’s more to you<br>than a job title.</h2>
            <p>
              The project you took ownership of. The service you’ve shaped.
              The way you think through a problem. Put the useful details
              together in one considered place.
            </p>
            <div class="pill-row">
              <span>Your experience</span>
              <span>Your projects</span>
              <span>Your services</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section people-section">
        <div class="wrap">
          <div class="section-heading">
            <div>
              <span class="eyebrow">The Robeli Introduction</span>
              <h2 class="section-title">Different people.<br>Work worth showing.</h2>
            </div>
            <p>
              Person. Work. Next step. A simple structure, with room for
              your own professional identity.
            </p>
          </div>

          <div class="people-grid">
            ${people.map(person => `
              <article class="person-card card lift">
                <div class="person-photo">
                  <img
                    src="${portraits[Number(person.portrait)].url}"
                    alt="Illustrative stock portrait for a fictional demonstration"
                    loading="lazy"
                    decoding="async"
                    referrerpolicy="no-referrer"
                  >
                  <span class="person-label">${escapeHTML(person.category)}</span>
                </div>

                <div class="person-content">
                  <h3>Meet ${escapeHTML(person.shortName)}.</h3>
                  <p>${escapeHTML(person.description)}</p>
                  <button
                    class="text-link"
                    type="button"
                    data-preview="${person.id}"
                  >
                    See the demonstration ${icon("arrow")}
                  </button>
                </div>
              </article>
            `).join("")}
          </div>

          <p class="small-note gallery-note">
            These are fictional people and projects, not customer testimonials.
            Stock portraits are illustrative and do not identify the people named.
          </p>
        </div>
      </section>

      <section class="section process-section">
        <div class="wrap">
          <div class="section-heading">
            <div>
              <span class="eyebrow">Start with what you have</span>
              <h2 class="section-title">A clear introduction.<br>Not a complicated project.</h2>
            </div>
            <p>
              You don’t need a perfect story to begin. A few useful details
              give you something to build on.
            </p>
          </div>

          <div class="process-grid">
            ${[
              ["01", "PERSON", "Introduce yourself.", "Say what you do and what you care about. Keep it useful. Keep it human."],
              ["02", "WORK", "Show the substance.", "Add projects, practical experience or services that help explain your contribution."],
              ["03", "NEXT STEP", "Make it easy to respond.", "Give someone a clear way to get in touch when your introduction connects."]
            ].map(([number, label, title, copy]) => `
              <article class="process-card">
                <div class="level">
                  <span class="level-number">${number}</span>
                  <small>${label}</small>
                </div>
                <h3>${title}</h3>
                <p>${copy}</p>
              </article>
            `).join("")}
          </div>

          <div class="process-bottom">
            <p>Try the studio locally. Nothing is published automatically.</p>
            <a class="button lime" href="./studio.html">
              Create your preview ${icon("arrow")}
            </a>
          </div>
        </div>
      </section>

      ${cta()}
    `;
  }

  /* -------------------------------------------------------
     EXPLORE
  ------------------------------------------------------- */

  function renderExplore() {
    const categories = [
      "All",
      "Creative",
      "Professional",
      "Services",
      "Early career"
    ];

    $("#main").innerHTML = `
      ${breadcrumb()}

      <div class="wrap">
        <section class="explore-intro" aria-labelledby="explore-title">
          <div>
            <span class="eyebrow">Find your starting point</span>
            <h1 class="page-title" id="explore-title">
              A little inspiration.<br>
              <span class="marked">A lot of you.</span>
            </h1>
            <p>
              Six different introductions. Explore a direction, then bring
              your own words and work into the studio.
            </p>
          </div>

          <div class="explore-art" aria-hidden="true" inert>
            ${portfolio(examples[0], { compact: true })}
            <span class="art-sticker">Your work.<br>Your way.</span>
          </div>
        </section>

        <div class="toolbar">
          <div class="toolbar-inner">
            <div class="filters" role="group" aria-label="Filter examples">
              ${categories.map(category => `
                <button
                  type="button"
                  class="filter"
                  data-filter="${category}"
                  aria-pressed="${category === "All"}"
                >
                  ${category}
                </button>
              `).join("")}
            </div>

            <label class="search">
              <span class="sr-only">Search demonstration websites</span>
              <input
                type="search"
                id="example-search"
                placeholder="Search roles, names or work"
                autocomplete="off"
              >
            </label>
          </div>
        </div>

        <div class="results">
          <span id="result-count" role="status" aria-live="polite"></span>
          <span>Fictional examples. Real possibilities for presentation.</span>
        </div>

        <div class="gallery" id="gallery"></div>

        <div class="empty" id="empty-results" hidden>
          <h2>A fresh starting point?</h2>
          <p>No examples match these filters. Try a broader search.</p>
          <button type="button" class="button outline" data-reset-filters>
            Reset filters
          </button>
        </div>

        <p class="small-note gallery-note">
          All names, biographies and projects are fictional demonstrations.
          Portraits are illustrative stock images, not customers or endorsements.
          Website previews are not published customer websites.
        </p>

        <section class="section">
          <div class="section-heading">
            <div>
              <span class="eyebrow">Choose the useful details</span>
              <h2 class="section-title">The work comes first.</h2>
            </div>
            <p>
              You don’t have to look like everyone else to make your introduction clear.
            </p>
          </div>

          <div class="guide-grid">
            ${[
              ["person", "Begin with a person.", "A name, a clear role and a few sentences that sound like you."],
              ["folder", "Give the work context.", "Explain the question, your contribution and what you learned."],
              ["link", "Offer one next step.", "Make it clear how someone can continue the conversation."]
            ].map(([symbol, title, copy]) => `
              <article class="guide-card">
                <div class="guide-icon">${icon(symbol)}</div>
                <h3>${title}</h3>
                <p>${copy}</p>
              </article>
            `).join("")}
          </div>
        </section>
      </div>

      ${cta()}
    `;

    updateGallery();

    $("#example-search").addEventListener("input", event => {
      currentQuery = event.target.value;
      updateGallery();
    });
  }

  function updateGallery() {
    const query = currentQuery.trim().toLocaleLowerCase();

    const matches = examples.filter(example => {
      const categoryMatches =
        currentFilter === "All" || example.category === currentFilter;

      const searchableText = [
        example.name,
        example.role,
        example.category,
        example.bio,
        example.description,
        example.project1,
        example.project2
      ].join(" ").toLocaleLowerCase();

      return categoryMatches && searchableText.includes(query);
    });

    $("#gallery").innerHTML = matches.map(example => {
      const theme = themes[example.theme];

      return `
        <article class="example-card card lift">
          <div class="example-art" style="--stage:${theme.stage}">
            <div aria-hidden="true" inert>
              ${portfolio(example, { compact: true })}
            </div>

            <button
              class="art-button"
              type="button"
              data-preview="${example.id}"
              aria-label="Preview ${escapeHTML(example.name)} demonstration"
            >
              <span>View example ${icon("arrow")}</span>
            </button>
          </div>

          <div class="example-info">
            <div class="example-top">
              <h2>${escapeHTML(example.shortName)}</h2>
              <span>${escapeHTML(example.category)}</span>
            </div>
            <p>${escapeHTML(example.description)}</p>

            <div class="example-bottom">
              <span class="chip">${escapeHTML(example.role)}</span>
              <button
                class="text-link"
                type="button"
                data-preview="${example.id}"
                aria-label="View ${escapeHTML(example.name)} example"
              >
                View ${icon("arrow")}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    $("#result-count").innerHTML =
      `<strong>${matches.length}</strong> of ${examples.length} examples`;

    $("#empty-results").hidden = matches.length > 0;
    $("#gallery").hidden = matches.length === 0;
$$
("[data-filter]").forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === currentFilter)
      );
    });
  }

  /* -------------------------------------------------------
     STUDIO
  ------------------------------------------------------- */

  function cleanDraft(candidate) {
    const cleaned = emptyDraft();

    if (!candidate || typeof candidate !== "object") {
      return cleaned;
    }

    const limits = {
      name: 60,
      role: 90,
      headline: 100,
      bio: 450,
      project1: 80,
      project2: 80,
      email: 254
    };

    Object.entries(limits).forEach(([key, limit]) => {
      if (typeof candidate[key] === "string") {
        cleaned[key] = candidate[key].slice(0, limit);
      }
    });

    if (Object.prototype.hasOwnProperty.call(themes, candidate.theme)) {
      cleaned.theme = candidate.theme;
    }

    if (["none", "0", "1", "2"].includes(String(candidate.portrait))) {
      cleaned.portrait = String(candidate.portrait);
    }

    return cleaned;
  }

  function readDraft() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? cleanDraft(JSON.parse(saved)) : null;
    } catch {
      return null;
    }
  }

  function stateFromExample(example) {
    return cleanDraft({
      name: example.name,
      role: example.role,
      headline: example.headline,
      bio: example.bio,
      project1: example.project1,
      project2: example.project2,
      email: "",
      theme: example.theme,
      portrait: example.portrait
    });
  }

  function field(label, name, placeholder, maxLength, textarea = false) {
    return `
      <label class="field">
        <span>${escapeHTML(label)}</span>
        ${textarea ? `
          <textarea
            name="${name}"
            maxlength="${maxLength}"
            placeholder="${escapeHTML(placeholder)}"
          >${escapeHTML(studioState[name])}</textarea>
        ` : `
          <input
            type="${name === "email" ? "email" : "text"}"
            name="${name}"
            maxlength="${maxLength}"
            placeholder="${escapeHTML(placeholder)}"
            value="${escapeHTML(studioState[name])}"
            ${name === "name" ? 'autocomplete="name"' : ""}
            ${name === "email" ? 'autocomplete="email"' : ""}
          >
        `}
      </label>
    `;
  }

  function renderStudio() {
    const params = new URLSearchParams(window.location.search);
    const selected = examples.find(example => example.id === params.get("template"));
    const saved = readDraft();

    studioState = selected
      ? stateFromExample(selected)
      : saved || emptyDraft();

    $("#main").innerHTML = `
      ${breadcrumb()}

      <div class="wrap">
        <section class="page-intro studio-intro">
          <div>
            <span class="eyebrow">Your local studio</span>
            <h1 class="page-title">Start with you.<br>See it take shape.</h1>
          </div>
          <p>
            Try your introduction, choose a direction and download a simple
            HTML preview. Nothing is published or sent to Robeli.
          </p>
        </section>

        <div class="studio-shell">
          <form class="studio-controls" id="studio-form">
            <div class="progress-label">
              <span>Your introduction</span>
              <span id="progress-label">0 of 5 details</span>
            </div>

            <div
              class="progress-track"
              id="studio-progress"
              role="progressbar"
              aria-label="Introduction details completed"
              aria-valuemin="0"
              aria-valuemax="5"
              aria-valuenow="0"
            >
              <div class="progress-fill" id="progress-fill"></div>
            </div>

            <details class="studio-step" open>
              <summary>
                <span>Introduce yourself</span>
                <span class="step-badge">1</span>
              </summary>

              ${field("Your name", "name", "e.g. Naledi Mokoena", 60)}
              ${field("What you do", "role", "e.g. Independent designer", 90)}
              ${field("Your headline — optional", "headline", "A few words that feel like you.", 100, true)}
              ${field("A short introduction", "bio", "What do you do, and how do you approach your work?", 450, true)}

              <div class="bio-assistant">
                <button
                  type="button"
                  class="text-link"
                  data-bio-assistant
                >
                  ${icon("edit")} Bio Assistant
                </button>
                <p class="small-note">
                  Need a starting sentence? This prototype uses a local
                  writing template, not an AI service.
                </p>
              </div>
            </details>

            <details class="studio-step" open>
              <summary>
                <span>Bring in your work</span>
                <span class="step-badge">2</span>
              </summary>

              ${field("First project or service", "project1", "e.g. A community research project", 80)}
              ${field("Second project or service", "project2", "e.g. A practical workshop", 80)}
              ${field("Contact email — optional", "email", "you@example.com", 254)}
            </details>

            <details class="studio-step" open>
              <summary>
                <span>Choose your direction</span>
                <span class="step-badge">3</span>
              </summary>

              <span class="control-label">Website palette</span>
              <div class="theme-options" role="group" aria-label="Website palette">
                ${Object.entries(themes).map(([key, theme]) => `
                  <button
                    class="theme-button"
                    type="button"
                    data-theme="${key}"
                    aria-pressed="${studioState.theme === key}"
                  >
                    <span class="theme-swatch" style="background:${theme.bg}">
                      <i style="background:${theme.ink}"></i>
                      <i style="background:${theme.accent}"></i>
                    </span>
                    <small>${theme.name}</small>
                  </button>
                `).join("")}
              </div>

              <span class="control-label">Illustrative portrait</span>
              <div class="portrait-options" role="group" aria-label="Illustrative portrait">
                <button
                  class="portrait-button no-photo"
                  type="button"
                  data-portrait="none"
                  aria-label="No portrait"
                  aria-pressed="${studioState.portrait === "none"}"
                >
                  ${icon("person")}
                </button>

                ${portraits.map((portrait, index) => `
                  <button
                    class="portrait-button"
                    type="button"
                    data-portrait="${index}"
                    aria-label="${portrait.label}"
                    aria-pressed="${studioState.portrait === String(index)}"
                  >
                    <img
                      src="${portrait.url}"
                      alt=""
                      loading="lazy"
                      referrerpolicy="no-referrer"
                    >
                  </button>
                `).join("")}
              </div>

              <p class="small-note">
                Stock portraits are for layout exploration only. Choose
                “No portrait” for an export without a stock image.
              </p>
            </details>

            <p class="small-note draft-notice">
              Changes stay in memory until you save a draft.
              Shared device? Clear your draft when you finish.
            </p>

            <p class="save-status" id="save-status" role="status">
              ${selected
                ? "Demonstration loaded. Replace its fictional details with your own."
                : saved
                  ? "Your saved draft has been restored."
                  : "Your draft has not been saved."}
            </p>
          </form>

          <section class="studio-stage" aria-label="Live website preview">
            <div class="stage-bar">
              <span>${icon("edit")} Live local preview</span>
              <span>Not published</span>
            </div>

            <div id="studio-preview"></div>

            <div class="completion" id="completion" hidden>
              Your key details are in place. Review your introduction,
              then save or download your preview.
            </div>
          </section>
        </div>

        <div class="studio-actions">
          <p class="small-note">
            Saving uses this browser’s local storage. Downloading creates
            a standalone HTML file, not a hosted or shareable web address.
            Portraits and fonts require an internet connection.
          </p>

          <div class="action-row">
            <button type="button" class="button outline small" data-clear-draft>
              Clear draft
            </button>
            <button type="button" class="button outline small" data-save-draft>
              Save draft
            </button>
            <button type="button" class="button small" data-download>
              Download HTML ${icon("publish")}
            </button>
          </div>
        </div>
      </div>
    `;

    const updatePreviewSoon = debounce(updateStudioPreview, 100);

    $("#studio-form").addEventListener("submit", event => {
      event.preventDefault();
    });

    $("#studio-form").addEventListener("input", event => {
      const input = event.target;

      if (!input.matches("input[name], textarea[name]")) {
        return;
      }

      if (!Object.prototype.hasOwnProperty.call(studioState, input.name)) {
        return;
      }

      studioState[input.name] = input.value;
      $("#save-status").textContent = "Unsaved changes.";
      updatePreviewSoon();
    });

    updateStudioPreview();
  }

  function updateStudioPreview() {
    const container = $("#studio-preview");

    if (!container) {
      return;
    }

    container.innerHTML = portfolio(studioState, { interactive: true });

    const completed = [
      "name",
      "role",
      "bio",
      "project1",
      "project2"
    ].filter(key => studioState[key].trim()).length;

    $("#progress-label").textContent = `${completed} of 5 details`;
    $("#progress-fill").style.width = `${completed / 5 * 100}%`;
    $("#studio-progress").setAttribute("aria-valuenow", String(completed));
    $("#completion").hidden = completed !== 5;

    
$$
("[data-theme]").forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.theme === studioState.theme)
      );
    });
$$
("[data-portrait]").forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.portrait === studioState.portrait)
      );
    });
  }

  function saveDraft() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cleanDraft(studioState))
      );

      $("#save-status").textContent = "Draft saved in this browser.";
      toast("Your draft is saved on this device.");
    } catch {
      $("#save-status").textContent =
        "This browser could not save your draft. You can still download HTML.";

      toast("Local saving is unavailable. Try downloading your preview.");
    }
  }

  function clearDraft() {
    openNotice({
      title: "Clear your draft?",
      heading: "Start with a clean page.",
      body: `
        <p>
          This removes your saved draft from this browser and clears the
          current studio. Any HTML files you downloaded are not affected.
        </p>
        <button type="button" class="button" data-confirm-clear>
          Clear my draft
        </button>
      `
    });
  }

  function confirmClearDraft() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      toast("Browser storage could not be cleared. Check your browser settings.");
      return;
    }

    studioState = emptyDraft();

    const form = $("#studio-form");

    
$$
("input[name], textarea[name]", form).forEach(input => {
      input.value = "";
    });

    $("#save-status").textContent = "Draft cleared. Nothing is saved.";
    updateStudioPreview();
    closeDialog();
    toast("Your local draft has been cleared.");

    $('input[name="name"]', form).focus();
  }

  function generateBio() {
    if (studioState.bio.trim()) {
      toast("Your bio already has text. Clear it first to try a starting sentence.");
      return;
    }

    const role = studioState.role.trim() || "professional";
    const name = studioState.name.trim().split(/\s+/)[0];

    studioState.bio =
      `${name ? `I’m ${name}, a` : "I’m a"} ${role}. ` +
      "I bring a thoughtful, practical approach to my work. " +
      "Here are a few projects that show how I think and what I do.";

    $('textarea[name="bio"]').value = studioState.bio;

    $("#save-status").textContent =
      "A template sentence was added. Edit it to reflect your actual experience.";

    updateStudioPreview();
    toast("Starting sentence added. Make it sound like you.");
  }

  /* -------------------------------------------------------
     STANDALONE HTML EXPORT
  ------------------------------------------------------- */

  function downloadHTML() {
    const emailInput = $('input[name="email"]');

    if (studioState.email.trim() && !emailInput.checkValidity()) {
      emailInput.reportValidity();
      emailInput.focus();
      return;
    }

    const data = cleanDraft(studioState);
    data.email = data.email.trim();

    const name = data.name.trim() || "My professional introduction";
    const description =
      data.bio.trim() || "Experience, projects and professional work.";

    const exportedCSS = `
      :root{color-scheme:light}
      *{box-sizing:border-box}
      body{margin:0;padding:48px 20px;background:#e8ecdf;
        font-family:Manrope,Arial,sans-serif;color:#17231f}
      main{max-width:1000px;margin:auto}
      h1,h2,h3,p{margin:0}
      p{line-height:1.8}
      a{color:inherit}
      a:focus-visible{outline:3px solid currentColor;outline-offset:5px}
      img{display:block;width:100%;height:100%;object-fit:cover}
      .portfolio{padding:50px;border-radius:16px;
        background:var(--site-bg);color:var(--site-ink);
        overflow-wrap:anywhere}
      .portfolio-nav{display:flex;justify-content:space-between;
        align-items:center;gap:20px;font-size:12px}
      .portfolio-monogram{font-size:28px;font-weight:700}
      .portfolio-body{display:grid;grid-template-columns:1fr .75fr;
        gap:45px;align-items:center;margin-top:55px}
      .portfolio-role{font-size:14px}
      .portfolio-title{margin-top:15px;font-size:clamp(38px,6vw,68px);
        line-height:1.05;letter-spacing:-.065em;white-space:pre-line}
      .portfolio-bio{margin-top:23px;font-size:15px}
      .portfolio-contact{display:inline-block;margin-top:25px;
        padding:13px 18px;border-radius:7px;background:var(--site-ink);
        color:var(--site-bg);text-decoration:none;font-size:13px}
      .portfolio-photo{height:360px;overflow:hidden;
        border-radius:180px 180px 10px 10px;background:var(--site-accent)}
      .portfolio-photo img{object-position:center 28%}
      .without-photo .portfolio-body{grid-template-columns:1fr}
      .portfolio-work-heading{display:flex;justify-content:space-between;
        gap:15px;margin:55px 0 18px;font-size:13px;font-weight:600}
      .portfolio-work{display:grid;grid-template-columns:1fr 1fr;gap:24px}
      .project-image{position:relative;display:flex;flex-direction:column;
        align-items:start;justify-content:space-between;height:210px;
        padding:24px;overflow:hidden;border-radius:8px;
        background:var(--site-accent);color:var(--site-ink)}
      .project-image:after{content:"";position:absolute;width:190px;
        height:190px;right:-30px;bottom:-60px;border:1px solid;
        border-radius:50%}
      .project-image.alt{background:var(--site-ink);color:var(--site-bg)}
      .project-image small,.project-image strong{position:relative;z-index:1}
      .project-image small{font-size:10px;letter-spacing:.1em}
      .project-image strong{max-width:90%;font-size:35px;
        line-height:1.05;letter-spacing:-.05em}
      .portfolio-project h3{margin-top:14px;font-size:16px}
      .portfolio-project p{margin-top:5px;font-size:12px}
      .portfolio-footer{display:flex;justify-content:space-between;
        gap:20px;margin-top:45px;padding-top:20px;border-top:1px solid;
        font-size:11px}
      .export-note{margin:20px 0 0;font-size:11px;color:#445346;
        text-align:center;line-height:1.8}
      @media(max-width:650px){
        body{padding:16px}
        .portfolio{padding:26px}
        .portfolio-body{grid-template-columns:1fr;gap:25px;margin-top:35px}
        .portfolio-photo{height:300px;max-width:300px}
        .portfolio-work{grid-template-columns:1fr}
        .portfolio-nav{font-size:10px}
        .portfolio-footer{flex-direction:column;gap:8px}
      }
    `;

    const siteContent = portfolio(data, { interactive: true })
      .replace(
        '<h2 class="portfolio-title">',
        '<h1 class="portfolio-title">'
      )
      .replace(
        `${escapeHTML(data.headline || "Your work.\nIn good company.")}</h2>`,
        `${escapeHTML(data.headline || "Your work.\nIn good company.")}</h1>`
      );

    const documentHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHTML(description)}">
  <title>${escapeHTML(name)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&display=swap" rel="stylesheet">
  <style>${exportedCSS}</style>
</head>
<body>
  <main>
    ${siteContent}
  </main>
  <p class="export-note">
    Local preview exported from the Robeli studio.
    ${data.portrait !== "none"
      ? "Includes an illustrative stock portrait, not a verified portrait of the named person."
      : ""}
  </p>
</body>
</html>`;

    const blob = new Blob([documentHTML], {
      type: "text/html;charset=utf-8"
    });

    const objectURL = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    const filename = (data.name || "my-robeli-preview")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "robeli-preview";

    anchor.href = objectURL;
    anchor.download = `${filename}.html`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => URL.revokeObjectURL(objectURL), 10000);

    toast("HTML download requested. Your preview has not been published.");
  }

  /* -------------------------------------------------------
     PLANS
  ------------------------------------------------------- */

  function renderPlans() {
  const faqs = [
    [
      "Are these final South African prices?",
      "No. The rand figures use the GTM document’s illustrative R17 per US dollar assumption. They are not live currency conversions or approved checkout prices. Final rand prices, taxes and payment terms require approval."
    ],
    [
      "Are these monthly or annual amounts?",
      "All displayed plan amounts represent a full year. They are not monthly charges. If subscriptions become available, the full annual upfront charge and renewal terms must be shown before payment."
    ],
    [
      "What is included in each plan?",
      "The plan names and annual USD planning prices are specified, but delivery details remain subject to approval. Each card lists scope that must be confirmed, not a list of guaranteed included features."
    ],
    [
      "Is a domain included?",
      "Domain registration, renewal costs, ownership, transfer arrangements and setup support have not been confirmed. Do not assume a free domain or included renewal."
    ],
    [
      "What does Professional + Email mean?",
      "The email service must be defined before this plan is sold: mailbox or forwarding, storage, sending limits, recovery, setup and support. Displaying an existing email address is not the same as providing email hosting."
    ],
    [
      "Can I buy or publish here?",
      "No. This prototype has no checkout, payment collection, hosting or publishing service. You can use the local studio, save a browser draft and download an HTML preview."
    ],
    [
      "Is the launch pack or AI access included?",
      "Not in this prototype. The GTM document describes potential launch-pack benefits and bounded AI access subject to readiness, approved allowances, expiry and operating controls. These are not offered here."
    ]
  ];

  $("#main").innerHTML = `
    ${breadcrumb()}

    <div class="wrap">
      <section class="page-intro" aria-labelledby="plans-title">
        <div>
          <span class="eyebrow">Annual plans · Planning preview</span>

          <h1 class="page-title" id="plans-title">
            A place for your work.<br>
            A clearer way forward.
          </h1>
        </div>

        <p>
          Explore the proposed annual plans. Rand illustrations are shown
          for local context. Final checkout prices and service inclusions
          still require approval.
        </p>
      </section>

      <aside
        class="pricing-disclosure"
        aria-labelledby="pricing-disclosure-title"
      >
        <h2 id="pricing-disclosure-title">
          A clear distinction: illustration, not checkout.
        </h2>

        <p>
          The GTM planning prices are \$30, \$50 and \$65 USD per year.
          The rand figures below use the document’s R17/USD modelling
          assumption—not a live exchange rate.
          No purchases are available in this prototype.
        </p>
      </aside>

      <div class="plan-grid">
        ${planData.map((plan, index) => `
          <article class="plan card ${plan.featured ? "featured" : ""}">
            <div class="plan-heading">
              <h2>${escapeHTML(plan.name)}</h2>
              <span class="plan-icon">${icon(plan.icon)}</span>
            </div>

            <p class="plan-description">
              ${escapeHTML(plan.description)}
            </p>

            <div class="plan-price-block">
              <p class="plan-price-label">
                Illustrative annual amount
              </p>

              <p class="price">
                <span class="price-amount">
                  ${formatPlanPrice(plan)}
                </span>
                <span class="price-period">/ year</span>
              </p>

              <p class="plan-usd-price">
                ${formatPlanPrice(plan, "USD")} USD / year
                · planning price
              </p>

              <p class="billing">
                Full-year amount, not a monthly charge.
              </p>
            </div>

            <h3 class="plan-scope-title">
              Scope to confirm before sale
            </h3>

            <ul class="plan-scope">
              ${plan.features.map(feature => `
                <li>${escapeHTML(feature)}</li>
              `).join("")}
            </ul>

            <button
              type="button"
              class="button full ${plan.featured ? "lime" : "outline"}"
              data-plan="${index}"
            >
              Review plan details ${icon("arrow")}
            </button>

            <p class="plan-note">
              Not available to purchase.
              Final price, inclusions and terms are unconfirmed.
            </p>
          </article>
        `).join("")}
      </div>

      <p class="small-note pricing-note">
        Final South African pricing must account for settlement currency,
        payment fees, tax treatment, delivery costs and margin.
        Domain registration, renewals, email provision, support,
        cancellation and refund terms must be confirmed before sale.
        No payment details are collected here.
      </p>

      <section class="faq-layout" aria-labelledby="faq-title">
        <div>
          <span class="eyebrow">A few useful answers</span>

          <h2 id="faq-title">
            Good questions.<br>
            Plain answers.
          </h2>

          <p>
            Understand the plan, the annual amount and the service
            before making a commitment.
          </p>
        </div>

        <div>
          ${faqs.map(([question, answer]) => `
            <details class="faq-item">
              <summary>${escapeHTML(question)}</summary>
              <p>${escapeHTML(answer)}</p>
            </details>
          `).join("")}
        </div>
      </section>
    </div>

    ${cta()}
  `;
}

  /* -------------------------------------------------------
     DIALOG SYSTEM
  ------------------------------------------------------- */

  function setupDialogs() {
    const container = document.createElement("div");

    container.innerHTML = `
      <dialog id="preview-dialog" aria-labelledby="preview-dialog-title"></dialog>

      <dialog
        id="notice-dialog"
        class="notice-dialog"
        aria-labelledby="notice-dialog-title"
      ></dialog>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `;

    document.body.appendChild(container);

    
$$
("dialog").forEach(dialog => {
      dialog.addEventListener("close", () => {
        if (activeDialog !== dialog) {
          return;
        }

        activeDialog = null;
        document.body.classList.remove("modal-open");

        const opener = dialogOpener;
        dialogOpener = null;

        if (opener && opener.isConnected) {
          opener.focus();
        }
      });

      dialog.addEventListener("click", event => {
        if (event.target !== dialog) {
          return;
        }

        const rect = dialog.getBoundingClientRect();

        const outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;

        if (outside) {
          closeDialog();
        }
      });
    });
  }

  function showDialog(dialog) {
    if (activeDialog === dialog && dialog.open) {
      return;
    }

    if (activeDialog) {
      activeDialog.close();
    }

    dialogOpener = document.activeElement;
    activeDialog = dialog;
    document.body.classList.add("modal-open");
    dialog.showModal();
  }

  function closeDialog() {
    if (activeDialog) {
      activeDialog.close();
    }
  }

  function openExample(id, preserveFocus = false) {
    const index = examples.findIndex(example => example.id === id);

    if (index < 0) {
      return;
    }

    currentExampleIndex = index;

    const example = examples[index];
    const theme = themes[example.theme];
    const dialog = $("#preview-dialog");

    const previousFocus = preserveFocus
      ? document.activeElement?.dataset?.paginate
      : null;

    dialog.innerHTML = `
      <div class="dialog-bar">
        <h2 id="preview-dialog-title">
          ${escapeHTML(example.name)} · Demonstration
        </h2>
        <button
          type="button"
          class="close-dialog"
          data-close-dialog
          aria-label="Close website preview"
          autofocus
        >
          ${icon("close")}
        </button>
      </div>

      <div class="dialog-layout">
        <div class="dialog-stage" style="--stage:${theme.stage}">
          ${portfolio(example)}
        </div>

        <aside class="dialog-sidebar">
          <span class="eyebrow">${escapeHTML(example.category)}</span>
          <h3>${escapeHTML(example.role)}</h3>
          <p>${escapeHTML(example.description)}</p>

          <ul>
            ${example.features.map(feature => `
              <li>${escapeHTML(feature)}</li>
            `).join("")}
          </ul>

          <div class="palette" aria-label="${theme.name} palette">
            <span style="background:${theme.bg}" title="Background"></span>
            <span style="background:${theme.ink}" title="Text"></span>
            <span style="background:${theme.accent}" title="Accent"></span>
          </div>

          <a
            class="button"
            href="./studio.html?template=${encodeURIComponent(example.id)}"
          >
            Try this direction ${icon("arrow")}
          </a>

          <p class="small-note">
            Fictional name, biography and projects. Illustrative stock portrait.
            Sample navigation and contact text are visual only.
          </p>
        </aside>
      </div>

      <div class="dialog-bottom">
        <span>${index + 1} of ${examples.length} demonstrations</span>
        <div class="dialog-pagination">
          <button type="button" class="pagination-button" data-paginate="-1">
            Previous
          </button>
          <button type="button" class="pagination-button" data-paginate="1">
            Next
          </button>
        </div>
      </div>
    `;

    showDialog(dialog);

    if (previousFocus) {
      $(`[data-paginate="${previousFocus}"]`, dialog)?.focus();
    }
  }

  function openNotice({ title, heading, body }) {
    const dialog = $("#notice-dialog");

    dialog.innerHTML = `
      <div class="dialog-bar">
        <h2 id="notice-dialog-title">${escapeHTML(title)}</h2>
        <button
          type="button"
          class="close-dialog"
          data-close-dialog
          aria-label="Close dialog"
          autofocus
        >
          ${icon("close")}
        </button>
      </div>

      <div class="notice-body">
        <h3>${escapeHTML(heading)}</h3>
        ${body}
      </div>
    `;

    showDialog(dialog);
  }

  function openPlan(index) {
    const plan = planData[index];

    if (!plan) {
      return;
    }

    openNotice({
      title: `${plan.name} · Proposed plan`,
      heading: "Explore first. No checkout here.",
      body: `
        <p>
          The proposed ${escapeHTML(plan.name)} price is
          <strong>
$$
{plan.price} USD per year</strong>.
          This is not a live offer or confirmed service commitment.
        </p>

        <ul>
          ${plan.features.map(feature => `
            <li>${escapeHTML(feature)}</li>
          `).join("")}
        </ul>

        <p>
          Final inclusions, domain costs, taxes, renewal pricing,
          service limits and cancellation terms must be confirmed
          before any purchase is offered.
        </p>

        <a class="button" href="./studio.html">
          Try the local studio ${icon("arrow")}
        </a>
      `
    });
  }

  function openInformation(type) {
    if (type === "privacy") {
      openNotice({
        title: "Prototype privacy",
        heading: "Your draft stays local.",
        body: `
          <p>
            This prototype does not include account creation, a Robeli
            backend, analytics code or payment collection.
            Studio text is held in page memory unless you select
            “Save draft”.
          </p>

          <p>
            Saving stores your draft—including any email address you
            entered—in this browser’s local storage. Other people using
            the same browser profile may be able to access it.
            “Clear draft” removes this application’s saved draft.
          </p>

          <p>
            Google Fonts and externally hosted stock images are requested
            when used. Those requests disclose connection information,
            such as your IP address, to the respective providers.
            Downloaded previews may also request those resources.
          </p>

          <p>
            A downloaded HTML file contains the text and contact details
            in your preview. Review it before sharing. This notice describes
            this prototype only, not a future production service.
          </p>
        `
      });

      return;
    }

    openNotice({
      title: "About this preview",
      heading: "The work, in focus.",
      body: `
        <p>
          Robeli is presented here as a personal-website product for
          professional experience, projects and services.
          The design follows the direction:
          <strong>Your work. Well presented.</strong>
        </p>

        <p>
          This prototype includes example browsing, local editing,
          explicit browser draft saving and HTML download.
          It does not include accounts, hosting, publishing, live email
          provision, payments or an AI service.
        </p>

        <p>
          Demonstration identities and projects are fictional.
          Stock photographs are illustrative, not customer endorsements.
          The custom open-frame mark and proposed plans require appropriate
          review before commercial launch.
        </p>
      `
    });
  }

  /* -------------------------------------------------------
     STATUS MESSAGES
  ------------------------------------------------------- */

  function toast(message) {
    const element = $("#toast");

    if (!element) {
      return;
    }

    window.clearTimeout(toastTimer);
    element.textContent = message;
    element.classList.add("show");

    toastTimer = window.setTimeout(() => {
      element.classList.remove("show");
    }, 4200);
  }

  /* -------------------------------------------------------
     IMAGE FALLBACK
  ------------------------------------------------------- */

  function setupImageFallback() {
    document.addEventListener("error", event => {
      const image = event.target;

      if (!(image instanceof HTMLImageElement)) {
        return;
      }

      if (image.dataset.fallbackApplied) {
        return;
      }

      image.dataset.fallbackApplied = "true";

      const fallback = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="700"
             viewBox="0 0 600 700">
          <rect width="600" height="700" fill="#dce3d4"/>
          <circle cx="300" cy="240" r="100" fill="#a8b7a0"/>
          <path d="M100 650v-80a200 200 0 0 1 400 0v80"
                fill="#a8b7a0"/>
          <path d="M40 125V40h85M475 660h85v-85"
                fill="none" stroke="#245b45" stroke-width="10"/>
        </svg>
      `;

      image.src =
        `data:image/svg+xml;charset=utf-8,${encodeURIComponent(fallback)}`;

      image.alt = "Image unavailable; decorative placeholder";
    }, true);
  }

  /* -------------------------------------------------------
     GLOBAL INTERACTIONS
  ------------------------------------------------------- */

  function setupEvents() {
    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const control = event.target.closest("button");

      if (!control) {
        return;
      }

      if (control.hasAttribute("data-close-dialog")) {
        closeDialog();
        return;
      }

      if (control.dataset.preview) {
        openExample(control.dataset.preview);
        return;
      }

      if (control.dataset.paginate) {
        const direction = Number(control.dataset.paginate);

        const nextIndex =
          (currentExampleIndex + direction + examples.length) %
          examples.length;

        openExample(examples[nextIndex].id, true);
        return;
      }

      if (control.dataset.notice) {
        openInformation(control.dataset.notice);
        return;
      }

      if (control.hasAttribute("data-plan")) {
        openPlan(Number(control.dataset.plan));
        return;
      }

      if (control.dataset.scene) {
        const example = examples.find(
          item => item.id === control.dataset.scene
        );

        if (!example) {
          return;
        }

        $("#hero-preview").innerHTML = portfolio(example, {
          compact: true,
          eager: true
        });

        $$("[data-scene]").forEach(button => {
          button.setAttribute(
            "aria-pressed",
            String(button === control)
          );
        });

        return;
      }

      if (control.dataset.discoverPalette) {
        const chosenPalette = control.dataset.discoverPalette;
        const activeSceneId =
          $("[data-scene][aria-pressed='true']")?.dataset.scene || examples[0].id;
        const baseExample =
          examples.find(item => item.id === activeSceneId) || examples[0];

        $("#hero-preview").innerHTML = portfolio(
          { ...baseExample, theme: chosenPalette },
          { compact: true, eager: true }
        );

        $$("[data-discover-palette]").forEach(button => {
          button.setAttribute(
            "aria-pressed",
            String(button === control)
          );
        });

        return;
      }

      if (control.hasAttribute("data-filter")) {
        currentFilter = control.dataset.filter;
        updateGallery();
        return;
      }

      if (control.hasAttribute("data-reset-filters")) {
        currentFilter = "All";
        currentQuery = "";
        $("#example-search").value = "";
        updateGallery();
        $("#example-search").focus();
        return;
      }

      if (control.dataset.theme) {
        studioState.theme = control.dataset.theme;
        const saveStatus = $("#save-status");
        if (saveStatus) saveStatus.textContent = "Unsaved changes.";
        updateStudioPreview();
        return;
      }

      if (control.hasAttribute("data-portrait")) {
        studioState.portrait = control.dataset.portrait;
        const saveStatus = $("#save-status");
        if (saveStatus) saveStatus.textContent = "Unsaved changes.";
        updateStudioPreview();
        return;
      }

      if (control.hasAttribute("data-bio-assistant")) {
        generateBio();
        return;
      }

      if (control.hasAttribute("data-save-draft")) {
        saveDraft();
        return;
      }

      if (control.hasAttribute("data-clear-draft")) {
        clearDraft();
        return;
      }

      if (control.hasAttribute("data-confirm-clear")) {
        confirmClearDraft();
        return;
      }

      if (control.hasAttribute("data-download")) {
        downloadHTML();
      }
    });
  }

  /* -------------------------------------------------------
     INITIALISE
  ------------------------------------------------------- */

  function initialise() {
    setupImageFallback();
    renderHeader();
    renderFooter();
    setupDialogs();
    setupEvents();

    const renderers = {
      discover: renderDiscover,
      explore: renderExplore,
      studio: renderStudio,
      plans: renderPlans
    };

    (renderers[page] || renderDiscover)();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialise, {
      once: true
    });
  } else {
    initialise();
  }
})();