import { activeQuestions, answerLabel, linkedParts, loadCatalog, missingAnswers, pageUrl, partName, selectParts, visibleQuestions } from "./rules.js";
import { buildZip, COLORS, loadMesh } from "./build.js";
import { createViewer } from "./viewer.js";

const $ = (id) => document.getElementById(id);
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

let catalog, machine, answers, busy = false;

function answer(id, value) {
  answers[id] = value;
  $("message").textContent = "";
  render();
}

function choices(q) {
  if (q.display === "select") {
    const select = el("select", { id: `q-${q.id}`, onchange: (e) => answer(q.id, e.target.value) });
    for (const group of new Set(q.options.map((o) => o.group))) {
      const options = q.options.filter((o) => o.group === group)
        .map((o) => el("option", { value: o.value, textContent: o.label }));
      select.append(...(group ? [el("optgroup", { label: group }, ...options)] : options));
    }
    select.value = q.value;
    return select;
  }
  return el("div", { className: "choices" }, ...q.options.map((o) =>
    el("label", { className: "choice" },
      el("input", { type: "radio", name: q.id, value: o.value, checked: q.value === o.value, onchange: () => answer(q.id, o.value) }),
      el("span", { textContent: o.label }))));
}

function question(q) {
  if (q.type === "checkbox")
    return el("label", { className: "check" },
      el("input", { type: "checkbox", name: q.id, checked: q.value, onchange: (e) => answer(q.id, e.target.checked) }), q.label);
  const box = q.display === "select"
    ? el("div", { className: "question" }, el("label", { className: "title", htmlFor: `q-${q.id}`, textContent: q.label }))
    : el("fieldset", { className: "question" }, el("legend", { className: "title", textContent: q.label }));
  if (q.value === undefined) box.append(el("p", { className: "required", textContent: "Please choose one" }));
  box.append(choices(q));
  if (q.help) box.append(el("p", { className: "help", textContent: q.help }));
  return box;
}

function render() {
  const focused = document.activeElement;
  const focusKey = focused?.closest?.("#questions") && { name: focused.name, value: focused.value, id: focused.id };

  const sections = new Map();
  for (const q of visibleQuestions(machine, answers)) {
    if (!sections.has(q.section)) sections.set(q.section, el("section", {}, el("h2", { textContent: q.section })));
    sections.get(q.section).append(question(q));
  }
  // What the kit already decides is shown once, below the kit question.
  const fixed = activeQuestions(machine, answers).filter((q) => q.fixed);
  if (fixed.length) sections.get("Machine").append(el("div", { className: "kit" },
    el("p", { textContent: "Set by your kit:" }),
    el("ul", {}, ...fixed.map((q) => el("li", { textContent: `${q.label}: ${answerLabel(q)}` })))));
  $("questions").replaceChildren(...sections.values());
  if (focusKey) {
    const again = focusKey.id ? $(focusKey.id)
      : [...$("questions").querySelectorAll("input")].find((i) => i.name === focusKey.name && i.value === focusKey.value);
    again?.focus({ preventScroll: true });
  }

  const parts = selectParts(machine, answers);
  const pieces = (list) => list.reduce((s, p) => s + p.qty, 0);
  $("total").textContent = pieces(parts);
  $("files").textContent = `from ${parts.length} STL files`;
  const open = new Set([...$("list").querySelectorAll("details[open]")].map((d) => d.dataset.color));
  $("list").replaceChildren(...COLORS.map((color) => {
    const own = parts.filter((p) => p.color === color);
    const details = el("details", { open: open.has(color) },
      el("summary", {}, el("i", { className: `swatch ${color}` }), el("span", { textContent: color }), el("b", { textContent: pieces(own) })),
      el("ul", {}, ...own.map((p) => el("li", {},
        el("button", { type: "button", className: "part", title: "Show in 3D", textContent: partName(p), onclick: () => preview(p) }),
        el("span", { textContent: `×${p.qty}` })))));
    details.dataset.color = color;
    return details;
  }));

  const linked = linkedParts(machine, answers);
  $("linked").replaceChildren();
  if (linked.length) {
    const { author, license } = linked[0].source;
    $("linked").append(
      el("h3", { textContent: "Download separately" }),
      el("p", {}, `You also need to print these parts by ${author}. `,
        ...(license
          ? ["Their ", el("a", { href: license, target: "_blank", rel: "noopener", textContent: "license" }), " does not allow us to include them in the 3MF files."]
          : ["They are published without a license, so we cannot include them in the 3MF files."])),
      el("ul", {}, ...linked.map((p) => el("li", {},
        el("a", { href: pageUrl(p), target: "_blank", rel: "noopener", textContent: partName(p) }),
        el("span", { textContent: `${p.color} ×${p.qty}` })))));
  }

  const missing = missingAnswers(machine, answers);
  $("download").disabled = busy || missing.length > 0;
  $("missing").textContent = missing.length ? `Still to answer: ${missing.map((q) => q.label).join(", ")}` : "";
}

let viewer, shown;

async function preview(part) {
  // Same order as the list on the page.
  const all = COLORS.flatMap((color) => selectParts(machine, answers).filter((p) => p.color === color));
  const at = all.indexOf(part);
  shown = part;
  if (!$("preview").open) $("preview").showModal();
  viewer ??= createViewer($("view"));
  viewer?.clear();
  $("part-name").textContent = partName(part);
  $("position").textContent = `${at + 1} / ${all.length}`;
  $("previous").onclick = () => preview(all[(at + all.length - 1) % all.length]);
  $("next").onclick = () => preview(all[(at + 1) % all.length]);
  const info = (size) => $("part-info").replaceChildren(
    `${part.color[0].toUpperCase()}${part.color.slice(1)}, quantity ${part.qty}${size}. `,
    el("a", { href: pageUrl(part), target: "_blank", rel: "noopener", textContent: "Original file on GitHub" }));
  info("");
  $("view-status").textContent = viewer ? "Loading…" : "This browser cannot show 3D views.";
  if (!viewer) return;
  try {
    const mesh = await loadMesh(part);
    if (shown !== part) return; // another part was opened meanwhile
    viewer.show(mesh, part.color);
    info(`, ${mesh.max.map((v, i) => ((v - mesh.min[i]) / 1e5).toFixed(1)).join(" × ")} mm`);
    $("view-status").textContent = "";
  } catch (e) {
    if (shown === part) $("view-status").textContent = `This part could not be loaded. ${e.message}`;
  }
}

async function onDownload() {
  // The size is only asked, and only matters, when cosmetic parts are included. Some printers have neither question.
  const active = Object.fromEntries(activeQuestions(machine, answers).map((q) => [q.id, q.value]));
  const variant = active.scope === "functional" ? "functional" : active.size;
  const prefix = variant ? `${machine.name}_${variant}` : machine.name;
  const parts = selectParts(machine, answers);
  busy = true;
  $("message").textContent = "";
  $("progress").hidden = false;
  render();
  try {
    // The answers are written at the top of the PDF.
    const settings = activeQuestions(machine, answers).map((q) => [q.label, answerLabel(q)]);
    const zip = await buildZip(prefix, parts, (done, total, text) => {
      $("bar").max = total;
      $("bar").value = done;
      $("step").textContent = `${text} (${done}/${total})`;
    }, { title: `${machine.label} - parts to print`, settings });
    const url = URL.createObjectURL(zip);
    el("a", { href: url, download: `${prefix}_print_files.zip` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    $("message").textContent = "Your ZIP is ready: 3MF files, a PDF parts list and an Excel checklist. In PrusaSlicer, open a 3MF and press A to arrange the parts.";
  } catch (e) {
    $("message").textContent = `Nothing was saved. ${e.message}`;
  }
  busy = false;
  $("progress").hidden = true;
  render();
}

try {
  catalog = await loadCatalog();
  const pick = (m) => { machine = m; answers = {}; render(); };
  $("machine").append(...catalog.machines.map((m) => el("option", { value: m.id, textContent: m.label })),
    ...catalog.comingSoon.map((n) => el("option", { disabled: true, textContent: `${n} (coming later)` })));
  $("machine").onchange = (e) => pick(catalog.machines.find((m) => m.id === e.target.value));
  $("download").onclick = onDownload;
  $("close").onclick = () => $("preview").close();
  $("preview").onclose = () => { shown = null; };
  $("preview").onclick = (e) => { if (e.target === $("preview")) $("preview").close(); };
  pick(catalog.machines[0]);
} catch (e) {
  $("message").textContent = `The part catalog could not be loaded. ${e.message}`;
}
