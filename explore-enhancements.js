/* =========================================================
   ROBELI — EXPLORE GALLERY
   Independent enhancement. Load AFTER app.js.
========================================================= */

(() => {
  "use strict";

  if (document.body.dataset.page !== "explore") return;

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const 
$$
= (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  const esc = (value = "") =>
    String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);

  const image = id =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=85`;

  const palettes = {
    paper: { name: "Paper", bg: "#fffefa", ink: "#17231f", accent: "#d6f266", stage: "#e2e8d7" },
    clay: { name: "Clay", bg: "#fbf4ed", ink: "#422c29", accent: "#efb796", stage: "#e8d9cc" },
    coast: { name: "Coast", bg: "#f2f7fa", ink: "#163445", accent: "#b8dcd9", stage: "#d7e5e7" },
    sand: { name: "Sand & Sage", bg: "#f6f3e8", ink: "#1f2a24", accent: "#b7cf9a", stage: "#dfe6d5" },
    plum: { name: "Plum & Mist", bg: "#faf6fc", ink: "#2c1e36", accent: "#d8c2eb", stage: "#e6dfec" }
  };

  let activePaletteOverride = "default";
  let activeTemplateOverride = "default";

  /*
    Fictional identities; illustrative stock portraits.
    Do not treat a name as a statement of a model's identity
    or infer ethnicity from appearance.
  */

  const examples = [
    {
      id: "naledi",
      name: "Naledi Mokoena",
      firstName: "Naledi",
      role: "Brand designer",
      category: "Creative",
      location: "Johannesburg",
      template: "frame",
      palette: "paper",
      bg: "#fffefa",
      ink: "#17231f",
      accent: "#d6f266",
      stage: "#e2e8d7",
      photo: image("photo-1531123897727-8f129e1688ce"),
      headline: "Thoughtful brands.\nMade human.",
      bio:
        "I help independent businesses express what makes them different, " +
        "through clear ideas and considered design.",
      description:
        "A balanced introduction with a strong portrait and selected brand work.",
      projects: [
        {
          title: "A fresh perspective",
          description: "A visual identity exploration for an independent business."
        },
        {
          title: "Everyday, considered",
          description: "Packaging concepts built around clarity and practical use."
        }
      ]
    },
    {
      id: "aisha",
      name: "Aisha Khan",
      firstName: "Aisha",
      role: "Independent writer",
      category: "Creative",
      location: "Cape Town",
      template: "journal",
      palette: "clay",
      bg: "#fbf4ed",
      ink: "#422c29",
      accent: "#efb796",
      stage: "#e8d9cc",
      photo: image("photo-1580489944761-15a19d654956"),
      headline: "The right words.\nA clearer story.",
      bio:
        "I write useful, thoughtful stories for organisations with something " +
        "meaningful to say. My work brings research and a human perspective together.",
      description:
        "An editorial layout that gives writing, perspective and context more space.",
      projects: [
        {
          title: "Stories worth telling",
          description: "An editorial series exploring the people behind everyday services."
        },
        {
          title: "A useful field guide",
          description: "A practical publication that turns a complex subject into a clear introduction."
        }
      ]
    },
    {
      id: "daniel",
      name: "Daniel Petersen",
      firstName: "Daniel",
      role: "Web developer",
      category: "Professional",
      location: "Gqeberha",
      template: "canvas",
      palette: "coast",
      bg: "#f2f7fa",
      ink: "#163445",
      accent: "#b8dcd9",
      stage: "#d7e5e7",
      photo: image("photo-1500648767791-00dcc994a43e"),
      headline: "Useful websites.\nCarefully built.",
      bio:
        "I build straightforward digital experiences with an emphasis on " +
        "clarity, accessibility and reliable execution.",
      description:
        "A confident, poster-like introduction with project work close behind.",
      projects: [
        {
          title: "A simpler booking flow",
          description: "A concept for making appointment booking easier to understand."
        },
        {
          title: "A community resource",
          description: "A small directory designed around practical information and clear navigation."
        }
      ]
    },
    {
      id: "priya",
      name: "Priya Naidoo",
      firstName: "Priya",
      role: "Independent consultant",
      category: "Services",
      location: "Durban",
      template: "frame",
      palette: "sand",
      bg: "#f6f3e8",
      ink: "#1f2a24",
      accent: "#b7cf9a",
      stage: "#dfe6d5",
      photo: image("photo-1534528741775-53994a69daeb"),
      headline: "Clearer priorities.\nPractical progress.",
      bio:
        "I work with small teams to untangle competing priorities, " +
        "shape manageable plans and make their next step clearer.",
      description:
        "A warm service-led presentation, with room to explain a practical approach.",
      projects: [
        {
          title: "From idea to action",
          description: "A sample planning engagement that connects priorities to practical next steps."
        },
        {
          title: "A focused workshop",
          description: "A workshop format for helping a team reach a shared understanding."
        }
      ]
    },
    {
      id: "thabo",
      name: "Thabo Dlamini",
      firstName: "Thabo",
      role: "Operations professional",
      category: "Professional",
      location: "Pretoria",
      template: "journal",
      palette: "coast",
      bg: "#f2f7fa",
      ink: "#163445",
      accent: "#b8dcd9",
      stage: "#d6e0e7",
      photo: image("photo-1506794778202-cad84cf45f1d"),
      headline: "Good systems.\nBetter working days.",
      bio:
        "I bring structure to complex work. My focus is on useful processes, " +
        "clear handovers and helping teams see what needs to happen next.",
      description:
        "An experience-led layout that makes practical improvements easy to explain.",
      projects: [
        {
          title: "A smoother handover",
          description: "A documented process for keeping important operational details together."
        },
        {
          title: "Making progress visible",
          description: "A reporting concept that helps a team understand priorities and blockers."
        }
      ]
    },
    {
      id: "mei",
      name: "Mei Chen",
      firstName: "Mei",
      role: "Early-career researcher",
      category: "Early career",
      location: "Cape Town",
      template: "canvas",
      palette: "plum",
      bg: "#faf6fc",
      ink: "#2c1e36",
      accent: "#d8c2eb",
      stage: "#e6dfec",
      photo: image("photo-1524504388940-b1c1722653e1"),
      headline: "Curious questions.\nCareful thinking.",
      bio:
        "I turn questions into structured research, clear findings and useful " +
        "recommendations. These projects introduce how I approach a problem.",
      description:
        "A fresh, expressive layout that puts transferable work ahead of a job title.",
      projects: [
        {
          title: "Listening closely",
          description: "A sample qualitative research project centred on everyday experiences."
        },
        {
          title: "Making findings useful",
          description: "A visual report that connects research observations to practical recommendations."
        }
      ]
    }
  ];

  let category = "All";
  let query = "";
  let opener = null;
  let resizeObserver;

  function titleCase(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function portrait(person) {
    return `
      <div class="rx-photo">
        <img
          src="${person.photo}"
          alt="Illustrative stock portrait for a fictional example"
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
        >
      </div>
    `;
  }

  function contact() {
    return '<span class="rx-contact">Start a conversation ↗</span>';
  }

  function projects(person) {
    return `
      <section>
        <div class="rx-work-heading">
          <strong>Selected work</strong>
          <span>01 — 02</span>
        </div>

        <div class="rx-projects">
          ${person.projects.map((project, index) => `
            <article class="rx-project">
              <div class="rx-project-art" aria-hidden="true">
                <strong>0${index + 1}</strong>
              </div>
              <h3>${esc(project.title)}</h3>
              <p>${esc(project.description)}</p>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function effectivePerson(person) {
    const chosenPalette =
      activePaletteOverride !== "default" ? palettes[activePaletteOverride] : null;
    const chosenTemplate =
      activeTemplateOverride !== "default" ? activeTemplateOverride : person.template;

    return {
      ...person,
      template: chosenTemplate,
      palette: chosenPalette ? activePaletteOverride : person.palette,
      bg: chosenPalette ? chosenPalette.bg : person.bg,
      ink: chosenPalette ? chosenPalette.ink : person.ink,
      accent: chosenPalette ? chosenPalette.accent : person.accent,
      stage: chosenPalette ? chosenPalette.stage : person.stage
    };
  }

  function website(person) {
    const heading = `
      <h2 class="rx-site-title">${esc(person.headline)}</h2>
    `;

    const bio = `
      <p class="rx-site-bio">${esc(person.bio)}</p>
    `;

    const role = `
      <p class="rx-site-role">${esc(person.role)}</p>
    `;

    let content;

    if (person.template === "journal") {
      content = `
        <div class="rx-journal-layout">
          <aside class="rx-journal-profile">
            ${portrait(person)}
            <h3>${esc(person.name)}</h3>
            ${role}
            ${contact()}
          </aside>

          <div>
            ${heading}
            ${bio}
            ${projects(person)}
          </div>
        </div>
      `;
    } else if (person.template === "canvas") {
      content = `
        <section class="rx-canvas-hero">
          ${role}
          ${heading}

          <div class="rx-canvas-bottom">
            ${portrait(person)}
            <div>
              ${bio}
              ${contact()}
            </div>
          </div>
        </section>

        ${projects(person)}
      `;
    } else {
      content = `
        <section class="rx-frame-hero">
          <div>
            ${role}
            ${heading}
            ${bio}
            ${contact()}
          </div>

          ${portrait(person)}
        </section>

        ${projects(person)}
      `;
    }

    return `
      <article
        class="rx-site rx-site--${person.template}"
        style="
          --rx-bg:${person.bg};
          --rx-ink:${person.ink};
          --rx-accent:${person.accent};
        "
      >
        <div class="rx-site-body">
          <header class="rx-site-nav">
            <strong>${esc(person.name)}</strong>
            <span>About / Work / Contact</span>
          </header>

          ${content}

          <footer class="rx-site-footer">
            <span>${esc(person.name)}</span>
            <span>${esc(person.location)}</span>
          </footer>
        </div>
      </article>
    `;
  }

  /*
    Pass the example into Studio without depending on
    private variables inside the existing app.js.
  */

  function studioLink(person) {
    const payload = {
      name: person.name,
      role: person.role,
      headline: person.headline,
      bio: person.bio,
      location: person.location,
      template: person.template,
      palette: person.palette,
      photo: person.photo,
      email: "",
      projects: person.projects.map((project, index) => ({
        title: project.title,
        type: "Selected project / 0" + (index + 1),
        description: project.description
      }))
    };

    return "./studio.html#example=" +
      encodeURIComponent(JSON.stringify(payload));
  }

  function renderPage() {
    $("#main").innerHTML = `
      <div class="rx wrap">
        <section class="rx-intro">
          <div>
            <span class="eyebrow">The Robeli Introduction</span>
            <h1>Different work.<br><span class="marked">Different ways in.</span></h1>
          </div>

          <p>
            Three distinct layouts. Six individual introductions.
            Find a direction, then make room for your own perspective.
          </p>
        </section>

        <div class="rx-toolbar">
          <div class="rx-filters" role="group" aria-label="Filter demonstrations">
            ${["All", "Creative", "Professional", "Services", "Early career"]
              .map(item => `
                <button
                  type="button"
                  class="rx-filter"
                  data-rx-filter="${item}"
                  aria-pressed="${item === "All"}"
                >${item}</button>
              `).join("")}
          </div>

          <label>
            <span class="sr-only">Search examples</span>
            <input
              type="search"
              class="rx-search"
              id="rx-search"
              placeholder="Search people, roles or layouts"
            >
          </label>
        </div>

        <div class="rx-toolbar" aria-label="Customize layout and palette variations">
          <div class="rx-filters" role="group" aria-label="Template variation">
            ${[["default", "Original layout"], ["frame", "Frame"], ["journal", "Journal"], ["canvas", "Canvas"]]
              .map(([key, label]) => `
                <button
                  type="button"
                  class="rx-filter"
                  data-rx-template="${key}"
                  aria-pressed="${activeTemplateOverride === key}"
                >${label}</button>
              `).join("")}
          </div>

          <div class="rx-filters" role="group" aria-label="Palette variation">
            <button
              type="button"
              class="rx-filter"
              data-rx-palette="default"
              aria-pressed="${activePaletteOverride === "default"}"
            >Default palettes</button>
            ${Object.entries(palettes).map(([key, item]) => `
              <button
                type="button"
                class="rx-filter"
                data-rx-palette="${key}"
                aria-pressed="${activePaletteOverride === key}"
              >${item.name}</button>
            `).join("")}
          </div>
        </div>

        <p class="rx-results" id="rx-results" role="status" aria-live="polite"></p>

        <div class="rx-grid" id="rx-grid"></div>

        <div class="rx-empty" id="rx-empty" hidden>
          <h2>No matching introductions.</h2>
          <p>Try another role, layout or name.</p>
          <button type="button" class="text-link" data-rx-reset>
            Reset filters ↗
          </button>
        </div>

        <p class="rx-note">
          Fictional identities, biographies and projects.
          Portraits are illustrative stock images—not verified photographs
          of the named people or customer endorsements.
          Preview navigation and contact labels are visual demonstrations.
        </p>
      </div>
    `;

    $("#rx-search").addEventListener("input", event => {
      query = event.target.value;
      renderCards();
    });

    renderCards();
  }

  function renderCards() {
    const term = query.trim().toLowerCase();

    const filtered = examples.filter(person => {
      const matchesCategory =
        category === "All" || person.category === category;

      const text = [
        person.name,
        person.role,
        person.category,
        person.template,
        person.description
      ].join(" ").toLowerCase();

      return matchesCategory && text.includes(term);
    });

    $("#rx-grid").innerHTML = filtered.map(person => `
      <article class="rx-card">
        <button
          type="button"
          class="rx-thumbnail"
          data-rx-preview="${person.id}"
          style="--rx-stage:${person.stage}"
          aria-label="Preview ${esc(person.name)} in the ${titleCase(person.template)} layout"
        >
          <div class="rx-thumbnail-screen" aria-hidden="true" inert>
            ${website(effectivePerson(person))}
          </div>
          <span class="rx-thumbnail-label">
            Explore ${titleCase(person.template)} ↗
          </span>
        </button>

        <div class="rx-card-info">
          <div class="rx-card-heading">
            <h2>Meet ${esc(person.firstName)}.</h2>
            <span class="rx-tag">${titleCase(person.template)}</span>
          </div>

          <p class="rx-role">
            ${esc(person.role)} · ${esc(person.location)}
          </p>

          <p class="rx-description">${esc(person.description)}</p>

          <div class="rx-card-footer">
            <span>${esc(person.category)}</span>
            <button
              type="button"
              class="rx-preview-link"
              data-rx-preview="${person.id}"
            >See the website ↗</button>
          </div>
        </div>
      </article>
    `).join("");

    $("#rx-results").textContent =
      `${filtered.length} of ${examples.length} introductions`;

    $("#rx-empty").hidden = filtered.length > 0;
$$
("[data-rx-filter]").forEach(button => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.rxFilter === category)
      );
    });

    resizeObserver?.disconnect();

    resizeObserver = new ResizeObserver(entries => {
      entries.forEach(({ target }) => {
        const screen = $(".rx-thumbnail-screen", target);
        const style = getComputedStyle(target);

        const available =
          target.clientWidth -
          parseFloat(style.paddingLeft) -
          parseFloat(style.paddingRight);

        screen.style.transform = `scale(${available / 650})`;
      });
    });

    $$(".rx-thumbnail").forEach(element => {
      resizeObserver.observe(element);
    });
  }

  function setupDialog() {
    const dialog = document.createElement("dialog");
    dialog.id = "rx-dialog";
    dialog.className = "rx-dialog";
    dialog.setAttribute("aria-labelledby", "rx-dialog-title");

    document.body.appendChild(dialog);

    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (opener?.isConnected) opener.focus();
    });

    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;

      const bounds = dialog.getBoundingClientRect();

      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        dialog.close();
      }
    });
  }

  function openPreview(id) {
    const person = examples.find(item => item.id === id);
    if (!person) return;

    const dialog = $("#rx-dialog");
    opener = document.activeElement;

    dialog.innerHTML = `
      <header class="rx-dialog-header">
        <h2 id="rx-dialog-title">
          ${esc(person.name)} · ${titleCase(person.template)} demonstration
        </h2>

        <button
          type="button"
          class="rx-close"
          data-rx-close
          aria-label="Close demonstration"
          autofocus
        >×</button>
      </header>

      <div class="rx-dialog-layout">
        <div class="rx-dialog-stage" style="--rx-stage:${person.stage}">
          ${website(effectivePerson(person))}
        </div>

        <aside class="rx-dialog-sidebar">
          <span class="eyebrow">${titleCase(person.template)}</span>
          <h3>${esc(person.role)}</h3>
          <p>${esc(person.description)}</p>

          <p>
            ${person.template === "frame"
              ? "A balanced portrait-led introduction with a clear two-column project section."
              : person.template === "journal"
                ? "An independent profile column, editorial typography and a more considered reading rhythm."
                : "An expressive headline, an accent-colour introduction and a more visual first impression."}
          </p>

          <a class="button" href="${studioLink(effectivePerson(person))}">
            Try this direction ↗
          </a>

          <p class="small-note">
            Loads fictional demonstration content into the studio.
            Replace it with your own details before sharing.
            Stock portraits are illustrative.
          </p>
        </aside>
      </div>
    `;

    document.body.classList.add("modal-open");
    dialog.showModal();
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;

      const preview = event.target.closest("[data-rx-preview]");

      if (preview) {
        openPreview(preview.dataset.rxPreview);
        return;
      }

      if (event.target.closest("[data-rx-close]")) {
        $("#rx-dialog").close();
        return;
      }

      const filter = event.target.closest("[data-rx-filter]");

      if (filter) {
        category = filter.dataset.rxFilter;
        renderCards();
        return;
      }

      const tpl = event.target.closest("[data-rx-template]");
      if (tpl) {
        activeTemplateOverride = tpl.dataset.rxTemplate;
        renderCards();
        return;
      }

      const pal = event.target.closest("[data-rx-palette]");
      if (pal) {
        activePaletteOverride = pal.dataset.rxPalette;
        renderCards();
        return;
      }

      if (event.target.closest("[data-rx-reset]")) {
        category = "All";
        query = "";
        $("#rx-search").value = "";
        renderCards();
        $("#rx-search").focus();
      }
    });
  }

  function init() {
    renderPage();
    setupDialog();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();