// Downloads the STL files and packs one 3MF per color, a PDF list and an Excel checklist into a single ZIP.
import { downloadUrl, pageUrl, partName } from "./rules.js";
import { parseStl } from "./stl.js";
import { parse3mf } from "./read3mf.js";
import { make3mf } from "./threemf.js";
import { makePdf, makeXlsx } from "./lists.js";
import { makeZip } from "./zip.js";

export const COLORS = ["primary", "accent", "clear"];

async function download(url, read) {
  for (let attempt = 1; ; attempt++) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
      return await read(r);
    } catch (e) {
      if (attempt === 3) throw e;
      await new Promise((ok) => setTimeout(ok, attempt * 800));
    }
  }
}

export const loadMesh = (part) => download(downloadUrl(part), async (r) => {
  const data = await r.arrayBuffer();
  return part.object ? parse3mf(data, part.object) : parseStl(data);
});

// The PDF and Excel lists, in the same colors and with the same part names as the 3MF files.
export async function buildLists(prefix, parts, { title = prefix, settings = [] } = {}) {
  const groups = COLORS.map((color) => ({
    color,
    parts: parts.filter((p) => p.color === color).map((p) => ({ name: partName(p), qty: p.qty }))
      .sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true })),
  })).filter((g) => g.parts.length);
  const date = new Date().toLocaleDateString("en-US", { dateStyle: "long" });
  return [
    { name: `${prefix}_parts_list.pdf`, chunks: [makePdf({ title, date, settings, groups })] },
    { name: `${prefix}_checklist.xlsx`, store: true, chunks: [new Uint8Array(await (await makeXlsx(groups)).arrayBuffer())] },
  ];
}

export async function buildZip(prefix, parts, progress, about) {
  const meshes = new Map(), failed = [], queue = [...parts];
  let done = 0;
  progress(0, parts.length, "Downloading parts from GitHub");
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let p; (p = queue.shift()); ) {
      try { meshes.set(p, await loadMesh(p)); }
      catch (e) { failed.push(`${partName(p)}: ${e.message}`); }
      progress(++done, parts.length, "Downloading parts from GitHub");
    }
  }));
  // Never deliver an incomplete set without saying so.
  if (failed.length) throw new Error(`${failed.length} part(s) could not be downloaded:\n${failed.join("\n")}`);

  const files = await buildLists(prefix, parts, about);
  // Parts that are not GPL come with a copy of their own license.
  for (const s of new Set(parts.map((p) => p.source).filter((s) => s.licenseFile)))
    files.push({ name: `LICENSE_${s.author.replace(/\W+/g, "_")}.md`, chunks: [await download(s.licenseFile, (r) => r.text())] });
  for (const color of COLORS) {
    const items = parts.filter((p) => p.color === color).map((p) => ({
      name: partName(p), qty: p.qty, mesh: meshes.get(p),
      origin: pageUrl(p).split("/blob/")[0], license: p.source.license ?? "GPL-3.0",
    }));
    if (!items.length) continue;
    progress(done, parts.length, `Creating the ${color} 3MF`);
    await new Promise((ok) => setTimeout(ok));
    const blob = await make3mf(`${prefix} ${color}`, items);
    files.push({ name: `${prefix}_${color}.3mf`, store: true, chunks: [new Uint8Array(await blob.arrayBuffer())] });
  }
  return makeZip(files);
}
