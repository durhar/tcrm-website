// Turns the exported site into a folder of files with relative links, for a private preview.
import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
rmSync("preview", { recursive: true, force: true });
cpSync("out/_next", "preview/assets", { recursive: true });
cpSync("out/icon.svg", "preview/icon.svg");
const search = "Home page preview for a church website. Visitors see service times, watch services, find weekly prayer meetings, ways to give, and directions. Navy, gold and off-white with a sunrise illustration. Also: church homepage, ministry website.";
let html = readFileSync("out/index.html", "utf8")
  .replaceAll('"/_next/', '"./assets/').replaceAll('\\"/_next/', '\\"./assets/').replaceAll('"/icon.svg', '"./icon.svg')
  .replace("</title>", `</title><meta name="claude:search" content="${search}">`);
writeFileSync("preview/index.html", html);
const chunks = "preview/assets/static/chunks/";
for (const f of readdirSync(chunks)) {
  if (!f.startsWith("turbopack-")) continue;
  writeFileSync(chunks + f, readFileSync(chunks + f, "utf8").replaceAll('"/_next/', '"./assets/'));
}
