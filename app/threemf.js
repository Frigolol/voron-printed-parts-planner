// Builds one 3MF file. Parts are laid out in simple rows, flat on Z = 0.
import { makeZip } from "./zip.js";

const GAP = 5; // mm between parts
const mm = (v) => String(v / 1e5);
const xml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function layout(items) {
  const copies = items.flatMap((item, object) => {
    const { min, max } = item.mesh;
    const w = (max[0] - min[0]) / 1e5, h = (max[1] - min[1]) / 1e5;
    return Array.from({ length: item.qty }, () => ({ object, min, w, h }));
  }).sort((a, b) => b.h - a.h);
  const area = copies.reduce((s, c) => s + (c.w + GAP) * (c.h + GAP), 0);
  const rowWidth = Math.max(Math.sqrt(area) * 1.1, ...copies.map((c) => c.w));
  let x = 0, y = 0, rowHeight = 0;
  return copies.map((c) => {
    if (x > 0 && x + c.w > rowWidth) { x = 0; y += rowHeight + GAP; rowHeight = 0; }
    const place = { object: c.object, x, y, w: c.w, h: c.h,
      shift: [x - c.min[0] / 1e5, y - c.min[1] / 1e5, -c.min[2] / 1e5] };
    x += c.w + GAP;
    rowHeight = Math.max(rowHeight, c.h);
    return place;
  });
}

function* inBatches(list, line) {
  for (let i = 0; i < list.length; i += 5000) yield list.slice(i, i + 5000).map(line).join("");
}

function* model(title, items) {
  yield `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">
<metadata name="Title">${xml(title)}</metadata>
<metadata name="Application">Voron Printed Parts Planner</metadata>
<metadata name="LicenseTerms">${xml([...new Set(items.map((i) => `${i.origin} (${i.license})`))].join(", "))}</metadata>
<resources>
`;
  for (const [i, item] of items.entries()) {
    yield `<object id="${i + 1}" type="model" name="${xml(item.name)}"><mesh><vertices>\n`;
    yield* inBatches(item.mesh.vertices, (v) => `<vertex x="${mm(v[0])}" y="${mm(v[1])}" z="${mm(v[2])}"/>\n`);
    yield "</vertices><triangles>\n";
    yield* inBatches(item.mesh.triangles, (t) => `<triangle v1="${t[0]}" v2="${t[1]}" v3="${t[2]}"/>\n`);
    yield "</triangles></mesh></object>\n";
  }
  yield "</resources>\n<build>\n";
  for (const p of layout(items))
    yield `<item objectid="${p.object + 1}" transform="1 0 0 0 1 0 0 0 1 ${p.shift.map((n) => n.toFixed(5)).join(" ")}"/>\n`;
  yield "</build>\n</model>\n";
}

// items: [{ name, qty, origin, license, mesh }]
export function make3mf(title, items) {
  return makeZip([
    { name: "[Content_Types].xml", chunks: [`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`] },
    { name: "_rels/.rels", chunks: [`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`] },
    { name: "3D/3dmodel.model", chunks: model(title, items) },
  ]);
}
