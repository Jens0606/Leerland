// The GLSL of the 3D animal renderer: one full-picture fragment shader that sphere-traces a signed-distance
// model (smoothly blended round cones, ellipsoids and spheres), shades it with a key, a fill and a rim light,
// soft shadows and ambient occlusion, and paints the fur / skin / scale / feather surface and the stripes and
// spots on it as a solid texture in the animal's own 3D space (so nothing stretches or has a seam).


import { MAX_PRIMS, PRIM_ROW } from './model';

export const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

export const FRAG = `#version 300 es
precision highp float;
precision highp int;
out vec4 outColor;

#define MAXP ${MAX_PRIMS}
uniform vec2 uSize;      // picture size in pixels
uniform vec4 uView;      // anchor x, anchor y (pixels, y down), pixels per unit, unused
uniform vec3 uR, uU, uC; // camera right, up, towards-camera (world)
uniform vec3 uBmin, uBmax;
uniform int uN;
uniform sampler2D uPrim;   // 4 texels a shape: A, B, C (type, material, blend), bound (centre, radius)
uniform vec4 uMatCol[8];   // rgb, patterned (0/1)
uniform vec4 uMatSurf[8];  // surface kind, bump, gloss, fuzz
uniform vec4 uPat;         // pattern kind, scale, contrast, seed
uniform vec3 uPatCol;
uniform vec3 uEyeCol;
uniform vec4 uLook;        // belly light amount, wet, lightness gain, unused
uniform vec3 uLightDir;    // key light direction (world, towards the light)
uniform float uShadow;     // 1 to cast shadows

float dot2(vec3 v) { return dot(v, v); }

float sdRoundCone(vec3 p, vec3 a, vec3 b, float r1, float r2) {
  vec3 ba = b - a;
  float l2 = dot(ba, ba);
  float rr = r1 - r2;
  float a2 = l2 - rr * rr;
  float il2 = 1.0 / l2;
  vec3 pa = p - a;
  float y = dot(pa, ba);
  float z = y - l2;
  float x2 = dot2(pa * l2 - ba * y);
  float y2 = y * y * l2;
  float z2 = z * z * l2;
  float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2;
  if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1;
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}

// an ellipsoid whose long axis runs from a to b, with half widths (side) wr and (up) hr
float sdEllipsoid(vec3 p, vec3 a, vec3 b, float wr, float hr) {
  vec3 c = (a + b) * 0.5;
  vec3 ax = b - a;
  float hl = length(ax) * 0.5;
  vec3 u = ax / (hl * 2.0);
  vec3 s = cross(u, vec3(0.0, 1.0, 0.0));
  float sl = length(s);
  s = sl < 0.001 ? vec3(0.0, 0.0, 1.0) : s / sl;
  vec3 v = cross(s, u);
  vec3 q = p - c;
  vec3 l = vec3(dot(q, u), dot(q, v), dot(q, s));
  vec3 r = vec3(hl, hr, wr);
  float k0 = length(l / r);
  float k1 = length(l / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.0001);
}

vec4 PA(int i) { return texelFetch(uPrim, ivec2((i & ${PRIM_ROW - 1}) * 4, i >> ${Math.log2(PRIM_ROW)}), 0); }
vec4 PB(int i) { return texelFetch(uPrim, ivec2((i & ${PRIM_ROW - 1}) * 4 + 1, i >> ${Math.log2(PRIM_ROW)}), 0); }
vec4 PC(int i) { return texelFetch(uPrim, ivec2((i & ${PRIM_ROW - 1}) * 4 + 2, i >> ${Math.log2(PRIM_ROW)}), 0); }
vec4 PD(int i) { return texelFetch(uPrim, ivec2((i & ${PRIM_ROW - 1}) * 4 + 3, i >> ${Math.log2(PRIM_ROW)}), 0); }

float primDist(int i, vec3 p) {
  vec4 A = PA(i);
  vec4 B = PB(i);
  float t = PC(i).x;
  if (t < 0.5) return sdRoundCone(p, A.xyz, B.xyz, A.w, B.w);
  if (t < 1.5) return sdEllipsoid(p, A.xyz, B.xyz, A.w, B.w);
  return length(p - A.xyz) - A.w;
}

float smin(float a, float b, float k) {
  if (k <= 0.001) return min(a, b);
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

float map(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < MAXP; i++) {
    if (i >= uN) break;
    vec4 D = PD(i);
    float k = PC(i).z;
    float bd = length(p - D.xyz) - D.w;
    if (bd > d + k) continue;
    d = smin(d, primDist(i, p), k);
  }
  return d;
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) + k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e));
}

// ---- noise ----
float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
vec3 hash3(vec3 p) {
  vec3 q = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
  return fract(sin(q) * 43758.5453123);
}
float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  return vnoise(p) * 0.55 + vnoise(p * 2.03 + 7.1) * 0.3 + vnoise(p * 4.1 + 3.3) * 0.15;
}
// cellular: x = distance to the nearest point, y = to the second nearest
vec2 voronoi(vec3 p) {
  vec3 ip = floor(p);
  vec3 fp = fract(p);
  float d1 = 8.0, d2 = 8.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 o = hash3(ip + g + uPat.w);
    float d = length(g + o * 0.85 + 0.075 - fp);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  return vec2(d1, d2);
}

// the amount of the pattern colour at a point of the animal (0..1)
float pattern(vec3 q) {
  float kind = uPat.x;
  float sc = uPat.y;
  float ctr = uPat.z;
  if (kind < 0.5) return 0.0;
  vec3 p = q * sc;
  if (kind < 1.5) {
    // stripes down the flanks: bands along the body, bent by a slow noise, thick and thin
    float w = fbm(p * vec3(0.5, 0.9, 0.5) + 3.0);
    float v = p.x + (w - 0.5) * 2.4 + p.y * 0.18;
    float th = 0.5 + (fbm(p * 0.7 + 11.0) - 0.5) * 0.7 * (1.0 - ctr * 0.4);
    float f = abs(fract(v) - 0.5) * 2.0;
    return 1.0 - smoothstep(th - 0.1, th + 0.1, f);
  }
  if (kind < 2.5) {
    vec2 v = voronoi(p);
    float r = 0.3 + (fbm(p * 1.5) - 0.5) * 0.25;
    return 1.0 - smoothstep(r - 0.07, r + 0.07, v.x);
  }
  if (kind < 3.5) {
    vec2 v = voronoi(p);
    float r = 0.33 + (fbm(p * 1.3) - 0.5) * 0.2;
    float ring = 1.0 - smoothstep(0.07, 0.13, abs(v.x - r));
    return max(ring, (1.0 - smoothstep(0.05, 0.1, v.x)) * 0.6);
  }
  if (kind < 4.5) {
    // giraffe: dark patches with pale lines between them
    vec2 v = voronoi(p + fbm(p * 0.8) * 0.4);
    return smoothstep(0.03, 0.16, v.y - v.x);
  }
  if (kind < 5.5) {
    // big irregular patches (cow, appaloosa)
    float n = fbm(p * 0.35 + 5.0);
    return smoothstep(0.5 - 0.02, 0.5 + 0.02, n);
  }
  if (kind < 6.5) {
    // fine speckles
    vec2 v = voronoi(p * 2.2);
    return (1.0 - smoothstep(0.1, 0.2, v.x)) * 0.9;
  }
  if (kind < 7.5) {
    // rings along the body (tails of lemurs, rings of a snake)
    float f = abs(fract(p.x * 0.5 + fbm(p * 0.4) * 0.12) - 0.5) * 2.0;
    return 1.0 - smoothstep(0.5, 0.6, f);
  }
  if (kind < 8.5) {
    // diamonds (pythons): a skew grid of dark blotches
    vec2 g = vec2(p.x * 0.7 + p.z * 0.35, p.z * 0.9 + p.y * 0.4);
    vec2 c = abs(fract(g) - 0.5);
    float d = c.x + c.y;
    float warp = (fbm(p * 0.6) - 0.5) * 0.25;
    return 1.0 - smoothstep(0.3 + warp, 0.42 + warp, d);
  }
  if (kind < 9.5) {
    // fine barring across the body (owls, hawks, perch)
    float f = abs(fract(p.x * 1.6 + fbm(p * 0.9) * 0.5) - 0.5) * 2.0;
    return (1.0 - smoothstep(0.35, 0.6, f)) * (0.6 + 0.4 * ctr);
  }
  if (kind > 10.5 && kind < 11.5) return 1.0 - smoothstep(ctr * 0.8, ctr, abs(q.x - sc));
  if (kind > 11.5 && kind < 12.5) return 1.0 - smoothstep(ctr * 0.8, ctr, abs(q.y - sc));
  if (kind > 12.5) {
    // 13: three pale bands round a small fish (the clownfish); sc is the body length, the bands sit at fixed shares of it
    float x = q.x / sc;
    float b1 = 1.0 - smoothstep(0.052, 0.062, abs(x - 0.26));
    float b2 = 1.0 - smoothstep(0.062, 0.072, abs(x + 0.035));
    float b3 = 1.0 - smoothstep(0.04, 0.05, abs(x + 0.335));
    return max(b1, max(b2, b3));
  }
  // 10: dorsal saddle (a dark cap along the back that fades down the flanks)
  return smoothstep(0.1, 0.55, q.y * sc * 0.28 + (fbm(p * 0.5) - 0.5) * 0.5);
}


// the thin dark line along the edge of a pale band (kind 13)
float patEdge(vec3 q) {
  if (uPat.x < 12.5) return 0.0;
  float x = q.x / uPat.y;
  float e1 = 1.0 - smoothstep(0.0, 0.014, abs(abs(x - 0.26) - 0.058));
  float e2 = 1.0 - smoothstep(0.0, 0.014, abs(abs(x + 0.035) - 0.068));
  float e3 = 1.0 - smoothstep(0.0, 0.012, abs(abs(x + 0.335) - 0.046));
  return max(e1, max(e2, e3));
}

// height of thick skin: long creases that wander (and fine cells between them)
float skinH(vec3 p) {
  float w = fbm(p * 0.07 + 2.0);
  float lines = abs(sin((p.y * 0.42 + p.x * 0.12 + w * 9.0) * 3.14159));
  float crease = 1.0 - pow(lines, 0.28);           // 1 in the groove
  float w2 = fbm(p * 0.13 + 9.0);
  float lines2 = abs(sin((p.x * 0.35 - p.y * 0.2 + w2 * 7.0) * 3.14159));
  float crease2 = 1.0 - pow(lines2, 0.3);
  float cell = vnoise(p * 1.1) * 0.5 + vnoise(p * 2.3) * 0.25;
  return -crease * 0.9 - crease2 * 0.45 + cell * 0.35;
}

// bump (a gradient-ish offset of the normal) for the surface kinds
vec3 bumpOf(vec3 p, int kind, float amt) {
  vec3 g = vec3(0.0);
  if (kind == 1) {
    // fur: only a soft, long-wave ripple (the strands are in the albedo and the specular)
    vec3 q = p * vec3(0.5, 0.9, 0.9);
    float e = 0.4;
    float n0 = vnoise(q);
    g = vec3(vnoise(q + vec3(e, 0, 0)) - n0, vnoise(q + vec3(0, e, 0)) - n0, vnoise(q + vec3(0, 0, e)) - n0) / e * 0.6;
  } else if (kind == 2) {
    // thick skin: creases and a fine pebbled grain, as a height field and its gradient
    float e = 0.35;
    float h0 = skinH(p);
    g = vec3(skinH(p + vec3(e, 0, 0)) - h0, skinH(p + vec3(0, e, 0)) - h0, skinH(p + vec3(0, 0, e)) - h0) / e * 1.4;
  } else if (kind == 3) {
    // scales: a cell pattern
    vec3 q = p * 0.7;
    float e = 0.1;
    vec2 v0 = voronoi(q);
    vec2 vx = voronoi(q + vec3(e, 0, 0));
    vec2 vy = voronoi(q + vec3(0, e, 0));
    vec2 vz = voronoi(q + vec3(0, 0, e));
    g = -vec3(vx.x - v0.x, vy.x - v0.x, vz.x - v0.x) / e * 0.9;
  } else if (kind == 4) {
    // feathers: soft overlapping barbs that run down the body (long and fine), no hard scallops
    vec3 q = p * vec3(1.1, 0.55, 1.1);
    float e = 0.3;
    float n0 = vnoise(q);
    g = vec3(vnoise(q + vec3(e, 0, 0)) - n0, vnoise(q + vec3(0, e, 0)) - n0, vnoise(q + vec3(0, 0, e)) - n0) / e * 0.8;
  } else if (kind == 5) {
    g = 0.3 * vec3(vnoise(p * 0.8) - 0.5, vnoise(p * 0.8 + 5.0) - 0.5, vnoise(p * 0.8 + 9.0) - 0.5);
  }
  return g * amt;
}

vec3 toLinear(vec3 c) { return c * c; }

void main() {
  vec2 px = gl_FragCoord.xy;
  float X = (px.x - uView.x) / uView.z;
  float Y = ((uSize.y - px.y) - uView.y) / uView.z;   // picture y, down
  float pixW = 1.0 / uView.z;
  vec3 rd = -uC;
  vec3 ro = uR * X - uU * Y + uC * 400.0;
  // clip against the model's box
  vec3 inv = 1.0 / rd;
  vec3 t0 = (uBmin - ro) * inv;
  vec3 t1 = (uBmax - ro) * inv;
  vec3 tmin = min(t0, t1);
  vec3 tmax = max(t0, t1);
  float tn = max(max(tmin.x, tmin.y), tmin.z);
  float tf = min(min(tmax.x, tmax.y), tmax.z);
  if (tf < tn) { outColor = vec4(0.0); return; }
  float t = tn;
  float minD = 1e5;
  float tAt = t;
  bool hit = false;
  float eps = pixW * 0.2;
  for (int i = 0; i < 90; i++) {
    float d = map(ro + rd * t);
    if (d < minD) { minD = d; tAt = t; }
    if (d < eps) { hit = true; break; }
    t += max(d * 0.9, eps);
    if (t > tf) break;
  }
  float cover = 1.0;
  if (!hit) {
    // fur and feathers fuzz out past the silhouette: strands stick out a little, more or less at random
    float fz = 0.0;
    if (minD < 1.2) {
      vec3 pm = ro + rd * tAt;
      float bn = 1e5;
      for (int i = 0; i < MAXP; i++) {
        if (i >= uN) break;
        vec4 D = PD(i);
        if (length(pm - D.xyz) - D.w > bn + 1.0) continue;
        float d = primDist(i, pm);
        if (d < bn) { bn = d; fz = uMatSurf[int(PC(i).y + 0.5)].w * (uMatSurf[int(PC(i).y + 0.5)].x > 0.5 && uMatSurf[int(PC(i).y + 0.5)].x < 1.5 ? 1.0 : 0.0); }
      }
      float nz = vnoise(pm * 7.0) * 0.6 + vnoise(pm * 17.0) * 0.4;
      fz *= (0.15 + 0.55 * nz) * 0.6;
    }
    cover = 1.0 - smoothstep(eps + fz, eps + fz + pixW * 1.1, minD);
    if (fz > 0.0) cover *= 0.55 + 0.45 * (1.0 - smoothstep(0.0, fz + 0.2, minD));
    if (cover <= 0.001) { outColor = vec4(0.0); return; }
    t = tAt;
  }
  vec3 p = ro + rd * t;
  vec3 n = calcNormal(p, pixW * 0.6);

  // which materials are near: the nearest two (by distance to their own surface)
  float b0 = 1e5, b1 = 1e5;
  int m0 = 0, m1 = 0;
  vec3 gaze = vec3(1.0, 0.0, 0.0);
  vec3 ecen = p;
  float ek = 1.0;
  for (int i = 0; i < MAXP; i++) {
    if (i >= uN) break;
    vec4 D = PD(i);
    if (length(p - D.xyz) - D.w > b1 + 1.0) continue;
    float d = abs(primDist(i, p));
    int m = int(PC(i).y + 0.5);
    if (m == 4) continue;
    if (d < b0) {
      if (m != m0) { b1 = b0; m1 = m0; }
      b0 = d; m0 = m;
    } else if (m != m0 && d < b1) { b1 = d; m1 = m; }
  }
  vec3 col0 = uMatCol[m0].rgb;
  vec3 col1 = uMatCol[m1].rgb;
  float wmix = 1.0 - smoothstep(0.0, 2.2, b1 - b0) * 1.0;
  wmix = 0.5 * (1.0 - smoothstep(0.0, 1.6, b1 - b0));
  vec4 surf0 = uMatSurf[m0];
  vec4 surf1 = uMatSurf[m1];

  // pattern and counter-shading on the patterned materials
  float pat0 = uMatCol[m0].a > 0.5 ? pattern(p) : 0.0;
  float pat1 = uMatCol[m1].a > 0.5 ? pattern(p) : 0.0;
  float under = clamp(-n.y * 0.9 + 0.1, 0.0, 1.0) * uLook.x;
  vec3 belly = mix(col0, vec3(0.97, 0.94, 0.86), 0.65);
  vec3 a0 = mix(col0, belly, uMatCol[m0].a > 0.5 ? under * smoothstep(0.0, 1.0, 1.0 - pat0 * 0.7) : 0.0);
  a0 = mix(a0, uPatCol, pat0 * ctrl(uPat.z));
  if (uMatCol[m0].a > 0.5) a0 *= 1.0 - 0.9 * patEdge(p);
  vec3 belly1 = mix(col1, vec3(0.97, 0.94, 0.86), 0.65);
  vec3 a1 = mix(col1, belly1, uMatCol[m1].a > 0.5 ? under : 0.0);
  a1 = mix(a1, uPatCol, pat1 * ctrl(uPat.z));
  vec3 albedo = mix(a0, a1, wmix);
  // a little tonal variation so that flat colours do not look like plastic
  albedo = mix(albedo, vec3(0.22), 0.03);
  float tone = fbm(p * 0.35 + 2.0);
  albedo *= 0.93 + 0.14 * tone;
  // dust on the feet and lower legs, and soft blotches of colour
  albedo = mix(albedo, vec3(0.34, 0.25, 0.17), smoothstep(6.0, 0.0, p.y) * 0.3 * (0.5 + tone));
  albedo *= 0.93 + 0.14 * fbm(p * 0.11 + 5.0);
  float kind0 = surf0.x;
  if (kind0 > 0.5 && kind0 < 1.5) {
    // fur strands: fine streaks that run along the hair, in clumps, and a darker/lighter tip tone
    float s1 = vnoise(p * vec3(0.9, 3.4, 3.4));
    float s2 = vnoise(p * vec3(0.35, 1.5, 1.5) + 4.0);
    albedo *= mix(0.9 + 0.2 * s1 * (0.6 + 0.8 * s2), 0.97 + 0.06 * s1, smoothstep(0.6, 0.9, dot(albedo, vec3(0.3, 0.59, 0.11))));
    // the undercoat: darker and warmer where the hairs are dense and deep (shadowed roots between the strands)
    float root = smoothstep(0.25, 0.8, vnoise(p * vec3(1.1, 5.0, 5.0) + 7.0));
    float la = dot(albedo, vec3(0.3, 0.59, 0.11));
    vec3 undc = mix(vec3(0.8, 0.72, 0.66), vec3(0.94, 0.92, 0.9), smoothstep(0.55, 0.9, la));
    albedo = mix(albedo * undc, albedo * 1.04, root);
  } else if (kind0 > 3.5 && kind0 < 4.5) {
    // feathers: fine barbs running down and back, and a slightly darker edge to each feather
    float f1 = vnoise(p * vec3(1.6, 0.6, 1.6));
    float f2 = vnoise(p * vec3(4.0, 1.4, 4.0) + 3.0);
    albedo *= 0.88 + 0.16 * f1 + 0.1 * (f2 - 0.5);
  } else if (kind0 > 1.5 && kind0 < 2.5) {
    // thick skin: dirt and dust gather in the creases, a rosy tint where the skin is thin
    float h = skinH(p);
    albedo *= 1.0 + h * 0.12;
    albedo = mix(albedo, albedo * vec3(1.12, 0.98, 0.9), smoothstep(14.0, 2.0, p.y) * 0.6);
  }
  float kind = mix(surf0.x, surf1.x, wmix);
  int sk = int(surf0.x + 0.5);
  float bumpA = mix(surf0.y, surf1.y, wmix);
  float gloss = mix(surf0.z, surf1.z, wmix);
  float fuzz = mix(surf0.w, surf1.w, wmix);

  // eyes are painted on the surface where it passes in front of an eye sphere (the sphere itself may sit under the skin)
  bool isEye = false;
  float eRho = 2.0;
  float eLid = 0.0;
  vec3 eTan = vec3(0.0);
  for (int i = 0; i < MAXP; i++) {
    if (i >= uN) break;
    if (int(PC(i).y + 0.5) != 4) continue;
    vec4 A = PA(i);
    vec3 g = normalize(PB(i).xyz);
    vec3 dl = p - A.xyz;
    float fw = dot(dl, g);
    float rho = length(dl - g * fw) / A.w;
    if (rho < 1.0 && fw > -A.w * 0.3 && rho < eRho) { isEye = true; eRho = rho; gaze = g; ecen = A.xyz; ek = A.w; eLid = dl.y / A.w; eTan = (dl - g * fw) / A.w; }
  }
  if (isEye) {
    float ang = asin(clamp(eRho, 0.0, 1.0));
    vec3 iris = uEyeCol;
    float st = uMatSurf[4].w;   // 0: white and iris (cartoon), 0.5: animal (iris fills the eye), 1: dark bead
    float pupilR = 0.34 + 0.12 * (1.0 - st);
    float irisR = st < 0.25 ? 0.78 : (st < 0.75 ? 1.6 : 0.0);
    vec3 c = mix(vec3(0.95, 0.93, 0.88), iris, 1.0 - smoothstep(irisR, irisR + 0.06, ang));
    // a darker ring at the rim of the iris and a bright centre
    c *= 0.55 + 0.6 * smoothstep(0.1, 0.9, ang) * 0.5 + 0.45 * (1.0 - smoothstep(0.0, 0.6, ang));
    vec3 pup = vec3(0.03, 0.025, 0.03);
    c = mix(c, pup, 1.0 - smoothstep(pupilR, pupilR + 0.06, ang));
    albedo = irisR > 0.0 ? c : pup;
    // the upper lid comes down over the eye (skin colour with a dark lash line), and the rim of the eye is outlined
    float lidEdge = 0.35 + 0.15 * (1.0 - st);
    float cover = smoothstep(lidEdge, lidEdge + 0.05, eLid);
    albedo = mix(albedo, col1 * 0.75, cover);
    albedo *= 1.0 - 0.85 * smoothstep(lidEdge - 0.14, lidEdge - 0.02, eLid) * (1.0 - smoothstep(lidEdge - 0.02, lidEdge + 0.05, eLid));
    albedo *= 1.0 - 0.92 * smoothstep(0.74, 0.97, eRho);
    bumpA = 0.0;
    gloss = 1.0;
    fuzz = 0.0;
    kind = 0.0;
    sk = 0;
  }

  vec3 nb = n;
  if (bumpA > 0.0 && !isEye) {
    vec3 g = bumpOf(p, sk, 1.0);
    nb = normalize(n + (g - n * dot(g, n)) * bumpA);
  }

  // light
  vec3 L = normalize(uLightDir);
  vec3 V = uC;
  float ndl = dot(nb, L);
  float wrap = 0.42 + 0.35 * fuzz;
  float diff = clamp((ndl + wrap) / (1.0 + wrap), 0.0, 1.0);
  diff *= diff * (3.0 - 2.0 * diff) * 0.5 + 0.5 * diff;
  float sh = 1.0;
  if (uShadow > 0.5 && ndl > -0.2) {
    float res = 1.0;
    float tt = 1.2;
    for (int i = 0; i < 22; i++) {
      float h = map(p + n * 0.6 + L * tt);
      res = min(res, 5.0 * h / tt);
      tt += clamp(h, 0.6, 5.0);
      if (res < 0.02 || tt > 90.0) break;
    }
    sh = clamp(res, 0.0, 1.0);
    sh = sh * sh * (3.0 - 2.0 * sh);
  }
  // ambient occlusion
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float h = 0.6 + 2.6 * float(i);
    vec3 ph = p + n * h;
    float d = min(map(ph), ph.y * 0.9 + 0.8);
    occ += (h - d) * sca;
    sca *= 0.72;
  }
  float ao = clamp(1.0 - 0.16 * occ, 0.0, 1.0);
  ao = ao * ao;
  // the ground nearby darkens the low parts a little
  float gro = mix(0.72, 1.0, smoothstep(-0.5, 7.0, p.y));
  float amb = (ao * 0.75 + 0.25) * mix(1.0, gro, 0.9);

  vec3 sky = vec3(0.50, 0.62, 0.92);
  vec3 grd = vec3(0.46, 0.40, 0.24);
  vec3 hemi = mix(grd, sky, nb.y * 0.5 + 0.5);
  vec3 keyC = vec3(1.0, 0.8, 0.55) * 1.3;
  vec3 fillD = normalize(uR * 0.7 + uC * 0.5 + uU * 0.1);
  vec3 fillC = vec3(0.55, 0.65, 0.95) * 0.30;
  vec3 rimD = normalize(L * 0.6 - uC * 0.9 + uU * 0.3);

  vec3 alb = toLinear(albedo);
  vec3 col = alb * hemi * 1.0 * amb;
  col += alb * keyC * diff * sh * (0.85 + 0.15 * amb);
  col += alb * fillC * clamp(dot(nb, fillD) * 0.5 + 0.5, 0.0, 1.0) * amb;
  // soft bounce from the sunlit grass below
  float bounce = clamp(-nb.y * 0.7 + 0.3, 0.0, 1.0) * (1.0 - smoothstep(0.0, 26.0, p.y));
  col += alb * vec3(0.55, 0.62, 0.28) * bounce * 0.35 * (0.5 + 0.5 * ao);
  // thin parts (ears, ear tips, trunk tip, wings) let the light through and glow warm
  float inside = -map(p - n * 1.6);
  float thin = 1.0 - clamp(inside / 1.6, 0.0, 1.0);
  float back = clamp(-dot(n, L) * 0.5 + 0.5, 0.0, 1.0);
  col += alb * vec3(1.0, 0.5, 0.35) * thin * back * 0.55 * (0.5 + fuzz);
  // warm light bleeding round the terminator (a hint of scattering under the skin or fur)
  float term = smoothstep(-0.35, 0.05, ndl) * (1.0 - smoothstep(0.05, 0.55, ndl));
  col += alb * vec3(1.0, 0.45, 0.25) * term * 0.16 * (0.4 + fuzz) * amb;
  // rim (fresnel): a bright soft edge, fuzzier on furry things
  float ndv = clamp(dot(nb, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 2.2);
  float rimLight = clamp(dot(nb, rimD) * 0.5 + 0.5, 0.0, 1.0);
  col += (alb * 0.8 + 0.1) * fres * pow(rimLight, 2.0) * (0.7 + 1.6 * fuzz) * (0.5 + 0.5 * amb) * mix(vec3(1.0, 0.86, 0.62), alb * 2.4 + 0.25, 0.4) * 1.9;
  // specular: broad on fur, tight on wet or hard skin
  vec3 H = normalize(L + V);
  float ndh = clamp(dot(nb, H), 0.0, 1.0);
  float spec = pow(ndh, mix(12.0, 90.0, gloss)) * mix(0.10, 0.65, gloss);
  col += keyC * spec * sh * smoothstep(-0.05, 0.25, ndl);
  if (!isEye) {
    // glossy soft toy: a broad, gentle sheen on every surface, and a small crisp glint where it is smooth
    float sheen = pow(clamp(dot(nb, normalize(L + V * 1.3)), 0.0, 1.0), 9.0);
    col += keyC * sheen * (0.045 + 0.08 * gloss) * sh * smoothstep(-0.05, 0.3, ndl);
    col += vec3(1.0, 0.97, 0.9) * pow(ndh, 140.0) * gloss * gloss * 0.7 * sh;
    // shadows are coloured, never grey: a rich warm-violet bounce that follows the animal's own colour
    float shd = 1.0 - clamp(diff * sh, 0.0, 1.0);
    col += alb * (alb * 1.6 + vec3(0.05, 0.02, 0.08)) * vec3(0.9, 0.5, 0.75) * shd * 0.3 * (0.4 + 0.6 * amb);
  }
  if ((sk == 1 || sk == 4) && !isEye) {
    // hair: anisotropic highlight along the strands (Kajiya-Kay), a tight white one and a broad coloured one
    vec3 T0 = sk == 4 ? normalize(vec3(-0.4, -1.0, 0.0)) : normalize(vec3(-1.0, -0.5, 0.0));
    vec3 T = normalize(T0 - n * dot(T0, n));
    float tl = dot(T, H);
    float sinT = sqrt(max(1.0 - tl * tl, 0.0));
    float sn = vnoise(p * vec3(0.6, 2.2, 2.2));
    float kk = pow(sinT, 28.0) * 0.28 + pow(sinT, 6.0) * 0.12 * (0.6 + sn);
    float al = dot(alb, vec3(0.3, 0.59, 0.11));
    col += keyC * mix(vec3(1.0), alb * 1.6, 0.55) * kk * (0.15 + 2.2 * al) * sh * smoothstep(-0.1, 0.4, ndl) * fuzz;
  }
  if (isEye) {
    // the wet catch-light: a small bright spot on the side of the key light, and a faint one from the fill
    vec3 Lt = L - gaze * dot(L, gaze);
    vec3 Lq = length(Lt) > 0.01 ? normalize(Lt) : vec3(0.0, 1.0, 0.0);
    col += vec3(1.0) * (1.0 - smoothstep(0.17, 0.27, length(eTan - Lq * 0.4))) * 2.2 * (1.0 - smoothstep(0.6, 0.92, eRho));
    col += vec3(1.0) * (1.0 - smoothstep(0.05, 0.1, length(eTan + Lq * 0.42 - vec3(0.0, 0.08, 0.0)))) * 0.9;
    col += vec3(0.8, 0.9, 1.0) * smoothstep(0.55, 0.95, eRho) * (1.0 - smoothstep(0.95, 1.0, eRho)) * 0.18;
  }
  col *= uLook.z;
  // tonemap (soft shoulder) and gamma
  col = col / (1.0 + col * 0.18);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.0));
  // a little extra saturation: the game is bright
  float lum = dot(col, vec3(0.3, 0.59, 0.11));
  col = mix(vec3(lum), col, 1.28);
  // a gentle S-curve for contrast and a warm cast in the lights, like a low late sun
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.4);
  col *= mix(vec3(1.0), vec3(1.04, 1.0, 0.94), lum);
  outColor = vec4(col * cover, cover);
}
`.replace(/ctrl\(([^)]*)\)/g, 'clamp($1, 0.0, 1.0)');
