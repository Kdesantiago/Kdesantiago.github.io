/* =============================================================================
   KDESANTIAGO — Le Grimoire du Marchand · logique d'interaction
   -----------------------------------------------------------------------------
   ✦ TOUT TON CONTENU SE MODIFIE ICI, dans l'objet CONFIG ci-dessous.
     Rien d'autre à toucher : titres, bio, compétences, projets, parcours,
     liens et stats pilotent à la fois la page ET la carte (pins ↔ cartes).
   ========================================================================== */

const CONFIG = {
  name: "Kdesantiago",
  role: "AI Architect / Tech Lead — PhD Applied Mathematics",
  overline: "CARNET DE BORD · EST. 2026",
  tagline: "De la recherche jusqu'à la mise en production.",

  // ——— Liens (remplace par les tiens) ———
  links: {
    github:   "https://github.com/kdesantiago",          // ← vérifie / remplace ton handle
    linkedin: "https://www.linkedin.com/in/kdesantiago",  // ← idem
    email:    "kdesantiago471@headmind.com",              // ← l'e-mail affiché (modifiable)
    cv:       "assets/cv.pdf"                              // ← dépose ton CV ici (ou mets "#")
  },

  // ——— Le Voyageur (bio) ———
  bio: "Docteur en mathématiques appliquées, je conçois des systèmes d'IA et les " +
       "emmène jusqu'en production — du théorème prouvé au service qui tourne, " +
       "robuste, à trois heures du matin. J'aime les problèmes où la rigueur " +
       "mathématique, l'ingénierie et le produit se rencontrent : c'est là que la " +
       "recherche devient une route que l'on peut vraiment parcourir.",

  // ——— L'Inventaire (compétences) ———
  skills: {
    langages: ["Python", "Rust", "SQL"],
    ia:       ["PyTorch", "LLMs", "RAG"],   // groupe en rose poudré
    infra:    ["Docker", "K8s", "CI/CD"]
  },

  // ——— La Route des Marchandises (projets) ———
  // Chaque entrée = un pin sur la carte + une carte détaillée. 4 à 8 conseillé.
  // Le NOM du projet devient cliquable : il pointe vers `demo` si renseigné, sinon `repo`.
  // (Les `repo` ci-dessous sont des exemples sous ton espace GitHub — crée les dépôts
  //  ou remplace par tes vraies URLs. Mets une vraie démo dans `demo` pour la prioriser.)
  projects: [
    { title: "Atlas",     blurb: "Moteur de prévision séries temporelles, du modèle au tableau de bord temps réel.", stack: ["py", "torch"], demo: "#", repo: "https://github.com/kdesantiago/atlas",    shot: "" },
    { title: "Kitsune",   blurb: "Assistant LLM avec garde-fous, mémoire et outils — pensé pour la prod.",          stack: ["llm", "rag"],  demo: "#", repo: "https://github.com/kdesantiago/kitsune",  shot: "" },
    { title: "Forge",     blurb: "Pipeline MLOps : entraînement reproductible, registre de modèles, déploiement.",   stack: ["k8s", "ci"],   demo: "#", repo: "https://github.com/kdesantiago/forge",    shot: "" },
    { title: "Boussole",  blurb: "Recherche documentaire RAG sur corpus métier, citations vérifiables.",            stack: ["rag", "py"],   demo: "#", repo: "https://github.com/kdesantiago/boussole", shot: "" },
    { title: "Sève",      blurb: "Bibliothèque d'optimisation convexe, rapide et testée jusqu'aux bords.",          stack: ["rust"],        demo: "#", repo: "https://github.com/kdesantiago/seve",     shot: "" },
    { title: "Veilleur",  blurb: "Observabilité ML : dérive, qualité des données, alertes utiles.",                 stack: ["py", "infra"], demo: "#", repo: "https://github.com/kdesantiago/veilleur", shot: "" }
  ],

  // ——— La Route parcourue (parcours) ———
  // L'année est OPTIONNELLE : laisse "" (ou supprime le champ) pour ne rien afficher.
  journey: [
    { year: "", title: "Architecte IA", desc: "Conception de plateformes et de systèmes d'IA, de l'idée à la mise à l'échelle." },
    { year: "", title: "Tech Lead IA",  desc: "Direction technique d'équipes et de produits d'IA en production." },
    { year: "", title: "Doctorat",      desc: "Mathématiques appliquées — optimisation, modèles probabilistes, apprentissage." }
  ],

  // ——— Le Registre (stats — repli affiché si le "live" est désactivé ou échoue) ———
  stats: { commits: "1.2k", languages: 8 },

  // ——— Le Registre EN DIRECT (optionnel) ———
  // Mets ton pseudo GitHub EXACT et live:true → « Le Registre » se remplit tout seul
  // (repos, langages, contributions, vraie grille). Repli auto sur le motif ci-dessus
  // si hors-ligne / pseudo introuvable / quota atteint. Données mises en cache 6 h.
  github: { user: "Kdesantiago", live: true }
};

/* ============================================================================
   Au-delà d'ici : la mécanique. Pas besoin d'y toucher pour personnaliser.
   ========================================================================== */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  /* ---------- Rendu du contenu statique depuis CONFIG ---------- */
  function renderContent() {
    $("hero-overline").textContent = CONFIG.overline || "";
    $("hero-name").textContent = CONFIG.name || "";
    document.title = (CONFIG.name || "Portfolio") + " — Le Grimoire du Marchand";
    $("hero-role").textContent = CONFIG.role || "";
    $("hero-postit").textContent = CONFIG.tagline || "";

    // Bio + lettrine = 1re lettre du texte
    const bio = (CONFIG.bio || "").trim();
    $("bio-drop").textContent = bio.charAt(0);
    $("bio-body").textContent = bio.slice(1);

    // Inventaire
    const inv = $("inventory");
    const groups = [
      { label: "LANGAGES",     items: (CONFIG.skills || {}).langages, rose: false },
      { label: "IA / DATA",    items: (CONFIG.skills || {}).ia,       rose: true  },
      { label: "INFRA / PROD", items: (CONFIG.skills || {}).infra,    rose: false }
    ];
    groups.forEach((g) => {
      const wrap = document.createElement("div");
      wrap.className = "inv-group" + (g.rose ? " inv-group--rose" : "");
      const label = document.createElement("div");
      label.className = "inv-group__label";
      label.textContent = g.label;
      const chips = document.createElement("div");
      chips.className = "chips";
      (g.items || []).forEach((it) => {
        const c = document.createElement("span");
        c.className = "chip";
        c.textContent = it;
        chips.appendChild(c);
      });
      wrap.append(label, chips);
      inv.appendChild(wrap);
    });

    // Cartes projet
    const cards = $("cards");
    (CONFIG.projects || []).forEach((p, i) => {
      const card = document.createElement("article");
      card.className = "card";

      const shot = document.createElement("span");
      shot.className = "card__shot";
      if (p.shot) { shot.style.backgroundImage = `url('${p.shot}')`; shot.classList.add("has-img"); }

      const main = document.createElement("div");
      main.className = "card__main";

      const title = document.createElement("h3");
      title.className = "card__title";
      setTitleLink(title, p.title || ("Projet " + (i + 1)), primaryLink(p));

      const blurb = document.createElement("p");
      blurb.className = "card__blurb";
      blurb.textContent = p.blurb || "";

      main.append(title, blurb);

      if (p.stack && p.stack.length) {
        const stack = document.createElement("div");
        stack.className = "card__stack";
        p.stack.forEach((t) => {
          const tag = document.createElement("span");
          tag.className = "card__tag";
          tag.textContent = t;
          stack.appendChild(tag);
        });
        main.appendChild(stack);
      }

      const actions = document.createElement("div");
      actions.className = "card__actions";
      actions.append(linkBtn("démo", p.demo), linkBtn("repo", p.repo));
      main.appendChild(actions);

      card.append(shot, main);
      cards.appendChild(card);
    });

    // Parcours
    const tl = $("timeline");
    (CONFIG.journey || []).forEach((j) => {
      const li = document.createElement("li");
      const dot = document.createElement("span");
      dot.className = "timeline__dot";
      const meta = document.createElement("div");
      meta.className = "timeline__meta";
      meta.innerHTML =
        (j.year ? `<div class="timeline__year">${esc(j.year)}</div>` : "") +
        `<div class="timeline__title">${esc(j.title)}</div>` +
        (j.desc ? `<p class="timeline__desc">${esc(j.desc)}</p>` : "");
      li.append(dot, meta);
      tl.appendChild(li);
    });

    // Registre — grille de contributions (motif déterministe, illustratif)
    const contrib = $("contrib");
    const CELLS = 14 * 5;
    for (let i = 0; i < CELLS; i++) {
      const cell = document.createElement("span");
      const r = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const v = r < 0 ? r + 1 : r;
      const lvl = v < 0.45 ? 0 : v < 0.72 ? 1 : v < 0.9 ? 2 : 3;
      cell.setAttribute("data-lvl", String(lvl));
      contrib.appendChild(cell);
    }
    const stats = CONFIG.stats || {};
    $("registry-stats").innerHTML =
      `<span><strong>${esc(stats.commits ?? "—")}</strong> commits</span>` +
      `<span><strong>${esc(String(stats.languages ?? "—"))}</strong> langages</span>`;

    // Contact
    const cfgLinks = CONFIG.links || {};
    const links = $("contact-links");
    const linkDefs = [
      { label: "github",   href: cfgLinks.github, ext: true },
      { label: "linkedin", href: cfgLinks.linkedin, ext: true },
      { label: "email",    href: cfgLinks.email ? mailto(cfgLinks.email) : "#", ext: false }
    ];
    linkDefs.forEach((l) => {
      const a = document.createElement("a");
      a.textContent = l.label;
      a.href = l.href || "#";
      if (l.ext && a.href !== "#") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      links.appendChild(a);
    });
    const cv = $("btn-cv");
    cv.href = cfgLinks.cv || "#";
    if (cv.href !== "#") { cv.setAttribute("download", ""); }
  }

  function linkBtn(label, href) {
    const a = document.createElement("a");
    a.textContent = label;
    a.href = href || "#";
    if (href && href !== "#") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  // Lien « derrière » un projet : la démo en priorité, sinon le repo.
  function primaryLink(p) {
    return [p.demo, p.repo].find((u) => u && u !== "#") || null;
  }
  // Pose le titre dans un conteneur : lien cliquable si une URL existe, sinon texte simple.
  function setTitleLink(container, text, href) {
    container.textContent = "";
    if (href) {
      const a = document.createElement("a");
      a.className = "title-link";
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = text;
      container.appendChild(a);
    } else {
      container.textContent = text;
    }
  }
  function mailto(addr) { return addr.startsWith("mailto:") ? addr : "mailto:" + addr; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------- Easter-egg : le loup qui marche + bulles ---------- */
  function initWolf() {
    const wolf = $("wolf");
    const bubble = $("wolf-bubble");
    const portrait = $("portrait");
    const face = $("portrait-face");

    const EXPR = [
      "assets/img/persona-full-smile.png",
      "assets/img/persona-full-neutral.png",
      "assets/img/persona-full-sad.png",
      "assets/img/persona-full-surprise.png"
    ];
    const quips = ["Hé, ça chatouille !", "Encore un clic ?", "*remue la queue*",
                   "Tu cherches quelque chose ?", "Patience, voyageur…", "Grrr… amical."];

    let wolfX = 4, arrival = 0, clicks = 0, portraitOn = false, expr = 0;
    let msgTimer = null, walkTimer = null;

    function setX(x, dur) {
      wolfX = x;
      wolf.style.setProperty("--wolf-dur", dur + "s");
      wolf.style.left = x + "%";
      wolf.classList.add("is-walking");
      clearTimeout(walkTimer);
      walkTimer = setTimeout(() => wolf.classList.remove("is-walking"), dur * 1000);
    }

    // Errance : cible aléatoire, vitesse lente, avec pauses (40 % de chance de bouger)
    function wander() {
      const now = Date.now();
      if (now < arrival + 1200) return;
      if (Math.random() > 0.6) return;
      const tx = 2 + Math.random() * 84;
      const dist = Math.abs(tx - wolfX);
      if (dist < 6) return;
      const dur = Math.max(2.6, dist * 0.13);
      wolf.style.setProperty("--wolf-face", tx >= wolfX ? 1 : -1);
      arrival = now + dur * 1000;
      setX(tx, dur);
    }

    wolf.addEventListener("click", () => {
      clearTimeout(msgTimer);
      let msg;
      clicks += 1;
      if (clicks >= 6) { clicks = 0; portraitOn = false; msg = "À bientôt, voyageur."; }
      else if (clicks === 5) { portraitOn = true; msg = "Te voilà, Kdesantiago !"; }
      else { msg = quips[Math.floor(Math.random() * quips.length)]; }

      bubble.textContent = msg;
      bubble.hidden = false;
      // relance l'animation d'apparition
      bubble.style.animation = "none";
      void bubble.offsetWidth;
      bubble.style.animation = "";
      msgTimer = setTimeout(() => { bubble.hidden = true; }, 1800);

      if (portraitOn) {
        face.style.backgroundImage = `url('${EXPR[expr]}')`;
        portrait.hidden = false;
      } else {
        portrait.hidden = true;
      }
    });

    // Portrait : survol OU clic/clavier (Entrée/Espace) cycle les expressions
    function cycleExpr() {
      expr = (expr + 1) % EXPR.length;
      face.style.backgroundImage = `url('${EXPR[expr]}')`;
    }
    portrait.addEventListener("mouseenter", cycleExpr);
    portrait.addEventListener("click", cycleExpr);

    if (!reduceMotion.matches) {
      setInterval(wander, 1500);
    }
  }

  /* ---------- La carte : pins + charriot + fiche ---------- */
  function initMap() {
    const N = (CONFIG.projects || []).length;
    const cart = $("cart");
    if (N === 0) { cart.style.display = "none"; return; } // pas de projets : carte au repos

    const pinsWrap = $("map-pins");
    const fiche = $("fiche");
    const ficheTitle = $("fiche-title");
    const ficheBlurb = $("fiche-blurb");
    const ficheShot = $("fiche-shot");
    const ficheActions = $("fiche-actions");
    const ficheClose = $("fiche-close");
    const ficheBeak = fiche.querySelector(".fiche__beak");

    // Positions générées le long de la route (zig-zag haut/bas), N quelconque
    const pinData = CONFIG.projects.map((p, i) => {
      const left = N === 1 ? 50 : 6 + (87 * i) / (N - 1);
      const top = i % 2 === 0 ? 100 : 82;
      return { left, top, p, i };
    });

    let current = 0, hovering = false, selected = null, openedBy = null;

    const pinEls = pinData.map((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pin";
      btn.style.left = d.left + "%";
      btn.style.top = d.top + "px";
      btn.setAttribute("aria-label", "Étape — " + (d.p.title || ("Projet " + (d.i + 1))));
      btn.innerHTML =
        `<span class="pin__dot"></span>` +
        `<span class="pin__label">${esc(d.p.title || ("Projet " + (d.i + 1)))}</span>`;
      // Pointer events : couvrent souris ET tactile (le charriot suit aussi au tap).
      btn.addEventListener("pointerenter", () => { hovering = true; current = d.i; moveCart(); });
      btn.addEventListener("pointerleave", () => { hovering = false; });
      btn.addEventListener("focus", () => { current = d.i; moveCart(); });
      btn.addEventListener("click", () => { current = d.i; openFiche(d.i, btn); });
      pinsWrap.appendChild(btn);
      return btn;
    });

    function moveCart() {
      const d = pinData[current];
      cart.style.left = (d.left - 2) + "%";
      cart.style.top = (d.top - 26) + "px";
      pinEls.forEach((el, i) => el.classList.toggle("is-active", i === current));
    }

    // Centre la fiche sur le pin mais la borne pour qu'elle reste dans la carte,
    // tout en gardant la pointe (beak) alignée sur le vrai pin.
    function positionFiche(leftPct) {
      const map = $("map");
      const mapW = map.clientWidth;
      const pinX = (leftPct / 100) * mapW;
      const fw = fiche.offsetWidth || 214;
      const margin = 8;
      const left = clamp(pinX - fw / 2, margin, Math.max(margin, mapW - fw - margin));
      fiche.style.left = left + "px";
      fiche.style.transform = "none";
      if (ficheBeak) {
        ficheBeak.style.left = clamp(pinX - left, 16, fw - 16) + "px";
        ficheBeak.style.transform = "translateX(-50%) rotate(45deg)";
      }
    }

    function openFiche(i, trigger) {
      selected = i;
      openedBy = trigger || cart;
      const d = pinData[i];
      const p = d.p;
      setTitleLink(ficheTitle, p.title || ("Projet " + (i + 1)), primaryLink(p));
      ficheBlurb.textContent = p.blurb || "";
      if (p.shot) { ficheShot.style.backgroundImage = `url('${p.shot}')`; ficheShot.classList.add("has-img"); }
      else { ficheShot.style.backgroundImage = ""; ficheShot.classList.remove("has-img"); }
      ficheActions.innerHTML = "";
      ficheActions.append(linkBtn("démo", p.demo), linkBtn("repo", p.repo));
      fiche.style.bottom = (150 - d.top + 14) + "px";
      fiche.hidden = false;
      positionFiche(d.left); // après hidden=false : offsetWidth est mesurable
      fiche.style.animation = "none"; void fiche.offsetWidth; fiche.style.animation = "";
      ficheClose.focus();
    }
    function closeFiche() {
      selected = null;
      fiche.hidden = true;
      if (openedBy) { openedBy.focus(); openedBy = null; } // retour du focus au déclencheur
    }

    cart.addEventListener("click", () => {
      if (selected === null) openFiche(current, cart);
      else closeFiche();
    });
    ficheClose.addEventListener("click", closeFiche);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && selected !== null) closeFiche();
    });
    window.addEventListener("resize", () => {
      if (selected !== null) positionFiche(pinData[selected].left);
    });

    moveCart();

    // Avance automatique d'étape en étape (pause si survol ou fiche ouverte)
    if (!reduceMotion.matches) {
      setInterval(() => {
        if (hovering || selected !== null) return;
        current = (current + 1) % N;
        moveCart();
      }, 2600);
    }
  }

  /* ---------- Les animaux pixel qui errent ---------- */
  function initCritters() {
    if (reduceMotion.matches) return; // au repos : on n'ajoute rien (zone propre)
    const wrap = $("critters");
    const meta = [
      { url: "assets/img/anim-duck.png",     h: 46, x: 25, y: 20, face: 1 },
      { url: "assets/img/anim-rabbit.png",   h: 38, x: 62, y: 52, face: -1 },
      { url: "assets/img/anim-hedgehog.png", h: 27, x: 40, y: 82, face: 1 }
    ];

    const critters = meta.map((m) => {
      const el = document.createElement("span");
      el.className = "critter";
      el.style.height = m.h + "px";
      el.style.backgroundImage = `url('${m.url}')`;
      el.style.left = m.x + "%";
      el.style.top = m.y + "%";
      el.style.setProperty("--face", m.face);
      wrap.appendChild(el);
      return { el, x: m.x, y: m.y, arrival: 0, walkTimer: null };
    });

    setInterval(() => {
      const now = Date.now();
      critters.forEach((c) => {
        if (now < c.arrival + 600 || Math.random() > 0.5) return;
        const tx = clamp(c.x + (Math.random() - 0.5) * 9, 4, 96);
        const ty = clamp(c.y + (Math.random() - 0.5) * 8, 6, 94);
        const dist = Math.hypot(tx - c.x, ty - c.y);
        if (dist < 1.5) return;
        const dur = Math.min(2.4, Math.max(0.9, dist * 0.17));
        c.el.style.setProperty("--dur", dur + "s");
        c.el.style.setProperty("--face", tx >= c.x ? 1 : -1);
        c.el.style.left = tx + "%";
        c.el.style.top = ty + "%";
        c.el.classList.add("is-walking");
        clearTimeout(c.walkTimer);
        c.walkTimer = setTimeout(() => c.el.classList.remove("is-walking"), dur * 1000);
        c.x = tx; c.y = ty; c.arrival = now + dur * 1000;
      });
    }, 1700);
  }

  /* ---------- Le Registre en direct (optionnel, données GitHub) ---------- */
  function initRegistryLive() {
    const gh = CONFIG.github || {};
    if (!gh.live || !gh.user) return;            // désactivé : on garde le décoratif
    const user = String(gh.user).trim();
    if (!user) return;
    const CACHE_KEY = "kds-gh-" + user;
    const TTL = 6 * 3600 * 1000;

    const cached = readCache(CACHE_KEY, TTL);
    if (cached) { applyRegistry(cached, user); return; } // frais : zéro requête (anti-quota)

    const api = (path) => "https://api.github.com/" + path;
    Promise.allSettled([
      fetchJSON(api("users/" + encodeURIComponent(user))),
      fetchJSON(api("users/" + encodeURIComponent(user) + "/repos?per_page=100&sort=pushed")),
      fetchJSON("https://github-contributions-api.jogruber.de/v4/" + encodeURIComponent(user) + "?y=last")
    ]).then(([prof, repos, contrib]) => {
      const data = {};
      if (prof.status === "fulfilled" && prof.value && typeof prof.value.public_repos === "number") {
        data.repos = prof.value.public_repos;
      }
      if (repos.status === "fulfilled" && Array.isArray(repos.value)) {
        const langs = {};
        repos.value.forEach((r) => { if (r && r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
        data.langCount = Object.keys(langs).length;
      }
      if (contrib.status === "fulfilled" && contrib.value && Array.isArray(contrib.value.contributions)) {
        const days = contrib.value.contributions;
        data.contribTotal = days.reduce((s, d) => s + ((d && d.count) || 0), 0);
        data.grid = days.map((d) => Math.min(3, (d && d.level) || 0));
      }
      if (Object.keys(data).length) { writeCache(CACHE_KEY, data); applyRegistry(data, user); }
    }).catch(() => { /* repli silencieux : la grille décorative reste */ });
  }

  function applyRegistry(data, user) {
    // Grille : aligne la fin des données sur la dernière cellule (= aujourd'hui)
    if (Array.isArray(data.grid) && data.grid.length) {
      const cells = $("contrib").children;
      const offset = data.grid.length - cells.length;
      for (let i = 0; i < cells.length; i++) {
        const v = data.grid[offset + i];
        cells[i].setAttribute("data-lvl", String(v == null ? 0 : v));
      }
    }
    // Stats réelles
    const parts = [];
    if (data.contribTotal != null) parts.push(`<span><strong>${esc(String(data.contribTotal))}</strong> contributions</span>`);
    if (data.repos != null)        parts.push(`<span><strong>${esc(String(data.repos))}</strong> repos</span>`);
    if (data.langCount != null)    parts.push(`<span><strong>${esc(String(data.langCount))}</strong> langages</span>`);
    if (parts.length) $("registry-stats").innerHTML = parts.join("");
    // Libellé « en direct »
    const sub = document.querySelector("#registry-title .muted-mono");
    if (sub) sub.textContent = "// @" + user + " · en direct";
  }

  function fetchJSON(url) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 7000);
    return fetch(url, { signal: ctrl.signal, headers: { Accept: "application/json" } })
      .then((r) => { clearTimeout(t); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function readCache(key, ttl) {
    try {
      const o = JSON.parse(localStorage.getItem(key) || "null");
      return o && (Date.now() - o.ts) <= ttl ? o.data : null;
    } catch (_) { return null; }
  }
  function writeCache(key, data) {
    try { localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data })); } catch (_) {}
  }

  /* ---------- Démarrage ---------- */
  renderContent();
  initWolf();
  initMap();
  initCritters();
  initRegistryLive();
})();
