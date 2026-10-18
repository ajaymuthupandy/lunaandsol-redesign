// One-off: download the original Luna & Sol assets from Rezerv into public/images.
// Usage: node scripts/fetch-assets.mjs
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const BASE = "https://image.rezerv.co/business/e92a0030-8221-40d0-b21a-ffc4df409616/image";
const OUT = join(process.cwd(), "public", "images");

const assets = {
  "logo.png": "editor/11147cbf-e371-4bc5-b931-ad3de49761ec.png",

  "class/gentle-flow.jpg": "class/00972e75-fd90-4661-bf44-8f3019f6cade.jpg",
  "class/private-mat.jpg": "class/c89aaaf4-95a2-4d66-a014-df6831df99d1.jpg",
  "class/barre.jpg": "class/2bc00ada-cd3e-495e-a170-77c34cb5cf51.jpg",
  "class/yogalates.jpg": "class/017bc914-302b-4ed1-84b5-3d9e646f461c.jpg",
  "class/power-yoga.jpg": "class/9ece1342-e768-49ea-ae8f-6589f56a0eb9.jpg",
  "class/yin-yoga.jpg": "class/36823f5f-4687-422e-bbee-6c22741566bf.jpg",
  "class/powerhouse-mat.jpg": "class/f350a11f-f65d-4dc6-ad3f-57520c012f2f.jpg",
  "class/hiit-mat.jpg": "class/8bf589ec-f721-4153-92ec-996b74091bb0.jpg",
  "class/powerhouse-reformer.jpg": "class/0d56ceb0-d14d-4061-9eed-cd364b55b003.jpg",
  "class/reformer-stretch.jpg": "class/5105be82-2985-4b9a-a97c-87bf7b5280cb.jpg",
  "class/private-reformer.jpg": "class/c2a7c832-6c5f-4431-aef8-e9d27d533b1c.jpg",
  "class/pulse-burn.jpg": "class/a313fa90-2158-474b-bc5a-bc4719c11de5.jpg",
  "class/yoga-day.png": "class/cc16ac73-6d02-4413-9c8e-991668056ca5.png",

  "team/max-munro.jpg": "staff/4cb8c17a-8eb6-48fa-9aa6-763b9d04f555.jpg",
  "team/kerri-mcgrattan.jpg": "staff/edb78a75-b264-4fc5-8897-57a9919641b7.jpg",
  "team/june-louie.jpg": "staff/74a58a40-2e2a-4a00-b3dc-adc2fc20ac3a.jpg",
  "team/tanisha-flynn.jpg": "staff/aa1f01ef-b512-474d-a4ad-73af7edff614.jpg",
  "team/olivia-mc-mahon.jpg": "staff/64628d9b-8972-4043-aea2-8df3bce6196b.jpg",
  "team/olivia-laakkonen.jpg": "staff/fa6fba9c-b329-44b9-9fc4-87a22da73bf0.jpg",
  "team/chrissy-hart.jpg": "staff/b03cf5b3-6a20-4e0f-800c-979bf8afd9d1.jpg",
  "team/ellie-peters.jpg": "staff/26dfec8e-efc0-4772-9c86-f70f74d8b058.jpg",
  "team/natashia-bertha.jpg": "staff/16d43148-d475-4a57-a2d6-b7cdc876afe6.jpg",
  "team/celine-neji.jpg": "staff/4cbec7f1-7008-4be9-94bf-8b62958c05c4.jpg",
  "team/daria-plotnikova.jpg": "staff/b9f56491-a1ac-49ae-977f-40fa4c7a5ab9.jpg",
  "team/lisa-coghlan.jpg": "staff/b903fac5-5f72-4817-9346-38e6d30ee9b7.jpeg",
  "team/loreto-rojas.jpg": "staff/8cf03913-73e3-4914-b844-b868a344ab2f.jpg",
  "team/sharna-tate.jpg": "staff/7bdd1967-cdf9-4253-9c89-ec9b39bd60f4.jpg",
  "team/florence-goh.jpg": "staff/8ab547a8-2e31-436c-8d07-9934ee963633.jpg",
  "team/lystia-amelia.jpg": "staff/048ef51d-c7e3-4cc7-8d7c-c9e2793e95c3.jpg",
  "team/fiona-palumbo.jpg": "staff/c83a333d-8ecc-43bb-902c-ecdccf3acff3.jpg",
  "team/marion-hannah.jpg": "staff/ae5cbeb8-726e-48e1-a0d0-54385d363e22.jpg",
  "team/michelle-wang.jpg": "staff/1af6fc63-208b-4d64-abbc-3301851b8b92.jpeg",
  "team/renata-marcella.jpg": "staff/071d1a6b-aa9e-4b38-abb7-ecb68308aa5e.jpeg",
  "team/dea-dewinta.jpg": "staff/e0679394-8ca2-44a4-b549-69218a4cb2e7.jpeg",
  "team/maria-podrezenko.jpg": "staff/c7c86b61-19b8-4b5c-8b82-bc803b753324.jpg",
  "team/hannah-fearon.jpg": "staff/8ebd284b-d3a3-459f-89d3-2898b27791e8.jpeg",
  "team/viosephira-arwenda.jpg": "staff/6e519974-5fbf-4433-b6f2-208a4071f67e.jpg",
  "team/rizka-utari.jpg": "staff/33894a43-8376-4c9d-a248-678e9f71c5a3.jpeg",
  "team/emilie-rudolf.png": "staff/503be32a-eccf-49a7-bb5a-aa798c3d8047.png",
  "team/rina-nurdjaya.png": "staff/e51ad767-b131-48dc-be3a-d72e2f71d712.png",
};

await mkdir(join(OUT, "class"), { recursive: true });
await mkdir(join(OUT, "team"), { recursive: true });

let failed = 0;
await Promise.all(
  Object.entries(assets).map(async ([name, path]) => {
    const res = await fetch(`${BASE}/${path}`);
    if (!res.ok) {
      failed++;
      console.error(`✗ ${name} (${res.status})`);
      return;
    }
    await writeFile(join(OUT, name), Buffer.from(await res.arrayBuffer()));
    console.log(`✓ ${name}`);
  }),
);
if (failed) process.exit(1);
