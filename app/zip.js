// Small ZIP writer (a 3MF file is a ZIP too). Uses the browser's own compression.

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n;
});

// files: [{ name, chunks: iterable of strings or Uint8Arrays, store?: true }]
export async function makeZip(files) {
  const enc = new TextEncoder(), body = [], directory = [];
  let offset = 0, directorySize = 0;
  const d = new Date();
  const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();

  for (const file of files) {
    let crc = 0xffffffff, size = 0;
    const source = file.chunks[Symbol.iterator]();
    const stream = new ReadableStream({
      pull(controller) {
        const { done, value } = source.next();
        if (done) return controller.close();
        const bytes = typeof value === "string" ? enc.encode(value) : value;
        for (let i = 0; i < bytes.length; i++) crc = TABLE[(crc ^ bytes[i]) & 255] ^ (crc >>> 8);
        size += bytes.length;
        controller.enqueue(bytes);
      },
    });
    const out = file.store ? stream : stream.pipeThrough(new CompressionStream("deflate-raw"));
    const data = new Uint8Array(await new Response(out).arrayBuffer());
    crc = (crc ^ 0xffffffff) >>> 0;

    const name = enc.encode(file.name);
    const common = new DataView(new ArrayBuffer(26));
    [[0, 20], [2, 0x0800], [4, file.store ? 0 : 8], [6, time], [8, date]].forEach(([o, v]) => common.setUint16(o, v, true));
    common.setUint32(10, crc, true);
    common.setUint32(14, data.length, true);
    common.setUint32(18, size, true);
    common.setUint16(22, name.length, true);
    const head = new Uint8Array(common.buffer);

    body.push(Uint8Array.of(0x50, 0x4b, 3, 4), head, name, data);
    const tail = new DataView(new ArrayBuffer(14));
    tail.setUint32(10, offset, true);
    directory.push(Uint8Array.of(0x50, 0x4b, 1, 2, 20, 0), head, new Uint8Array(tail.buffer), name);
    offset += 30 + name.length + data.length;
    directorySize += 46 + name.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...body, ...directory, new Uint8Array(end.buffer)]);
}
