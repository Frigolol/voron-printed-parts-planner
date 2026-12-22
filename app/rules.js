// Turns the answers into a list of parts. All Voron knowledge lives in /catalog.

export async function loadCatalog(base = "catalog/") {
  const get = async (f) => {
    const r = await fetch(base + f);
    if (!r.ok) throw new Error(`Could not load ${f} (${r.status})`);
    return r.json();
  };
  const index = await get("index.json");
  for (const m of index.machines) {
    Object.assign(m, await get(m.file));
    const files = await Promise.all(m.partFiles.map(get));
    m.parts = files.flatMap((f) => f.parts.map((p) => ({ ...p, source: f.source })));
  }
  return index;
}

export function defaults(machine) {
  return Object.fromEntries(machine.questions.map((q) => [q.id, q.default]));
}

// { a: 1, b: [2, 3] } means a is 1 AND b is 2 or 3. A list of such blocks means any one of them.
function matches(when, answers) {
  if (Array.isArray(when)) return when.some((w) => matches(w, answers));
  return Object.entries(when || {}).every(([id, want]) =>
    Array.isArray(want) ? want.includes(answers[id]) : answers[id] === want);
}

export function visibleQuestions(machine, answers) {
  // "when": show the question only in this case. "unless": hide it in this case.
  return machine.questions.filter((q) =>
    matches(q.when, answers) && !(q.unless && matches(q.unless, answers)));
}

export function missingAnswers(machine, answers) {
  return visibleQuestions(machine, answers).filter((q) => answers[q.id] === undefined);
}

function wantedParts(machine, answers) {
  // Answers to hidden questions must not have any effect.
  const active = Object.fromEntries(visibleQuestions(machine, answers).map((q) => [q.id, answers[q.id]]));
  return machine.parts.filter((p) =>
    (p.category !== "cosmetic" || active.scope === "all") && matches(p.when, active));
}

// Some licenses do not allow repackaging. Those sources are marked "linkOnly":
// their parts are never downloaded or put in a 3MF, the page only links to them.
export const selectParts = (machine, answers) => wantedParts(machine, answers).filter((p) => !p.source.linkOnly);
export const linkedParts = (machine, answers) => wantedParts(machine, answers).filter((p) => p.source.linkOnly);

export function partName(part) {
  return part.file.split("/").pop()
    .replace(/^\[[a-z]\]_/i, "").replace(/(_x\d+)?(_rev\w+)?\.stl$/i, "").replace(/_/g, " ");
}

const encodePath = (p) => p.split("/").map(encodeURIComponent).join("/");
export const downloadUrl = (p) =>
  `https://raw.githubusercontent.com/${p.source.repo}/${p.source.commit}/${encodePath(p.file)}`;
export const pageUrl = (p) =>
  `https://github.com/${p.source.repo}/blob/${p.source.commit}/${encodePath(p.file)}`;
