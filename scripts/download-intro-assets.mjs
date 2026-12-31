// Chạy ở thư mục gốc project: node scripts/download-intro-assets.mjs
// Link Figma hết hạn sau 7 ngày (tính từ 31/12/2026)
import { mkdir, writeFile } from "node:fs/promises";

const base = "https://www.figma.com/api/mcp/asset/e012f722-888b-46f9-bc37-6cedea1e740f";
const files = {
  "piano.png": "b2ec7a825841d46b.png",
  "notes.svg": "674f2faf61d660cd.svg",
};

await mkdir("public/intro", { recursive: true });
for (const [name, id] of Object.entries(files)) {
  const res = await fetch(`${base}/${id}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  await writeFile(`public/intro/${name}`, Buffer.from(await res.arrayBuffer()));
  console.log("OK", name);
}
