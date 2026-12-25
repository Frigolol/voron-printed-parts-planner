// Turns the answers into a list of parts. All Voron knowledge lives in /catalog.

export async function loadCatalog(base = "catalog/") {
  const get = async (f) => {
    const r = await fetch(base + f, { cache: "no-cache" }); // always the latest version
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

// Every question that applies, with its value. A kit (see "kits" in the machine file) can
// answer a question itself ("answers"), keep only some of its options ("options") or change
// what is chosen at first ("defaults"). The user's own answers are left alone, so they come
// back when another kit is chosen.
export function activeQuestions(machine, answers) {
  const standard = defaults(machine);
  const kit = machine.kits?.[answers.kit ?? standard.kit] ?? {};
  const first = { ...standard, ...kit.defaults };
  const all = { ...first, ...answers, ...kit.answers };
  for (const [id, allowed] of Object.entries(kit.options ?? {}))
    if (!allowed.includes(all[id])) all[id] = allowed[0];
  // An option can have a "when" too, like a carriage that only exists in one kit.
  for (const q of machine.questions)
    if (q.options?.some((o) => o.value === all[q.id] && !matches(o.when, all))) all[q.id] = first[q.id];
  // "when": ask the question only in this case. "unless": do not ask it in this case.
  return machine.questions
    .filter((q) => matches(q.when, all) && !(q.unless && matches(q.unless, all)))
    .map((q) => ({
      ...q,
      value: all[q.id],
      fixed: q.id in (kit.answers ?? {}),
      options: q.options?.filter((o) => matches(o.when, all) && (kit.options?.[q.id]?.includes(o.value) ?? true)),
    }));
}

export const answerLabel = (q) => q.options?.find((o) => o.value === q.value)?.label ?? (q.value ? "Yes" : "No");
export const visibleQuestions = (machine, answers) => activeQuestions(machine, answers).filter((q) => !q.fixed);
export const missingAnswers = (machine, answers) => activeQuestions(machine, answers).filter((q) => q.value === undefined);

function wantedParts(machine, answers) {
  // Answers to hidden questions must not have any effect.
  const active = Object.fromEntries(activeQuestions(machine, answers).map((q) => [q.id, q.value]));
  // "remove": file names of the parts this kit does not need. The kit's own parts always stay,
  // so it can replace a part by its own version with the same file name.
  const removed = machine.kits?.[active.kit]?.remove ?? [];
  return machine.parts.filter((p) => (p.when?.kit === active.kit || !removed.includes(p.file.split("/").pop())) &&
    (p.category !== "cosmetic" || active.scope === "all") && matches(p.when, active));
}

// Some licenses do not allow repackaging. Those sources are marked "linkOnly":
// their parts are never downloaded or put in a 3MF, the page only links to them.
export const selectParts = (machine, answers) => wantedParts(machine, answers).filter((p) => !p.source.linkOnly);
export const linkedParts = (machine, answers) => wantedParts(machine, answers).filter((p) => p.source.linkOnly);

export function partName(part) {
  if (part.name) return part.name; // for files whose own name says too little, like "mount.stl"
  return part.file.split("/").pop()
    .replace(/^\[[a-z]\]_/i, "").replace(/(_x\d+)?(_rev(?!o)\w+)?\.stl$/i, "").replace(/_/g, " ");
}

const encodePath = (p) => p.split("/").map(encodeURIComponent).join("/");
// Parts that no other repository offers are kept in this one, in /parts ("local": true).
export const downloadUrl = (p) => p.source.local ? encodePath(p.file) :
  `https://raw.githubusercontent.com/${p.source.repo}/${p.source.commit}/${encodePath(p.file)}`;
export const pageUrl = (p) =>
  `https://github.com/${p.source.repo}/blob/${p.source.commit}/${encodePath(p.file)}`;
