// Collects a mesh: shared vertices (in 1/100000 mm) and triangles.
export function meshBuilder() {
  const vertices = [], triangles = [], known = new Map();
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];

  const vertex = (x, y, z) => {
    const v = [Math.round(x * 1e5), Math.round(y * 1e5), Math.round(z * 1e5)];
    const key = v.join();
    let i = known.get(key);
    if (i === undefined) {
      i = vertices.length;
      known.set(key, i);
      vertices.push(v);
      for (let a = 0; a < 3; a++) {
        if (v[a] < min[a]) min[a] = v[a];
        if (v[a] > max[a]) max[a] = v[a];
      }
    }
    return i;
  };
  const triangle = (a, b, c) => {
    if (a !== b && b !== c && a !== c) triangles.push([a, b, c]);
  };
  const finish = (type) => {
    if (!triangles.length || !vertices.flat().every(Number.isFinite)) throw new Error(`not a valid ${type} file`);
    return { vertices, triangles, min, max };
  };
  return { vertex, triangle, finish };
}

// Reads a binary or ASCII STL.
export function parseStl(buffer) {
  const view = new DataView(buffer);
  const count = buffer.byteLength >= 84 ? view.getUint32(80, true) : 0;
  const binary = count > 0 && buffer.byteLength >= 84 + count * 50;
  const { vertex, triangle, finish } = meshBuilder();

  if (binary) {
    for (let t = 0; t < count; t++) {
      const o = 96 + t * 50, f = (n) => view.getFloat32(o + n * 4, true);
      triangle(vertex(f(0), f(1), f(2)), vertex(f(3), f(4), f(5)), vertex(f(6), f(7), f(8)));
    }
  } else {
    const found = [...new TextDecoder().decode(buffer).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)]
      .map((m) => vertex(+m[1], +m[2], +m[3]));
    for (let i = 0; i + 2 < found.length; i += 3) triangle(found[i], found[i + 1], found[i + 2]);
  }
  return finish("STL");
}
