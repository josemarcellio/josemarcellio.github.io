const fileLinks = document.querySelectorAll(".file-link[data-section], .tab[data-section], .app-mark[data-section]");
const tabsContainer = document.querySelector(".tabs");
const panels = document.querySelectorAll("[data-panel]");
const breadcrumb = document.querySelector("#breadcrumb-current");
const statusCurrent = document.querySelector("#status-current");
const explorerToggle = document.querySelector(".explorer-toggle");
const folderToggle = document.querySelector(".folder-name");
const fileTree = document.querySelector("#file-tree");
const workspace = document.querySelector(".workspace");
const editorScroll = document.querySelector(".editor-scroll");
const editorProgress = document.querySelector("#editor-progress");
let resizeOffsetX = 0;
let resizeOffsetY = 0;
let activeSection = "profile";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const htmlNamespace = "http://www.w3.org/1999/xhtml";
const svgNamespace = "http://www.w3.org/2000/svg";

const sections = {
  profile: {
    file: "profile.html",
    status: "Profile",
    source: `<div class="profile-hero">
  <div class="profile-hero-copy">
    <p class="profile-kicker">Backend developer · Indonesia</p>
    <h1>Jose Marcellio</h1>
    <p class="profile-subtitle">I build software for fun, mainly backend projects in Java.</p>
    <p class="profile-description">I also work with Kotlin, Python, JavaScript, Dart, PHP, and Flutter.</p>
    <div class="inline-links">
      <a class="profile-link-primary" href="https://github.com/josemarcellio" target="_blank" rel="noreferrer">
        <svg class="inline-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3 0 6.1-1.5 6.1-6.5a5 5 0 0 0-1.3-3.5 4.6 4.6 0 0 0-.1-3.5S17.3 1.5 14 4a13 13 0 0 0-6 0C4.7 1.5 3.2 2 3.2 2a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 1.8 9c0 5 3.1 6.5 6.1 6.5a3.4 3.4 0 0 0-.9 2.7V22" /></svg>
        GitHub
        <svg class="link-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </a>
      <a class="profile-link-secondary" href="https://profile.codersrank.io/user/josemarcellio" target="_blank" rel="noreferrer">
        <svg class="inline-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m0 14h16M8 15v-4m4 4V7m4 8V9m4 6V4" /></svg>
        CodersRank
      </a>
    </div>
  </div>
  <div class="profile-visual">
    <a class="profile-portrait" href="https://github.com/josemarcellio" target="_blank" rel="noreferrer" aria-label="Open Jose Marcellio's GitHub profile">
      <img src="https://github.com/josemarcellio.png?size=240" alt="Jose Marcellio" width="144" height="144" />
    </a>
    <p class="profile-location"><span aria-hidden="true"></span>Indonesia</p>
  </div>
</div>
<p class="profile-contributions"><span>Open-source contributions:</span> <a href="https://github.com/andrei1058/BedWars1058" target="_blank" rel="noreferrer">BedWars1058</a> · <a href="https://github.com/LMBishop/Quests" target="_blank" rel="noreferrer">Quests</a></p>`,
  },
  experience: {
    file: "experience.html",
    status: "Experience",
    source: `<div class="section-title">
  <h2>Experience &amp; projects</h2>
</div>
<p class="section-note">Selected client work and personal projects.</p>
<div class="experience-grid">
  <article class="experience-card">
    <div class="experience-card-heading">
      <svg class="experience-icon-graphic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5" /><rect x="4" y="13" width="16" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M7 7.5h.01M7 16.5h.01M10 7.5h6M10 16.5h6" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
      <h3>Minecraft servers</h3>
      <span class="experience-count"><strong>12+</strong><small>servers</small></span>
    </div>
    <p>Development and setup experience. <span class="experience-demo">No public demo</span></p>
  </article>
  <article class="experience-card">
    <div class="experience-card-heading">
      <svg class="experience-icon-graphic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v5m8-5v5M6 9h12v3a6 6 0 0 1-12 0V9Zm6 9v3m-4 0h8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" /></svg>
      <h3>Minecraft plugins</h3>
      <span class="experience-count"><strong>50+</strong><small>plugins</small></span>
    </div>
    <p>Some older releases are no longer available. <a class="experience-demo" href="https://www.spigotmc.org/members/josee.1283236/" target="_blank" rel="noreferrer">View Spigot profile ↗</a></p>
  </article>
  <article class="experience-card">
    <div class="experience-card-heading">
      <svg class="experience-icon-graphic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
      <h3>Websites</h3>
      <span class="experience-count"><strong>40+</strong><small>websites</small></span>
    </div>
    <p>Built Laravel/PHP sites for global clients, including game shops with payment gateways. <span class="experience-demo">No public demo</span></p>
  </article>
  <article class="experience-card">
    <div class="experience-card-heading">
      <svg class="experience-icon-graphic" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M10 5h4m-4 13h4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5" /></svg>
      <h3>Android apps</h3>
      <span class="experience-count"><strong>5+</strong><small>apps</small></span>
    </div>
    <p>Built free and commissioned apps with Flutter and Kotlin. <a class="experience-demo" href="https://www.youtube.com/shorts/nTm8zMITpSI" target="_blank" rel="noreferrer">View demo ↗</a></p>
  </article>
  <article class="experience-card">
    <div class="experience-card-heading">
      <svg class="experience-icon-graphic" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" /></svg>
      <h3>Java, Python &amp; JavaScript</h3>
      <span class="experience-count"><strong>15+</strong><small>projects</small></span>
    </div>
    <p>Python load-testing/CAPTCHA tools; Java Minecraft plugins and Netty bots; Python/JavaScript Discord bots, and more. <a class="experience-demo" href="https://www.youtube.com/@bapakkaugaming8280" target="_blank" rel="noreferrer">View demo ↗</a></p>
  </article>
</div>`,
  },
  stack: {
    file: "stack.html",
    status: "Stack",
    source: `<div class="section-title">
  <h2>Languages &amp; tools</h2>
</div>
<p class="section-note">Languages and tools I use in projects and side experiments.</p>
<div class="filters" role="group" aria-label="Filter stack">
  <button class="filter is-active" type="button" data-filter="all" aria-pressed="true">All</button>
  <button class="filter" type="button" data-filter="language" aria-pressed="false">Languages</button>
  <button class="filter" type="button" data-filter="tool" aria-pressed="false">Tools</button>
</div>
<section class="stack-group">
  <h3 class="stack-group-title">Languages</h3>
  <div class="stack-group-items">
    <div class="stack-item" data-kind="language"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" alt="" loading="lazy" /><span>Java</span></div>
    <div class="stack-item" data-kind="language"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg" alt="" loading="lazy" /><span>Kotlin</span></div>
    <div class="stack-item" data-kind="language"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" alt="" loading="lazy" /><span>Python</span></div>
    <div class="stack-item" data-kind="language"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" alt="" loading="lazy" /><span>JavaScript</span></div>
    <div class="stack-item" data-kind="language"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg" alt="" loading="lazy" /><span>Dart</span></div>
    <div class="stack-item" data-kind="language"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" alt="" loading="lazy" /><span>PHP</span></div>
  </div>
</section>
<section class="stack-group">
  <h3 class="stack-group-title">Frameworks &amp; data</h3>
  <div class="stack-group-items">
    <div class="stack-item" data-kind="tool"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" alt="" loading="lazy" /><span>Flutter</span></div>
    <div class="stack-item" data-kind="tool"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" alt="" loading="lazy" /><span>Laravel</span></div>
    <div class="stack-item" data-kind="tool"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" alt="" loading="lazy" /><span>Redis</span></div>
    <div class="stack-item" data-kind="tool"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" alt="" loading="lazy" /><span>MySQL</span></div>
  </div>
</section>
<section class="stack-group">
  <h3 class="stack-group-title">Editors</h3>
  <div class="stack-group-items">
    <div class="stack-item" data-kind="tool"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg" alt="" loading="lazy" /><span>IntelliJ IDEA</span></div>
    <div class="stack-item" data-kind="tool"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" alt="" loading="lazy" /><span>Visual Studio Code</span></div>
  </div>
</section>`,
  },
  codersrank: {
    file: "codersrank.html",
    status: "CodersRank",
    source: `<div class="section-title">
  <h2>CodersRank</h2>
</div>
<article class="rank-card">
  <div class="rank-card-header">
    <img class="rank-brand-icon" src="https://cdn.simpleicons.org/codersrank/007ACC" alt="CodersRank logo" />
    <span class="rank-brand-name">CodersRank</span>
    <span class="rank-live"><span class="rank-live-dot"></span>LIVE RANK</span>
  </div>
  <div class="rank-card-main">
    <img class="rank-language-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg" alt="Windows logo" />
    <div class="rank-copy">
      <span class="rank-eyebrow">BATCHFILE · INDONESIA</span>
      <h3>Batchfile ranking</h3>
      <p>Current position on the Indonesia leaderboard.</p>
    </div>
    <a class="rank-badge-link" href="https://profile.codersrank.io/leaderboard/developer?country=Indonesia&amp;technology=Batchfile" target="_blank" rel="noreferrer" aria-label="View current CodersRank Batchfile position">
      <img class="rank-badge" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.codersrank.io%2Fv2%2Fusers%2Fjosemarcellio%2Flanguages&amp;query=%24.Batchfile.country_rank&amp;label=Batchfile%20rank%20in%20Indonesia&amp;prefix=%23&amp;color=007ACC&amp;style=flat-square" alt="Current Batchfile rank in Indonesia" />
    </a>
  </div>
  <div class="rank-card-main">
    <img class="rank-language-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" alt="Java logo" />
    <div class="rank-copy">
      <span class="rank-eyebrow">JAVA · INDONESIA</span>
      <h3>Java ranking</h3>
      <p>Current position on the Indonesia leaderboard.</p>
    </div>
    <a class="rank-badge-link" href="https://profile.codersrank.io/leaderboard/developer?country=Indonesia&amp;technology=Java" target="_blank" rel="noreferrer" aria-label="View current CodersRank Java position">
      <img class="rank-badge" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.codersrank.io%2Fv2%2Fusers%2Fjosemarcellio%2Flanguages&amp;query=%24.Java.country_rank&amp;label=Java%20rank%20in%20Indonesia&amp;prefix=%23&amp;color=007ACC&amp;style=flat-square" alt="Current Java rank in Indonesia" />
    </a>
  </div>
  <a class="rank-profile-link" href="https://profile.codersrank.io/user/josemarcellio" target="_blank" rel="noreferrer">
    View full CodersRank profile
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
  </a>
</article>`,
  },
  contributions: {
    file: "contributions.html",
    status: "Contributions",
    source: `<div class="section-title">
  <h2>Open-source contributions</h2>
</div>
<p class="section-note">Minecraft projects I have contributed to.</p>
<div class="contribution-grid">
  <a class="contribution-card" href="https://github.com/andrei1058/BedWars1058" target="_blank" rel="noreferrer">
    <div class="contribution-card-top">
      <img class="project-logo" src="https://raw.githubusercontent.com/andrei1058/BedWars1058/refs/heads/master/.github/assets/logo_open_source.png" alt="BedWars1058 logo" />
      <span class="project-kind">Minecraft · BedWars game mode</span>
      <svg class="external-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
    </div>
    <h3>BedWars1058</h3>
    <p>A BedWars game-mode plugin for Minecraft servers.</p>
    <span class="repo-name">andrei1058 / BedWars1058</span>
  </a>
  <a class="contribution-card" href="https://github.com/LMBishop/Quests" target="_blank" rel="noreferrer">
    <div class="contribution-card-top">
      <img class="project-logo" src="https://camo.githubusercontent.com/b4963e22f0a3497ad20f80ab25a93ff762a0370306eef14e88ac7a7d8605a296/68747470733a2f2f6c656f6e6172646f626973686f702e636f6d2f7e2f617274776f726b2f7175657374636f6d70617373322d3235362e706e67" alt="Quests logo" />
      <span class="project-kind">Minecraft · questing plugin</span>
      <svg class="external-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
    </div>
    <h3>Quests</h3>
    <p>A questing plugin for Bukkit and Paper servers.</p>
    <span class="repo-name">LMBishop / Quests</span>
  </a>
</div>`,
  },
};

const modes = Object.fromEntries(Object.keys(sections).map((section) => [section, "preview"]));
const allowedTags = new Set([
  "a", "article", "br", "button", "div", "em", "h1", "h2", "h3", "h4", "img",
  "li", "ol", "p", "section", "small", "span", "strong", "svg", "path", "circle",
  "rect", "line", "polyline", "polygon", "ul",
]);
const blockedTags = new Set(["iframe", "object", "embed", "script", "style", "template"]);
const allowedAttributes = new Set([
  "alt", "aria-hidden", "aria-label", "aria-pressed", "class", "cx", "cy", "d",
  "data-filter", "data-kind", "fill", "focusable", "height", "href", "loading",
  "r", "rel", "role", "src", "stroke", "stroke-linecap", "stroke-linejoin", "stroke-width",
  "target", "viewbox", "width", "x", "y",
]);

function isSafeUrl(value) {
  return /^https:\/\/[a-z0-9.-]+(?::\d+)?(?:[/?#]|$)/i.test(value);
}

function appendSafeNode(node, parent, insideSvg = false) {
  if (node.nodeType === Node.TEXT_NODE) {
    parent.append(document.createTextNode(node.textContent));
    return;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return;

  const tag = node.tagName.toLowerCase();
  if (blockedTags.has(tag)) return;

  if (!allowedTags.has(tag)) {
    node.childNodes.forEach((child) => appendSafeNode(child, parent, insideSvg));
    return;
  }

  const isSvg = insideSvg || tag === "svg";
  const element = isSvg
    ? document.createElementNS(svgNamespace, tag)
    : document.createElementNS(htmlNamespace, tag);

  Array.from(node.attributes).forEach((attribute) => {
    const name = attribute.name.toLowerCase();
    const value = attribute.value;
    if (!allowedAttributes.has(name)) return;
    if ((name === "href" || name === "src") && !isSafeUrl(value)) return;
    if (name === "target" && value !== "_blank") return;
    element.setAttribute(attribute.name, value);
  });

  if (tag === "a" && element.getAttribute("target") === "_blank") {
    element.setAttribute("rel", "noopener noreferrer");
  }

  node.childNodes.forEach((child) => appendSafeNode(child, element, isSvg));
  parent.append(element);
}

function renderSource(section, source) {
  const parsed = new DOMParser().parseFromString(source, "text/html");
  const fragment = document.createDocumentFragment();
  parsed.body.childNodes.forEach((node) => appendSafeNode(node, fragment));
  document.querySelector(`[data-preview="${section}"]`).replaceChildren(fragment);
}

function updateLineNumbers(input) {
  const lineNumbers = input.parentElement.querySelector(".line-numbers");
  lineNumbers.textContent = Array.from(
    { length: input.value.split("\n").length },
    (_, index) => index + 1
  ).join("\n");
  lineNumbers.scrollTop = input.scrollTop;
}

function applyStackFilter(category) {
  const stackPanel = document.querySelector("#stack");
  stackPanel.querySelectorAll(".stack-item").forEach((item) => {
    item.hidden = category !== "all" && item.dataset.kind !== category;
  });
  stackPanel.querySelectorAll(".stack-group").forEach((group) => {
    group.hidden = !group.querySelector(".stack-item:not([hidden])");
  });
}

const toast = document.querySelector(".workspace-toast");
let toastTimer = 0;
let toastHideTimer = 0;

function showToast(message) {
  window.clearTimeout(toastTimer);
  window.clearTimeout(toastHideTimer);
  toast.textContent = message;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add("is-visible"));
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    toastHideTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 180);
  }, 2200);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = text;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.append(temporaryInput);
  temporaryInput.select();
  const copied = document.execCommand("copy");
  temporaryInput.remove();
  if (!copied) throw new Error("Copy is unavailable");
}

function animatePanel(panel, className) {
  panel.classList.remove(className);
  void panel.offsetWidth;
  panel.classList.add(className);
  window.setTimeout(() => panel.classList.remove(className), 700);
}

function setMode(sectionId, mode) {
  const panel = document.querySelector(`[data-panel="${sectionId}"]`);
  const sourceEditor = panel.querySelector(".source-editor");
  const preview = panel.querySelector(".panel-preview");

  modes[sectionId] = mode;
  sourceEditor.hidden = mode !== "source";
  preview.hidden = mode !== "preview";
  animatePanel(panel, "is-switching");
  panel.querySelectorAll(".mode-button").forEach((button) => {
    const isActive = button.dataset.mode === mode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (!panel.hidden) {
    statusCurrent.textContent = `${sections[sectionId].status} · ${mode === "source" ? "Source" : "Preview"}`;
  }
}

function setActiveFile(sectionId) {
  const section = sections[sectionId] ? sectionId : "profile";
  activeSection = section;
  const activeTabShell = document.querySelector(`[data-tab-shell="${section}"]`);
  if (activeTabShell.hidden) tabsContainer.append(activeTabShell);
  activeTabShell.hidden = false;
  document.querySelector(".empty-editor").hidden = true;
  document.querySelector(".editor-content").hidden = false;

  fileLinks.forEach((link) => {
    const isActive = link.dataset.section === section;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== section;
    panel.classList.remove("is-entering", "is-switching");
  });

  const activePanel = document.querySelector(`[data-panel="${section}"]`);
  activePanel.querySelectorAll(".panel-preview > *").forEach((element, index) => {
    element.style.setProperty("--motion-index", index);
  });
  animatePanel(activePanel, "is-entering");

  breadcrumb.textContent = sections[section].file;
  statusCurrent.textContent = `${sections[section].status} · ${modes[section] === "source" ? "Source" : "Preview"}`;
  document.title = `${sections[section].status} — josemarcellio`;
  document.querySelector(".editor-scroll").scrollTop = 0;
  updateScrollProgress();
  activeTabShell.scrollIntoView({
    behavior: reducedMotion.matches ? "auto" : "smooth",
    block: "nearest",
    inline: "center",
  });
}

function closeTab(sectionId) {
  const shell = document.querySelector(`[data-tab-shell="${sectionId}"]`);
  if (!shell || shell.hidden) return;

  const openTabs = Array.from(tabsContainer.querySelectorAll("[data-tab-shell]"))
    .filter((tab) => !tab.hidden);

  const tabIndex = openTabs.indexOf(shell);
  const nextTab = openTabs[tabIndex + 1] || openTabs[tabIndex - 1];
  shell.hidden = true;

  if (sectionId === activeSection) {
    if (nextTab) {
      navigateToSection(nextTab.dataset.tabShell);
    } else {
      ++sectionTransitionToken;
      activeSection = null;
      panels.forEach((panel) => {
        panel.hidden = true;
        panel.classList.remove("is-entering", "is-leaving", "is-switching");
      });
      fileLinks.forEach((link) => {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });
      document.querySelector(".empty-editor").hidden = false;
      document.querySelector(".editor-content").hidden = true;
      breadcrumb.textContent = "No file open";
      statusCurrent.textContent = "No editor open";
      document.title = "josemarcellio — Portfolio";
      editorScroll.scrollTop = 0;
      updateScrollProgress();
      history.pushState(null, "", `${window.location.pathname}${window.location.search}`);
      document.querySelector(".empty-editor button").focus();
    }
  } else {
    document.querySelector(`.tab[data-section="${activeSection}"]`)?.focus();
  }
}

let sectionTransitionToken = 0;

function navigateToSection(sectionId, addHistory = true) {
  const section = sections[sectionId] ? sectionId : "profile";
  const update = () => {
    setActiveFile(section);
    if (addHistory) history.pushState(null, "", `#${section}`);
  };

  const transitionToken = ++sectionTransitionToken;
  if (!activeSection || section === activeSection || reducedMotion.matches) {
    update();
    return;
  }

  const currentPanel = document.querySelector(`[data-panel="${activeSection}"]`);
  currentPanel.classList.remove("is-leaving");
  void currentPanel.offsetWidth;
  currentPanel.classList.add("is-leaving");
  window.setTimeout(() => {
    if (transitionToken !== sectionTransitionToken) return;
    currentPanel.classList.remove("is-leaving");
    update();
  }, 210);
}

Object.entries(sections).forEach(([section, details]) => {
  const panel = document.querySelector(`[data-panel="${section}"]`);
  const input = panel.querySelector(".source-input");
  input.value = details.source;
  renderSource(section, details.source);
  updateLineNumbers(input);

  const sourceActions = document.createElement("div");
  sourceActions.className = "source-actions";
  const resetButton = document.createElement("button");
  resetButton.className = "source-action-button";
  resetButton.type = "button";
  resetButton.textContent = "RESET";
  resetButton.setAttribute("aria-label", `Reset ${details.file} source`);
  const copyButton = document.createElement("button");
  copyButton.className = "source-action-button";
  copyButton.type = "button";
  copyButton.textContent = "COPY";
  copyButton.setAttribute("aria-label", `Copy ${details.file} source`);
  sourceActions.append(resetButton, copyButton);
  panel.querySelector(".source-meta").append(sourceActions);

  resetButton.addEventListener("click", () => {
    input.value = details.source;
    renderSource(section, input.value);
    updateLineNumbers(input);
    showToast(`${details.file} reset`);
  });

  copyButton.addEventListener("click", async () => {
    try {
      await copyText(input.value);
      showToast(`${details.file} copied`);
    } catch {
      showToast("Copy is unavailable");
    }
  });

  input.addEventListener("input", () => {
    renderSource(section, input.value);
    updateLineNumbers(input);
  });

  input.addEventListener("scroll", () => {
    input.parentElement.querySelector(".line-numbers").scrollTop = input.scrollTop;
  });

  panel.querySelectorAll(".mode-button").forEach((button) => {
    button.addEventListener("click", () => setMode(section, button.dataset.mode));
  });
});

document.querySelector("#stack").addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest(".filter[data-filter]");
  if (!button) return;

  const stackPanel = document.querySelector("#stack");
  stackPanel.querySelectorAll(".filter").forEach((filter) => {
    const isActive = filter === button;
    filter.classList.toggle("is-active", isActive);
    filter.setAttribute("aria-pressed", String(isActive));
  });
  applyStackFilter(button.dataset.filter);
});

explorerToggle.addEventListener("click", () => {
  if (window.matchMedia("(max-width: 720px)").matches) {
    openCommandPalette();
  } else {
    document.querySelector(".file-link.is-active")?.focus();
  }
});

folderToggle.addEventListener("click", () => {
  const isExpanded = folderToggle.getAttribute("aria-expanded") === "true";
  folderToggle.setAttribute("aria-expanded", String(!isExpanded));
  fileTree.hidden = isExpanded;
});

fileLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToSection(link.dataset.section);
  });
});

tabsContainer.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const closeButton = event.target.closest("[data-close-tab]");
  if (closeButton instanceof HTMLButtonElement) {
    closeTab(closeButton.dataset.closeTab);
  }
});

function syncActiveFileFromHash() {
  navigateToSection(window.location.hash.slice(1), false);
}

window.addEventListener("popstate", syncActiveFileFromHash);
syncActiveFileFromHash();

const commandPalette = document.querySelector("#command-palette");
const commandSearch = document.querySelector("#command-search");
const commandEmpty = document.querySelector(".command-empty");
const commandItems = Array.from(document.querySelectorAll(".command-item"));
let commandSelection = 0;

function visibleCommands() {
  return commandItems.filter((item) => !item.hidden);
}

function selectCommand(index) {
  const visibleItems = visibleCommands();
  if (!visibleItems.length) return;
  commandSelection = (index + visibleItems.length) % visibleItems.length;
  commandItems.forEach((item) => item.classList.remove("is-selected"));
  const selected = visibleItems[commandSelection];
  selected.classList.add("is-selected");
  selected.scrollIntoView({ block: "nearest" });
}

function filterCommands() {
  const query = commandSearch.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  commandItems.forEach((item) => {
    item.hidden = !query.every((term) => item.dataset.search.includes(term));
  });
  commandEmpty.hidden = visibleCommands().length > 0;
  selectCommand(0);
}

function openCommandPalette() {
  if (commandPalette.open) {
    commandPalette.close();
    return;
  }
  commandSearch.value = "";
  filterCommands();
  commandPalette.showModal();
  requestAnimationFrame(() => {
    commandSearch.focus();
    commandSearch.select();
  });
}

function resetWorkspace() {
  resizeOffsetX = 0;
  resizeOffsetY = 0;
  workspace.style.removeProperty("width");
  workspace.style.removeProperty("height");
  workspace.style.setProperty("--resize-offset-x", "0px");
  workspace.style.setProperty("--resize-offset-y", "0px");
  showToast("Workspace centered");
}

function runCommand(item) {
  const command = item.dataset.command;
  commandPalette.close();

  if (command === "section") {
    navigateToSection(item.dataset.section);
    return;
  }

  if (command === "toggle-mode") {
    if (!activeSection) {
      showToast("Open a file first");
      return;
    }
    const mode = modes[activeSection] === "preview" ? "source" : "preview";
    setMode(activeSection, mode);
    showToast(`${sections[activeSection].status} · ${mode === "source" ? "Source" : "Preview"}`);
    return;
  }

  if (command === "copy-link") {
    copyText(window.location.href)
      .then(() => showToast("Portfolio link copied"))
      .catch(() => showToast("Copy is unavailable"));
    return;
  }

  if (command === "reset-workspace") resetWorkspace();
}

document.querySelectorAll("[data-open-palette]").forEach((button) => {
  button.addEventListener("click", openCommandPalette);
});

commandItems.forEach((item) => {
  item.addEventListener("click", () => runCommand(item));
  item.addEventListener("pointermove", () => {
    const index = visibleCommands().indexOf(item);
    if (index >= 0) selectCommand(index);
  });
});

commandSearch.addEventListener("input", filterCommands);
commandSearch.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    selectCommand(commandSelection + (event.key === "ArrowDown" ? 1 : -1));
  } else if (event.key === "Enter") {
    event.preventDefault();
    visibleCommands()[commandSelection]?.click();
  } else if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    selectCommand(event.key === "Home" ? 0 : visibleCommands().length - 1);
  }
});

commandPalette.addEventListener("click", (event) => {
  if (event.target === commandPalette) commandPalette.close();
});

commandPalette.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    commandPalette.close();
  }
});

window.addEventListener("keydown", (event) => {
  const modifier = event.ctrlKey || event.metaKey;
  const key = event.key.toLowerCase();

  if (modifier && key === "k") {
    event.preventDefault();
    openCommandPalette();
    return;
  }

  if (modifier && key === "e") {
    event.preventDefault();
    if (commandPalette.open) commandPalette.close();
    if (!activeSection) {
      openCommandPalette();
      return;
    }
    const mode = modes[activeSection] === "preview" ? "source" : "preview";
    setMode(activeSection, mode);
    showToast(`${sections[activeSection].status} · ${mode === "source" ? "Source" : "Preview"}`);
    return;
  }

  if (modifier && !event.altKey && /^[1-5]$/.test(event.key)) {
    event.preventDefault();
    if (commandPalette.open) commandPalette.close();
    const section = Object.keys(sections)[Number(event.key) - 1];
    navigateToSection(section);
  }
});

function updateScrollProgress() {
  const scrollableDistance = editorScroll.scrollHeight - editorScroll.clientHeight;
  const progress = scrollableDistance > 0 ? editorScroll.scrollTop / scrollableDistance : 0;
  editorProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
}

editorScroll.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress, { passive: true });
updateScrollProgress();

if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  const contributions = document.querySelector("#contributions");
  let pendingTilt = null;
  let tiltFrame = 0;

  const resetTilt = (card) => {
    pendingTilt = null;
    card.classList.remove("is-tilting");
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  };

  contributions.addEventListener("pointermove", (event) => {
    if (!(event.target instanceof Element)) return;
    const card = event.target.closest(".contribution-card");
    if (!card) return;
    pendingTilt = { card, x: event.clientX, y: event.clientY };
    if (tiltFrame) return;

    tiltFrame = requestAnimationFrame(() => {
      tiltFrame = 0;
      if (!pendingTilt) return;
      const { card, x, y } = pendingTilt;
      const bounds = card.getBoundingClientRect();
      const horizontal = (x - bounds.left) / bounds.width - 0.5;
      const vertical = (y - bounds.top) / bounds.height - 0.5;
      card.classList.add("is-tilting");
      card.style.setProperty("--tilt-x", `${vertical * -3}deg`);
      card.style.setProperty("--tilt-y", `${horizontal * 3}deg`);
    });
  });

  contributions.addEventListener("pointerout", (event) => {
    if (!(event.target instanceof Element)) return;
    const card = event.target.closest(".contribution-card");
    if (!card || (event.relatedTarget instanceof Node && card.contains(event.relatedTarget))) return;
    resetTilt(card);
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function resizeWorkspace(edge, start, deltaX, deltaY) {
  const minWidth = 620;
  const minHeight = 480;
  const maxWidth = Math.max(minWidth, window.innerWidth - 48);
  const maxHeight = Math.max(minHeight, window.innerHeight - 48);
  const affectsLeft = edge.includes("left");
  const affectsRight = edge.includes("right");
  const affectsTop = edge.includes("top");
  const affectsBottom = edge.includes("bottom");
  const width = clamp(
    start.width + (affectsLeft ? -deltaX : affectsRight ? deltaX : 0),
    minWidth,
    maxWidth
  );
  const height = clamp(
    start.height + (affectsTop ? -deltaY : affectsBottom ? deltaY : 0),
    minHeight,
    maxHeight
  );
  const widthChange = width - start.width;
  const heightChange = height - start.height;

  resizeOffsetX = start.offsetX + (affectsLeft ? -widthChange / 2 : affectsRight ? widthChange / 2 : 0);
  resizeOffsetY = start.offsetY + (affectsTop ? -heightChange / 2 : affectsBottom ? heightChange / 2 : 0);
  workspace.style.width = `${width}px`;
  workspace.style.height = `${height}px`;
  workspace.style.setProperty("--resize-offset-x", `${resizeOffsetX}px`);
  workspace.style.setProperty("--resize-offset-y", `${resizeOffsetY}px`);
}

document.querySelectorAll(".resize-handle").forEach((handle) => {
  handle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    handle.setPointerCapture(event.pointerId);
    workspace.classList.add("is-resizing");
    document.body.classList.add("is-resizing");
    const bounds = workspace.getBoundingClientRect();
    const start = {
      x: event.clientX,
      y: event.clientY,
      width: bounds.width,
      height: bounds.height,
      offsetX: resizeOffsetX,
      offsetY: resizeOffsetY,
    };
    let pendingEvent = null;
    let resizeFrame = 0;

    const applyPendingResize = () => {
      resizeFrame = 0;
      if (!pendingEvent) return;
      resizeWorkspace(
        handle.dataset.resize,
        start,
        pendingEvent.clientX - start.x,
        pendingEvent.clientY - start.y
      );
      pendingEvent = null;
    };
    const move = (moveEvent) => {
      pendingEvent = moveEvent;
      if (!resizeFrame) resizeFrame = requestAnimationFrame(applyPendingResize);
    };
    const stop = (stopEvent) => {
      if (stopEvent.type === "pointerup") pendingEvent = stopEvent;
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      applyPendingResize();
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", stop);
      handle.removeEventListener("pointercancel", stop);
      workspace.classList.remove("is-resizing");
      document.body.classList.remove("is-resizing");
      if (handle.hasPointerCapture(event.pointerId)) {
        handle.releasePointerCapture(event.pointerId);
      }
    };

    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  });

  handle.addEventListener("keydown", (event) => {
    const directions = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const direction = directions[event.key];
    if (!direction) return;

    event.preventDefault();
    const step = event.shiftKey ? 40 : 10;
    const bounds = workspace.getBoundingClientRect();
    resizeWorkspace(handle.dataset.resize, {
      width: bounds.width,
      height: bounds.height,
      offsetX: resizeOffsetX,
      offsetY: resizeOffsetY,
    }, direction[0] * step, direction[1] * step);
  });
});

const titlebar = document.querySelector(".titlebar");
titlebar.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || event.target.closest("a, button")) return;
  event.preventDefault();
  titlebar.setPointerCapture(event.pointerId);
  workspace.classList.add("is-moving");
  document.body.classList.add("is-moving");

  const bounds = workspace.getBoundingClientRect();
  const start = {
    x: event.clientX,
    y: event.clientY,
    left: bounds.left,
    top: bounds.top,
    offsetX: resizeOffsetX,
    offsetY: resizeOffsetY,
  };
  let pendingEvent = null;
  let moveFrame = 0;

  const applyPendingMove = () => {
    moveFrame = 0;
    if (!pendingEvent) return;

    const minLeft = 0;
    const maxLeft = Math.max(minLeft, window.innerWidth - Math.min(bounds.width, 160));
    const minTop = 0;
    const maxTop = Math.max(minTop, window.innerHeight - 42);
    const left = clamp(start.left + pendingEvent.clientX - start.x, minLeft, maxLeft);
    const top = clamp(start.top + pendingEvent.clientY - start.y, minTop, maxTop);

    resizeOffsetX = start.offsetX + left - start.left;
    resizeOffsetY = start.offsetY + top - start.top;
    workspace.style.setProperty("--resize-offset-x", `${resizeOffsetX}px`);
    workspace.style.setProperty("--resize-offset-y", `${resizeOffsetY}px`);
    pendingEvent = null;
  };

  const move = (moveEvent) => {
    pendingEvent = moveEvent;
    if (!moveFrame) moveFrame = requestAnimationFrame(applyPendingMove);
  };
  const stop = (stopEvent) => {
    if (stopEvent.type === "pointerup") pendingEvent = stopEvent;
    if (moveFrame) cancelAnimationFrame(moveFrame);
    applyPendingMove();
    titlebar.removeEventListener("pointermove", move);
    titlebar.removeEventListener("pointerup", stop);
    titlebar.removeEventListener("pointercancel", stop);
    workspace.classList.remove("is-moving");
    document.body.classList.remove("is-moving");
    if (titlebar.hasPointerCapture(event.pointerId)) {
      titlebar.releasePointerCapture(event.pointerId);
    }
  };

  titlebar.addEventListener("pointermove", move);
  titlebar.addEventListener("pointerup", stop);
  titlebar.addEventListener("pointercancel", stop);
});
