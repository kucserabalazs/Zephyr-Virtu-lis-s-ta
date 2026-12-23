/* Balatoni víz: szélhullám-spektrumból (iránytól függő Phillips/JONSWAP-szerű összetevők) számolt, vízszintesen ismétlődő, időben hurkolt vízcsík.
   Kimenet: nyers RGB, F képkocka, W x H. Egység: 1 = egy hajóegység. */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define NW 150
typedef struct { float kx, kz, w, a, ph; } Wv;
static float rnd(void) { return rand() / (float) RAND_MAX; }
static float clampf(float v, float a, float b) { return v < a ? a : v > b ? b : v; }
static float ss(float a, float b, float x) { x = clampf((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
int main(int argc, char **argv) {
  int W = atoi(argv[1]), H = atoi(argv[2]), F = atoi(argv[3]); float L = atof(argv[4]), T = atof(argv[5]); int SS = atoi(argv[6]); FILE *fo = fopen(argv[7], "wb"); srand(11);
  Wv w[NW]; float g = 60.0f; int n = 0;
  while (n < NW) {
    int m = 1 + (int) (powf(rnd(), 1.7f) * 46); if (rnd() < .5f) m = -m; float kx = 2 * M_PI * m / L; float kz = (rnd() * 2 - 1) * 2 * M_PI * 30 / L; float k = sqrtf(kx * kx + kz * kz), lam = 2 * M_PI / k; if (lam > 95 || lam < 5) continue;
    float dir = kx / k; float am = .0105f * powf(lam, 1.12f) * (.25f + .75f * fabsf(dir)) * (.5f + .5f * rnd()); if (kx < 0) am *= .42f;
    float om = sqrtf(g * k); int q = (int) lroundf(om * T / (2 * M_PI)); if (q < 1) q = 1; w[n].kx = kx; w[n].kz = kz; w[n].w = 2 * M_PI * q / T; w[n].a = am * .34f; w[n].ph = rnd() * 6.2831853f; n++;
  }
  unsigned char *o = malloc(W * H * 3); float sx = .45f, sy = .62f, sz = -.64f; { float q = sqrtf(sx * sx + sy * sy + sz * sz); sx /= q; sy /= q; sz /= q; }
  for (int f = 0; f < F; f++) {
    float t = T * f / F;
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
      float R = 0, G = 0, B = 0;
      for (int s = 0; s < SS * SS; s++) {
        float u = (x + ((s % SS) + .5f) / SS) / W, v = (y + ((s / SS) + .5f) / SS) / H;
        float px = u * L, pz = 150.0f * (1 - powf(v, .62f)) ;          /* fent távolabb, lent közelebb */
        float hx = 0, hz = 0, h = 0, fold = 0;
        for (int i = 0; i < NW; i++) { float p = w[i].kx * px + w[i].kz * pz - w[i].w * t + w[i].ph, c = cosf(p), si = sinf(p); hx += w[i].a * w[i].kx * c; hz += w[i].a * w[i].kz * c; h += w[i].a * si; fold += w[i].a * w[i].kx * w[i].kx * si; }
        float am = 1.55f; float nx = -hx * am, ny = 1, nz = -hz * am, q = 1 / sqrtf(nx * nx + ny * ny + nz * nz); nx *= q; ny *= q; nz *= q;
        float el = .16f + .24f * v; float vx = 0, vy = sinf(el), vz = -cosf(el);                        /* a szem iránya */
        float nv = nx * vx + ny * vy + nz * vz; if (nv < .02f) nv = .02f; float fr = .02f + .98f * powf(1 - nv, 5);
        float rx = 2 * nv * nx - vx, ry = 2 * nv * ny - vy, rz = 2 * nv * nz - vz; if (ry < 0) ry = -ry * .4f;
        float up = ss(0, .75f, ry); float hor = expf(-ry * 9);
        float sr = .60f - .34f * up + .30f * hor, sg = .77f - .25f * up + .17f * hor, sb = .90f - .10f * up + .06f * hor;    /* az égbolt tükörképe */
        float cr = ss(-1.4f, 2.6f, h * 1.6f); float br = .020f + .060f * cr, bg = .185f + .22f * cr, bb = .265f + .215f * cr;               /* a víz saját színe: mélykék -> türkiz a hullám hátán */
        float dp = .72f + .28f * v; br *= dp; bg *= dp; bb *= dp;
        float r = br * (1 - fr) + sr * fr, gg = bg * (1 - fr) + sg * fr, b = bb * (1 - fr) + sb * fr;
        float sp = rx * sx + ry * sy + rz * sz; if (sp > 0) { float a = powf(sp, 260) * 3.2f + powf(sp, 40) * .16f; r += a; gg += a * .97f; b += a * .88f; }
        float fo_ = ss(.105f, .19f, fold * 1.0f) * ss(.5f, 2.0f, h * 1.5f) * .55f; r += (.95f - r) * fo_; gg += (.98f - gg) * fo_; b += (1.0f - b) * fo_;     /* tarajos hab */
        R += clampf(r, 0, 1); G += clampf(gg, 0, 1); B += clampf(b, 0, 1);
      }
      float q = 1.0f / (SS * SS); unsigned char *d = o + (y * W + x) * 3; d[0] = (unsigned char) (255 * powf(R * q, 1 / 1.6f) + .5f); d[1] = (unsigned char) (255 * powf(G * q, 1 / 1.6f) + .5f); d[2] = (unsigned char) (255 * powf(B * q, 1 / 1.6f) + .5f);
    }
    fwrite(o, 1, W * H * 3, fo);
  }
  fclose(fo); return 0;
}
