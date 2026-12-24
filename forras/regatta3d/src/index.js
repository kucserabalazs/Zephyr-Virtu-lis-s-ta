import { Game } from "./main.js";
import { loadLang } from "./texts.js";
window.ZRegatta3D = (env, host) => new Game(env, host);
window.ZRegatta3D.nyelv = loadLang;   /* a szótár letöltése; a játék létrehozása előtt kell megvárni */
