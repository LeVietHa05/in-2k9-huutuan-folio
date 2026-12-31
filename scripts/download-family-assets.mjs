// Chạy ở thư mục gốc project: node scripts/download-family-assets.mjs
// Link Figma hết hạn sau 7 ngày (tính từ 31/12/2026)
import { mkdir, writeFile } from "node:fs/promises";

const base = "https://www.figma.com/api/mcp/asset/1ee3a813-c580-4e8d-ab68-fb17da85fdd0";
const files = {
  "banh-chung-1.png": "e06f1b88e6bcc511.png",
  "banh-chung-2.png": "04a3ec2d07820103.png",
  "contest-1.png": "26dae3a91633841b.png",
  "contest-2.png": "980470eac9ca9592.png",
  "contest-3.png": "27c4051229382171.png",
  "hand-essay.png": "b19e3d567d2cb8db.png",
  "hand-piano.png": "01fa3cb0381d1670.png",
  "hospital-visit.png": "ca443dca353c76e0.png",
  "hospital-magazine.png": "52a602551a0594d1.png",
};

await mkdir("public/family", { recursive: true });
for (const [name, id] of Object.entries(files)) {
  const res = await fetch(`${base}/${id}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  await writeFile(`public/family/${name}`, Buffer.from(await res.arrayBuffer()));
  console.log("OK", name);
}
