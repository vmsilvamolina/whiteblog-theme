const copyButtonSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-copy" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z"/>
</svg>`;

const checkmarkSVG = `Copied <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-lg" viewBox="0 0 16 16">
  <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/>
</svg>`;

const terminalSVG = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
  <path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>
</svg>`;

const fileSVG = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>
</svg>`;

const SHELL_LANGS = ["bash", "sh", "shell", "zsh", "console", "shell-session", "terminal"];

// Rouge aliases shown with their common name
const LANG_NAMES = { posh: "powershell", pwsh: "powershell", ps1: "powershell", psm1: "powershell", kusto: "kql", plaintext: "text", plain: "text", txt: "text", js: "javascript", ts: "typescript", yml: "yaml", tf: "terraform" };

function getCodeLang(container) {
  const code = container.querySelector("code");
  if (code && code.dataset.lang) return code.dataset.lang;
  const holder = container.closest('[class*="language-"]') || code;
  const match = holder && holder.className.match(/language-([\w-]+)/);
  return match ? match[1] : "";
}

// Rouge's bash lexer tags a leading "$ " as a variable: turn it into a prompt
function markShellPrompts(block) {
  block.querySelectorAll("code .nv").forEach((span) => {
    const prev = span.previousSibling;
    const atLineStart = !prev || /\n$/.test(prev.textContent);
    if (atLineStart && /^[$#]\s?$/.test(span.textContent)) {
      span.className = "gp";
    }
  });
}

document.querySelectorAll(".highlight:not(.terminal .highlight) > pre").forEach((block) => {
  const container = block.parentElement;
  const lang = getCodeLang(container).toLowerCase();
  const header = document.createElement("div");
  header.className = "code-header";

  // Optional filename, set in Markdown with {: data-title="path/to/file"}
  const wrapper = container.closest(".highlighter-rouge") || container;
  const title = wrapper.dataset.title;
  const isShell = SHELL_LANGS.includes(lang);
  const langLabel = isShell ? "terminal" : LANG_NAMES[lang] || lang || "text";
  if (isShell) markShellPrompts(block);

  const meta = document.createElement("div");
  meta.className = "code-meta";
  if (isShell) meta.insertAdjacentHTML("beforeend", terminalSVG);
  else if (title) meta.insertAdjacentHTML("beforeend", fileSVG);
  const label = document.createElement("span");
  label.className = title ? "code-title" : "code-lang";
  label.textContent = title || langLabel;
  meta.appendChild(label);
  header.appendChild(meta);

  const actions = document.createElement("div");
  actions.className = "code-actions";
  if (title && !isShell) {
    const langTag = document.createElement("span");
    langTag.className = "code-lang";
    langTag.textContent = langLabel;
    actions.appendChild(langTag);
  }
  if (navigator.clipboard) {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = copyButtonSVG;
    button.dataset.label = title ? `Copy ${title}` : "Copy code";
    button.setAttribute("aria-label", button.dataset.label);
    button.classList.add("copy-btn");
    actions.appendChild(button);
  }
  header.appendChild(actions);

  container.classList.add("has-header");
  container.insertBefore(header, block);
});

if (navigator.clipboard) {
  document.addEventListener("click", async (e) => {
    const button = e.target.closest(".copy-btn");
    if (!button) return;
    const block = button.closest(".has-header")?.querySelector("pre");
    if (block) await copyCode(block, button);
  });
}

async function copyCode(block, button) {
  // Copy without shell prompts
  const code = block.querySelector("code").cloneNode(true);
  code.querySelectorAll(".gp").forEach((prompt) => {
    const next = prompt.nextSibling;
    if (next && /^ /.test(next.textContent)) {
      if (next.nodeType === Node.TEXT_NODE) next.textContent = next.textContent.slice(1);
      else next.firstChild.textContent = next.firstChild.textContent.slice(1);
    }
    prompt.remove();
  });
  const text = code.textContent.trimEnd();
  const label = button.dataset.label || "Copy code";

  try {
    await navigator.clipboard.writeText(text);
    button.innerHTML = checkmarkSVG;
    button.setAttribute("aria-label", "Copied");
    button.classList.add("copy-success");

    setTimeout(() => {
      button.innerHTML = copyButtonSVG;
      button.setAttribute("aria-label", label);
      button.classList.remove("copy-success");
    }, 1000);
  } catch (err) {
    button.innerHTML = "Error";
    setTimeout(() => { button.innerHTML = copyButtonSVG; }, 1500);
  }
}

let mainNav = document.getElementById("js-menu");
let navBarToggle = document.getElementById("js-nav-toggle");

if (navBarToggle) {
  navBarToggle.addEventListener("click", function() {
    const isExpanded = mainNav.classList.toggle("active");
    navBarToggle.setAttribute("aria-expanded", isExpanded);
  });
}

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape" && mainNav && mainNav.classList.contains("active")) {
    mainNav.classList.remove("active");
    if (navBarToggle) {
      navBarToggle.setAttribute("aria-expanded", "false");
      navBarToggle.focus();
    }
  }
});
