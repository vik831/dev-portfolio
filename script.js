const config = window.PORTFOLIO_CONFIG;
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
const safeLink = (value = "") => {
  try {
    if (/^(javascript|data|vbscript):/i.test(String(value).trim())) return "";
    const url = new URL(value, window.location.href);
    if (["http:", "https:"].includes(url.protocol)) return value;
    if (url.protocol === "file:" && !/^[a-z][a-z\d+.-]*:/i.test(value)) return value;
    return "";
  } catch { return ""; }
};

if (config) {
  document.title = `${config.name} — Desenvolvedor em formação`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", `Portfólio de ${config.name}, estudante de Ciência da Computação e desenvolvedor em formação.`);
  document.querySelector("#brandName").textContent = config.name;
  document.querySelector("#footerName").textContent = config.name;
  document.querySelector("#heroName").textContent = `${config.name}.`;
  document.querySelector("#heroRole").textContent = config.role;
  document.querySelector("#heroSummary").textContent = config.summary;

  const github = safeLink(config.github);
  const linkedin = safeLink(config.linkedin);
  const navGithub = document.querySelector("#navGithub");
  if (github) navGithub.href = github;
  else navGithub.hidden = true;
  const heroLinkedin = document.querySelector("#heroLinkedin");
  if (linkedin) heroLinkedin.href = linkedin;
  else heroLinkedin.hidden = true;

  document.querySelector("#skillGroups").innerHTML = config.skills.map((group) => `
    <article class="skill-group">
      <h3>${escapeHTML(group.group)}</h3>
      <p>${escapeHTML(group.note)}</p>
      <div class="skill-tags">${group.items.map((item) => `<span class="skill-tag">${escapeHTML(item)}</span>`).join("")}</div>
    </article>`).join("");

  document.querySelector("#projectGrid").innerHTML = config.projects.map((project) => {
    const demo = safeLink(project.demo);
    const repository = safeLink(project.repository);
    const actions = [
      demo ? `<a href="${escapeHTML(demo)}">Ver demonstração ↗</a>` : "",
      repository ? `<a href="${escapeHTML(repository)}" target="_blank" rel="noopener noreferrer">Código no GitHub ↗</a>` : `<span>Repositório será vinculado após publicação revisada</span>`
    ].filter(Boolean).join("");
    return `<article class="project-card">
      <div class="project-top"><span class="project-icon">${escapeHTML(project.icon)}</span><span class="project-kind">${escapeHTML(project.kind)}</span></div>
      <h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p>
      <div class="project-tags">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
      <p>${escapeHTML(project.note)}</p><div class="project-links">${actions}</div>
    </article>`;
  }).join("");

  const contactLinks = [];
  if (linkedin) contactLinks.push(`<a class="contact-link" href="${escapeHTML(linkedin)}" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><span>Conectar ↗</span></a>`);
  if (github) contactLinks.push(`<a class="contact-link" href="${escapeHTML(github)}" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span>Explorar perfil ↗</span></a>`);
  const email = String(config.email || "").trim();
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    contactLinks.push(`<a class="contact-link" href="mailto:${escapeHTML(email)}"><span>E-mail</span><span>${escapeHTML(email)} ↗</span></a>`);
  }
  document.querySelector("#contactLinks").innerHTML = contactLinks.join("") || "<p>Adicione um canal de contato autorizado em config.js.</p>";
}

document.querySelector("#year").textContent = String(new Date().getFullYear());

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#siteNav");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", open ? "Abrir menu" : "Fechar menu");
  nav.classList.toggle("is-open", !open);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menu");
}));

document.querySelectorAll(".hero,.about-grid,.skill-group,.project-card,.contact-box").forEach((element) => element.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}
