// Chạy ở thư mục gốc project: node scripts/download-home-assets.mjs
// Link Figma hết hạn sau 7 ngày (tính từ 31/12/2026)
import { mkdir, writeFile } from "node:fs/promises";

const base = "https://www.figma.com/api/mcp/asset/c2957430-73df-4e56-bfc0-64955efb29f9";
const files = {
  "avatar.png": "8f7d5d0934c1845f.png",
  "about-1.png": "b813456a4562ac99.png",
  "about-2.png": "02fe3beb2ace6044.png",
  "about-3.png": "e06f1b88e6bcc511.png",
  "champion.png": "6c0df6c2f334b128.png",
  "magazine.png": "52a602551a0594d1.png",
};

await mkdir("public/home", { recursive: true });
for (const [name, id] of Object.entries(files)) {
  const res = await fetch(`${base}/${id}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  await writeFile(`public/home/${name}`, Buffer.from(await res.arrayBuffer()));
  console.log("OK", name);
}
