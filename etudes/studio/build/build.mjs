// Construit etudes/studio/mon-studio.html à partir de src/studio.html
// en intégrant les bibliothèques (fonctionne hors ligne, un seul fichier).
import {readFileSync, writeFileSync} from "node:fs";
import {build} from "esbuild";
const here = new URL(".", import.meta.url).pathname;
const r = p => readFileSync(here + p, "utf8");
const safe = js => js.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
const sdk = await build({entryPoints: [here + "sdk-entry.js"], bundle: true, minify: true, format: "iife", platform: "browser", target: "es2020", write: false, legalComments: "none"});
const vendor = [
  `<script>${safe(r("node_modules/jszip/dist/jszip.min.js"))}</script>`,
  `<script>${safe(r("node_modules/pdfjs-dist/build/pdf.min.js"))}</script>`,
  `<script type="text/plain" id="pdf-worker">${safe(r("node_modules/pdfjs-dist/build/pdf.worker.min.js"))}</script>`,
  `<script>${safe(sdk.outputFiles[0].text)}</script>`
].join("\n");
const src = r("../src/studio.html");
if (!src.includes("<!--VENDOR-->")) throw new Error("marqueur <!--VENDOR--> absent");
writeFileSync(here + "../mon-studio.html", src.replace("<!--VENDOR-->", () => vendor));
console.log("mon-studio.html :", (Buffer.byteLength(src) / 1024).toFixed(0), "Ko de code +", (Buffer.byteLength(vendor) / 1024).toFixed(0), "Ko de bibliothèques");
