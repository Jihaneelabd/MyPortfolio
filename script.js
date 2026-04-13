/* ═══════════════════════════════════════════════════════════
   JIHANE ELABDELLAOUI — PORTFOLIO SCRIPT FINAL
   Interactions: custom cursor · hero spotlight · magnetic btns
                 glow cards · count-up · typing · scroll reveals
   ═══════════════════════════════════════════════════════════ */

/* ── DATA ─────────────────────────────────────────────────── */
const SKILLS = [
  { name:"HTML",       icon:"ri-html5-line",             pct:85, cat:"Dev Web" },
  { name:"CSS",        icon:"ri-css3-line",              pct:80, cat:"Dev Web" },
  { name:"C",          icon:"ri-code-line",              pct:55, cat:"Programmation" },
  { name:"Excel",      icon:"ri-file-excel-2-line",      pct:80, cat:"Finance" },
  { name:"Power BI",   icon:"ri-bar-chart-grouped-line", pct:70, cat:"Finance" },
  { name:"Automation", icon:"ri-robot-line",             pct:65, cat:"Productivite" },
];

const EDUCATION = [
  {
    year:"2025 — En cours",
    title:"Developpement Web",
    school:"Management Digital School — Mohammedia",
    desc:"Formation intensive en HTML, CSS, JavaScript et outils numeriques modernes. Axee sur des projets concrets.",
  },
  {
    year:"2023 — En cours",
    title:"Comptabilite, Finance & Fiscalite",
    school:"Faculte des Sciences Juridiques, Economiques et Sociales",
    desc:"Licence en sciences economiques specialisee en comptabilite et finance d'entreprise.",
  },
  {
    year:"2022 — 2023",
    title:"Baccalaureat Sciences Physiques",
    school:"College Ben Yakhlef — Mohammedia",
    desc:"Formation scientifique rigoureuse avec option francais.",
  },
];

const CERTS = [
  { icon:"ri-code-s-slash-line", name:"Responsive Web Design",           issuer:"freeCodeCamp" },
  { icon:"ri-robot-2-line",      name:"AI Career Essentials",             issuer:"ALX Morocco" },
  { icon:"ri-global-line",       name:"Building a Website with HTML & CSS",issuer:"Mind Luster" },
  { icon:"ri-brain-line",        name:"Elements of AI",                   issuer:"University of Helsinki" },
];

/* ── CUSTOM CURSOR ────────────────────────────────────────── */
(function initCursor() {
  const dot  = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  let rx = 0, ry = 0; // ring position (lerped)
  let dx = 0, dy = 0; // dot position (instant)

  window.addEventListener("mousemove", e => {
    dx = e.clientX; dy = e.clientY;
    dot.style.left = dx + "px";
    dot.style.top  = dy + "px";
  });

  // Smooth ring follow
  (function loop() {
    rx += (dx - rx) * 0.12;
    ry += (dy - ry) * 0.12;
    ring.style.left = rx + "px";
    ring.style.top  = ry + "px";
    requestAnimationFrame(loop);
  })();

  // Expand ring on hoverable elements
  const hover = () => ring.classList.add("hovered");
  const leave = () => ring.classList.remove("hovered");
  document.querySelectorAll("a, button, .skill-card, .cert-card, .lang-card, .clink, .info-row").forEach(el => {
    el.addEventListener("mouseenter", hover);
    el.addEventListener("mouseleave", leave);
  });
})();

/* ── HERO MOUSE SPOTLIGHT ─────────────────────────────────── */
(function initSpotlight() {
  const hero      = document.getElementById("hero");
  const spotlight = document.getElementById("heroSpotlight");
  if (!hero || !spotlight) return;
  hero.addEventListener("mousemove", e => {
    const r = hero.getBoundingClientRect();
    spotlight.style.left = (e.clientX - r.left) + "px";
    spotlight.style.top  = (e.clientY - r.top)  + "px";
  });
})();

/* ── MAGNETIC BUTTONS ─────────────────────────────────────── */
(function initMagnetic() {
  document.querySelectorAll(".mag-btn").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const r  = btn.getBoundingClientRect();
      const cx = r.left + r.width  / 2;
      const cy = r.top  + r.height / 2;
      const dx = (e.clientX - cx) * 0.22;
      const dy = (e.clientY - cy) * 0.22;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
})();

/* ── GLOW CARDS (mouse-follow radial glow) ────────────────── */
(function initGlowCards() {
  document.querySelectorAll(".glow-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r  = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top)  + "px");
    });
  });
})();

/* ── TYPING EFFECT ─────────────────────────────────────────── */
const PHRASES = [
  "Developpeuse Web.",
  "Etudiante en Finance.",
  "Passionnee du numerique.",
  "Disponible pour un stage.",
];
let pIdx = 0, cIdx = 0, deleting = false;

function type() {
  const el = document.getElementById("typedText");
  if (!el) return;
  const word = PHRASES[pIdx];
  if (deleting) {
    el.textContent = word.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % PHRASES.length; setTimeout(type, 320); return; }
  } else {
    el.textContent = word.slice(0, ++cIdx);
    if (cIdx === word.length) { deleting = true; setTimeout(type, 1900); return; }
  }
  setTimeout(type, deleting ? 52 : 78);
}

/* ── NAVBAR ────────────────────────────────────────────────── */
function initNavbar() {
  const navbar    = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 16);
  }, { passive: true });

  hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(l => l.addEventListener("click", () => navLinks.classList.remove("open")));

  // Active link tracking
  const sections = document.querySelectorAll("section[id]");
  const links    = navLinks.querySelectorAll(".nav-link");
  window.addEventListener("scroll", () => {
    const y = window.scrollY + 90;
    sections.forEach(s => {
      if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
        links.forEach(l => l.classList.remove("active"));
        const a = navLinks.querySelector(`a[href="#${s.id}"]`);
        if (a) a.classList.add("active");
      }
    });
  }, { passive: true });
}

/* ── THEME ─────────────────────────────────────────────────── */
function initTheme() {
  const btn  = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const root = document.documentElement;
  const saved = localStorage.getItem("theme") || "dark";
  root.setAttribute("data-theme", saved);
  icon.className = saved === "dark" ? "ri-sun-line" : "ri-moon-line";
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    icon.className = next === "dark" ? "ri-sun-line" : "ri-moon-line";
  });
}

/* ── COUNT-UP NUMBERS ──────────────────────────────────────── */
function countUp(el, target, duration = 1200) {
  const start = performance.now();
  (function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

/* ── RENDER SKILLS ─────────────────────────────────────────── */
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  SKILLS.forEach((s, i) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.style.transitionDelay = `${i * 55}ms`;
    card.innerHTML = `
      <div class="skill-top">
        <div class="skill-icon"><i class="${s.icon}"></i></div>
        <span class="skill-pct">${s.pct}%</span>
      </div>
      <div class="skill-name">${s.name}</div>
      <div class="skill-bar-bg"><div class="skill-bar-fill" data-pct="${s.pct}"></div></div>
      <span class="skill-cat">${s.cat}</span>`;
    grid.appendChild(card);
  });
}

/* ── RENDER EDUCATION ──────────────────────────────────────── */
function renderEducation() {
  const tl = document.getElementById("timeline");
  if (!tl) return;
  EDUCATION.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "timeline-item";
    div.style.transitionDelay = `${i * 100}ms`;
    div.innerHTML = `
      <div class="tl-year"><span>${item.year}</span></div>
      <div class="tl-body">
        <div class="tl-title">${item.title}</div>
        <div class="tl-school">${item.school}</div>
        <p class="tl-desc">${item.desc}</p>
      </div>`;
    tl.appendChild(div);
  });
}

/* ── RENDER CERTS ──────────────────────────────────────────── */
function renderCerts() {
  const grid = document.getElementById("certsGrid");
  if (!grid) return;
  CERTS.forEach((c, i) => {
    const card = document.createElement("div");
    card.className = "cert-card";
    card.style.transitionDelay = `${i * 75}ms`;
    card.innerHTML = `
      <div class="cert-icon"><i class="${c.icon}"></i></div>
      <div class="cert-name">${c.name}</div>
      <div class="cert-issuer">${c.issuer}</div>
      <div class="cert-badge"><i class="ri-checkbox-circle-line"></i> Certifie</div>`;
    grid.appendChild(card);
  });
}

/* ── INTERSECTION OBSERVERS ────────────────────────────────── */
function initObservers() {
  const ease = { threshold: 0.1 };

  // Hero reveal (fire quickly on load)
  const heroObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); heroObs.unobserve(e.target); }
    });
  }, { threshold: 0.01 });
  document.querySelectorAll(".reveal-hero").forEach(el => heroObs.observe(el));

  // Generic reveals
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); revObs.unobserve(e.target); }
    });
  }, ease);
  document.querySelectorAll(".reveal").forEach(el => revObs.observe(el));

  // Timeline items
  const tlObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); tlObs.unobserve(e.target); }
    });
  }, ease);
  document.querySelectorAll(".timeline-item").forEach(el => tlObs.observe(el));

  // Skill cards + bars
  const skObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        const fill = e.target.querySelector(".skill-bar-fill");
        if (fill) setTimeout(() => { fill.style.width = fill.dataset.pct + "%"; }, 80);
        skObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".skill-card").forEach(el => skObs.observe(el));

  // Cert cards
  const ceObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 70);
        ceObs.unobserve(e.target);
      }
    });
  }, ease);
  document.querySelectorAll(".cert-card").forEach(el => ceObs.observe(el));

  // Language bars
  const lgObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target.querySelector(".lang-fill");
        if (fill) setTimeout(() => { fill.style.width = fill.dataset.w + "%"; }, 100);
        lgObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".lang-card").forEach(el => lgObs.observe(el));

  // Count-up numbers in hero stats
  const ctObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll("[data-count]").forEach(el => {
          countUp(el, parseInt(el.dataset.count));
        });
        ctObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  const stats = document.querySelector(".hero-stats");
  if (stats) ctObs.observe(stats);
}

/* ── CONTACT FORM ──────────────────────────────────────────── */
function initForm() {
  const form    = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    btn.textContent = "Envoi en cours...";
    btn.disabled = true;
    setTimeout(() => {
      form.reset();
      btn.innerHTML = 'Envoyer le message <i class="ri-send-plane-line"></i>';
      btn.disabled = false;
      success.classList.add("show");
      setTimeout(() => success.classList.remove("show"), 4500);
    }, 1300);
  });
}

/* ── INIT ──────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initTheme();
  renderSkills();
  renderEducation();
  renderCerts();
  initObservers();
  initForm();
  setTimeout(type, 700);
});
