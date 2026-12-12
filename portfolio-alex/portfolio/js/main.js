/* Renders every section from window.SITE (js/data.js). No dependencies. */
(() => {
  const D = window.SITE, P = D.person, L = D.links;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* ---------- Helpers ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ph = t => "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#0B1120"/><rect x="16" y="16" width="608" height="328" rx="6" fill="none" stroke="#334155" stroke-width="2"/><text x="320" y="188" fill="#94A3B8" font-family="monospace" font-size="22" text-anchor="middle">${esc(t).slice(0, 28)}</text></svg>`);

  /* ---------- Reusable components ---------- */
  const Tags = a => a?.length ? `<ul class="tags">${a.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
  const Btn = (href, label, kind = "") =>
    `<a class="btn ${kind}" href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(label)}</a>`;
  const Heading = (n, t) => `<h2 class="sh rv"><span>0${n}.</span>${esc(t)}</h2>`;
  const Section = (n, t, inner) => `<div class="wrap">${Heading(n, t)}${inner}</div>`;

  const SkillCard = g => `<div class="card pad rv"><h3>${esc(g.category)}</h3>
    ${g.items?.length ? `<ul class="skill-list">${g.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}</div>`;

  const ProjectCard = (p, i) => `<article class="card rv">
    <img src="${esc(p.image || ph(p.title))}" alt="${esc(p.imageAlt || p.title + " preview")}" loading="lazy" width="640" height="360">
    <div class="pad"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>${Tags(p.technologies)}
    <div class="row"><button class="btn sm" data-i="${i}">Case study</button>
    ${p.liveUrl ? Btn(p.liveUrl, "Live demo", "ghost sm") : ""}${p.githubUrl ? Btn(p.githubUrl, "GitHub", "ghost sm") : ""}</div></div></article>`;

  const CertCard = c => `<article class="card pad rv">
    ${c.badge ? `<img class="badge" src="${esc(c.badge)}" alt="${esc(c.name)} badge" loading="lazy">` : ""}
    <h3>${esc(c.name)}</h3><p>${esc(c.issuer)}</p>
    <p class="cert-meta">${esc(c.date)}${c.credentialId ? " · ID " + esc(c.credentialId) : ""}</p>
    ${c.url ? Btn(c.url, "Verify credential", "ghost sm") : ""}</article>`;

  const TimelineItem = e => `<article class="rv"><span class="meta">${esc(e.type)} · ${esc(e.start)} – ${esc(e.end)}</span>
    <h3>${esc(e.role)} <span class="muted">@ ${esc(e.org)}</span></h3><p class="muted">${esc(e.summary)}</p>
    ${e.bullets?.length ? `<ul class="b">${e.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}${Tags(e.tech)}</article>`;

  const ProjectDetail = p => {
    const d = p.details || {};
    const block = (h, body) => body ? `<h4>${h}</h4>${body}` : "";
    const txt = s => s ? `<p>${esc(s)}</p>` : "";
    const shots = (d.screenshots || []).map(s => `<img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy">`).join("");
    return `<h3 id="mt">${esc(p.title)}</h3>${Tags(p.technologies)}
      ${block("Problem", txt(d.problem))}${block("Role", txt(d.role))}${block("Approach", txt(d.approach))}
      ${block("Key features", d.features?.length ? `<ul>${d.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : "")}
      ${block("Challenges & solutions", txt(d.challenges))}${block("Results", txt(d.results))}${block("Screenshots", shots)}
      <div class="row"><button class="btn ghost sm" data-close>Close</button></div>`;
  };

  /* ---------- Navigation ---------- */
  const nav = [["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["certifications", "Certifications"], ["experience", "Experience"], ["contact", "Contact"]];
  $("#logo").textContent = P.name;
  $("#links").innerHTML = nav.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("");
  const burger = $(".burger"), menu = $("#links");
  burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
  menu.onclick = e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } };

  /* ---------- Hero ---------- */
  const social = `<ul class="social">
    <li>${Btn(L.github, "GitHub", "").replace('class="btn "', 'class=""')}</li>
    <li>${Btn(L.linkedin, "LinkedIn").replace('class="btn "', 'class=""')}</li>
    <li><a href="mailto:${esc(L.email)}">Email</a></li>
    <li>${Btn(L.resume, "Resume").replace('class="btn "', 'class=""')}</li></ul>`;

  $("#top").innerHTML = `<div class="wrap rv">
    <p class="kicker">${esc(P.availability || "Portfolio")}</p>
    <h1>${esc(P.name)}</h1>
    <p class="role-line">${esc(P.title)}</p>
    <p class="lead">${esc(P.tagline)}</p>
    <div class="row">${Btn("#projects", "View Projects")}${Btn("#contact", "Contact Me", "ghost")}</div>
    ${social}</div>`;

  /* ---------- Sections ---------- */
  const facts = [["Location", P.location], ["Availability", P.availability], ["Focus", P.focus], ["Interests", P.interests]];
  $("#about").innerHTML = Section(1, "About", `<div class="two"><div class="rv">${P.bio.map(t => `<p>${esc(t)}</p>`).join("")}
    <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
    <img class="photo rv" src="${esc(P.photo || ph(P.initials || "Portrait"))}" alt="${esc(P.photoAlt)}" loading="lazy" width="640" height="360"></div>`);

  $("#skills").innerHTML = Section(2, "Skills", `<div class="grid">${D.skills.map(SkillCard).join("")}</div>`);
  const projects = D.projects.filter(p => p.featured !== false);
  $("#projects").innerHTML = Section(3, "Projects", `<div class="grid">${projects.map(ProjectCard).join("")}</div>`);
  $("#certifications").innerHTML = Section(4, "Certifications", `<div class="grid">${D.certifications.map(CertCard).join("")}</div>`);
  $("#experience").innerHTML = Section(5, "Experience", `<div class="tl">${D.experience.map(TimelineItem).join("")}</div>`);
  $("#contact").innerHTML = Section(6, "Contact", `<div class="rv"><h3>${esc(D.contact.heading)}</h3><p class="muted">${esc(D.contact.text)}</p>
    <div class="row">${Btn("mailto:" + L.email, "Email directly")}${Btn(L.github, "GitHub", "ghost")}${Btn(L.linkedin, "LinkedIn", "ghost")}</div>
    <form id="cf" novalidate>
      <p class="hp"><label>Leave empty <input name="_gotcha" tabindex="-1" autocomplete="off"></label></p>
      <label>Name <input name="name" required autocomplete="name"></label>
      <label>Email <input name="email" type="email" required autocomplete="email"></label>
      <label>Subject <input name="subject" required></label>
      <label>Message <textarea name="message" rows="5" required></textarea></label>
      <button class="btn" type="submit">Send message</button>
      <p id="fs" role="status" aria-live="polite"></p></form></div>`);

  /* ---------- Footer ---------- */
  $("#footer").innerHTML = `<ul class="social"><li><a href="${esc(L.github)}" rel="noopener">GitHub</a></li><li><a href="${esc(L.linkedin)}" rel="noopener">LinkedIn</a></li><li><a href="mailto:${esc(L.email)}">Email</a></li></ul>
    <p>© ${new Date().getFullYear()} ${esc(P.name)}</p><p><a href="#top">Back to top ↑</a></p>`;

  /* ---------- Contact form ---------- */
  const f = $("#cf"), fs = $("#fs");
  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); fs.className = "err"; fs.textContent = "Please complete every field with a valid email."; return; }
    if (!D.contact.formEndpoint) { fs.className = "err"; fs.textContent = "The form is not connected yet. Please email me directly."; return; }
    try {
      const r = await fetch(D.contact.formEndpoint, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      f.reset(); fs.className = "ok"; fs.textContent = "Message sent. Thank you!";
    } catch { fs.className = "err"; fs.textContent = "Could not send. Please try again or email me directly."; }
  });

  /* ---------- Project modal ---------- */
  const dlg = $("#dlg");
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-i]");
    if (b) { $(".body", dlg).innerHTML = ProjectDetail(projects[b.dataset.i]); dlg.showModal(); }
    else if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });

  /* ---------- Scroll spy + reveal ---------- */
  const links = $$("#links a");
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => { const on = a.hash === "#" + e.target.id; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
  $$(".rv").forEach(el => reduce ? el.classList.add("in") : io.observe(el));
})();