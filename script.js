(function () {
  const d = PORTFOLIO;
  const $ = (id) => document.getElementById(id);

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const initials = (name) =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

  const ICONS = {
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.2h3.7l-8 9.2 9.4 12.4h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9zm-1.3 19.4h2L6.5 3.3H4.3l13.3 17.3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>',
    website: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    external: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>',
    code: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
    award: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  };

  const LABELS = { email: "Email", linkedin: "LinkedIn", github: "GitHub", twitter: "X / Twitter", instagram: "Instagram", website: "Website" };

  const socialLinks = () =>
    Object.entries(d.contact || {})
      .filter(([k, v]) => v && ICONS[k])
      .map(([k, v]) => {
        const href = k === "email" ? `mailto:${v}` : v;
        const ext = k === "email" ? "" : ' target="_blank" rel="noopener"';
        return `<a href="${esc(href)}"${ext} aria-label="${LABELS[k]}" title="${LABELS[k]}">${ICONS[k]}</a>`;
      })
      .join("");

  /* ---------- Hero ---------- */
  const first = d.name.split(" ")[0];
  $("logo").innerHTML = `${esc(first)}<span>.</span>`;
  $("heroName").textContent = d.name;
  $("heroRole").textContent = d.role;
  $("heroLocation").textContent = d.location ? `📍 ${d.location}` : "";
  $("heroTagline").textContent = d.tagline;
  $("heroPhoto").innerHTML = d.photo
    ? `<img src="${esc(d.photo)}" alt="Photo of ${esc(d.name)}" />`
    : `<div class="initials">${esc(initials(d.name))}</div>`;
  if (d.cv) $("cvBtn").href = d.cv;
  else $("cvBtn").remove();
  $("heroSocials").innerHTML = socialLinks();

  /* ---------- About ---------- */
  $("aboutText").innerHTML = (d.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("skills").innerHTML = (d.skills || []).map((s) => `<span class="chip">${esc(s)}</span>`).join("");

  /* ---------- Experience ---------- */
  $("timeline").innerHTML = (d.experience || [])
    .map((e) => {
      const company = e.companyUrl
        ? `<a href="${esc(e.companyUrl)}" target="_blank" rel="noopener">${esc(e.company)}</a>`
        : esc(e.company);
      const meta = [e.period, e.location].filter(Boolean).map(esc).join(" · ");
      const points = (e.points || []).length ? `<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : "";
      return `<div class="tl-item reveal"><div class="card">
        <div class="tl-head">
          <div><div class="tl-role">${esc(e.role)}</div><div class="tl-company">${company}</div></div>
          <div class="tl-meta">${meta}</div>
        </div>${points}
      </div></div>`;
    })
    .join("");

  /* ---------- Projects ---------- */
  $("projectsGrid").innerHTML = (d.projects || [])
    .map((p) => {
      const img = p.image
        ? `<div class="project-img"><img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" /></div>`
        : `<div class="project-img placeholder">${esc(initials(p.title))}</div>`;
      const links = [
        p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">Live ${ICONS.external}</a>` : "",
        p.source ? `<a href="${esc(p.source)}" target="_blank" rel="noopener">Code ${ICONS.code}</a>` : "",
      ].join("");
      return `<article class="card project reveal">${img}
        <div class="project-body">
          <h4>${esc(p.title)}</h4>
          <p>${esc(p.description)}</p>
          <div class="chips">${(p.tags || []).map((t) => `<span class="chip small">${esc(t)}</span>`).join("")}</div>
          <div class="project-links">${links}</div>
        </div></article>`;
    })
    .join("");

  /* ---------- Certifications ---------- */
  $("certsGrid").innerHTML = (d.certifications || [])
    .map(
      (c) => `<div class="card cert reveal">
        <div class="cert-icon">${ICONS.award}</div>
        <div>
          <h4>${esc(c.name)}</h4>
          <div class="cert-issuer">${esc(c.issuer)}</div>
          ${c.date ? `<div class="cert-date">${esc(c.date)}</div>` : ""}
          ${c.credentialUrl ? `<a href="${esc(c.credentialUrl)}" target="_blank" rel="noopener">View credential →</a>` : ""}
        </div></div>`
    )
    .join("");

  // Hide sections (and their nav link) that have no entries
  [["experience", d.experience], ["projects", d.projects], ["certifications", d.certifications]].forEach(([id, list]) => {
    if (!list || !list.length) {
      $(id).remove();
      document.querySelector(`.nav-links a[href="#${id}"]`)?.remove();
    }
  });

  /* ---------- Contact / footer ---------- */
  if (d.contact?.email) $("contactEmail").href = `mailto:${d.contact.email}`;
  else if (d.contact?.linkedin) { $("contactEmail").href = d.contact.linkedin; $("contactEmail").target = "_blank"; }
  else $("contactEmail").remove();
  $("footerSocials").innerHTML = socialLinks();
  $("footerName").textContent = d.name;
  $("year").textContent = new Date().getFullYear();

  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const setIcon = () => ($("themeToggle").innerHTML = root.dataset.theme === "dark" ? ICONS.sun : ICONS.moon);
  setIcon();
  $("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
    setIcon();
  });

  /* ---------- Mobile menu ---------- */
  const nav = $("navLinks");
  $("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", (e) => e.target.tagName === "A" && nav.classList.remove("open"));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("visible"), io.unobserve(en.target))),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
