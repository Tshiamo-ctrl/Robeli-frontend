(() => {
  "use strict";
  if (document.body.dataset.page !== "studio") return;
  const $ = (s, r=document) => r.querySelector(s);
  const esc = v => String(v||"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  function init(){
    const main = $("#main");
    if(!main) return;
    main.innerHTML = `
      <div class="ss-app">
        <section class="ss-intro">
          <div><span class="eyebrow">Your Studio</span><h1>Your professional introduction, <span class="marked">made local.</span></h1></div>
          <p>Create a local website preview without an account. Choose a template, add your details, and see the result instantly.</p>
        </section>
        <div class="ss-workspace">
          <aside class="ss-panel">
            <div class="ss-panel-heading"><strong>Content</strong><p>Your details appear in the preview.</p></div>
            <details class="ss-section" open>
              <summary>Identity</summary>
              <div class="ss-section-content">
                <label class="ss-field"><span>Name</span><input id="ss-name" value="Your Name"></label>
                <label class="ss-field"><span>Role</span><input id="ss-role" value="Your role"></label>
                <label class="ss-field"><span>Headline</span><textarea id="ss-headline">A clear introduction.</textarea></label>
                <label class="ss-field"><span>Bio</span><textarea id="ss-bio">A short professional summary.</textarea></label>
              </div>
            </details>
            <details class="ss-section">
              <summary>Templates</summary>
              <div class="ss-section-content">
                <div class="ss-options">
                  ${[
                    {id:"frame",name:"Frame",locked:false},
                    {id:"journal",name:"Journal",locked:false},
                    {id:"canvas",name:"Canvas",locked:false},
                    {id:"folio",name:"Folio",locked:true},
                    {id:"story",name:"Story",locked:true},
                    {id:"service",name:"Service",locked:true},
                    {id:"editorial",name:"Editorial",locked:true},
                    {id:"minimal",name:"Minimal",locked:true}
                  ].map(t=>`<button class="ss-choice" data-template="${t.id}" aria-pressed="${t.id==="frame"}" ${t.locked?'disabled aria-disabled="true"':''}><span class="ss-mini ss-mini--${t.id}"><span></span><span></span><span></span><span></span></span><span class="ss-choice-name">${t.name}</span>${t.locked?'<span class="ss-locked">Locked</span>':''}</button>`).join("")}
                </div>
              </div>
            </details>
            <details class="ss-section">
              <summary>Coming soon</summary>
              <div class="ss-section-content">
                <div class="ss-future"><div><strong>Custom domain</strong><small>Available with a paid plan.</small></div><span>Locked</span></div>
                <div class="ss-future"><div><strong>Analytics</strong><small>Available with a paid plan.</small></div><span>Locked</span></div>
              </div>
            </details>
          </aside>
          <section class="ss-stage">
            <div class="ss-toolbar"><div class="ss-toolbar-title"><strong>Preview</strong><small id="ss-device-label">Desktop</small></div>
              <div class="ss-device-group">
                <button data-device="desktop" aria-pressed="true">Desktop</button>
                <button data-device="phone" aria-pressed="false">Phone</button>
              </div>
            </div>
            <div class="ss-preview-scroll"><div class="ss-preview" id="ss-preview" data-device="desktop"></div></div>
            <div class="ss-stage-footer"><p>Local preview only. Nothing is published.</p></div>
            <div class="ss-status" id="ss-status" aria-live="polite">Ready.</div>
          </section>
        </div>
      </div>`;
    const state = { template:"frame", device:"desktop" };
    function renderPreview(){
      const name = esc($("#ss-name").value);
      const role = esc($("#ss-role").value);
      const headline = esc($("#ss-headline").value).replace(/\n/g,"<br>");
      const bio = esc($("#ss-bio").value);
      $("#ss-preview").innerHTML = `<article class="rx-site rx-site--${state.template}" style="--rx-bg:#fffefa;--rx-ink:#17231f;--rx-accent:#d6f266"><div class="rx-site-body"><header class="rx-site-nav"><strong>${name}</strong><span>About / Work / Contact</span></header><h2 class="rx-site-title">${headline}</h2><p class="rx-site-role">${role}</p><p class="rx-site-bio">${bio}</p><footer class="rx-site-footer"><span>${name}</span><span>Local preview</span></footer></div></article>`;
    }
    ["ss-name","ss-role","ss-headline","ss-bio"].forEach(id=>$("#"+id).addEventListener("input",renderPreview));
    document.addEventListener("click", e=>{
      const t = e.target.closest("[data-template]");
      if(t && !t.disabled){ state.template=t.dataset.template; $$(".ss-choice").forEach(b=>b.setAttribute("aria-pressed",String(b===t))); renderPreview(); }
      const d = e.target.closest("[data-device]");
      if(d){ state.device=d.dataset.device; $("#ss-preview").dataset.device=state.device; $$(".ss-device-group button").forEach(b=>b.setAttribute("aria-pressed",String(b===d))); $("#ss-device-label").textContent = state.device==="phone"?"Phone":"Desktop"; }
    });
    renderPreview();
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
})();
