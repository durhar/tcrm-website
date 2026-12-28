// Turns the exported site into a folder of files with relative links, for a private preview.
import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
rmSync("preview", { recursive: true, force: true });
cpSync("out/_next", "preview/assets", { recursive: true });
for (const icon of ["icon.png", "apple-icon.png"]) cpSync(`out/${icon}`, `preview/${icon}`);
const search = "Preview of a church website with eleven pages: home, about, ministries, watch and listen, events, give, contact, Sunday service, Sunday school, Bible study and privacy. Visitors browse from the top menu. Navy, gold and off-white with a sunrise illustration.";
let html = readFileSync("out/preview.html", "utf8")
  .replaceAll('"/_next/', '"./assets/').replaceAll('\\"/_next/', '\\"./assets/').replaceAll('"/icon.png', '"./icon.png').replaceAll('"/apple-icon.png', '"./apple-icon.png')
  .replace("</title>", `</title><meta name="claude:search" content="${search}">`);
writeFileSync("preview/index.html", html);
const chunks = "preview/assets/static/chunks/";
for (const f of readdirSync(chunks)) {
  if (!f.startsWith("turbopack-")) continue;
  writeFileSync(chunks + f, readFileSync(chunks + f, "utf8").replaceAll('"/_next/', '"./assets/'));
}
