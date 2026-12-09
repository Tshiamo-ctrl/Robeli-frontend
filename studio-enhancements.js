(() => {
  "use strict";
  if (document.body.dataset.page !== "studio") return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = v => String(v || "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);

  const img = id =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`;

  const studioPortraits = [
    { label: "Portrait 1", url: img("photo-1531123897727-8f129e1688ce") },
    { label: "Portrait 2", url: img("photo-1500648767791-00dcc994a43e") },
    { label: "Portrait 3", url: img("photo-1580489944761-15a19d654956") },
    { label: "Portrait 4", url: img("photo-1506794778202-cad84cf45f1d") },
    { label: "Portrait 5", url: img("photo-1534528741775-53994a69daeb") },
    { label: "Portrait 6", url: img("photo-1524504388940-b1c1722653e1") }
  ];

  const studioPalettes = {
    paper: { name: "Paper", bg: "#fffefa", ink: "#17231f", accent: "#d6f266" },
    clay: { name: "Clay", bg: "#fbf4ed", ink: "#422c29", accent: "#efb796" },
    coast: { name: "Coast", bg: "#f2f7fa", ink: "#163445", accent: "#b8dcd9" },
    sand: { name: "Sand", bg: "#f6f3e8", ink: "#1f2a24", accent: "#b7cf9a" },
    plum: { name: "Plum", bg: "#faf6fc", ink: "#2c1e36", accent: "#d8c2eb" }
  };

  const complexGreyedFeatures = [
    { title: "Custom domain & SSL", note: "Connect your own domain and manage TLS certificates on a paid plan." },
    { title: "Built-in visitor analytics", note: "Page views, referral sources, and engagement funnels." },
    { title: "Multi-page & CMS collections", note: "Publish case studies, articles, and client archives from structured entries." },
    { title: "Custom intake forms & webhooks", note: "Route project enquiries to email, CRM pipelines, or webhooks." },
    { title: "AI layout & copy tuning", note: "Automated tone variations and section ordering." },
    { title: "Team roles & version history", note: "Collaborator permissions, draft snapshots, and rollback." }
  ];

  function init() {
    const main = $("#main");
    if (!main) return;

    main.innerHTML = `
      <div class="ss-app">
        <section class="ss-intro">
          <div>
            <span class="eyebrow">Your Studio</span>
            <h1>Your professional introduction, <span class="marked">made local.</span></h1>
          </div>
          <p>Create a local website preview without an account. Customize layout, palette, portrait, and projects, while complex features remain previewed as locked.</p>
        </section>

        <div class="ss-workspace">
          <aside class="ss-panel">
            <div class="ss-panel-heading">
              <strong>Customization</strong>
              <p>Changes update the live preview immediately.</p>
            </div>

            <details class="ss-section" open>
              <summary>Identity & Work</summary>
              <div class="ss-section-content">
                <label class="ss-field"><span>Name</span><input id="ss-name" value="Naledi Mokoena"></label>
                <label class="ss-field"><span>Role</span><input id="ss-role" value="Brand designer · Johannesburg"></label>
                <label class="ss-field"><span>Headline</span><textarea id="ss-headline">Thoughtful brands.
Made human.</textarea></label>
                <label class="ss-field"><span>Bio</span><textarea id="ss-bio">I help independent businesses express what makes them different through clear ideas and considered design.</textarea></label>
                <label class="ss-field"><span>Featured project 01</span><input id="ss-proj1" value="A fresh perspective"></label>
                <label class="ss-field"><span>Featured project 02</span><input id="ss-proj2" value="Everyday, considered"></label>
              </div>
            </details>

            <details class="ss-section" open>
              <summary>Templates & Palettes</summary>
              <div class="ss-section-content">
                <span class="ss-label">Layout variation</span>
                <div class="ss-options" style="margin-bottom: 14px;">
                  ${[
                    { id: "frame", name: "Frame", locked: false },
                    { id: "journal", name: "Journal", locked: false },
                    { id: "canvas", name: "Canvas", locked: false },
                    { id: "folio", name: "Folio", locked: true },
                    { id: "story", name: "Story", locked: true },
                    { id: "service", name: "Service", locked: true }
                  ].map(t => `
                    <button
                      type="button"
                      class="ss-choice"
                      data-template="${t.id}"
                      aria-pressed="${t.id === "frame"}"
                      ${t.locked ? 'disabled aria-disabled="true"' : ""}
                    >
                      <span class="ss-mini ss-mini--${t.id}"><span></span><span></span><span></span><span></span></span>
                      <span class="ss-choice-name">${t.name}</span>
                      ${t.locked ? '<span class="ss-locked">Greyed out</span>' : ""}
                    </button>
                  `).join("")}
                </div>

                <span class="ss-label">Color palette</span>
                <div class="ss-options">
                  ${Object.entries(studioPalettes).map(([key, pal], idx) => `
                    <button
                      type="button"
                      class="ss-choice"
                      data-studio-palette="${key}"
                      aria-pressed="${idx === 0}"
                    >
                      <span class="ss-palette">
                        <i style="background:${pal.bg}"></i>
                        <i style="background:${pal.ink}"></i>
                        <i style="background:${pal.accent}"></i>
                      </span>
                      <span class="ss-choice-name">${esc(pal.name)}</span>
                    </button>
                  `).join("")}
                </div>
              </div>
            </details>

            <details class="ss-section" open>
              <summary>People Portrait</summary>
              <div class="ss-section-content">
                <span class="ss-label">Choose a portrait</span>
                <div class="ss-photo-options" role="group" aria-label="Choose a portrait">
                  <button
                    type="button"
                    class="ss-photo-choice"
                    data-studio-photo="none"
                    aria-pressed="false"
                  >None</button>
                  ${studioPortraits.map((p, idx) => `
                    <button
                      type="button"
                      class="ss-photo-choice"
                      data-studio-photo="${idx}"
                      aria-label="${esc(p.label)}"
                      aria-pressed="${idx === 0}"
                    >
                      <img src="${p.url}" alt="" loading="lazy" referrerpolicy="no-referrer">
                    </button>
                  `).join("")}
                </div>
              </div>
            </details>

            <details class="ss-section">
              <summary>Complex features (Greyed out)</summary>
              <div class="ss-section-content">
                <p class="ss-caption" style="margin-bottom: 10px;">
                  Planned capabilities shown disabled in this local prototype.
                </p>
                ${complexGreyedFeatures.map(item => `
                  <div class="ss-future" aria-disabled="true">
                    <div>
                      <strong>${esc(item.title)}</strong>
                      <small>${esc(item.note)}</small>
                    </div>
                    <span>Greyed out</span>
                  </div>
                `).join("")}
              </div>
            </details>
          </aside>

          <section class="ss-stage">
            <div class="ss-toolbar">
              <div class="ss-toolbar-title">
                <strong>Preview</strong>
                <small id="ss-device-label">Desktop</small>
              </div>
              <div class="ss-device-group">
                <button type="button" data-device="desktop" aria-pressed="true">Desktop</button>
                <button type="button" data-device="phone" aria-pressed="false">Phone</button>
              </div>
            </div>
            <div class="ss-preview-scroll">
              <div class="ss-preview" id="ss-preview" data-device="desktop"></div>
            </div>
            <div class="ss-stage-footer">
              <p>Local preview only. Nothing is published.</p>
            </div>
            <div class="ss-status" id="ss-status" aria-live="polite">Ready.</div>
          </section>
        </div>
      </div>
    `;

    const state = {
      template: "frame",
      palette: "paper",
      photoIndex: 0,
      device: "desktop"
    };

    function renderPreview() {
      const name = esc($("#ss-name").value);
      const role = esc($("#ss-role").value);
      const headline = esc($("#ss-headline").value).replace(/\n/g, "<br>");
      const bio = esc($("#ss-bio").value);
      const p1 = esc($("#ss-proj1").value || "Project 01");
      const p2 = esc($("#ss-proj2").value || "Project 02");
      const pal = studioPalettes[state.palette] || studioPalettes.paper;
      const photoUrl =
        state.photoIndex === "none" ? "" : studioPortraits[Number(state.photoIndex)]?.url || "";

      const photoBlock = photoUrl
        ? `<div class="rx-photo"><img src="${photoUrl}" alt="Illustrative stock portrait" loading="lazy" referrerpolicy="no-referrer"></div>`
        : "";

      $("#ss-preview").innerHTML = `
        <article
          class="rx-site rx-site--${state.template}"
          style="--rx-bg:${pal.bg};--rx-ink:${pal.ink};--rx-accent:${pal.accent}"
        >
          <div class="rx-site-body">
            <header class="rx-site-nav">
              <strong>${name}</strong>
              <span>About / Work / Contact</span>
            </header>
            <h2 class="rx-site-title">${headline}</h2>
            <p class="rx-site-role">${role}</p>
            <p class="rx-site-bio">${bio}</p>
            ${photoBlock}
            <section style="margin-top: 20px;">
              <div class="rx-work-heading"><strong>Selected work</strong><span>01 — 02</span></div>
              <div class="rx-projects">
                <article class="rx-project">
                  <div class="rx-project-art" aria-hidden="true"><strong>01</strong></div>
                  <h3>${p1}</h3>
                </article>
                <article class="rx-project">
                  <div class="rx-project-art" aria-hidden="true"><strong>02</strong></div>
                  <h3>${p2}</h3>
                </article>
              </div>
            </section>
            <footer class="rx-site-footer">
              <span>${name}</span>
              <span>Local preview</span>
            </footer>
          </div>
        </article>
      `;
    }

    ["ss-name", "ss-role", "ss-headline", "ss-bio", "ss-proj1", "ss-proj2"].forEach(id => {
      $("#" + id).addEventListener("input", () => {
        $("#ss-status").textContent = "Updated preview.";
        renderPreview();
      });
    });

    document.addEventListener("click", e => {
      const t = e.target.closest("[data-template]");
      if (t && !t.disabled) {
        state.template = t.dataset.template;
        $$("[data-template]").forEach(b => b.setAttribute("aria-pressed", String(b === t)));
        $("#ss-status").textContent = `Switched layout to ${state.template}.`;
        renderPreview();
        return;
      }

      const palBtn = e.target.closest("[data-studio-palette]");
      if (palBtn) {
        state.palette = palBtn.dataset.studioPalette;
        $$("[data-studio-palette]").forEach(b => b.setAttribute("aria-pressed", String(b === palBtn)));
        $("#ss-status").textContent = `Switched palette to ${studioPalettes[state.palette].name}.`;
        renderPreview();
        return;
      }

      const photoBtn = e.target.closest("[data-studio-photo]");
      if (photoBtn) {
        state.photoIndex = photoBtn.dataset.studioPhoto;
        $$("[data-studio-photo]").forEach(b => b.setAttribute("aria-pressed", String(b === photoBtn)));
        $("#ss-status").textContent = "Updated portrait selection.";
        renderPreview();
        return;
      }

      const d = e.target.closest("[data-device]");
      if (d) {
        state.device = d.dataset.device;
        $("#ss-preview").dataset.device = state.device;
        $$(".ss-device-group button").forEach(b => b.setAttribute("aria-pressed", String(b === d)));
        $("#ss-device-label").textContent = state.device === "phone" ? "Phone" : "Desktop";
      }
    });

    renderPreview();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
