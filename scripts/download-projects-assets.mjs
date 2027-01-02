// Chạy ở thư mục gốc project: node scripts/download-projects-assets.mjs
// Link Figma hết hạn sau 7 ngày (tính từ 02/01/2027)
import { mkdir, writeFile } from "node:fs/promises";

const base = "https://www.figma.com/api/mcp/asset/d96b76c8-e84f-41c9-b523-4a8dae91edb0";
const files = {
  "trap-1.png": "0d7640cd0a274338.png",
  "trap-2.png": "269d418e22f96878.png",
};

await mkdir("public/projects", { recursive: true });
for (const [name, id] of Object.entries(files)) {
  const res = await fetch(`${base}/${id}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  await writeFile(`public/projects/${name}`, Buffer.from(await res.arrayBuffer()));
  console.log("OK", name);
}
