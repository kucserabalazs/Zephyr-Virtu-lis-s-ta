/* Csobbanás-korona: részecskés vízszimuláció (lemez + cseppek + utósugár), F képkocka, átlátszó háttér. Kimenet: RGBA nyers. */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
static unsigned long long st = 88172645463325252ULL; static float rnd(void) { st ^= st << 13; st ^= st >> 7; st ^= st << 17; return (st % 1000003) / 1000003.0f; }
static float gs(void) { float a = rnd() + 1e-6f, b = rnd(); return sqrtf(-2 * logf(a)) * cosf(6.2831853f * b); }
typedef struct { float x, y, z, vx, vy, vz, r, b; int k; } P;
int main(int argc, char **argv) {
  int W = atoi(argv[1]), H = atoi(argv[2]), F = atoi(argv[3]); float dur = atof(argv[4]); FILE *fo = fopen(argv[5], "wb"); int N = 0, MX = 90000; P *p = malloc(sizeof(P) * MX);
  float cx = W * .5f, wy = H * .80f, S = W / 100.0f, G = 118;          /* világ: 100 egység széles, vízvonal a kép 80%-ánál */
  /* korona: ujjakra szakadó vízlemez, felfelé-kifelé */
  int uj = 17; for (int i = 0; i < 46000; i++) { float a = 6.2831853f * rnd(), f = .5f + .5f * cosf(uj * a + 1.9f * sinf(3 * a + .6f) + 1.1f * sinf(5 * a)); f *= .62f + .38f * sinf(2 * a + 1.1f) * sinf(3.0f * a + .4f) + .2f * sinf(7 * a);  if (f < 0) f = 0; float u = powf(rnd(), .75f); float vz = (30 + 34 * powf(f, 1.6f)) * u * (.9f + .1f * rnd()), vr = (13 + 9 * f) * (.55f + .45f * u) + gs() * .5f; float r0 = 19 + gs() * .5f; p[N++] = (P) { r0 * cosf(a), r0 * sinf(a), 0, vr * cosf(a) + gs() * .4f, vr * sinf(a) + gs() * .4f, vz + gs() * .7f, .34f, rnd() * .035f, 0 }; }
  /* leszakadó cseppek */
  for (int i = 0; i < 330; i++) { float a = 6.2831853f * rnd(), v = 34 + 46 * rnd() * rnd() + 8 * rnd(), vr = 10 + 26 * rnd(); p[N++] = (P) { 19 * cosf(a), 19 * sinf(a), 1, vr * cosf(a), vr * sinf(a), v, (.26f + .75f * powf(rnd(), 4)), rnd() * .10f, 1 }; }
  /* utósugár középen */
  for (int i = 0; i < 1500; i++) { float a = 6.2831853f * rnd(), q = powf(rnd(), .8f); p[N++] = (P) { 7 * cosf(a) * rnd(), 7 * sinf(a) * rnd(), 0, gs() * 3.4f, gs() * 3.4f, 40 * q + 5 * gs(), .34f, .16f + rnd() * .05f, 2 }; }
  float *A = malloc(sizeof(float) * W * H), *L = malloc(sizeof(float) * W * H); unsigned char *o = malloc(W * H * 4);
  for (int f = 0; f < F; f++) {
    float t = dur * (f + .5f) / F; memset(A, 0, sizeof(float) * W * H); memset(L, 0, sizeof(float) * W * H);
    for (int i = 0; i < N; i++) {
      float s = t - p[i].b; if (s < 0) continue; float dr = p[i].k == 1 ? 1 : 1 / (1 + s * .35f); float x = p[i].x + p[i].vx * s * dr, y = p[i].y + p[i].vy * s * dr, z = p[i].vz * s - .5f * G * s * s; if (z < -.3f) continue;
      float sx = cx + x * S, sy = wy - z * S * .97f + y * S * .24f, r = p[i].r * S * (p[i].k == 1 ? 1 : 1 + s * 1.1f), fade = p[i].k == 1 ? 1 : 1 / (1 + 5.5f * s * s); float den = p[i].k == 1 ? 1.1f * (1 - s / (dur * 1.05f)) : .19f * fade;
      float vz = p[i].vz - G * s, vl = sqrtf(p[i].vx * p[i].vx + vz * vz) + .01f; float st_ = p[i].k == 1 ? .012f * vl * S / r : .3f; float ux = p[i].vx / vl, uy = -vz / vl; float R = r * (1 + st_) + 1.5f;
      float lit = .74f + .26f * (y > 0 ? .55f : 1) * (.6f + .4f * (p[i].x < 0 ? 1 : .55f)) + (z > 8 ? .06f : 0);
      for (int yy = (int) floorf(sy - R); yy <= (int) ceilf(sy + R); yy++) { if (yy < 0 || yy >= H) continue; for (int xx = (int) floorf(sx - R); xx <= (int) ceilf(sx + R); xx++) { if (xx < 0 || xx >= W) continue; float dx = xx + .5f - sx, dy = yy + .5f - sy, al = dx * ux + dy * uy, ac = -dx * uy + dy * ux; al /= (1 + st_); float d = sqrtf(al * al + ac * ac) / r; float c = 1 - d; if (c > 0) { c = c > .5f ? 1 : c * 2; float w = c * den; A[yy * W + xx] += w; L[yy * W + xx] += w * lit; } } }
    }
    for (int i = 0; i < W * H; i++) { float d = A[i], a = 1 - expf(-d * 1.25f), l = d > 1e-5f ? L[i] / d : 1; float edge = expf(-d * .8f); float r = (.70f + .30f * edge) * l + .10f * a, g = (.84f + .16f * edge) * l + .09f * a, b = (.93f + .07f * edge) * l + .08f * a; int y = i / W; float wl = y > wy + 6 * S ? fmaxf(0, 1 - (y - wy - 6 * S) / (3 * S)) : 1;
      o[i * 4] = (unsigned char) (255 * fminf(1, r)); o[i * 4 + 1] = (unsigned char) (255 * fminf(1, g)); o[i * 4 + 2] = (unsigned char) (255 * fminf(1, b)); o[i * 4 + 3] = (unsigned char) (255 * fminf(1, a * wl)); }
    fwrite(o, 1, W * H * 4, fo);
  }
  return 0;
}
