// Reads one object of a 3MF file, placed the way its author laid it out for printing.
// Only for sources that share a part as 3MF instead of STL ("object" in the catalog).
import { meshBuilder } from "./stl.js";

// A 3MF is a ZIP. The list of its files is at the end.
async function unzip(buffer, wanted) {
  const view = new DataView(buffer);
  let end = buffer.byteLength - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error("not a valid 3MF file");
  let o = view.getUint32(end + 16, true);
  for (let n = view.getUint16(end + 10, true); n > 0; n--) {
    const nameLength = view.getUint16(o + 28, true);
    if (new TextDecoder().decode(new Uint8Array(buffer, o + 46, nameLength)) === wanted) {
      const local = view.getUint32(o + 42, true);
      const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
      const data = new Blob([new Uint8Array(buffer, start, view.getUint32(o + 20, true))]);
      const packed = view.getUint16(o + 10, true) === 8;
      return new Response(packed ? data.stream().pipeThrough(new DecompressionStream("deflate-raw")) : data).text();
    }
    o += 46 + nameLength + view.getUint16(o + 30, true) + view.getUint16(o + 32, true);
  }
  throw new Error("not a valid 3MF file");
}

export async function parse3mf(buffer, id) {
  const xml = new DOMParser().parseFromString(await unzip(buffer, "3D/3dmodel.model"), "application/xml");
  const all = (parent, tag) => [...parent.getElementsByTagNameNS("*", tag)];
  const object = all(xml, "object").find((o) => o.getAttribute("id") === id);
  const item = all(xml, "item").find((i) => i.getAttribute("objectid") === id);
  if (!object || !item) throw new Error("part missing from the 3MF file");
  const m = (item.getAttribute("transform") ?? "1 0 0 0 1 0 0 0 1 0 0 0").split(/\s+/).map(Number);
  const mesh = meshBuilder();
  const index = all(object, "vertex").map((v) => {
    const [x, y, z] = ["x", "y", "z"].map((a) => +v.getAttribute(a));
    return mesh.vertex(...[0, 1, 2].map((a) => x * m[a] + y * m[3 + a] + z * m[6 + a] + m[9 + a]));
  });
  for (const t of all(object, "triangle")) mesh.triangle(...["v1", "v2", "v3"].map((a) => index[+t.getAttribute(a)]));
  return mesh.finish("3MF");
}
