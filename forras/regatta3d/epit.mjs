/* A játék egyetlen fájlba építése: weboldal/stegjatekok/regatta3d.js   (npm install után: node epit.mjs) */
import { build } from "esbuild"; import { fileURLToPath } from "node:url"; import path from "node:path"; import { statSync } from "node:fs";
const D = path.dirname(fileURLToPath(import.meta.url)), out = path.join(D, "../../weboldal/stegjatekok/regatta3d.js");
await build({ entryPoints: [path.join(D, "src/index.js")], bundle: true, format: "iife", target: ["es2020", "safari15"], outfile: out, minify: true, legalComments: "none", charset: "utf8", logLevel: "warning", nodePaths: (process.env.NODE_PATH || "").split(":").filter(Boolean), banner: { js: "/* Zephyr Vitorlás-regatta 3D – összeépített fájl, kézzel ne módosítsd; forrása: forras/regatta3d/ (three.js r188, MIT) */" } });
console.log("kész:", out, Math.round(statSync(out).size / 1024) + " KB");
