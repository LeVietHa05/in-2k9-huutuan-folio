// Chạy ở thư mục gốc project: node scripts/download-informatics-assets.mjs
// Link Figma hết hạn sau 7 ngày (tính từ 02/01/2027)
import { mkdir, writeFile } from "node:fs/promises";

const base = "https://www.figma.com/api/mcp/asset/ee3c77ed-6e0e-45e0-a03e-d191f259fe4d";
const files = {
  "labor-medal.png": "88cd7f4f91e86543.png",
  "ioai-ceremony.png": "c1f7b0e2226e71ed.png",
  "trip-1.png": "48afda0ac7385c9f.png",
  "trip-2.png": "8b5fdc093b5631c1.png",
  "trip-3.png": "8c509c1114590a91.png",
  "trip-4.png": "7b1ec6d4fdababad.png",
  "trip-5.png": "484e6537d824aa64.png",
  "trip-6.png": "52d7f5652a377524.png",
  "simc.png": "c8d5d02cd76b082f.png",
};

await mkdir("public/informatics", { recursive: true });
for (const [name, id] of Object.entries(files)) {
  const res = await fetch(`${base}/${id}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  await writeFile(`public/informatics/${name}`, Buffer.from(await res.arrayBuffer()));
  console.log("OK", name);
}
