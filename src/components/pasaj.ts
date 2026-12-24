import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import data from "@/lib/pasaj.json";

// Blender'da kurulan pasaj (.impeccable/site/sahne.py), ışığı pisir.py ile haritalara işlenmiş hali.
// Koordinat: x sağ, y yukarı, pasaj -z yönünde uzanır. Vitrin no: bölme*4 + kat*2 + yan (0 sol, 1 sağ).
export type Item = { slug: string; name: string; cover: string };
type Opts = { base: string; items: Item[]; still: boolean; slug: string | null; onOpen(slug: string): void; onHover(i: number, x: number, y: number): void; onPlace(p: "dis" | "ic" | "son"): void; onReady(): void };
export type Passage = ReturnType<typeof create>;

const { L, W, END, CY, olcek } = data;
const BAYS = 9, COUNT = 36, ZS = 15.5, ZE = -(CY - 9.6), RING = new T.Vector3(0, 5.35, -(CY + 5));
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, x: number) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const ease = (dt: number, k: number) => 1 - Math.exp(-dt * k);
const v3 = (a: readonly number[]) => new T.Vector3(a[0], a[1], a[2]);
const sideOf = (i: number) => (i % 2 ? 1 : -1), isUp = (i: number) => i % 4 > 1, zOf = (i: number) => -((i >> 2) + 0.5) * L;

// sahne.py ile aynı renk yolculuğu
const HUE = Array.from({ length: COUNT }, (_, i) => {
  const b = i >> 2, up = isUp(i) ? 1 : 0;
  return data.renk[clamp(b + (b % 2 ? up : -up) * (i % 2 ? 0 : 1), 0, 8)];
});
const PAINT = HUE.map(c => { const l = 0.3 * c[0] + 0.6 * c[1] + 0.1 * c[2]; return v3(c.map(x => 0.02 + 0.27 * (0.62 * x + 0.38 * l))); });
const LAMP = HUE.map(c => v3([1, 0.8, 0.6].map((w, k) => 0.8 * w + 0.2 * c[k])));

const COMMON = `
uniform vec3 paint[36], lamp[36]; uniform float level[36]; uniform float strip, halo, sign_, time;
uniform sampler2D tTas, tSiva, tAhsap, tMozaik;
const float L=${L.toFixed(3)}, W=${W.toFixed(3)}, END=${END.toFixed(3)}; const vec3 STRIP=vec3(1.,.93,.85);
int cell(int b,int s,int u){return clamp(b,0,8)*4+u*2+s;}
vec3 lit(int b,int s,int u){int i=cell(b,s,u);return lamp[i]*level[i];}
vec3 litAt(float z,int s,int u,float w){float b=-z/L-.5,i=floor(b);return mix(lit(int(i),s,u),lit(int(i)+1,s,u),smoothstep(.5-w,.5+w,b-i));}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float grain(sampler2D t,vec3 p,vec3 n,float s){vec3 w=pow(abs(n),vec3(6.));w/=w.x+w.y+w.z;return dot(vec3(lum(texture2D(t,p.zy*s).rgb),lum(texture2D(t,p.xz*s).rgb),lum(texture2D(t,p.xy*s).rgb)),w);}
float dye(float g){return mix(.62,1.3,(g-.12)/.2);}
float box(vec2 p,vec2 h,float r){vec2 q=abs(p)-h+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
// Pasajın çözümlü yansıması: cam, metal ve nesneler ek çizim yapmadan mekânı yansıtır. r: bulanıklık
vec3 env(vec3 p,vec3 d,float r){
  p.x=clamp(p.x,-W+.04,W-.04);float tw=((d.x>0.?W:-W)-p.x)/(abs(d.x)<1e-4?1e-4:d.x),tc=d.y>0.?(7.45-p.y)/d.y:-p.y/min(d.y,-1e-4),te=d.z<0.?(-END-7.-p.z)/d.z:1e5;
  tw=tw<0.?1e5:tw;float t=min(min(tw,tc),te);vec3 q=p+d*t;
  if(q.z>.0)return mix(vec3(.011,.012,.015),vec3(.026,.029,.036),smoothstep(-.2,.6,d.y));
  if(t==te)return vec3(.10,.085,.07)+vec3(1.,.84,.66)*halo*6.*smoothstep(.12+r,.0,abs(length(q.xy-vec2(0.,5.35))-4.9));
  if(t==tw){int s=d.x>0.?1:0,u=q.y>3.7?1:0;float b=floor(-q.z/L);vec2 h=u==1?vec2(1.72,1.0):vec2(1.78,1.5);vec2 c=vec2(q.z+(b+.5)*L,q.y-(u==1?4.95:1.86));
    float e=.02+r*t*.45;float m=smoothstep(e,-e,box(c,h,.75));int i=cell(int(b),s,u);vec3 k=lamp[i]*level[i];
    vec3 in_=paint[i]*k*(1.9+.5*c.y/h.y)+k*5.*smoothstep(.05+r*t*.3,.0,abs(c.y-h.y+.12))*smoothstep(1.3+e,1.1-e,abs(c.x))*(.05/(.05+r*t*.3));
    return mix(vec3(.105,.102,.098)*(.35+strip*.65),in_,m);}
  if(d.y>0.){float e=.02+r*t*.5;return vec3(.028,.018,.011)*strip+STRIP*strip*14.*smoothstep(.07+e,.07-min(e,.069),abs(q.x))*(.07/(.07+e*.6));}
  return vec3(.075,.07,.066)*(.3+.7*strip);
}
float fresnel(float c,float f0){return f0+(1.-f0)*pow(1.-clamp(c,0.,1.),5.);}
`;
const VERT = `varying vec2 vU;varying vec3 vP,vN;void main(){vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
p=modelMatrix*p;vU=uv;vP=p.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*p;}`;
const VARY = "varying vec2 vU;varying vec3 vP,vN;";
const TONE = `
vec3 agx(vec3 c){
  const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956),I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
  const mat3 O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405),B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
  c=I*(A*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;
  c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
  c=pow(max(c,0.),vec3(1.26));c=mix(vec3(lum(c)),c,1.1);
  c=O*c;c=pow(max(c,0.),vec3(2.2));c=clamp(B*c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}`;

function create(canvas: HTMLCanvasElement, o: Opts) {
  const url = (f: string) => `${o.base}/pasaj/${f}`;
  const touch = matchMedia("(pointer: coarse)").matches;
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  R.toneMapping = T.NoToneMapping;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, 0.05, 90);
  S.background = new T.Color(0.004, 0.005, 0.009);
  const trash: { dispose(): void }[] = [];
  const keep = <A extends { dispose(): void }>(x: A) => { trash.push(x); return x; };
  let dead = false;

  const tl = new T.TextureLoader();
  const tex = async (f: string, srgb: boolean, wrap = false) => {
    const t = keep(await tl.loadAsync(url(f)));
    t.flipY = false; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = 8;
    if (wrap) t.wrapS = t.wrapT = T.MirroredRepeatWrapping;
    return t;
  };
  const draco = keep(new DRACOLoader().setDecoderPath(url("draco/")).setDecoderConfig({ type: "wasm" }));
  const gltf = new GLTFLoader().setDRACOLoader(draco);

  const U: Record<string, T.IUniform> = {
    paint: { value: PAINT }, lamp: { value: LAMP }, level: { value: new Array(COUNT).fill(0) },
    strip: { value: 0 }, halo: { value: 0 }, sign_: { value: 0 }, time: { value: 0 },
    tTas: { value: null }, tSiva: { value: null }, tAhsap: { value: null }, tMozaik: { value: null },
  };
  const mat = (body: string, uniforms: Record<string, T.IUniform> = {}, extra: T.ShaderMaterialParameters = {}) =>
    keep(new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...U, ...uniforms }, vertexShader: VERT, fragmentShader: COMMON + VARY + body, ...extra }));
  const baked = (map: T.Texture, k: number[], body: string, extra = "") =>
    mat(`uniform sampler2D li;uniform vec3 k;${extra}void main(){vec3 l=texture2D(li,vU).rgb;l=l*l*k;vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;int s=vP.x<0.?0:1;vec3 c;${body}gl_FragColor=vec4(c,1.);}`, { li: { value: map }, k: { value: v3(k) } });

  // ---- nesneler: kendi vitrininde ve sondaki halkada aynı model
  type Lights = { lp: T.Vector3[]; lc: T.Vector3[]; amb: T.Vector3; cell: number };
  type Prop = { i: number; ring: boolean; home: T.Vector3; scale: number; yaw: number; node: T.Group; mats: T.ShaderMaterial[]; h: number; lights: Lights };
  const props: Prop[] = [];
  const OBJ = `uniform sampler2D map,nmap,orm;uniform vec3 lp[3],lc[3],amb;uniform float cellI,glow,cover;
float ggx(float nh,float r){float a=r*r;a*=a;float d=nh*nh*(a-1.)+1.;return a/(3.1416*d*d);}
void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 a=texture2D(map,vU).rgb;
if(cover>.5){float e=smoothstep(0.,.004,min(min(vU.x,1.-vU.x),min(vU.y,1.-vU.y)));gl_FragColor=vec4(a*.62*glow*e,1.);return;}
vec3 m=texture2D(orm,vU).rgb;float r=clamp(m.g,.12,1.),me=m.b;
vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 T_=dx*uy.y-dy*ux.y,B_=dy*ux.x-dx*uy.x;float iv=inversesqrt(max(max(dot(T_,T_),dot(B_,B_)),1e-12));vec3 nt=texture2D(nmap,vU).xyz*2.-1.;float sg=sign(ux.x*uy.y-ux.y*uy.x);N=normalize(T_*iv*nt.x*sg-B_*iv*nt.y*sg+N*max(nt.z,.2));
vec3 f0=mix(vec3(.04),a,me),df=a*(1.-me);float nv=max(dot(N,V),.04);vec3 c=vec3(0.);
for(int j=0;j<3;j++){vec3 q=lp[j]-vP;float d2=dot(q,q);vec3 D=q/sqrt(d2);float w=clamp((dot(N,D)+.12)/1.12,0.,1.),nl=max(dot(N,D),0.);vec3 H=normalize(D+V);vec3 e=lc[j]/max(d2,.06);
c+=df*e*w;c+=(f0+(1.-f0)*pow(1.-max(dot(H,V),0.),5.))*min(ggx(max(dot(N,H),0.),max(r,.22)),14.)*e*nl*.8;}
vec3 E=amb*(.75+.35*N.y);c+=df*E;vec3 rd=reflect(-V,N),sp=E*1.2;
if(cellI>=0.){float s=mod(cellI,2.)<.5?-1.:1.;float out_=smoothstep(.15,-.25,rd.x*s);sp=mix(E*1.3+lc[0]*.5*smoothstep(.80-r*.3,.97,rd.y),env(vP,rd,r*.5),out_);}
else sp+=lc[0]*.012*smoothstep(.2,.9,rd.y);
float fr=pow(1.-nv,5.)*(1.-r*.8);c+=(f0*(1.-r*.35)+fr*(1.-f0)*.6)*sp;gl_FragColor=vec4(c*glow*mix(1.,m.r,.6),1.);}`;
  const blank = (r: number, g: number, b: number) => { const t = keep(new T.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1)); t.needsUpdate = true; return t; };
  const flatN = blank(128, 128, 255), flatO = blank(255, 150, 0);

  const addProp = (i: number, ring: boolean, home: T.Vector3, scale: number, yaw: number, lights: Lights) => {
    const node = new T.Group(); node.position.copy(home); node.rotation.y = yaw; node.scale.setScalar(scale); node.visible = false; S.add(node);
    props.push({ i, ring, home, scale, yaw, node, mats: [], h: 0, lights });
  };
  for (let i = 0; i < COUNT; i++) {
    const s = sideOf(i), up = isUp(i), z = zOf(i), [cx, base, r] = up ? [4.471, 4.239, 0.56] : [4.92, 0.7, 0.81];
    addProp(i, false, new T.Vector3(s * cx, base, z), r, Math.atan2(-s, 0.75), {
      lp: [new T.Vector3(s * (up ? 3.6 : 4.5), up ? 6.02 : 3.27, z), new T.Vector3(s * (up ? 3.36 : 4.42), up ? 6.2 : 3.1, z + 0.75), new T.Vector3(0, 4.5, z + 2)],
      lc: [LAMP[i].clone().multiplyScalar(up ? 2.0 : 3.6), new T.Vector3(1, 0.86, 0.7).multiplyScalar(2.4), new T.Vector3(1, 0.93, 0.85).multiplyScalar(1.3)],
      amb: PAINT[i].clone().multiplyScalar(up ? 1.0 : 1.2).addScalar(0.03), cell: i,
    });
  }
  { // sondaki halka: 36 iş ince tellerle asılı
    let n = 0; const wires: number[] = [];
    for (const [rr, cnt, off] of [[4, 18, 0], [2.65, 12, 0.2], [1.3, 6, 0.4]]) for (let k = 0; k < cnt; k++) {
      const a = (2 * Math.PI * k) / cnt + off, sz = rr > 3 ? 0.44 : 0.5;
      const q = new T.Vector3(RING.x + rr * Math.cos(a), RING.y + rr * Math.sin(a), RING.z + 0.6 + (4.05 - rr) * 0.45);
      const i = (n * 5 + 2) % COUNT; // 36 ile aralarında asal: her iş bir kez
      addProp(i, true, q.clone().setY(q.y - sz * 0.9), sz, ((n * 2.4) % 1.2) - 0.6, {
        lp: [new T.Vector3(-6, 10.35, RING.z + 7), new T.Vector3(6, 7.35, RING.z + 7), new T.Vector3(0, 12, RING.z - 3)],
        lc: [new T.Vector3(1, 0.9, 0.78).multiplyScalar(82), new T.Vector3(1, 0.72, 0.55).multiplyScalar(52), new T.Vector3(1, 0.88, 0.74).multiplyScalar(60)], amb: new T.Vector3(0.12, 0.105, 0.095), cell: -1,
      });
      wires.push(q.x, q.y + sz * 0.6, q.z, q.x, 15, q.z); n++;
    }
    const g = keep(new T.BufferGeometry()); g.setAttribute("position", new T.Float32BufferAttribute(wires, 3));
    S.add(new T.LineSegments(g, keep(new T.LineBasicMaterial({ color: 0x5a544c, transparent: true, opacity: 0.55 }))));
  }
  const coverGeo = keep(new T.PlaneGeometry(1.9, 1.425).translate(0, 0.72, 0)); { const uv = coverGeo.attributes.uv; for (let k = 0; k < 4; k++) uv.setY(k, 1 - uv.getY(k)); }
  const loading = new Map<number, Promise<void>>();
  const load = (i: number) => {
    if (!loading.has(i)) loading.set(i, (async () => {
      const real = (data.modeller as number[]).includes(i), parts: { g: T.BufferGeometry; u: Record<string, T.IUniform>; m?: T.Matrix4 }[] = [];
      if (real) {
        const s = (await gltf.loadAsync(url(`n${String(i).padStart(2, "0")}.glb`))).scene; s.updateMatrixWorld(true);
        s.traverse(x => { if (x instanceof T.Mesh) { const m = x.material as T.MeshStandardMaterial; for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) { t.anisotropy = 4; keep(t); } parts.push({ g: keep(x.geometry), u: { map: { value: m.map }, nmap: { value: m.normalMap ?? flatN }, orm: { value: m.roughnessMap ?? flatO }, cover: { value: 0 } }, m: x.matrixWorld.clone() }); } });
      } else {
        const t = keep(await tl.loadAsync(o.items[i].cover)); t.flipY = false; t.needsUpdate = true; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
        parts.push({ g: coverGeo, u: { map: { value: t }, nmap: { value: flatN }, orm: { value: flatO }, cover: { value: 1 } } });
      }
      if (dead) return;
      for (const p of props) if (p.i === i) for (const q of parts) {
        const l = p.lights, m = mat(OBJ, { ...q.u, lp: { value: l.lp }, lc: { value: l.lc.map(c => c.clone()) }, amb: { value: l.amb.clone() }, cellI: { value: l.cell }, glow: { value: 0 } });
        const mesh = new T.Mesh(q.g, m); if (q.m) mesh.applyMatrix4(q.m); mesh.userData.i = i; p.node.add(mesh); p.mats.push(m);
      }
    })().catch(() => { loading.delete(i); }));
    return loading.get(i)!;
  };

  // ---- mekân
  const hits: T.Mesh[] = []; let floor: Reflector | null = null; const names: T.MeshBasicMaterial[] = [];
  const build = async () => {
    const maps = ["duvar", "oda", "kaide", "kanat", "zemin", "perde", "zeminson", "salonduvar", "cephe", "zemindis"] as const;
    const [glb, tas, siva, ahsap, mozaik, ...lm] = await Promise.all([gltf.loadAsync(url("pasaj.glb")), tex("tas.webp", true, true), tex("siva.webp", true, true), tex("ahsap.webp", true, true), tex("mozaik.webp", true, true), ...maps.map(m => tex(`${m}.webp`, false)), document.fonts.ready]) as unknown as [Awaited<ReturnType<typeof gltf.loadAsync>>, ...T.Texture[]];
    if (dead) return;
    U.tTas.value = tas; U.tSiva.value = siva; U.tAhsap.value = ahsap; U.tMozaik.value = mozaik;
    const M = Object.fromEntries(maps.map((m, k) => [m, { t: lm[k], k: olcek[m] }])) as Record<(typeof maps)[number], { t: T.Texture; k: number[] }>;
    const geo = (n: string) => { const m = glb.scene.getObjectByName(n) as T.Mesh; m.updateMatrixWorld(true); return keep(m.geometry.clone().applyMatrix4(m.matrixWorld)); };
    const D = new T.Object3D();
    const tile = (g: T.BufferGeometry, m: T.Material, order = 0) => {
      const x = keep(new T.InstancedMesh(g, m, BAYS * 2));
      for (let k = 0; k < BAYS * 2; k++) { D.position.set(0, 0, -((k >> 1) + 0.5) * L); D.scale.set(k % 2 ? -1 : 1, 1, 1); D.updateMatrix(); x.setMatrixAt(k, D.matrix); }
      x.frustumCulled = false; x.renderOrder = order; S.add(x); return x;
    };
    const one = (n: string, m: T.Material) => { const x = new T.Mesh(geo(n), m); S.add(x); return x; };
    const CONC = "vec3 a=vec3(.46,.455,.445)*mix(1.,dye(grain(tTas,vP,N,.45)),.55);";
    const SELF = "vec3 g=litAt(vP.z,s,0,.3)*.4+litAt(vP.z,1-s,0,.4)*.6,u=litAt(vP.z,s,1,.3)*.4+litAt(vP.z,1-s,1,.4)*.6;";
    tile(geo("duvar"), baked(M.duvar.t, M.duvar.k, `${CONC}${SELF}float jz=abs(mod(-vP.z+L*.5,L)-L*.5),jy=abs(vP.y-3.55);a*=mix(.12,1.,smoothstep(.003,.012,min(jz,jy)));c=a*(l.r*g+l.g*u+l.b*STRIP*strip)+fresnel(dot(N,V),.03)*.35*env(vP,reflect(-V,N),.8);`));
    tile(geo("cerceve"), mat("void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;float g=dye(grain(tAhsap,vP,N,2.2));vec3 c=vec3(.42,.415,.405)*mix(.8,1.1,g)*min(env(vP+N*.02,reflect(-V,N),.45),vec3(1.1))*mix(.7,2.3,smoothstep(.55,.92,abs(N.x)));int s=vP.x<0.?0:1;c+=litAt(vP.z,s,vP.y>3.6?1:0,.01)*.03;gl_FragColor=vec4(c,1.);}"));
    tile(geo("oda"), baked(M.oda.t, M.oda.k, `int b=int(floor(-vP.z/L)),u=vU.x<.5?0:1,i=cell(b,s,u);vec3 a=paint[i]*dye(grain(tSiva,vP,N,.55));vec3 k=lamp[i]*level[i];c=a*((u==0?l.r:l.g)*k+l.b*STRIP*strip)*1.06+k*.02*pow(1.-max(dot(N,V),0.),4.);`));
    tile(geo("kaide"), baked(M.kaide.t, M.kaide.k, `${CONC}int b=int(floor(-vP.z/L)),u=vU.x<.5?0:1,i=cell(b,s,u);c=a*((u==0?l.r:l.g)*lamp[i]*level[i]+l.b*STRIP*strip+paint[i]*level[i]*.25);`));
    tile(geo("kanatB"), baked(M.kanat.t, M.kanat.k, `vec3 a=vec3(.21,.125,.07)*dye(grain(tAhsap,vP,N,1.1));${SELF}c=a*(l.r*g+l.g*u+l.b*STRIP*strip)*.8;`));
    tile(geo("vitrincam"), mat(`void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;gl_FragColor=vec4(env(vP+N*.02,reflect(-V,N),.004)*fresnel(dot(N,V),.045)*.95,1.);}`, {}, { transparent: true, depthWrite: false, blending: T.AdditiveBlending }), 3);
    one("salonduvar", baked(M.salonduvar.t, M.salonduvar.k, `${CONC}c=a*(l.r*vec3(1.,.88,.74)*halo+(l.g*(lit(8,0,0)+lit(8,1,0))*.5+l.b*STRIP*strip)+.004);`));
    const front = one("cephe", baked(M.cephe.t, M.cephe.k, `${CONC}float jx=abs(mod(vP.x+1.6,3.2)-1.6),jy=abs(mod(vP.y,2.4)-1.2);a*=mix(.35,1.,smoothstep(.004,.016,min(jx,1.2-jy)));c=a*(l.r*(lit(0,0,0)+lit(0,1,0))*.6+l.g*vec3(1.,.80,.58)*sign_*.9+l.b*vec3(.034,.038,.047));`));
    { // dar ekranda duvarın üstü görünmesin: üst kenarın rengi yukarı devam eder
      const g = keep(front.geometry.clone()), y = g.attributes.position, uv = g.attributes.uv;
      let top = 0; for (let k = 1; k < y.count; k++) if (y.getY(k) > y.getY(top)) top = k;
      const h = y.getY(top), v = uv.getY(top);
      for (let k = 0; k < y.count; k++) { y.setY(k, h + Math.max(0, y.getY(k) - 9.5) * 2); uv.setY(k, v); }
      g.computeBoundingSphere(); S.add(new T.Mesh(g, front.material));
    }
    one("esik", mat("void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;gl_FragColor=vec4(vec3(.40,.395,.385)*env(vP*vec3(1.,1.,0.)+vec3(0.,0.,-.3),normalize(reflect(-V,N)*vec3(1.,1.,-1.)),.35)+vec3(.012,.013,.016),1.);}"));
    one("harf", mat("void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;float f=smoothstep(.6,.95,N.z);gl_FragColor=vec4(mix(vec3(.30,.27,.24)*(.12+.5*sign_*max(-N.z,0.)),vec3(1.,.93,.84)*(.05+2.4*sign_),f),1.);}"));
    one("hale", mat("void main(){gl_FragColor=vec4(vec3(1.,.80,.58)*sign_*4.,1.);}"));
    { const m = new T.Mesh(keep(new T.PlaneGeometry(32, 17)), baked(M.perde.t, M.perde.k, "vec3 a=vec3(.16,.155,.15)*dye(grain(tSiva,vP,N,.25));c=a*(l.r*vec3(1.,.86,.72)*halo+l.g*lit(8,0,0)+l.b*STRIP*strip);")); const uv = m.geometry.attributes.uv; for (let k = 0; k < 4; k++) uv.setY(k, 1 - uv.getY(k)); m.position.set(0, 7.5, -(CY + 10)); S.add(m); }
    const dark = mat("void main(){gl_FragColor=vec4(vec3(.010,.009,.009)*(.3+halo),1.);}");
    for (const x of [-16, 16]) { const m = new T.Mesh(keep(new T.PlaneGeometry(17.5, 17)), dark); m.rotation.y = Math.PI / 2; m.position.set(x, 7.5, -(END + 8.75)); S.add(m); }
    { const m = new T.Mesh(keep(new T.TorusGeometry(4.9, 0.035, 12, 180)), mat("void main(){gl_FragColor=vec4(vec3(1.,.84,.66)*(.02+halo*11.),1.);}")); m.position.copy(RING); S.add(m);
      const n = new T.Mesh(keep(new T.TorusGeometry(5.12, 0.1, 16, 180)), mat("void main(){vec3 N=normalize(vN);vec2 r=normalize(vP.xy-vec2(0.,5.35));float k=max(-dot(N.xy,r),0.);gl_FragColor=vec4(vec3(.40,.395,.385)*(vec3(1.,.84,.66)*halo*(k*2.2+.12)+.03),1.);}")); n.position.copy(RING); n.position.z -= 0.3; S.add(n); }
    { const g = keep(new T.PlaneGeometry(0.14, END).rotateX(Math.PI / 2)), m = new T.Mesh(g, mat("void main(){gl_FragColor=vec4(STRIP*(.01+strip*9.),1.);}")); m.position.set(0, 7.5, -END / 2); S.add(m); }
    for (const z of data.bank) { const m = new T.Mesh(keep(new T.BoxGeometry(0.62, 0.46, 2.4)), mat("void main(){vec3 N=normalize(vN);vec3 a=vec3(.24,.14,.075)*dye(grain(tAhsap,vP,N,1.1));int s=vP.x<1.5?0:1;gl_FragColor=vec4(a*(STRIP*strip*(.10+.42*max(N.y,0.))+litAt(vP.z,s,0,.5)*(.10+.42*abs(N.x)))*mix(.45,1.,smoothstep(.0,.3,vP.y)),1.);}")); m.position.set(1.5, 0.23, z); S.add(m); }

    { // kanatların arkasındaki koyu tonoz
      const pts: number[] = [], idx: number[] = [], n = 40;
      for (let k = 0; k <= n; k++) { const a = Math.PI * (0.27 + (0.46 * k) / n), c = Math.cos(a), x = Math.sign(c) * 4.3 * Math.abs(c) ** 0.8 * 1.06, h = 3.25 + 4.6 * Math.sin(a) ** 1.1; pts.push(x, h, 0, x, h, -END); if (k) idx.push(2 * k - 2, 2 * k - 1, 2 * k, 2 * k, 2 * k - 1, 2 * k + 1); }
      const g = keep(new T.BufferGeometry()); g.setAttribute("position", new T.Float32BufferAttribute(pts, 3)); g.setIndex(idx); g.computeVertexNormals(); S.add(new T.Mesh(g, dark));
    }
    // vitrin tepesindeki ışık çizgisi ve duvar dibi gölgesi
    const led = (up: boolean) => new T.CylinderGeometry(0.016, 0.016, 2.45, 8).rotateX(Math.PI / 2).translate(up ? -3.59 : -4.53, up ? 6.085 : 3.335, 0);
    for (const up of [false, true]) tile(keep(led(up)), mat(`void main(){int s=vP.x<0.?0:1;gl_FragColor=vec4(lit(int(floor(-vP.z/L)),s,${up ? 1 : 0})*16.,1.);}`));
    tile(keep(new T.PlaneGeometry(L, 0.09).rotateY(Math.PI / 2).translate(-W + 0.02, 0.045, 0)), mat("void main(){gl_FragColor=vec4(vec3(.002),1.);}"));

    // zemin: cilalı terrazzo, bulanık yansıma
    const pl = keep(new T.PlaneGeometry(60, END + 60));
    floor = new Reflector(pl, { textureWidth: touch ? 512 : 1024, textureHeight: touch ? 512 : 1024, clipBias: 0.002, shader: {
      name: "zemin", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
      vertexShader: "uniform mat4 textureMatrix;varying vec4 vR;varying vec3 vP;void main(){vR=textureMatrix*vec4(position,1.);vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: COMMON + `const float RT=${touch ? 512 : 1024}.;uniform sampler2D tDiffuse,lA,lB,lC;uniform vec3 kA,kB,kC;varying vec4 vR;varying vec3 vP;
void main(){float x=vP.x,z=vP.z;vec3 V=normalize(cameraPosition-vP);vec3 a=mix(texture2D(tMozaik,vP.xz*.42).rgb,texture2D(tMozaik,vP.xz*.42,5.).rgb,.55)*.145*(.8+.5*lum(texture2D(tTas,vP.zx*.13).rgb)/.22*.4),li,l;float wet=0.;float n=texture2D(tMozaik,vP.zx*.071).g;
if(z>0.){l=texture2D(lC,vec2((x+14.)/28.,z/18.)).rgb;l*=l*kC;li=l.r*(lit(0,0,0)+lit(0,1,0))*.55+l.g*vec3(1.,.8,.58)*sign_*.9+l.b*vec3(.034,.038,.047);vec2 g=abs(fract(vP.xz/vec2(1.6,1.2))-.5);a=vec3(.085,.085,.09)*dye(lum(texture2D(tTas,vP.xz*.3).rgb))*mix(.4,1.,smoothstep(.498,.49,max(g.x,g.y)));wet=smoothstep(.30,.62,texture2D(tTas,vP.xz*.045).r);}
else if(z>-END){l=texture2D(lA,vec2((x+W)/(2.*W),1.-fract(-z/L))).rgb;l*=l*kA;float m=smoothstep(-W,W,x);li=l.r*mix(litAt(z,0,0,.5),litAt(z,1,0,.5),m)+l.g*mix(litAt(z,0,1,.5),litAt(z,1,1,.5),1.-m)+l.b*STRIP*strip;}
else{l=texture2D(lB,vec2((x+14.)/28.,1.-(-z-END)/${(CY + 10 - END).toFixed(2)})).rgb;l*=l*kB;li=l.r*vec3(1.,.86,.72)*halo+l.g*lit(8,0,0)+l.b*STRIP*strip;}
if(z<0.){vec2 g=vec2(abs(abs(x)-1.45),abs(mod(-z+1.1,2.2)-1.1));if(-z>END)g.x=9.;a*=mix(.15,1.,smoothstep(.002,.008,min(g.x,g.y)));}
float d=distance(cameraPosition,vP),f=fresnel(V.y,.04),bl=(z>0.?mix(.030,.004,wet):.008+.05*smoothstep(.12,.34,lum(texture2D(tTas,vP.zx*.09).rgb)));vec2 uv=vR.xy/vR.w;if(z>0.)uv+=(texture2D(tMozaik,vP.xz*.9).rg-.4)*.006;float lod=log2(max(1.,bl*RT*.34)),jr=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;vec3 rf=vec3(0.);float ws=0.;
for(int i=0;i<14;i++){float t=float(i)*2.4+jr,r=sqrt(float(i)+.5)*.27;vec2 q=vec2(cos(t)*.6,sin(t)*1.8)*r*bl;float w=1.-r*.5;rf+=min(textureLod(tDiffuse,uv+q,lod).rgb,vec3(4.))*w;ws+=w;}rf/=ws;
vec3 c=a*li+rf*f*(z>0.?mix(.35,1.5,wet)+.02:1.7)+rf*(z>0.?.05*wet:.045);gl_FragColor=vec4(c,1.);}`,
    } });
    Object.assign((floor.material as T.ShaderMaterial).uniforms, U, { lA: { value: M.zemin.t }, kA: { value: v3(M.zemin.k) }, lB: { value: M.zeminson.t }, kB: { value: v3(M.zeminson.k) }, lC: { value: M.zemindis.t }, kC: { value: v3(M.zemindis.k) } });
    { const t = floor.getRenderTarget().texture; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; } floor.rotation.x = -Math.PI / 2; floor.position.z = -END / 2 + 5; S.add(floor); keep(floor);

    // proje adları: vitrinin altındaki betona basılı
    const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-anybody").split(",")[0] || "sans-serif";
    await document.fonts.load(`700 80px ${fam}`, "Şğıİ").catch(() => {});
    if (dead) return;
    o.items.forEach((w, i) => {
      const s = sideOf(i), up = isUp(i), z = zOf(i), c = document.createElement("canvas"); c.width = 1024; c.height = 128; const x = c.getContext("2d")!;
      let f = 84; x.textBaseline = "middle"; x.textAlign = "center"; do x.font = `700 ${f--}px ${fam}`; while (x.measureText(w.name).width > 990);
      x.fillStyle = "#fff"; if ("fontStretch" in x) x.fontStretch = "expanded"; x.fillText(w.name, 512, 68);
      const t = keep(new T.CanvasTexture(c)); t.anisotropy = 8; const w_ = up ? 1.75 : 1.7, m = keep(new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); names[i] = m;
      const mesh = new T.Mesh(keep(new T.PlaneGeometry(w_, w_ / 8)), m), nx = up ? 0.993 : 1, ny = up ? 0.12 : 0, px = up ? 4.262 : 4.3, py = up ? 3.735 : 0.225;
      mesh.position.set(s * (px - nx * 0.01), py - ny * 0.01, z); mesh.lookAt(mesh.position.x - s * nx, mesh.position.y - ny, z); mesh.renderOrder = 4; S.add(mesh);
      const h = new T.Mesh(keep(new T.PlaneGeometry(4.3, up ? 2.7 : 3.5)), keep(new T.MeshBasicMaterial({ side: T.DoubleSide }))); h.position.set(s * (up ? 3.93 : 4.28), up ? 5.0 : 1.8, z); h.lookAt(0, up ? 3.9 : 1.8, z); h.userData.i = i; h.updateMatrixWorld(); hits.push(h); // yalnız ışın testi, çizilmez
    });
  };

  // ---- görüntü hattı
  const comp = new EffectComposer(R, keep(new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: touch ? 2 : 4 })));
  comp.addPass(new RenderPass(S, cam)); const bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.13, 0.75, 1.1); comp.addPass(bloom);
  const final = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, fade: { value: 0 } }, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `uniform sampler2D tDiffuse;uniform float t,fade;varying vec2 v;float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}${TONE}void main(){vec3 c=texture2D(tDiffuse,v).rgb;vec2 q=v-.5;c*=1.-dot(q,q)*.45;c=agx(c*1.464*fade);float n=fract(sin(dot(gl_FragCoord.xy+t,vec2(12.98,78.23)))*43758.5)-.5;gl_FragColor=vec4(c+n*.016,1.);}` });
  comp.addPass(final);
  let ratio = Math.min(devicePixelRatio, touch ? 1.5 : 1.75), portrait = false;
  const size = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; portrait = w / h < 0.8;
    R.setPixelRatio(ratio); R.setSize(w, h, false); comp.setPixelRatio(ratio); comp.setSize(w, h); cam.aspect = w / h; cam.fov = portrait ? 66 : w / h < 1.3 ? 56 : 48; cam.updateProjectionMatrix();
  };

  // ---- gezinti: g* hedef, diğerleri o an
  const N = { x: 0, z: ZS, gx: 0, gz: ZS, yaw: 0, gy: 0, pt: 0, gp: 0 };
  let open = -1, f = 1, mx = 0, my = 0, sx = 0, sy = 0, hover = -1, spin = 0, spun = 0, shift = 0, place = "", moved = false;
  const keys = new Set<string>();
  const bound = (q: { gx: number; gz: number }) => {
    q.gz = clamp(q.gz, -(CY - 1), ZS + 1.5);
    const m = q.gz > 1.6 ? 7 : q.gz > -END ? 3.1 : 8; q.gx = clamp(q.gx, -m, m);
    for (const z of data.bank) if (Math.abs(q.gz - z) < 1.6 && Math.abs(q.gx - 1.5) < 0.75) q.gx = q.gx > 1.5 ? 2.25 : 0.75;
  };
  const from = { p: new T.Vector3(), q: new T.Vector3() }, to = { p: new T.Vector3(), q: new T.Vector3() }, cur = { p: new T.Vector3(), q: new T.Vector3() };
  const walk = (q: typeof to) => {
    const ap = smooth(ZS, 0, N.z), end = smooth(-END + 5, ZE, N.z), y = mix(1.7, 2.1, end) + (o.still ? 0 : Math.sin((N.z + N.x) * 2.6) * 0.014);
    const up = mix(mix(portrait ? 2.7 : 2.15, 0.75, ap), 1.55, end), a = N.yaw, p = Math.atan2(up, 9) * Math.max(0, Math.cos(a) * 0.6 + 0.4) + N.pt;
    q.p.set(N.x, y, N.z); q.q.set(N.x - Math.sin(a) * Math.cos(p) * 9, y + Math.sin(p) * 9, N.z - Math.cos(a) * Math.cos(p) * 9);
  };
  const goal = (i: number, q: typeof to) => {
    const s = sideOf(i), up = isUp(i), z = zOf(i), oy = up ? 4.86 : 1.42, d = portrait ? (up ? 3.0 : 3.7) : up ? 2.35 : 2.95;
    q.p.set(s * ((up ? 4.47 : 4.92) - d), oy + (up ? 0.08 : 0.22), z + (up ? 0.35 : 0.6)); q.q.set(s * (up ? 4.47 : 4.92), oy, z);
  };
  const start_ = () => { from.p.copy(cur.p); from.q.copy(cur.q); f = o.still ? 1 : 0; };
  const show = (slug: string | null) => {
    const i = slug ? o.items.findIndex(w => w.slug === slug) : -1; if (i === open) return;
    const jump = !ready; open = i; start_(); hover = -1; o.onHover(-1, 0, 0); spin = 0;
    if (i >= 0) { N.x = N.gx = 0; N.z = N.gz = zOf(i) + 2; N.yaw = N.gy = (i % 2 ? -1 : 1) * 0.5; N.pt = N.gp = 0; void load(i); if (jump) f = 1; }
  };
  const go = (p: "dis" | "son") => { N.gx = 0; N.gz = p === "dis" ? ZS : ZE; N.gy = N.gp = 0; moved = true; };

  const fwd = () => (Math.cos(N.gy) > -0.2 ? -1 : 1), ac = new AbortController(), on = { signal: ac.signal };
  canvas.addEventListener("wheel", e => { if (open >= 0) return; e.preventDefault(); const d = e.deltaY * (e.deltaMode === 1 ? 18 : 1); N.gz += clamp(d, -160, 160) * 0.0095 * fwd(); moved = true; }, { passive: false, signal: ac.signal });
  const KM: Record<string, string> = { w: "f", s: "b", a: "l", d: "r", arrowup: "f", arrowdown: "b", arrowleft: "tl", arrowright: "tr" };
  const free = () => open < 0 && running && !document.documentElement.dataset.panel && !document.querySelector("dialog[open]");
  addEventListener("keydown", e => {
    if (!free() || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase(), t = e.target as HTMLElement;
    if (KM[k]) { keys.add(KM[k]); e.preventDefault(); moved = true; } else if (k === "home") go("dis"); else if (k === "end") go("son");
    else if (t.closest?.("a,button")) return; else if (k === " " || k === "pagedown") { N.gz += 3.5 * fwd(); e.preventDefault(); } else if (k === "pageup") N.gz -= 3.5 * fwd();
  }, on);
  addEventListener("keyup", e => { keys.delete(KM[e.key.toLowerCase()]); }, on); addEventListener("blur", () => keys.clear(), on);

  const ray = new T.Raycaster(), pt = new T.Vector2(), ground = new T.Plane(new T.Vector3(0, 1, 0), 0), hit = new T.Vector3();
  const mark = new T.Mesh(keep(new T.RingGeometry(0.2, 0.235, 48).rotateX(-Math.PI / 2)), keep(new T.MeshBasicMaterial({ color: 0xfff1de, transparent: true, opacity: 0, depthWrite: false }))); mark.position.y = 0.012; S.add(mark); let markOn = 0;
  const cast = (x: number, y: number) => { const r = canvas.getBoundingClientRect(); pt.set(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2); ray.setFromCamera(pt, cam); };
  const pick = (x: number, y: number) => {
    cast(x, y); if (cam.position.z > 1.5) return -1;
    const a = ray.intersectObjects(hits, false)[0]; if (a && a.distance < 17) return a.object.userData.i as number;
    const b = cam.position.z < -END + 6 ? ray.intersectObjects(props.filter(p => p.ring && p.node.visible).map(p => p.node), true)[0] : null; return b ? (b.object.userData.i as number) : -1;
  };
  const aim = () => (ray.ray.intersectPlane(ground, hit) && hit.distanceTo(cam.position) < 26 ? hit : null);
  let drag: { id: number; x: number; y: number; lx: number; ly: number; m: number } | null = null;
  canvas.addEventListener("pointerdown", e => { if (e.button || drag) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, m: 0 }; canvas.setPointerCapture(e.pointerId); }, on);
  canvas.addEventListener("pointermove", e => {
    if (drag?.id === e.pointerId) {
      const dx = e.clientX - drag.lx, dy = e.clientY - drag.ly; drag.lx = e.clientX; drag.ly = e.clientY; drag.m = Math.max(drag.m, Math.hypot(e.clientX - drag.x, e.clientY - drag.y)); if (drag.m <= 6) return;
      canvas.style.cursor = "grabbing"; o.onHover(-1, 0, 0); markOn = 0; if (open >= 0) { spin += dx * 0.008; return; }
      const tch = e.pointerType === "touch"; N.gy += dx * (tch ? 0.0062 : 0.004); if (tch) N.gz -= dy * 0.022 * fwd(); else N.gp = clamp(N.gp + dy * 0.0028, -0.55, 0.75); moved = true; return;
    }
    if (e.pointerType !== "mouse") return; mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; if (open >= 0) { canvas.style.cursor = "grab"; return; }
    hover = pick(e.clientX, e.clientY); const g = hover < 0 ? aim() : null; markOn = g ? 1 : 0; if (g) { const q = { gx: g.x, gz: g.z }; bound(q); mark.position.x = q.gx; mark.position.z = q.gz; }
    canvas.style.cursor = hover >= 0 || g ? "pointer" : "grab"; o.onHover(hover, e.clientX, e.clientY);
  }, on);
  const release = (e: PointerEvent) => {
    if (drag?.id !== e.pointerId) return; const click = drag.m <= 6 && e.type === "pointerup"; drag = null; if (!click || open >= 0) return;
    const i = pick(e.clientX, e.clientY); o.onHover(-1, 0, 0); if (i >= 0) return o.onOpen(o.items[i].slug);
    const g = aim(); if (g) { N.gx = g.x; N.gz = g.z; bound(N); moved = true; mark.position.x = N.gx; mark.position.z = N.gz; markOn = 2.5; }
  };
  canvas.addEventListener("pointerup", release, on); canvas.addEventListener("pointercancel", release, on);
  canvas.addEventListener("pointerleave", () => { hover = -1; markOn = 0; o.onHover(-1, 0, 0); }, on);
  if (touch && !o.still) addEventListener("deviceorientation", e => { if (e.gamma === null || e.beta === null) return; mx = clamp(e.gamma / 30, -1, 1); my = clamp((e.beta - 50) / 40, -1, 1); }, on);
  addEventListener("resize", size, on);

  // ---- çizim
  let running = false, raf = 0, last = 0, t0 = 0, ready = false, slow = 0, frames = 0; const hot = new Array<number>(COUNT).fill(0), tmp = new T.Vector3();
  const tick = (now: number) => {
    if (!running) return; raf = requestAnimationFrame(tick); if (!ready) return;
    const dt = Math.min(0.05, (now - last) / 1000), real = now - last; last = now; const t = o.still ? 99 : (now - t0) / 1000; U.time.value = o.still ? 0 : now / 1000;
    if (++frames > 90 && real < 200) { slow = mix(slow, real, 0.03); if (slow > 24 && ratio > 0.9) { ratio = Math.max(0.85, ratio - 0.25); slow = 14; frames = 0; size(); } }
    if (open < 0) {
      const sp = (keys.size ? 3.6 : 0) * dt, c = Math.cos(N.yaw), n = Math.sin(N.yaw), has = (k: string) => (keys.has(k) ? 1 : 0), a = has("f") - has("b"), b = has("r") - has("l");
      N.gx += (-n * a + c * b) * sp; N.gz += (-c * a - n * b) * sp; N.gy += (has("tl") - has("tr")) * dt * 1.5; bound(N);
      if (N.z > 2.5) { N.gy -= Math.round(N.gy / 6.2832) * 6.2832; N.gy = clamp(N.gy, -0.5, 0.5); }
      const far = Math.hypot(N.gx - N.x, N.gz - N.z), v = o.still ? 1 : ease(dt, far > 6 ? 1.3 : 3.4), w = o.still ? 1 : ease(dt, 9);
      N.x = mix(N.x, N.gx, v); N.z = mix(N.z, N.gz, v); N.yaw = mix(N.yaw, N.gy, w); N.pt = mix(N.pt, N.gp, w); const q = { gx: N.x, gz: N.z }; bound(q); N.x = q.gx;
    }
    const mm = mark.material as T.MeshBasicMaterial; mm.opacity = mix(mm.opacity, open < 0 ? Math.min(1, markOn) * 0.6 : 0, ease(dt, 10)); if (markOn > 1) markOn = Math.max(0, markOn - dt * 1.6);
    sx = mix(sx, o.still ? 0 : mx, ease(dt, 3.5)); sy = mix(sy, o.still ? 0 : my, ease(dt, 3.5));
    f = Math.min(1, f + dt / 1.9); const e = f < 0.5 ? 4 * f ** 3 : 1 - (-2 * f + 2) ** 3 / 2;
    if (open >= 0) goal(open, to); else walk(to);
    if (f < 1) { cur.p.lerpVectors(from.p, to.p, e); cur.q.lerpVectors(from.q, to.q, e); } else { cur.p.copy(to.p); cur.q.copy(to.q); }
    cam.position.copy(cur.p); cam.lookAt(cur.q); tmp.set(1, 0, 0).applyQuaternion(cam.quaternion); const amp = open >= 0 ? 0.22 : 0.14; cam.position.addScaledVector(tmp, sx * amp); cam.position.y -= sy * amp * 0.6;
    if (open < 0) { cam.rotateOnWorldAxis(cam.up, -sx * 0.16); cam.rotateX(-sy * 0.06); } else cam.lookAt(cur.q);
    // proje sayfasında nesne sola (telefonda yukarı) kayar, metin yanında durur
    shift = mix(shift, open >= 0 ? 1 : 0, o.still ? 1 : ease(dt, 2.6)); { const w = canvas.clientWidth, h = canvas.clientHeight; if (shift > 0.002) cam.setViewOffset(w, h, portrait ? 0 : w * 0.2 * shift, portrait ? h * 0.12 * shift : 0, w, h); else if (cam.view?.enabled) cam.clearViewOffset(); }
    cam.updateMatrixWorld();

    const cz = cam.position.z; U.strip.value = smooth(0.5, 1.6, t); U.sign_.value = smooth(0.1, 1.1, t) * (o.still || t > 2 ? 1 : 0.75 + 0.25 * Math.sin(t * 47)); U.halo.value = mix(0.55, 1, smooth(-END + 26, -END + 10, cz)) * smooth(1.6, 3, t);
    const lv = U.level.value as number[];
    for (let i = 0; i < COUNT; i++) {
      const z = zOf(i); hot[i] = mix(hot[i], hover === i && open < 0 ? 1 : 0, ease(dt, 7));
      const base = clamp((t - 0.7 - (i >> 2) * 0.13 - (i % 4) * 0.05) * 3); lv[i] = base * (1 + hot[i] * 0.45) * (open >= 0 && open !== i ? 1 - 0.45 * e : 1);
      if (names[i]) { names[i].opacity = 0.92 * base; names[i].color.setRGB(0.012 + hot[i] * 1.2, 0.011 + hot[i] * 1.0, 0.01 + hot[i] * 0.8); }
      if (t > 1 && (Math.abs(z - cz) < 14 || t > 4 + i * 0.12)) void load(i); // önce yakındakiler, sonra kalanı sırayla
    }
    for (const p of props) {
      const z = p.home.z, vis = p.mats.length > 0 && (p.ring ? cz < 4 : Math.abs(z - cz) < 30); p.node.visible = vis; if (!vis) continue;
      const me = hover === p.i && open < 0; p.h = mix(p.h, me ? 1 : 0, ease(dt, 6));
      if (!p.ring) { const mine = open === p.i; spun = mine ? mix(spun, spin + (o.still ? 0 : Math.sin(now * 0.00035) * 0.35), ease(dt, 5)) : spun; p.node.rotation.y = p.yaw + (mine ? spun : 0) + p.h * 0.35; p.node.scale.setScalar(p.scale * (1 + p.h * 0.05)); }
      else { p.node.rotation.y = p.yaw + (o.still ? 0 : Math.sin(now * 0.0005 + p.home.x * 2) * 0.18) + p.h * 0.6; p.node.position.z = p.home.z + p.h * 0.35; }
      const g = p.ring ? U.halo.value * (1 + p.h * 0.5) : lv[p.i]; for (const m of p.mats) m.uniforms.glow.value = g;
    }
    const now_ = N.z > 1 ? "dis" : N.z > -END + 3 ? "ic" : "son"; if (now_ !== place) { place = now_; o.onPlace(now_); }
    final.uniforms.t.value = o.still ? 0 : (now * 0.06) % 100; final.uniforms.fade.value = smooth(0, 0.9, t); comp.render(dt);
  };

  size(); show(o.slug);
  const done = build().then(async () => {
    if (dead) return; walk(cur); if (open >= 0) { goal(open, cur); await load(open); } R.compile(S, cam); ready = true; t0 = last = performance.now(); o.onReady();
  });
  return {
    done, show, go,
    start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(tick); },
    stop() { running = false; keys.clear(); cancelAnimationFrame(raf); },
    /** Yürüme derinliği: 0 dışarı, 1 son salon (ses için). */
    depth: () => clamp((2 - N.z) / (2 - ZE)), moved: () => moved,
    debug: () => ({ x: N.x, z: N.z, yaw: N.yaw, ratio, slow, calls: R.info.render.calls, tris: R.info.render.triangles, set: (p: number[], q: number[], fov: number) => { cur.p.set(p[0], p[1], p[2]); running = false; cam.fov = fov; cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.position.copy(cur.p); cam.lookAt(q[0], q[1], q[2]); cam.updateMatrixWorld(); comp.render(0); } }),
    dispose() { dead = true; running = false; cancelAnimationFrame(raf); ac.abort(); trash.forEach(x => x.dispose()); comp.dispose(); R.dispose(); },
  };
}
export const createPassage = create;
