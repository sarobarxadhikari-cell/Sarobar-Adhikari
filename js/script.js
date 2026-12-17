// Sarobar Adhikari portfolio — shared JavaScript
// Each demonstration runs only on the page where its elements exist.
const byId = (id) => document.getElementById(id);

// Progressive reveal animation for page sections and cards.
const revealItems = document.querySelectorAll(".section, .topic-tile, .info-card, .social-link");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  try {
    revealItems.forEach((item) => item.classList.add("reveal"));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
    document.documentElement.classList.add("motion-ready");
    window.setTimeout(() => {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }, 1800);
  } catch (error) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
}

// Close the mobile navigation after a visitor selects a page.
document.querySelectorAll("#mainNavigation .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = byId("mainNavigation");
    if (menu && menu.classList.contains("show") && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Full-stack topic diagram.
const flowDescriptions = {
  frontend: "<strong>Front end.</strong> This is the part visitors see and interact with. HTML provides structure, CSS controls presentation and JavaScript adds behaviour. It runs in the browser and sends requests when it needs data.",
  backend: "<strong>Back end.</strong> This is the server-side part of an application. It receives requests, checks information, applies application rules and communicates with the database before returning a response.",
  database: "<strong>Database.</strong> This stores information in an organised way, such as user accounts, posts or tasks. In a typical web application, the back end communicates with the database."
};
document.querySelectorAll(".flow-box").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".flow-box").forEach((item) => {
      item.classList.remove("on");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("on");
    button.setAttribute("aria-pressed", "true");
    const output = byId("flow-explain");
    if (output) output.innerHTML = flowDescriptions[button.dataset.part] || "";
  });
});

// Front-end simulation: temporary in-memory data, not a real server/database.
const temporaryTasks = [
  { id: 1, title: "Practise flexbox layouts" },
  { id: 2, title: "Build one small JavaScript feature" }
];
function simulateRequest(request) {
  if (request.method === "GET") return { status: 200, body: temporaryTasks.slice() };
  if (request.method === "POST") {
    const title = String(request.data?.title || "").trim();
    if (!title) return { status: 400, body: "The task title cannot be empty." };
    const task = { id: temporaryTasks.length + 1, title };
    temporaryTasks.push(task);
    return { status: 201, body: task };
  }
  return { status: 405, body: "Method not supported in this demonstration." };
}
function displaySimulation(request) {
  const response = simulateRequest(request);
  const log = byId("sim-log");
  const list = byId("sim-list");
  if (log) {
    log.textContent =
      "Front end sends  -> " + request.method + " /tasks" +
      (request.data ? " " + JSON.stringify(request.data) : "") + "\n" +
      "Back end replies <- " + response.status + " " + JSON.stringify(response.body);
  }
  if (list) {
    list.replaceChildren();
    temporaryTasks.forEach((task) => {
      const item = document.createElement("li");
      item.textContent = task.title + "  ·  row " + task.id;
      list.appendChild(item);
    });
  }
}
if (byId("sim-form")) {
  byId("sim-form").addEventListener("submit", (event) => {
    event.preventDefault();
    displaySimulation({ method: "POST", data: { title: byId("sim-title").value } });
    byId("sim-title").value = "";
  });
  byId("sim-load")?.addEventListener("click", () => displaySimulation({ method: "GET" }));
}

// HTML live editor. The iframe is sandboxed and has no script permission.
const htmlExamples = {
  basic: '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>My first page</title>\n  <style>body{font-family:Arial,sans-serif;padding:24px;color:#23332c}h1{color:#315c4b}.badge{display:inline-flex;align-items:center;gap:10px}</style>\n</head>\n<body>\n  <h1>Hello, web</h1>\n  <p>This is a paragraph with a <a href="https://developer.mozilla.org" target="_blank" rel="noopener">link to MDN</a>.</p>\n  <div class="badge"><img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 110 110\'%3E%3Crect width=\'110\' height=\'110\' rx=\'55\' fill=\'%23e7ede8\'/%3E%3Ccircle cx=\'55\' cy=\'42\' r=\'20\' fill=\'%23315c4b\'/%3E%3Cpath d=\'M25 96c4-21 16-31 30-31s26 10 30 31\' fill=\'%23315c4b\'/%3E%3C/svg%3E" alt="Illustration of Sarobar" width="110"><span>HTML preview</span></div>\n</body>\n</html>',
  lists: '<h2>Things I enjoy</h2>\n<ul>\n  <li>Cricket</li>\n  <li>Football</li>\n  <li>Technology</li>\n</ul>\n<h3>Steps to learn a skill</h3>\n<ol>\n  <li>Read about it</li>\n  <li>Build something small</li>\n  <li>Test and improve it</li>\n</ol>',
  semantic: '<header>\n  <h1>My Learning Notes</h1>\n  <nav><a href="#">Home</a> | <a href="#">Notes</a></nav>\n</header>\n<main>\n  <article>\n    <h2>Why semantic HTML?</h2>\n    <p>Elements such as header, nav, main and footer describe the purpose of page sections.</p>\n  </article>\n</main>\n<footer><p>Written while learning.</p></footer>'
};
function updateHtmlPreview() {
  const input = byId("html-input");
  const preview = byId("html-preview");
  if (input && preview) preview.srcdoc = input.value;
}
if (byId("html-input")) {
  byId("html-input").value = htmlExamples.basic;
  updateHtmlPreview();
  byId("html-input").addEventListener("input", updateHtmlPreview);
  document.querySelectorAll("[data-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      byId("html-input").value = htmlExamples[button.dataset.preset] || htmlExamples.basic;
      updateHtmlPreview();
    });
  });
}

// CSS box-model controls.
function updateBoxModel() {
  const box = byId("box-demo");
  if (!box) return;
  const padding = byId("pad").value;
  const margin = byId("mar").value;
  const border = byId("bor").value;
  const radius = byId("rad").value;
  box.style.padding = padding + "px";
  box.style.margin = margin + "px";
  box.style.borderWidth = border + "px";
  box.style.borderRadius = radius + "px";
  byId("pad-v").textContent = padding;
  byId("mar-v").textContent = margin;
  byId("bor-v").textContent = border;
  byId("rad-v").textContent = radius;
  byId("box-css").textContent =
    ".box {\n  padding: " + padding + "px;\n  margin: " + margin + "px;\n  border: " + border + "px solid #bd6547;\n  border-radius: " + radius + "px;\n}";
}
if (byId("box-demo")) {
  ["pad", "mar", "bor", "rad"].forEach((id) => byId(id).addEventListener("input", updateBoxModel));
  updateBoxModel();
}

// CSS selector demonstration.
function updateSelectorDemo() {
  const stage = byId("selector-stage");
  if (!stage) return;
  stage.querySelectorAll(".match").forEach((element) => element.classList.remove("match"));
  const selector = byId("selector-choice").value;
  const matches = stage.querySelectorAll(selector);
  matches.forEach((element) => element.classList.add("match"));
  byId("selector-out").textContent = selector + " matches " + matches.length + " element(s).";
}
if (byId("selector-choice")) {
  byId("selector-choice").addEventListener("change", updateSelectorDemo);
  updateSelectorDemo();
}

// Block, Flexbox and Grid layout comparison.
document.querySelectorAll("[data-layout]").forEach((button) => {
  button.addEventListener("click", () => {
    const layout = button.dataset.layout;
    const stage = byId("layout-stage");
    if (!stage) return;
    document.querySelectorAll("[data-layout]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    stage.className = "lay-stage lay-" + layout;
    const rules = {
      block: "display: block;",
      flex: "display: flex;\n  justify-content: space-between;\n  gap: 9px;",
      grid: "display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 9px;"
    };
    byId("layout-css").textContent = ".container {\n  " + rules[layout] + "\n}";
  });
});

// Responsive width demonstration.
document.querySelectorAll("[data-width]").forEach((button) => {
  button.addEventListener("click", () => {
    const wrapper = byId("rwd-wrap");
    if (!wrapper) return;
    document.querySelectorAll("[data-width]").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    wrapper.style.width = button.dataset.width;
  });
});

// Bootstrap breakpoint indicator.
function updateBreakpoint() {
  const output = byId("bp-name");
  if (!output) return;
  const width = window.innerWidth;
  let name = "xs — under 576px";
  if (width >= 1400) name = "xxl — 1400px and up";
  else if (width >= 1200) name = "xl — 1200px and up";
  else if (width >= 992) name = "lg — 992px and up";
  else if (width >= 768) name = "md — 768px and up";
  else if (width >= 576) name = "sm — 576px and up";
  output.textContent = name + " · viewport width: " + width + "px";
}
if (byId("bp-name")) {
  updateBreakpoint();
  window.addEventListener("resize", updateBreakpoint);
}

// Bootstrap grid class demonstration.
if (byId("grid-choice")) {
  byId("grid-choice").addEventListener("change", () => {
    const selectedClass = byId("grid-choice").value;
    document.querySelectorAll("#grid-demo .grid-col").forEach((column) => {
      column.className = "grid-col " + selectedClass;
    });
    byId("grid-out").textContent = '<div class="' + selectedClass + '">';
  });
}

// Bootstrap button variants and sizes.
function updateBootstrapButton() {
  const sample = byId("btn-sample");
  if (!sample) return;
  sample.className = ("btn " + byId("btn-variant").value + " " + byId("btn-size").value).trim();
  byId("btn-out").textContent = '<button class="' + sample.className + '">';
}
if (byId("btn-variant")) {
  byId("btn-variant").addEventListener("change", updateBootstrapButton);
  byId("btn-size").addEventListener("change", updateBootstrapButton);
  updateBootstrapButton();
}

// Bootstrap utility-class demonstration.
document.querySelectorAll("[data-util]").forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const target = byId("util-target");
    if (!target) return;
    target.classList.toggle(checkbox.dataset.util, checkbox.checked);
    byId("util-out").textContent = 'class="' + target.className + '"';
  });
});

// JavaScript variables and data types.
if (byId("var-run")) {
  byId("var-run").addEventListener("click", () => {
    const name = byId("var-name").value.trim() || "Sarobar";
    const runs = Number(byId("var-runs").value);
    const reachedHalfCentury = runs >= 50;
    byId("var-out").textContent =
      'let playerName = "' + name + '";  // ' + typeof name + "\n" +
      "const runs = " + runs + ";  // " + typeof runs + "\n" +
      "const reachedHalfCentury = " + reachedHalfCentury + ";  // " + typeof reachedHalfCentury;
  });
}

// JavaScript functions demonstration.
function makeGreeting(name, hour) {
  let partOfDay = "evening";
  if (hour < 12) partOfDay = "morning";
  else if (hour < 18) partOfDay = "afternoon";
  return "Good " + partOfDay + ", " + (name || "there") + "!";
}
if (byId("fn-run")) {
  byId("fn-run").addEventListener("click", () => {
    const hour = new Date().getHours();
    byId("fn-out").textContent = makeGreeting(byId("fn-name").value.trim(), hour);
  });
}

// JavaScript events demonstration.
if (byId("event-box")) {
  const box = byId("event-box");
  const log = (message) => {
    const output = byId("event-log");
    output.textContent = message + "\n" + output.textContent.split("\n").slice(0, 3).join("\n");
  };
  box.addEventListener("click", () => log("click: the box was clicked"));
  box.addEventListener("mouseenter", () => { box.classList.add("hot"); log("mouseenter: the pointer arrived"); });
  box.addEventListener("mouseleave", () => { box.classList.remove("hot"); log("mouseleave: the pointer left"); });
  box.addEventListener("keydown", (event) => {
    log("keydown: you pressed " + event.key);
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      log("activate: the keyboard activated the box");
    }
  });
}

// DOM manipulation: add and remove list items safely using textContent.
if (byId("todo-form")) {
  byId("todo-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = byId("todo-input");
    const message = byId("todo-msg");
    const value = input.value.trim();
    if (!value) {
      message.textContent = "Please enter an item before adding it.";
      return;
    }
    message.textContent = "";
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = value;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "btn btn-sm btn-outline-danger";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => item.remove());
    item.append(label, remove);
    byId("todo-list").appendChild(item);
    input.value = "";
    input.focus();
  });
}

// Counter: functions update a shared value and the displayed DOM.
let counterValue = 0;
function updateCounter(change) {
  counterValue = change === 0 ? 0 : counterValue + change;
  byId("count-view").textContent = counterValue;
}
if (byId("count-view")) {
  byId("count-up").addEventListener("click", () => updateCounter(1));
  byId("count-down").addEventListener("click", () => updateCounter(-1));
  byId("count-reset").addEventListener("click", () => updateCounter(0));
}
