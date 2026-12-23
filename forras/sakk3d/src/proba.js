/* fejlesztői próbaoldal belépője */
import * as THREE from "three";
import { csomagBetolt, szinkep, terkep } from "./betolt.js";
import { Vilag } from "./vilag.js";
import { Muhely } from "./figura.js";
import * as koz from "./kozos.js";
import { KOZ, tab, A, figAnyag, hatU } from "./anyag.js";
import { csikoAlap, Lanc } from "./gerinc.js";
import { Harc, J } from "./harc.js";
import "./jelenet-p.js";
import "./jelenet-n.js";
import "./jelenet-b.js";
import "./jelenet-r.js";
import "./jelenet-q.js";
import "./jelenet-k.js";
import { Hang } from "./hang.js";
import { Melegito } from "./melegit.js";
import * as TH from "./torik.js";
window.P3 = { Melegito, Harc, J, Hang, TH, csikoAlap, Lanc, THREE, csomagBetolt, szinkep, terkep, Vilag, Muhely, koz, KOZ, tab, A, figAnyag, hatU };
