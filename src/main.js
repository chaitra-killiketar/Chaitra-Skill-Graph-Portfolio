/* ==========================================================================
   CHAITRA KILLIKETAR — SKILL GRAPH
   Vanilla JavaScript only. Main systems:
   1. Theme, navigation, clock and scroll enhancements
   2. Interactive force-inspired skill constellation + accessible DOM controls
   3. Skill taxonomy, project filters and verified case-study dialogs
   4. Contact email composer and hidden signal-terminal Easter egg
   ========================================================================== */

// Optional service setup: replace the empty string with a Formspree endpoint
// (e.g. https://formspree.io/f/YOUR_ID). Left blank, the form honestly uses mailto.
const FORM_ENDPOINT = "";

const EMAIL = "killiketarc@gmail.com";
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let reducedMotion = reducedMotionQuery.matches;
reducedMotionQuery.addEventListener("change", (event) => { reducedMotion = event.matches; });

/* --------------------------------------------------------------------------
   Verified resume data. No skills, results or project URLs have been invented.
   -------------------------------------------------------------------------- */
const skills = [
  { name: "Java", domain: "languages", label: "Programming Languages", projects: [] },
  { name: "Python", domain: "languages", label: "Programming Languages", projects: ["tennis"] },
  { name: "C", domain: "languages", label: "Programming Languages", projects: [] },
  { name: "JavaScript", domain: "languages", label: "Programming · Web", projects: ["commerce"] },
  { name: "C#", domain: "languages", label: "Programming Languages", projects: [] },
  { name: "R", domain: "languages", label: "Programming Languages", projects: [] },
  { name: "HTML5", domain: "web", label: "Web Technologies", projects: ["commerce"] },
  { name: "CSS3", domain: "web", label: "Web Technologies", projects: ["commerce"] },
  { name: "Node.js", domain: "web", label: "Web Technologies", projects: [] },
  { name: "Tailwind CSS", domain: "web", label: "Web Technologies", projects: [] },
  { name: "MySQL", domain: "data", label: "Database", projects: [] },
  { name: "MongoDB", domain: "data", label: "Database", projects: [] },
  { name: "Git", domain: "data", label: "Developer Tools", projects: [] },
  { name: "GitHub", domain: "data", label: "Developer Tools", projects: [] },
  { name: "VS Code", domain: "data", label: "Developer Tools", projects: [] },
  { name: "MySQL Workbench", domain: "data", label: "Developer Tools", projects: [] },
  { name: "AI / ML", domain: "ai", label: "AI / ML Concepts", projects: ["tennis"] },
  { name: "Generative AI", domain: "ai", label: "AI / ML Concepts", projects: ["skillnest", "tennis"] },
  { name: "RAG", domain: "ai", label: "AI / ML Concepts", projects: [] },
  { name: "Vector Search", domain: "ai", label: "Vector Search Fundamentals", projects: [] },
  { name: "Software Engineering", domain: "core", label: "Core Concepts", projects: ["skillnest", "commerce"] },
  { name: "SDLC", domain: "core", label: "Software Development Models", projects: [] },
  { name: "Cybersecurity", domain: "core", label: "Cybersecurity Fundamentals", projects: [] },
  { name: "React.js", domain: "web", label: "Currently Learning", learning: true, projects: [] },
  { name: "REST APIs", domain: "web", label: "Currently Learning", learning: true, projects: [] },
  { name: "Data Structures & Algorithms", domain: "core", label: "Currently Learning", learning: true, projects: [] },
];

const projectDetails = {
  skillnest: {
    index: "DOSSIER // 01", kicker: "UI/UX DESIGN · FIGMA · SMART LEARNING",
    title: "SkillNest — Smart Learning Platform",
    summary: "A student learning interface designed around discovery, doubt-solving and maintaining focus.",
    tools: ["Figma", "UI/UX Design", "Course Browsing", "AI Chatbot UI"],
    problem: "Students need a clear way to browse courses and follow lessons, with accessible support when doubts arise and a prompt to return when attention drifts to other activities.",
    solution: "Designed learning screens and course browsing, a dedicated interface for an AI chatbot that assists students with doubts, and a focus-monitoring interface with alerts after 30 minutes spent on other activities.",
    result: "A cohesive set of interface designs covering the learning journey, AI-assisted doubt support, and focus alerts—ready to communicate the product concept visually."
  },
  commerce: {
    index: "DOSSIER // 02", kicker: "WEB APPLICATION · FRONTEND INTERACTION",
    title: "Amazon-like E-commerce Web Application",
    summary: "An interactive e-commerce interface focused on responsive shopping-cart behaviour.",
    tools: ["HTML", "CSS", "JavaScript", "DOM Manipulation", "Event Handling"],
    problem: "A storefront interface needs more than static product displays: shoppers must be able to change their cart and see the interface respond immediately.",
    solution: "Built an Amazon-inspired interface and implemented shopping-cart functionality for adding, updating and removing products. Used JavaScript DOM manipulation and event handling to drive the dynamic UI.",
    result: "A working interactive e-commerce interface with functional add, update and remove cart actions."
  },
  tennis: {
    index: "DOSSIER // 03", kicker: "AI IN SPORTS · IBM SKILLSBUILD",
    title: "AI in Sports — Tennis Match Predictor",
    summary: "An exploration of AI-based tennis outcome prediction using player and match data.",
    tools: ["IBM SkillsBuild", "Player & Match Data", "AI-assisted Development", "Machine Learning Concepts"],
    problem: "Tennis match outcomes depend on multiple player and match factors; the project explores how those data points can support prediction.",
    solution: "Worked within an existing project workflow and used AI-assisted development to understand and implement the application’s approach to predicting outcomes.",
    result: "Gained practical exposure to machine learning concepts, data analysis and AI-based sports prediction. No numerical accuracy claim is made in the source résumé."
  }
};

const domainNames = { languages: "Languages", web: "Web", data: "Databases & tools", ai: "AI & ML", core: "Core concepts" };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* --------------------------------------------------------------------------
   1. Theme, mobile navigation, live clock and reveal enhancements
   -------------------------------------------------------------------------- */
const root = document.documentElement;
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("chaitra-theme");
const initialTheme = savedTheme || "dark";
setTheme(initialTheme);

function setTheme(theme) {
  root.dataset.theme = theme;
  const isLight = theme === "light";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", isLight ? "#e9ede4" : "#111310");
  try { localStorage.setItem("chaitra-theme", theme); } catch (_) { /* storage may be disabled */ }
  requestAnimationFrame(() => drawGraphFrame(performance.now(), true));
}
themeToggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

const menuToggle = $("#menuToggle");
const mobileMenu = $("#mobileMenu");
function closeMobileMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  mobileMenu.hidden = true;
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  mobileMenu.hidden = !open;
});
$$("a", mobileMenu).forEach(link => link.addEventListener("click", closeMobileMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMobileMenu(); });

function updateClock() {
  const now = new Date();
  $("#localClock").textContent = now.toLocaleTimeString("en-GB", { hour12: false, timeZone: "Asia/Kolkata" });
  $("#localClockFooter").textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
}
updateClock();
setInterval(updateClock, 1000);

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#scrollBar").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

if (!reducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => revealObserver.observe(el));
} else {
  $$(".reveal").forEach(el => el.classList.add("is-visible"));
}

// Highlight the navigation item corresponding to the section in view.
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) $$(".desktop-nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-25% 0px -65% 0px" });
$$("main section[id]").forEach(section => sectionObserver.observe(section));

/* --------------------------------------------------------------------------
   2. Signature element: pointer-responsive force-inspired skill graph
   Uses normalized positions so resizing never changes the network structure.
   -------------------------------------------------------------------------- */
const canvas = $("#skillCanvas");
const ctx = canvas.getContext("2d");
const stage = $("#graphStage");
let canvasWidth = 1, canvasHeight = 1, dpr = 1;
let selectedSkillIndex = 3; // JavaScript: connects directly to visible web work.
let activeDomain = "all";
let pointer = { x: -1000, y: -1000, active: false };
let hoveredIndex = -1;
let draggedIndex = -1;
let graphVisible = true;
let lastFrame = performance.now();

// Hand-composed starting clusters; force simulation refines them organically.
const positions = [
  [.18,.23],[.38,.18],[.12,.44],[.53,.27],[.28,.36],[.16,.67],
  [.68,.17],[.78,.31],[.63,.42],[.84,.52],
  [.36,.53],[.48,.68],[.23,.78],[.38,.83],[.64,.76],[.79,.80],
  [.52,.48],[.59,.59],[.75,.64],[.46,.87],
  [.21,.57],[.33,.31],[.87,.17],[.70,.89],[.89,.66],[.56,.10],[.31,.91]
];
const nodes = skills.map((skill, i) => ({
  ...skill, index: i, nx: positions[i][0], ny: positions[i][1],
  vx: 0, vy: 0, phase: i * 1.73
}));
$("#nodeCount").textContent = `${nodes.length} NODES`;

const edges = [];
// Connect nodes sharing a domain, then add meaningful cross-domain links.
skills.forEach((skill, i) => {
  skills.slice(i + 1).forEach((other, offset) => {
    const j = i + offset + 1;
    if (skill.domain === other.domain) edges.push([i, j]);
  });
});
[[0,6],[1,17],[3,6],[3,7],[3,8],[3,23],[3,24],[9,7],[10,25],[10,15],[14,3],[16,1],[16,17],[17,18],[18,19],[20,3],[20,21],[21,22],[5,16]].forEach(e => edges.push(e));

function resizeCanvas() {
  const rect = stage.getBoundingClientRect();
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasWidth = Math.max(1, rect.width);
  canvasHeight = Math.max(1, rect.height);
  canvas.width = Math.round(canvasWidth * dpr);
  canvas.height = Math.round(canvasHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
new ResizeObserver(resizeCanvas).observe(stage);
resizeCanvas();
let frameRequest = null;
let motionPaused = reducedMotion;
let settleUntil = performance.now() + 1400; // Initial layout settles briefly, then stops.

new IntersectionObserver(entries => {
  graphVisible = entries[0].isIntersecting;
  if (graphVisible) drawGraphFrame(performance.now(), true);
}).observe(stage);

function ensureAnimationLoop() {
  if (!frameRequest && !motionPaused) {
    lastFrame = performance.now();
    frameRequest = requestAnimationFrame(animateGraph);
  }
}
function wakeGraph(duration = 1200) {
  drawGraphFrame(performance.now(), true);
  if (motionPaused || reducedMotion) return;
  settleUntil = Math.max(settleUntil, performance.now() + duration);
  ensureAnimationLoop();
}
const motionButton = $("#graphMotionToggle");
function syncMotionButton() {
  motionButton.textContent = motionPaused ? "Play motion" : "Pause motion";
  motionButton.setAttribute("aria-pressed", String(motionPaused));
  motionButton.setAttribute("aria-label", motionPaused ? "Resume brief skill constellation movement" : "Pause skill constellation movement");
  $("#topologyWrap").classList.toggle("motion-paused", motionPaused);
}
syncMotionButton();
motionButton.addEventListener("click", () => {
  motionPaused = !motionPaused;
  if (motionPaused) {
    if (frameRequest) cancelAnimationFrame(frameRequest);
    frameRequest = null;
    drawGraphFrame(performance.now(), true);
  } else {
    wakeGraph(1200);
  }
  syncMotionButton();
});
reducedMotionQuery.addEventListener("change", event => {
  motionPaused = event.matches;
  if (motionPaused && frameRequest) { cancelAnimationFrame(frameRequest); frameRequest = null; }
  syncMotionButton();
});

function selectSkill(index, fromCanvas = false) {
  selectedSkillIndex = index;
  const skill = skills[index];
  $("#inspectorIndex").textContent = `NODE // ${String(index + 1).padStart(2, "0")}${skill.learning ? " · LEARNING" : ""}`;
  $("#inspectorTitle").textContent = skill.name;
  const links = skill.projects.length ? ` · ${skill.projects.length} related project${skill.projects.length > 1 ? "s" : ""}` : "";
  $("#inspectorMeta").textContent = `${skill.label}${links}`;
  $$(".skill-token").forEach(button => button.classList.toggle("selected", Number(button.dataset.skillIndex) === index));
  $$("#graphSkillStrip button").forEach(button => button.classList.toggle("active", Number(button.dataset.skillIndex) === index));
  if (fromCanvas) drawGraphFrame(performance.now(), true);
}

// Minimal accessible shortcut buttons in the graph footer.
const strip = $("#graphSkillStrip");
nodes.slice(0, 12).forEach(node => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = node.name;
  button.dataset.skillIndex = node.index;
  button.setAttribute("aria-label", `Inspect ${node.name}`);
  button.addEventListener("click", () => selectSkill(node.index));
  strip.appendChild(button);
});
selectSkill(selectedSkillIndex);

function graphCoordinates(node) { return { x: node.nx * canvasWidth, y: node.ny * canvasHeight }; }
function nodeAt(x, y) {
  for (let i = nodes.length - 1; i >= 0; i--) {
    const p = graphCoordinates(nodes[i]);
    if (Math.hypot(p.x - x, p.y - y) < 26) return i;
  }
  return -1;
}
function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}
canvas.addEventListener("pointermove", event => {
  const p = canvasPoint(event);
  pointer = { ...p, active: true };
  $("#graphCoord").textContent = `x:${(p.x / canvasWidth).toFixed(2)} y:${(p.y / canvasHeight).toFixed(2)}`;
  hoveredIndex = nodeAt(p.x, p.y);
  canvas.style.cursor = draggedIndex >= 0 || hoveredIndex >= 0 ? "grab" : "crosshair";
  if (draggedIndex >= 0) {
    nodes[draggedIndex].nx = Math.min(.95, Math.max(.05, p.x / canvasWidth));
    nodes[draggedIndex].ny = Math.min(.92, Math.max(.07, p.y / canvasHeight));
    nodes[draggedIndex].vx = 0; nodes[draggedIndex].vy = 0;
  }
  drawGraphFrame(performance.now(), true);
});
canvas.addEventListener("pointerleave", () => {
  pointer.active = false; hoveredIndex = -1;
  drawGraphFrame(performance.now(), true);
});
canvas.addEventListener("pointerdown", event => {
  const p = canvasPoint(event);
  const hit = nodeAt(p.x, p.y);
  if (hit >= 0) {
    draggedIndex = hit;
    selectSkill(hit, true);
    canvas.setPointerCapture(event.pointerId);
  }
});
canvas.addEventListener("pointerup", event => {
  const p = canvasPoint(event);
  const moved = draggedIndex >= 0 ? Math.hypot(nodes[draggedIndex].nx * canvasWidth - p.x, nodes[draggedIndex].ny * canvasHeight - p.y) : 0;
  if (hoveredIndex >= 0 && moved < 10) selectSkill(hoveredIndex, true);
  draggedIndex = -1;
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
});

function stepPhysics(dt) {
  if (motionPaused || reducedMotion) return;
  const domainCenter = { languages:[.25,.3], web:[.7,.3], data:[.45,.7], ai:[.62,.53], core:[.28,.58] };
  nodes.forEach((n, i) => {
    if (i === draggedIndex) return; // A node held by the visitor stays where placed.
    // Gentle pull toward domain neighbourhood prevents an unreadable hairball.
    const home = domainCenter[n.domain];
    n.vx += (home[0] - n.nx) * 0.0014 * dt;
    n.vy += (home[1] - n.ny) * 0.0014 * dt;
    n.vx *= .90; n.vy *= .90; // Strong damping lets the map come fully to rest.
    n.nx = Math.max(.05, Math.min(.95, n.nx + n.vx * dt));
    n.ny = Math.max(.06, Math.min(.91, n.ny + n.vy * dt));
  });
  // Soft collision separation keeps labels and hit areas legible.
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    const a = nodes[i], b = nodes[j];
    const dx = b.nx - a.nx, dy = (b.ny - a.ny) * (canvasHeight / canvasWidth);
    const dist = Math.hypot(dx, dy) || .001;
    const minDist = 42 / canvasWidth;
    if (dist < minDist) {
      const push = (minDist - dist) * .025;
      a.nx -= dx / dist * push; b.nx += dx / dist * push;
      a.ny -= (dy * canvasWidth / canvasHeight) / dist * push; b.ny += (dy * canvasWidth / canvasHeight) / dist * push;
    }
  }
}

function drawGraphFrame(time, force = false) {
  if (!ctx || (!graphVisible && !force)) return;
  const dt = Math.min(32, time - lastFrame || 16);
  lastFrame = time;
  stepPhysics(dt);
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  const styles = getComputedStyle(root);
  const accent = styles.getPropertyValue("--p-lime").trim() || "#c8ff00";
  const textColor = styles.getPropertyValue("--text").trim();
  const muted = styles.getPropertyValue("--text-muted").trim();
  const isDark = root.dataset.theme !== "light";

  // Edges: selected neighbourhood brightens, unrelated edges recede.
  edges.forEach(([ia, ib]) => {
    const a = nodes[ia], b = nodes[ib];
    const dimmed = (activeDomain !== "all" && a.domain !== activeDomain && b.domain !== activeDomain);
    const connected = ia === selectedSkillIndex || ib === selectedSkillIndex || ia === hoveredIndex || ib === hoveredIndex;
    const pa = graphCoordinates(a), pb = graphCoordinates(b);
    ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y);
    ctx.strokeStyle = connected ? accent : muted;
    ctx.globalAlpha = dimmed ? .045 : connected ? .72 : isDark ? .13 : .2;
    ctx.lineWidth = connected ? 1.35 : .7;
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  nodes.forEach((n, i) => {
    const p = graphCoordinates(n);
    const dimmed = activeDomain !== "all" && n.domain !== activeDomain;
    const selected = i === selectedSkillIndex;
    const hovered = i === hoveredIndex;
    const radius = selected ? 8 : n.learning ? 4.5 : 5.5;
    ctx.save();
    ctx.globalAlpha = dimmed ? .17 : 1;
    if (selected || hovered) {
      ctx.beginPath(); ctx.arc(p.x, p.y, radius + 11, 0, Math.PI * 2);
      ctx.strokeStyle = accent; ctx.globalAlpha = .32; ctx.lineWidth = 1; ctx.stroke();
      ctx.globalAlpha = dimmed ? .17 : 1;
    }
    ctx.beginPath();
    if (n.learning) {
      ctx.rect(p.x - radius, p.y - radius, radius * 2, radius * 2);
    } else ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = selected ? accent : n.learning ? (isDark ? "#111310" : "#e9ede4") : (isDark ? "#f0f2eb" : "#151914");
    ctx.fill();
    if (n.learning) { ctx.strokeStyle = accent; ctx.lineWidth = 1.5; ctx.stroke(); }

    // Always label selected/major nodes; other labels appear near pointer or selection.
    const neighbour = edges.some(([a,b]) => (a === selectedSkillIndex && b === i) || (b === selectedSkillIndex && a === i));
    const featuredLabels = [1, 4, 6, 10, 16, 20, 23];
    const showLabel = selected || hovered || featuredLabels.includes(i);
    if (showLabel && !dimmed) {
      ctx.font = `${selected ? 500 : 400} ${selected ? 12 : 10.5}px "IBM Plex Mono", monospace`;
      const label = n.name.length > 19 ? `${n.name.slice(0,18)}…` : n.name;
      const width = ctx.measureText(label).width;
      const tx = Math.min(canvasWidth - width - 10, p.x + radius + 7);
      const ty = Math.max(18, Math.min(canvasHeight - 24, p.y + 4));
      ctx.fillStyle = selected ? textColor : muted;
      ctx.fillText(label, tx, ty);
    }
    ctx.restore();
  });
}
// Animation runs on demand and stops once settled or when scrolled off-screen.
function animateGraph(time) {
  frameRequest = null;
  if (motionPaused || reducedMotion || !graphVisible) return;
  drawGraphFrame(time);
  if (time < settleUntil || draggedIndex >= 0) ensureAnimationLoop();
}
drawGraphFrame(performance.now(), true);
ensureAnimationLoop();

// Dragging a node wakes the physics briefly; releasing lets it settle to rest.
canvas.addEventListener("pointerdown", () => { if (!motionPaused) wakeGraph(1000); });

$("#traceSkill").addEventListener("click", () => {
  const skill = skills[selectedSkillIndex];
  activeDomain = skill.domain;
  syncDomainTabs();
  renderSkillBrowser();
  if (skill.projects.length) {
    filterProjectsByNames(skill.projects);
    $("#work").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    $("#projectFeedback").textContent = `TRACED FROM “${skill.name.toUpperCase()}” · ${skill.projects.length} RELATED PROJECT${skill.projects.length > 1 ? "S" : ""}`;
  } else {
    $("#skills").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    const status = $("#inspectorMeta");
    const original = status.textContent;
    status.textContent = `${original} · Mapped in the ${domainNames[skill.domain]} cluster`;
    setTimeout(() => { status.textContent = original; }, 3500);
  }
});

/* --------------------------------------------------------------------------
   3. Skill browser and project filtering / dialogs
   -------------------------------------------------------------------------- */
function renderSkillBrowser() {
  const container = $("#skillBrowser");
  container.innerHTML = "";
  skills.forEach((skill, index) => {
    if (activeDomain !== "all" && skill.domain !== activeDomain) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `skill-token${selectedSkillIndex === index ? " selected" : ""}${skill.learning ? " is-learning" : ""}`;
    button.dataset.skillIndex = index;
    button.setAttribute("aria-label", `Inspect ${skill.name} in the skill constellation`);
    const label = document.createElement("span"); label.textContent = skill.name;
    const code = document.createElement("span"); code.className = "token-index"; code.textContent = skill.learning ? "LEARN" : String(index + 1).padStart(2, "0");
    button.append(label, code);
    button.addEventListener("click", () => {
      selectSkill(index);
      $("#topologyWrap").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      drawGraphFrame(performance.now(), true);
    });
    container.appendChild(button);
  });
}
renderSkillBrowser();

function syncDomainTabs() {
  $$(".domain-tab").forEach(tab => {
    const active = tab.dataset.domain === activeDomain;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
}
$$(".domain-tab").forEach(tab => tab.addEventListener("click", () => {
  activeDomain = tab.dataset.domain;
  syncDomainTabs();
  renderSkillBrowser();
  drawGraphFrame(performance.now(), true);
}));

function setProjectVisibility(names, feedbackText) {
  let visible = 0;
  $$(".project-card").forEach(card => {
    const show = !names || names.includes(card.dataset.project);
    card.hidden = !show;
    if (show) { visible++; card.classList.add("is-visible"); }
  });
  $("#emptyProjects").hidden = visible !== 0;
  $("#projectFeedback").textContent = feedbackText || `SHOWING ${visible} VERIFIED PROJECT${visible === 1 ? "" : "S"}`;
}
function filterProjectsByNames(names) {
  $$(".filter-chip").forEach(chip => { chip.classList.remove("active"); chip.setAttribute("aria-pressed", "false"); });
  setProjectVisibility(names);
}
$$(".filter-chip").forEach(chip => chip.addEventListener("click", () => {
  $$(".filter-chip").forEach(other => { other.classList.toggle("active", other === chip); other.setAttribute("aria-pressed", String(other === chip)); });
  const filter = chip.dataset.filter;
  if (filter === "all") setProjectVisibility(null);
  else setProjectVisibilityByFilter(filter);
}));
function setProjectVisibilityByFilter(filter) {
  let count = 0;
  $$(".project-card").forEach(card => { card.hidden = card.dataset.category !== filter; if (!card.hidden) count++; });
  $("#emptyProjects").hidden = count !== 0;
  $("#projectFeedback").textContent = `FILTER // ${filter.toUpperCase()} · SHOWING ${count} PROJECT`;
}
$("#resetProjectFilter").addEventListener("click", () => $(".filter-chip[data-filter='all']").click());

// Native dialog helpers: showModal, Escape, backdrop click and focus restoration.
let lastDialogTrigger = null;
const projectDialog = $("#projectDialog");
$$(".project-open").forEach(button => button.addEventListener("click", () => {
  lastDialogTrigger = button;
  const data = projectDetails[button.closest(".project-card").dataset.project];
  $("#dialogIndex").textContent = data.index;
  $("#dialogKicker").textContent = data.kicker;
  $("#dialogTitle").textContent = data.title;
  $("#dialogSummary").textContent = data.summary;
  $("#dialogProblem").textContent = data.problem;
  $("#dialogSolution").textContent = data.solution;
  $("#dialogResult").textContent = data.result;
  const tools = $("#dialogTools"); tools.innerHTML = "";
  data.tools.forEach(tool => { const span = document.createElement("span"); span.textContent = tool; tools.appendChild(span); });
  projectDialog.showModal();
  document.body.classList.add("dialog-open");
}));
function closeDialog(dialog) {
  dialog.close();
  document.body.classList.remove("dialog-open");
  if (lastDialogTrigger) lastDialogTrigger.focus();
}
$("#dialogClose").addEventListener("click", () => closeDialog(projectDialog));
projectDialog.addEventListener("click", event => { if (event.target === projectDialog) closeDialog(projectDialog); });
projectDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
$("#dialogContact").addEventListener("click", () => { closeDialog(projectDialog); $("#contact").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }); });

/* --------------------------------------------------------------------------
   4. Contact form: real Formspree support or transparent email composition
   -------------------------------------------------------------------------- */
$("#contactForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const status = $("#formStatus");
  const name = data.get("name").toString().trim();
  const replyEmail = data.get("email").toString().trim();
  const message = data.get("message").toString().trim();

  if (FORM_ENDPOINT) {
    const submitButton = $(".submit-button", form);
    submitButton.disabled = true;
    status.textContent = "Sending your message…";
    try {
      const response = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Request failed");
      status.textContent = "Message sent. Thank you for reaching out to Chaitra.";
      status.classList.add("success");
      form.reset();
    } catch (_) {
      status.textContent = `The service could not send this. Email Chaitra directly at ${EMAIL}.`;
      status.classList.remove("success");
    } finally { submitButton.disabled = false; }
  } else {
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Hi Chaitra,\n\n${message}\n\nFrom: ${name}\nReply email: ${replyEmail}`);
    status.textContent = "Your email app is opening with the message ready. Review and press Send there.";
    status.classList.add("success");
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }
});

/* --------------------------------------------------------------------------
   5. Hidden signal terminal. Triggers: ~, footer signal text, or type "vector".
   Commands reveal real portfolio information plus one genuinely hidden node.
   -------------------------------------------------------------------------- */
const terminalDialog = $("#terminalDialog");
const terminalInput = $("#terminalInput");
const terminalOutput = $("#terminalOutput");
let keyBuffer = "";

function terminalLine(text, className = "") {
  const p = document.createElement("p");
  p.textContent = text;
  if (className) p.className = className;
  terminalOutput.appendChild(p);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
function openTerminal() {
  closeMobileMenu();
  if (!terminalDialog.open) {
    lastDialogTrigger = document.activeElement;
    terminalDialog.showModal();
    document.body.classList.add("dialog-open");
    if (!terminalOutput.children.length) {
      terminalLine("SIGNAL LINK ESTABLISHED // you found a node outside the map.", "lime");
      terminalLine("Type 'help' to list commands. There is more than one way out.", "muted");
    }
  }
  setTimeout(() => terminalInput.focus(), 30);
}
$("#secretTrigger").addEventListener("click", openTerminal);
$("#terminalClose").addEventListener("click", () => closeDialog(terminalDialog));
terminalDialog.addEventListener("click", event => { if (event.target === terminalDialog) closeDialog(terminalDialog); });

document.addEventListener("keydown", event => {
  const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
  if (event.key === "`" || event.key === "~") {
    if (terminalDialog.open) { closeDialog(terminalDialog); return; }
    if (!typing) { event.preventDefault(); openTerminal(); }
  }
  if (typing || event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
  keyBuffer = (keyBuffer + event.key.toLowerCase()).slice(-6);
  if (keyBuffer === "vector") { keyBuffer = ""; openTerminal(); }
});

function unlockSurprise() {
  terminalLine("ACCESS GRANTED. A hidden node has entered the graph.", "lime");
  terminalLine("Curiosity is a valid development methodology.", "muted");
  const toast = $("#surpriseToast");
  toast.hidden = false;
  document.body.classList.add("surprise-mode");
  // A bonus temporary node appears in the live constellation itself.
  if (!nodes.some(n => n.name === "Curiosity")) {
    nodes.push({ name: "Curiosity", domain: "ai", nx: .5, ny: .5, vx: .0008, vy: -.0005, phase: 9, learning: true, index: nodes.length });
    edges.push([selectedSkillIndex, nodes.length - 1], [17, nodes.length - 1]);
    $("#nodeCount").textContent = `${nodes.length} NODES · +1 SECRET`;
  }
  drawGraphFrame(performance.now(), true);
  setTimeout(() => { toast.hidden = true; document.body.classList.remove("surprise-mode"); }, 6500);
}

$("#terminalForm").addEventListener("submit", event => {
  event.preventDefault();
  const raw = terminalInput.value.trim();
  if (!raw) return;
  terminalLine(`chaitra@graph:~$ ${raw}`, "lime");
  terminalInput.value = "";
  const command = raw.toLowerCase();
  if (command === "help") {
    terminalLine("Available: whoami · skills · projects · education · contact · theme · unlock · clear · exit");
  } else if (command === "whoami") {
    terminalLine("Chaitra Killiketar — BCA student (2024–2027), frontend intern and Generative AI explorer.");
  } else if (command === "skills") {
    terminalLine("Java · Python · JavaScript · C · C# · R · HTML5 · CSS3 · Node.js · Tailwind CSS · MySQL · MongoDB · AI/ML · Generative AI · RAG · Vector Search");
  } else if (command === "projects") {
    terminalLine("01 SkillNest — Figma learning platform UI/UX\n02 Amazon-like E-commerce — HTML/CSS/JavaScript\n03 Tennis Match Predictor — AI-assisted workflow, IBM SkillsBuild");
  } else if (command === "education") {
    terminalLine("BCA, Gogte College of Commerce, Belagavi — expected 2027 · CGPA 8.76/10");
  } else if (command === "contact") {
    terminalLine(EMAIL + " · linkedin.com/in/chaitra-killiketar-002642305");
  } else if (command === "theme") {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    terminalLine(`Theme switched to ${root.dataset.theme}.`);
  } else if (command === "unlock" || command === "sudo" || command === "secret") {
    unlockSurprise();
  } else if (command === "clear") {
    terminalOutput.innerHTML = "";
  } else if (command === "exit" || command === "quit") {
    closeDialog(terminalDialog);
  } else {
    terminalLine(`Unknown signal: ${command}. Try 'help'.`, "muted");
  }
});
