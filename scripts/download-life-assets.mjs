// Chạy ở thư mục gốc project: node scripts/download-life-assets.mjs
// Link Figma hết hạn sau 7 ngày (tính từ 02/01/2027)
import { mkdir, writeFile } from "node:fs/promises";

const base = "https://www.figma.com/api/mcp/asset/be172c5f-b7b9-4e30-aa74-09b98dc1e237";
const files = {
  "piano-recital.png": "01fa3cb0381d1670.png",
  "drawing-lake.png": "0414127e739f3fff.png",
  "drawing-metro.png": "a1d746f273ce0b3f.png",
};

await mkdir("public/life", { recursive: true });
for (const [name, id] of Object.entries(files)) {
  const res = await fetch(`${base}/${id}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  await writeFile(`public/life/${name}`, Buffer.from(await res.arrayBuffer()));
  console.log("OK", name);
}
