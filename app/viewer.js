// A small 3D viewer (plain WebGL). Shows one part as it will lie on the print bed.

const COLORS = { primary: [0.36, 0.37, 0.4], accent: [0.8, 0.16, 0.19], clear: [0.8, 0.87, 0.92] };
const FOV = Math.tan((35 / 2) * Math.PI / 180);

const VERTEX = `
attribute vec3 position, normal;
uniform vec4 turn; // cos and sin of the rotation, cos and sin of the tilt
uniform vec4 lens; // horizontal scale, vertical scale, distance, size
varying vec3 n;
vec3 view(vec3 p) {
  vec2 q = vec2(p.x * turn.x - p.y * turn.y, p.x * turn.y + p.y * turn.x);
  return vec3(q.x, q.y * turn.w + p.z * turn.z, p.z * turn.w - q.y * turn.z);
}
void main() {
  vec3 p = view(position);
  n = view(normal);
  float w = lens.z - p.z, near = lens.w * 0.02, far = lens.z + lens.w * 4.0;
  gl_Position = vec4(p.x * lens.x, p.y * lens.y, ((far + near) * w - 2.0 * far * near) / (far - near), w);
}`;
const FRAGMENT = `
precision mediump float;
uniform vec3 color;
varying vec3 n;
void main() {
  // Grid lines have no normal and keep their plain color.
  float light = length(n) < 0.1 ? 1.0 : 0.42 + 0.68 * abs(dot(normalize(n), vec3(0.28, 0.45, 0.85)));
  gl_FragColor = vec4(color * light, 1.0);
}`;

export function createViewer(canvas) {
  const gl = canvas.getContext("webgl", { antialias: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0.965, 0.965, 0.96, 1);
  const at = (name) => gl.getUniformLocation(program, name);
  const uniform = { turn: at("turn"), lens: at("lens"), color: at("color") };
  const solid = { buffer: gl.createBuffer(), count: 0 }, grid = { buffer: gl.createBuffer(), count: 0 };
  let color, size = 1, spin, tilt, zoom, waiting = false;

  const fill = (target, data) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, target.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    target.count = data.length / 6;
  };
  const paint = (target, mode, rgb) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, target.buffer);
    ["position", "normal"].forEach((name, i) => {
      const place = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, 3, gl.FLOAT, false, 24, i * 12);
    });
    gl.uniform3fv(uniform.color, rgb);
    gl.drawArrays(mode, 0, target.count);
  };
  const draw = () => {
    waiting = false;
    const sharp = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * sharp), h = Math.round(canvas.clientHeight * sharp);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (!solid.count) return;
    const aspect = w / h;
    gl.uniform4f(uniform.turn, Math.cos(spin), Math.sin(spin), Math.cos(tilt), Math.sin(tilt));
    gl.uniform4f(uniform.lens, 1 / FOV / aspect, 1 / FOV, (size * zoom) / FOV / Math.min(1, aspect) + size * 0.3, size);
    paint(grid, gl.LINES, [0.8, 0.8, 0.79]);
    paint(solid, gl.TRIANGLES, color);
  };
  const redraw = () => { if (!waiting) { waiting = true; requestAnimationFrame(draw); } };
  const turn = (x, y) => {
    spin += x;
    tilt = Math.max(-1.5, Math.min(1.5, tilt + y));
    redraw();
  };
  const scale = (by) => { zoom = Math.max(0.15, Math.min(3, zoom * by)); redraw(); };

  const fingers = new Map();
  canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); });
  for (const end of ["pointerup", "pointercancel"]) canvas.addEventListener(end, (e) => fingers.delete(e.pointerId));
  canvas.addEventListener("pointermove", (e) => {
    const before = fingers.get(e.pointerId);
    if (!before) return;
    const now = [e.clientX, e.clientY];
    if (fingers.size === 1) turn((now[0] - before[0]) * 0.01, (now[1] - before[1]) * 0.01);
    else {
      const other = [...fingers].find(([id]) => id !== e.pointerId)[1];
      const gap = (p) => Math.hypot(p[0] - other[0], p[1] - other[1]) || 1;
      scale(gap(before) / gap(now));
    }
    fingers.set(e.pointerId, now);
  });
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); scale(Math.exp(Math.sign(e.deltaY) * 0.12)); }, { passive: false });
  canvas.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[e.key];
    if (step) turn(...step);
    else if (e.key === "+" || e.key === "-") scale(e.key === "+" ? 0.85 : 1.18);
    else return;
    e.preventDefault();
  });
  new ResizeObserver(redraw).observe(canvas);

  return {
    clear() { solid.count = 0; redraw(); },
    show(mesh, name) {
      const mid = mesh.min.map((v, i) => (v + mesh.max[i]) / 2);
      const points = mesh.vertices.map((v) => v.map((n, i) => (n - mid[i]) / 1e5));
      const half = mesh.max.map((v, i) => (v - mid[i]) / 1e5);
      const data = new Float32Array(mesh.triangles.length * 18);
      mesh.triangles.forEach((t, i) => {
        const [a, b, c] = t.map((k) => points[k]);
        const u = b.map((v, k) => v - a[k]), w = c.map((v, k) => v - a[k]);
        const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
        const l = Math.hypot(...n) || 1;
        [a, b, c].forEach((p, k) => data.set([...p, ...n.map((v) => v / l)], i * 18 + k * 6));
      });
      fill(solid, data);
      // The print bed: one square is 10 mm.
      const reach = (Math.ceil(Math.max(half[0], half[1]) / 10) + 1) * 10, floor = -half[2] - 0.05, lines = [];
      for (let i = -reach; i <= reach; i += 10)
        lines.push(i, -reach, floor, 0, 0, 0, i, reach, floor, 0, 0, 0, -reach, i, floor, 0, 0, 0, reach, i, floor, 0, 0, 0);
      fill(grid, new Float32Array(lines));
      size = Math.hypot(...half);
      color = COLORS[name];
      spin = -0.6; tilt = 0.6; zoom = 1;
      redraw();
    },
  };
}
