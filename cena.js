/* Cenas 3D do portfólio: a cidade da abertura e os quatro modelos da seção "Domínio técnico".
   Quase tudo é unido em poucas malhas, para rodar bem também no celular. */
import * as T from './vendor/three.min.js';

const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const FIBRAS = [0x2fae66,0xffd43b,0xf4f6ff,0x3f7bff,0xe5484d,0x8e5bd6,0x9a6a43,0xff9ac1,0x2b2f45,0x9aa3b8,0xff8a3d,0x3fd0d6];
let semente = 7; const sorte = () => (semente = semente * 16807 % 2147483647) / 2147483647;

const box = (w,h,d) => new T.BoxGeometry(w,h,d);
const cil = (a,b,h,n=14) => new T.CylinderGeometry(a,b,h,n);
const tubo = (c,r,n=24,l=6) => new T.TubeGeometry(c,n,r,l);
const fio = (a,b,queda) => { const m = a.clone().lerp(b,.5); m.y -= queda*2; return new T.QuadraticBezierCurve3(a,m,b); };
const V = (x,y,z) => new T.Vector3(x,y,z);
const telhado = (w,h,d) => { const s = new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(w/2,0),new T.Vector2(0,h)]); return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}).translate(0,0,-d/2); };

/* Junta peças coloridas em duas malhas: uma iluminada pela cena e outra com luz própria. */
class Kit {
  constructor() { this.solido = []; this.luz = []; this.base = new T.Matrix4(); }
  em(x,y,z,ry,f) { const b = this.base; this.base = b.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z)); f(); this.base = b; }
  p(g,cor,x=0,y=0,z=0,rx=0,ry=0,rz=0,brilho=false) {
    const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z).premultiply(this.base);
    const n = g.index ? g.toNonIndexed() : g.clone(); n.applyMatrix4(m); (brilho ? this.luz : this.solido).push([n,new T.Color(cor)]); return this;
  }
  l(g,cor,x,y,z,rx,ry,rz) { return this.p(g,cor,x,y,z,rx,ry,rz,true); }
  malha(lista,mat) {
    const total = lista.reduce((s,[g]) => s + g.attributes.position.count,0), P = new Float32Array(total*3), N = new Float32Array(total*3), C = new Float32Array(total*3); let o = 0;
    for (const [g,c] of lista) { const n = g.attributes.position.count; P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3); for (let i=o;i<o+n;i++) C.set([c.r,c.g,c.b],i*3); o += n; g.dispose(); }
    const g = new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(C,3));
    return new T.Mesh(g,mat);
  }
  grupo(sombra) {
    const g = new T.Group();
    if (this.solido.length) { const m = this.malha(this.solido,new T.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:.04,side:T.DoubleSide})); m.castShadow = m.receiveShadow = !!sombra; g.add(m); }
    if (this.luz.length) g.add(this.malha(this.luz,new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})));
    return g;
  }
}
const texturaBrilho = () => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'#fff'); g.addColorStop(.25,'rgba(255,255,255,.75)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0,0,64,64); return new T.CanvasTexture(c); };
const pontos = (n,cor,tam,tex) => { const g = new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3)); const p = new T.Points(g,new T.PointsMaterial({color:cor,size:tam,map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})); p.frustumCulled = false; return p; };
const novo = (canvas,alpha) => { const r = new T.WebGLRenderer({canvas,antialias:true,alpha}); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12; r.setPixelRatio(Math.min(devicePixelRatio||1, innerWidth < 700 ? 1.5 : 1.75)); return r; };
/* Só desenha quando o canvas está na tela. */
const laco = (canvas,quadro) => {
  let vendo = false, id = 0, antes = 0;
  const roda = t => { id = 0; if (!vendo || document.hidden) return; const dt = Math.min(.05,(t-antes)/1000||.016); antes = t; quadro(t/1000,dt); id = requestAnimationFrame(roda); };
  const liga = () => { if (vendo && !id && !document.hidden) id = requestAnimationFrame(roda); };
  new IntersectionObserver(e => { vendo = e[0].isIntersecting; liga(); }).observe(canvas); document.addEventListener('visibilitychange',liga);
};

/* ---------- Cidade ---------- */
function cidade() {
  const canvas = document.getElementById('cidade'), hero = canvas.closest('section'), r = novo(canvas,false), cena = new T.Scene(), cam = new T.PerspectiveCamera(38,1,.1,260);
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const ceu = document.createElement('canvas'); ceu.width = 8; ceu.height = 512; { const x = ceu.getContext('2d'), g = x.createLinearGradient(0,0,0,512); [[0,'#233074'],[.24,'#4355ab'],[.34,'#8478c4'],[.41,'#e596ae'],[.47,'#ffbf9f'],[.52,'#ffdcb8'],[1,'#ffdcb8']].forEach(s => g.addColorStop(...s)); x.fillStyle = g; x.fillRect(0,0,8,512); }
  const fundo = new T.CanvasTexture(ceu); fundo.colorSpace = T.SRGBColorSpace;
  cena.add(new T.Mesh(new T.SphereGeometry(180,32,24),new T.MeshBasicMaterial({map:fundo,side:T.BackSide,fog:false,toneMapped:false})));
  cena.fog = new T.Fog(0xf0b3ac,48,150);
  cena.add(new T.HemisphereLight(0xd5dcff,0x7a6f86,2.35));
  const sol = new T.DirectionalLight(0xffbf94,2.7); sol.position.set(-22,24,22); sol.castShadow = true; sol.shadow.mapSize.set(2048,2048); Object.assign(sol.shadow.camera,{left:-46,right:32,top:26,bottom:-24,far:90}); sol.shadow.bias = -.0006; sol.shadow.normalBias = .05; cena.add(sol);

  const k = new Kit(), fios = [], drops = [];
  /* chão, rua e morros */
  k.p(box(260,.4,150),0x6c9c86,0,-.42,-20).p(box(200,.1,5),0x4a4f6b,0,-.16,1).p(box(200,.24,1.6),0xb9b7c9,0,-.12,-2.3).p(box(200,.24,1.6),0xb9b7c9,0,-.12,4.3);
  for (let x=-90;x<70;x+=4) k.p(box(1.7,.02,.14),0xf4efe6,x,-.1,1);
  [[-52,-74,34,15],[-14,-86,44,20],[34,-80,38,16],[72,-72,32,14],[-90,-70,34,17]].forEach(([x,z,l,h],i) => k.p(new T.SphereGeometry(1,28,14).scale(l,h,16),[0x6a6fa6,0x5d649c,0x7276ab][i%3],x,-2,z));
  /* prédios ao longe, com janelas acesas */
  for (let i=0;i<34;i++) { const x=-74+i*4.3+sorte()*2, z=-38-sorte()*18, h=4+sorte()*8.5, w=2.8+sorte()*1.6; k.p(box(w,h,3),[0x59629a,0x68699f,0x7a73a6,0x4f5890][i%4],x,h/2,z); for (let y=1.2;y<h-.8;y+=1.25) for (let j=-1;j<2;j++) if (sorte()>.5) k.l(box(.42,.56,.06),sorte()>.3?0xffdf9e:0xbfe6ff,x+j*w*.29,y,z+1.52); }

  const arvore = (x,z,s=1) => k.em(x,0,z,sorte()*6,() => { k.p(cil(.13*s,.2*s,1.6*s,7),0x7d5c54,0,.8*s); [[0,2.3,0,1.1],[.6,1.9,.2,.75],[-.55,2,-.2,.8]].forEach(([a,b,c,d],i) => k.p(new T.IcosahedronGeometry(d*s,1),[0x4f9a7c,0x64ad86,0x458a74][i],a*s,b*s,c*s)); });
  const casa = (x,z,cor,teto,ry=0,alto=0) => k.em(x,0,z,ry,() => {
    const h = 2.7+alto; k.p(box(4.4,h,3.8),cor,0,h/2).p(telhado(5.2,1.5,4.5),teto,0,h).p(box(4.7,.2,4.1),0xe7e2ee,0,.05);
    k.p(box(.55,1,.55),0xb98a7d,1.3,h+1,-.7);
    k.p(box(.85,1.75,.1),0x6b4a55,-.2,.98,1.93).l(box(.1,.1,.08),0xffd9a0,.08,.95,2);
    [[-1.45,1.45],[1.3,1.45],...(alto?[[-1.2,3.8],[1.2,3.8]]:[])].forEach(([a,b],i) => { k.p(box(1.2,1.15,.1),0xffffff,a,b,1.93); k.l(box(1,.95,.08),(i+Math.round(x))%4?0xffdc97:0xa7e4ff,a,b,1.96).p(box(.07,.95,.05),0xffffff,a,b,2.02).p(box(1,.07,.05),0xffffff,a,b,2.02); });
    for (let i=0;i<5;i++) k.p(new T.IcosahedronGeometry(.32+sorte()*.12,0),0x5aa583,-2+i*.42+(i>2?1.75:0),.25,2.5);
  });
  const paredes = [0xfff0df,0xf3c9bd,0xd9e4ff,0xffe2b8,0xe9d6f3,0xcfeae4], tetos = [0xd9685d,0x5a66a8,0xc65f6c,0x7c5a8c,0xdf7f5c];
  const casas = [5,-1.4,-7.8,-14.4,-21,-27.6,-34.2];
  casas.forEach((x,i) => casa(x,-7.4,paredes[i%6],tetos[i%5],0,i%3===1?2.2:0));
  [1.6,-5.2,-12,-19,-26,-33,-40].forEach((x,i) => casa(x,-15.5,paredes[(i+3)%6],tetos[(i+2)%5],0,i%2?2.2:0));
  [-12,-19.5,-27,-34].forEach((x,i) => casa(x,9.4,paredes[(i+1)%6],tetos[(i+1)%5],Math.PI));
  [[1.9,-5.2],[-4.6,-9.5],[-11.2,-5.4],[-17.8,-9],[-24.4,-5.4],[8.6,-9],[9,-13],[25,-4],[26.5,-9],[-6,7.6],[-23,7],[30,-2],[-31,-5.4]].forEach(([x,z],i) => arvore(x,z,.85+sorte()*.4));

  /* postes: rede elétrica no topo, telecom abaixo */
  const PX = [9,1,-7,-15,-23,-31,-39], ZP = -2.1, YC = 5.35;
  PX.forEach((x,i) => {
    k.p(cil(.13,.22,8.6,12),0xc3c0cd,x,4.3,ZP).p(box(.16,.18,2.1),0x7d6a6a,x,7.9,ZP); [-.85,0,.85].forEach(z => k.p(cil(.08,.11,.28,8),0x9a5b4d,x,8.12,ZP+z));
    k.p(cil(.2,.2,.14,12),0x767c92,x,YC,ZP).p(box(.12,.08,.5),0x767c92,x,YC,ZP+.2);
    if (i%2===0) k.p(cil(.045,.045,1.9,6),0x8c90a6,x,7,ZP+.95,Math.PI/2-.25).p(box(.3,.12,.62),0x626883,x,7.2,ZP+1.95).l(box(.24,.05,.5),0xfff0c4,x,7.12,ZP+1.95);
    if (x===-7) { k.p(cil(.42,.42,1,18),0x9fa5bb,x-.62,6.7,ZP); for (let j=0;j<4;j++) k.p(new T.TorusGeometry(.5-j*.045,.035,6,28),0x23263d,x,4.35,ZP+.26+j*.035); k.p(box(1.05,.08,.05),0xaeb4c8,x,4.35,ZP+.22,0,0,.78).p(box(1.05,.08,.05),0xaeb4c8,x,4.35,ZP+.22,0,0,-.78); }
  });
  const A = i => V(PX[i],YC,ZP+.42);
  for (let i=0;i<PX.length-1;i++) {
    [-.85,0,.85].forEach(z => k.p(tubo(fio(V(PX[i],8.26,ZP+z),V(PX[i+1],8.26,ZP+z),.3),.018,16,4),0x3a3f5c));
    k.p(tubo(fio(A(i),A(i+1),.28),.034,20,6),0xd5d9e6);
    const c = fio(A(i).setY(YC-.17),A(i+1).setY(YC-.17),.28); fios.push(c); k.p(tubo(c,.062,24,7),0x1d2036);
    for (let j=1;j<14;j++) { const q = c.getPoint(j/14); k.p(new T.TorusGeometry(.13,.014,5,10),0xc9cee0,q.x,q.y+.08,q.z,0,Math.PI/2); }
  }
  /* CEO aberta no vão entre os dois primeiros postes */
  const mc = fios[0].getPoint(.5), CEO = V(mc.x,mc.y-.42,mc.z);
  k.em(CEO.x,CEO.y,CEO.z,0,() => {
    k.p(cil(.36,.36,.24,24),0x262a45,-.86,0,0,0,0,Math.PI/2).p(cil(.36,.36,.16,24),0x262a45,.82,0,0,0,0,Math.PI/2).p(box(1.5,.05,.5),0xe8ebf5,0,-.1);
    k.p(box(.46,.15,.26),0x3f63e8,.05,.02).l(box(.05,.05,.05),0x9ff0ff,.22,.11,.08);
    [-.6,.55].forEach(x => k.p(box(.06,.42,.06),0xc9cee0,x,.36,0));
    for (let i=0;i<8;i++) { const z = -.16+i*.046; k.p(tubo(new T.CatmullRomCurve3([V(.28,.02,z*.6),V(.45,.12,z),V(.76,.02,z)]),.012,10,5),FIBRAS[i]); }
    k.p(tubo(new T.CatmullRomCurve3([V(-.76,0,0),V(-.5,.12,.05),V(-.18,.02,0)]),.016,10,5),FIBRAS[1]);
  });
  const vidroCeo = new T.Mesh(cil(.35,.35,1.6,28),new T.MeshStandardMaterial({color:0x9fd4ff,transparent:true,opacity:.2,roughness:.1,depthWrite:false})); vidroCeo.rotation.z = Math.PI/2; vidroCeo.position.copy(CEO); cena.add(vidroCeo);
  /* CTOs e cabos até as casas */
  const caixaCto = x => k.em(x,4.5,ZP+.36,0,() => {
    k.p(box(.82,1,.28),0xeef1fa).p(box(.72,.88,.03),0xd4daea,0,0,.15).p(box(.3,.1,.03),0x3f63e8,0,.32,.17).l(box(.06,.06,.03),0x74f5b0,.28,.32,.17);
    for (let i=0;i<8;i++) k.p(cil(.042,.042,.14,8),0x33a06f,-.3+i*.086,-.55,0).p(box(.07,.1,.03),FIBRAS[i],-.3+i*.086,-.18,.17);
  });
  [[1,[0,1,2]],[-15,[3,4]],[-31,[5,6]]].forEach(([x,cs]) => { caixaCto(x); cs.forEach((c,j) => { const alto = c%3===1, ate = V(casas[c]+1.7,alto?3.1:2.5,-5.45), d = fio(V(x-.2+j*.17,3.9,ZP+.36),ate,.32); drops.push(d); k.p(tubo(d,.028,22,5),0x20243b); k.p(box(.34,.44,.14),0xf4f6fc,ate.x,ate.y-.15,ate.z).l(box(.07,.07,.04),0x74f5b0,ate.x+.08,ate.y-.04,ate.z+.08); }); });

  /* data center em corte */
  const DX = 17, DZ = -8.4;
  k.em(DX,0,DZ,0,() => {
    k.p(box(12.6,.5,8),0xd8dcec,0,.05).p(box(11.8,.08,7),0xf4f6fd,0,.33).p(box(12,5.6,.25),0xe7eaf6,0,3,-3.5).p(box(.25,5.6,7),0xdde2f2,-5.9,3).p(box(.25,5.6,7),0xdde2f2,5.9,3).p(box(12.8,.45,8.2),0x3c4a96,0,6).p(box(12.8,.14,8.25),0xff8f78,0,5.72);
    for (let x=-5.5;x<6;x+=1.1) k.p(box(.03,.02,7),0xcdd3e6,x,.38); for (let z=-3;z<3.5;z+=1.1) k.p(box(11.6,.02,.03),0xcdd3e6,0,.38,z);
    [-3.4,0,3.4].forEach(x => k.l(box(2.2,.06,.3),0xf3f8ff,x,5.68,.6));
    [-5.9,-2,2,5.9].forEach(x => k.p(box(.14,5.4,.14),0x3c4a96,x,3,3.45));
    [-2.6,2.6].forEach(x => k.p(box(1.9,1.1,1.6),0xc9cfe2,x,6.75,-1).p(cil(.55,.55,.1,20),0x5b6284,x,7.35,-1));
    /* eletrocalha e cordões ópticos */
    k.p(box(9.6,.08,.7),0xffb861,0,4.95,-.8).p(box(9.6,.24,.05),0xffa947,0,5.06,-.46).p(box(9.6,.24,.05),0xffa947,0,5.06,-1.14);
    const RX = [-3.4,-1.15,1.1,3.35];
    RX.forEach(x => { k.p(box(1.7,.12,1.5),0x20253f,x,.42,-.9).p(box(1.7,.12,1.5),0x20253f,x,4.62,-.9).p(box(1.6,4.1,.06),0x2b3154,x,2.5,-1.6); [-.8,.8].forEach(a => [-.2,-1.6].forEach(z => k.p(box(.1,4.2,.1),0x20253f,x+a,2.5,z))); for (let i=0;i<3;i++) k.p(tubo(new T.CatmullRomCurve3([V(x-.7+i*.08,4.2,-.1),V(x-.72+i*.08,4.7,0),V(x-.4+i*.3,5,-.7)]),.022,12,5),0xffd257); });
    /* DIO */
    for (let u=0;u<6;u++) { const y=4.15-u*.62; k.p(box(1.46,.5,1.1),0x4b5483,RX[0],y,-.78).p(box(1.42,.46,.03),0xdfe4f3,RX[0],y,-.22); for (let i=0;i<12;i++) k.p(box(.075,.12,.05),0x2f9e6c,RX[0]-.58+i*.105,y+.09,-.19).p(cil(.022,.022,.16,6),FIBRAS[i],RX[0]-.58+i*.105,y-.02,-.12,.5); }
    /* OLT */
    [3.35,1.35].forEach(y => { k.p(box(1.5,1.75,1.2),0x33407f,RX[1],y,-.82).p(box(1.46,.2,.04),0xf4f6fd,RX[1],y+.76,-.2).p(box(.5,.07,.03),0x3f63e8,RX[1]-.4,y+.76,-.17); for (let i=0;i<9;i++) { const x=RX[1]-.62+i*.155; k.p(box(.135,1.35,.05),i===4||i===5?0xffa07e:0xeef1fa,x,y-.06,-.2); for (let j=0;j<7;j++) k.p(box(.07,.09,.04),0x5a6db8,x,y-.6+j*.15,-.17); } });
    /* roteador, switches e servidores */
    k.p(box(1.46,.95,1.2),0x4b5aa8,RX[2],3.95,-.8); for (let i=0;i<4;i++) k.p(box(1.36,.17,.04),0xdfe4f6,RX[2],3.63+i*.21,-.18);
    [3.1,2.75,2.4].forEach(y => { k.p(box(1.46,.27,1.1),0x7f8bbd,RX[2],y,-.78); for (let i=0;i<12;i++) k.p(box(.08,.1,.04),0x272d4c,RX[2]-.6+i*.11,y-.02,-.21); });
    for (let i=0;i<4;i++) k.p(box(1.46,.36,1.2),0xe3e7f4,RX[2],1.95-i*.42,-.82).p(box(.8,.18,.03),0x8d97c2,RX[2]-.22,1.95-i*.42,-.2);
    /* energia */
    k.p(box(1.46,1.6,1.2),0xe8ebf7,RX[3],3.6,-.82).p(box(.7,.4,.03),0x232a4d,RX[3],3.95,-.2).l(box(.5,.05,.03),0x74f5b0,RX[3],3.98,-.17).l(box(.34,.05,.03),0x9fe9ff,RX[3]-.08,3.87,-.17);
    for (let i=0;i<3;i++) for (let j=0;j<3;j++) k.p(box(.44,.5,.9),[0x5b6499,0x6b75ab][(i+j)%2],RX[3]-.48+j*.48,2.4-i*.66,-.75).p(box(.1,.05,.1),0xff8f78,RX[3]-.58+j*.48,2.67-i*.66,-.4);
  });
  const vidro = new T.Mesh(new T.PlaneGeometry(11.6,5.3),new T.MeshStandardMaterial({color:0xbfdcff,transparent:true,opacity:.09,roughness:.05,metalness:.3,depthWrite:false})); vidro.position.set(DX,3,DZ+3.45); cena.add(vidro);
  const saida = fio(V(DX-5.7,5.2,DZ+3.4),A(0).setY(YC-.17),.2); fios.unshift(saida); k.p(tubo(saida,.062,20,7),0x1d2036);
  const luzDc = new T.PointLight(0xe6efff,46,17,1.7); luzDc.position.set(DX,4.7,DZ+2.2); cena.add(luzDc);
  PX.filter((_,i) => i%2===0).slice(0,3).forEach(x => { const p = new T.PointLight(0xffd79a,16,11,1.8); p.position.set(x,6.7,0); cena.add(p); });

  /* caminhonete da equipe, com escada */
  k.em(-4,0,3.1,0,() => { k.p(box(3.6,.7,1.5),0xf6f7fc,0,.72).p(box(1.5,.75,1.4),0xf6f7fc,.75,1.4).p(box(1.55,.5,1.2),0x46568f,.78,1.44).p(box(3.62,.16,1.52),0xff8f78,0,.72).p(box(1.5,.35,1.3),0xc5cbe0,-1,1.2); [-1.15,1.15].forEach(x => [-.72,.72].forEach(z => k.p(cil(.36,.36,.22,18),0x23273f,x,.36,z,Math.PI/2))); [-.2,.2].forEach(z => k.p(box(3.7,.06,.06),0xffb347,-.1,2.02,z)); for (let i=0;i<9;i++) k.p(box(.05,.05,.4),0xffb347,-1.8+i*.42,2.02); k.l(box(.05,.18,.24),0xfff0c4,1.82,.82,.5).l(box(.05,.18,.24),0xfff0c4,1.82,.82,-.5); });
  cena.add(k.grupo(true));

  const kc = new Kit(); kc.p(box(2.7,.55,1.3),0xe5646a,0,.55).p(box(1.5,.5,1.15),0x313a6b,-.1,1.02).p(box(1.4,.1,1.1),0xe5646a,-.1,1.3).l(box(.05,.14,.24),0xfff3cf,1.36,.6,.42).l(box(.05,.14,.24),0xfff3cf,1.36,.6,-.42).l(box(.05,.12,.24),0xff5a5f,-1.36,.6,.42).l(box(.05,.12,.24),0xff5a5f,-1.36,.6,-.42); [-.85,.85].forEach(x => [-.6,.6].forEach(z => kc.p(cil(.29,.29,.2,16),0x23273f,x,.29,z,Math.PI/2)));
  const carro = kc.grupo(); carro.position.set(-10,-.08,-.1); cena.add(carro);

  /* luz que corre na fibra, LEDs e estrelas */
  const tex = texturaBrilho(), nT = 42, nD = 28, tronco = pontos(nT,0x8fe9ff,.75,tex), ramal = pontos(nD,0xffd0a8,.48,tex); cena.add(tronco,ramal);
  const caminho = new T.CurvePath(); fios.forEach(c => caminho.add(c)); const trilha = caminho.getSpacedPoints(600), tmp = V(0,0,0);
  const LED = 150, leds = new T.InstancedMesh(box(.035,.035,.03),new T.MeshBasicMaterial({toneMapped:false}),LED), cor = new T.Color(), mx = new T.Matrix4(), rx = [-3.4,-1.15,1.1,3.35];
  for (let i=0;i<LED;i++) { let x,y; if (i<90) { x = rx[1]-.62+(i%9)*.155; y = (i<45?3.35:1.35)+.54-Math.floor(i%45/9)*.03*3; } else if (i<126) { x = rx[2]-.6+(i-90)%12*.11; y = [3.1,2.75,2.4][Math.floor((i-90)/12)]+.09; } else { x = rx[2]+.36+(i-126)%6*.06; y = 1.95-Math.floor((i-126)/6)*.42; } leds.setMatrixAt(i,mx.makeTranslation(DX+x,y,DZ-.165)); leds.setColorAt(i,cor.set(0x74f5b0)); }
  cena.add(leds);
  const est = pontos(90,0xffffff,.9,tex); est.material.fog = false; { const a = est.geometry.attributes.position; for (let i=0;i<90;i++) { const t=-Math.PI*sorte(), h=.38+sorte()*.55, q=Math.sqrt(1-h*h)*165; a.setXYZ(i,Math.cos(t)*q,h*165,Math.sin(t)*q); } } cena.add(est);
  const halos = pontos(4,0xffdf9f,2.6,tex); [9,-7,-23,-39].forEach((x,i) => halos.geometry.attributes.position.setXYZ(i,x,7.08,ZP+1.95)); cena.add(halos);

  const luzes = t => {
    const a = tronco.geometry.attributes.position, b = ramal.geometry.attributes.position;
    for (let i=0;i<nT;i++) { const p = trilha[Math.floor((i/nT+t*.03)%1*600)]; a.setXYZ(i,p.x,p.y,p.z); }
    for (let i=0;i<nD;i++) { drops[i%drops.length].getPoint((Math.floor(i/drops.length)/Math.ceil(nD/drops.length)+t*.22)%1,tmp); b.setXYZ(i,tmp.x,tmp.y,tmp.z); }
    a.needsUpdate = b.needsUpdate = true;
  };

  /* câmera */
  const PARADAS = {
    geral:[V(10.5,9.4,28),V(9.6,3.5,-4)], datacenter:[V(17,4.3,7.5),V(17,2.9,-9)], dio:[V(13.6,3.5,-4.6),V(13.6,3,-9)], olt:[V(15.85,3.3,-4.4),V(15.85,2.7,-9)],
    cordoalha:[V(-1.2,6.5,3.4),V(-4.2,4.9,-2.2)], ceo:[V(5.5,5.3,1.1),V(5,4.55,-1.7)], cto:[V(1.9,4.9,1.5),V(1,4.4,-1.8)], casa:[V(1.6,3.9,3.6),V(-1.1,2.2,-6)] };
  let parada = 'geral', andando = 1, mouse = [0,0], desloc = [0,0]; const de = [V(0,0,0),V(0,0,0)], pos = PARADAS.geral[0].clone(), alvo = PARADAS.geral[1].clone(); let w = 1, h = 1;
  const meta = () => { const cel = w < 820, t = parada !== 'geral'; return cel ? [0,(t?.15:-.19)*h] : [(t?-.13:-.17)*w,0]; };
  const mede = () => { w = canvas.clientWidth||1; h = canvas.clientHeight||1; r.setSize(w,h,false); cam.aspect = w/h; cam.fov = w/h < .8 ? 56 : w/h < 1.3 ? 46 : 38; desloc = meta(); pinta(); };
  const pinta = () => { const m = parada === 'geral' ? 1 : .22; cam.position.set(pos.x+mouse[0]*1.8*m,pos.y-mouse[1]*.8*m,pos.z); cam.lookAt(alvo); cam.setViewOffset(w,h,desloc[0],desloc[1],w,h); cam.updateProjectionMatrix(); r.render(cena,cam); };
  const suave = x => x<.5 ? 4*x*x*x : 1-Math.pow(-2*x+2,3)/2;
  let ultimoLed = 0, mx0 = 0, my0 = 0;
  luzes(0); new ResizeObserver(mede).observe(canvas); r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true; mede();
  addEventListener('pointermove',e => { mx0 = e.clientX/innerWidth*2-1; my0 = e.clientY/innerHeight*2-1; },{passive:true});
  const vai = id => { if (!PARADAS[id]) return; de[0].copy(pos); de[1].copy(alvo); parada = id; andando = 0; if (calmo) { pos.copy(PARADAS[id][0]); alvo.copy(PARADAS[id][1]); andando = 1; desloc = meta(); pinta(); } };
  if (!calmo) laco(canvas,(t,dt) => {
    if (andando < 1) { andando = Math.min(1,andando+dt/1.7); const s = suave(andando); pos.lerpVectors(de[0],PARADAS[parada][0],s); alvo.lerpVectors(de[1],PARADAS[parada][1],s); }
    const q = 1-Math.exp(-dt*3.2), m = meta(); mouse[0] += (mx0-mouse[0])*q; mouse[1] += (my0-mouse[1])*q; desloc[0] += (m[0]-desloc[0])*q; desloc[1] += (m[1]-desloc[1])*q;
    luzes(t); carro.position.x = (t*5+30)%120-78;
    if (t-ultimoLed > .16) { ultimoLed = t; for (let i=0;i<26;i++) leds.setColorAt(Math.floor(Math.random()*LED),cor.set(Math.random()>.25 ? (Math.random()>.2?0x74f5b0:0xffb46b) : 0x263056)); leds.instanceColor.needsUpdate = true; }
    pinta();
  });
  hero.classList.add('pronta'); window.passeio3d = vai; dispatchEvent(new Event('cena-pronta'));
}

/* ---------- Modelos ---------- */
function modelos() {
  const canvas = document.getElementById('modelo'), r = novo(canvas,true), cena = new T.Scene(), cam = new T.PerspectiveCamera(32,1,.1,60); cam.position.set(0,2.1,9.4); cam.lookAt(0,0,0);
  cena.add(new T.HemisphereLight(0xdfe6ff,0x6b5f8f,2.6)); const s = new T.DirectionalLight(0xffd9bf,3); s.position.set(-4,6,6); const c2 = new T.DirectionalLight(0x8fb4ff,1.6); c2.position.set(5,1,-3); cena.add(s,c2);
  const giram = [], tudo = {};
  const monta = (id,f) => { const k = new Kit(), g = new T.Group(); f(k,g); g.add(k.grupo()); g.visible = false; cena.add(g); tudo[id] = g; };
  monta('fibra',(k,g) => { g.position.x = -.5;
    const Z = Math.PI/2; k.p(cil(1,1,2.6,40),0x262b4a,-1.75,0,0,0,0,Z).p(cil(.86,.86,1.1,40),0xffc36b,-.05,0,0,0,0,Z).p(cil(.72,.72,.7,40),0xeef1fa,.75,0,0,0,0,Z).p(cil(.14,.14,3.4,16),0xf6f7fc,1.5,0,0,0,0,Z);
    for (let t=0;t<6;t++) { const a=t*Math.PI/3, y=Math.cos(a)*.45, z=Math.sin(a)*.45; k.p(cil(.2,.2,1,18),FIBRAS[t],1.45,y,z,0,0,Z); for (let i=0;i<6;i++) { const b=i*Math.PI/3+a, oy=Math.cos(b)*.09, oz=Math.sin(b)*.09, f = 1.25+(i%3)*.12; k.p(tubo(new T.CatmullRomCurve3([V(1.9,y+oy,z+oz),V(2.4,y*1.25+oy*2,z*1.25+oz*2),V(1.95+f,y*2.1+oy*4,z*2.1+oz*4)]),.026,14,6),FIBRAS[(i+t*2)%12]); k.l(new T.SphereGeometry(.045,8,6),0xc9f4ff,1.95+f,y*2.1+oy*4,z*2.1+oz*4); } }
  });
  monta('roteador',(k,g) => {
    k.p(box(3.7,.42,2.3),0xf4f6fd,0,-.8).p(box(3.3,.08,1.9),0xdfe4f4,0,-.56).p(box(3.72,.08,2.32),0x4d63e6,0,-.95); for (let i=0;i<9;i++) k.p(box(2,.03,.05),0xb8c0dc,0,-.51,-.7+i*.13);
    [-1.55,-.55,.55,1.55].forEach((x,i) => k.p(cil(.085,.11,2.3,12),0x2a3158,x,.45,-1.12,-.1,0,(i-1.5)*-.13).p(new T.SphereGeometry(.14,12,8),0x2a3158,x,-.68,-1.12)); [0,1,2,3,4].forEach(i => k.l(box(.09,.05,.04),[0x74f5b0,0x74f5b0,0x8fe9ff,0x74f5b0,0xffb46b][i],-.5+i*.25,-.76,1.17));
    for (let i=0;i<3;i++) { const o = new T.Mesh(new T.TorusGeometry(.7+i*.55,.035,8,48,Math.PI*.62),new T.MeshBasicMaterial({color:0x7fdcff,transparent:true,toneMapped:false})); o.rotation.z = Math.PI*.19; o.position.set(0,.75,-1.05); g.add(o); giram.push(t => { o.material.opacity = .2+.75*Math.max(0,Math.sin(t*2.6-i*.9)); }); }
  });
  monta('computador',(k,g) => {
    k.p(box(2,3.3,.1),0x2c3359,0,0,-1.55).p(box(2,.1,3.1),0x2c3359,0,1.65).p(box(2,.1,3.1),0x2c3359,0,-1.65).p(box(.1,3.3,3.1),0x3a4373,-1,0).p(box(2,3.3,.1),0x3a4373,0,0,1.55).l(box(.06,2.7,.04),0x8fe9ff,.7,0,1.62);
    k.p(box(.08,2.3,2.1),0x2f8f76,-.88,.35,-.3).p(box(.7,.85,.85),0xd9deee,-.5,.75,-.4); for (let i=0;i<6;i++) k.p(box(.6,.05,.95),0xaab2cf,-.5,.45+i*.12,-.4);
    [0,1].forEach(i => k.p(box(.36,1,.09),0x4d63e6,-.62,.75,.45+i*.2).l(box(.05,1,.09),0xff9f8c,-.42,.75,.45+i*.2)); k.p(box(.95,.3,2),0x5a66a8,-.35,-.35,-.35).l(box(.02,.06,1.5),0xc7a2ff,.14,-.35,-.35).p(box(1.6,.75,1.6),0x1f2442,0,-1.2,-.6).p(box(.9,.5,.7),0x8d97c2,-.2,-1.25,.9);
    const pas = (x,y,z,s) => { const f = new Kit(); for (let i=0;i<7;i++) { const a=i*Math.PI*2/7; f.p(box(.05,.52,.2),0xdfe4f6,0,Math.cos(a)*.32,Math.sin(a)*.32,a,.45); } f.p(cil(.12,.12,.1,14),0x4d63e6,0,0,0,0,0,Math.PI/2); const m = f.grupo(); m.position.set(x,y,z); m.scale.setScalar(s); g.add(m); giram.push(t => { m.rotation.x = t*5; }); k.p(new T.TorusGeometry(.62*s,.05,8,32),0x8fe9ff,x,y,z,0,Math.PI/2); }; pas(-.02,.75,-.4,.72); pas(.3,-.35,.25,.5); pas(.3,-.35,-.85,.5);
    const v = new T.Mesh(box(.03,3.2,3),new T.MeshStandardMaterial({color:0xbfe0ff,transparent:true,opacity:.1,depthWrite:false})); v.position.x = 1; g.add(v); g.userData.giro = -.95;
  });
  monta('switch',k => {
    [-.95,.05,1.05].forEach((y,u) => { k.p(box(4.4,.72,2),u===1?0x4d63e6:0x333c6b,0,y).p(box(4.3,.6,.05),0xe6eaf7,0,y,1.02); [-2.35,2.35].forEach(x => k.p(box(.3,.72,.1),0xaab2cf,x,y,1)); for (let i=0;i<24;i++) { const x=-1.95+(i%12)*.29, a=y+(i<12?.13:-.13); k.p(box(.21,.19,.05),0x20253f,x,a,1.05).l(box(.05,.03,.02),i%5?0x74f5b0:0xffb46b,x,a+.11,1.07); } [0,1].forEach(i => k.p(box(.26,.17,.08),0xaab2cf,1.75,y+.13-i*.26,1.05)); });
    [[-1.95,1.18,-1.66,.18,0],[-1.08,.92,-.79,-.08,2],[-.21,.18,-.5,-.82,3],[.66,-.08,.95,-1.08,4],[.95,1.18,.66,-.82,10]].forEach(([a,b,c,d,f]) => k.p(tubo(new T.CatmullRomCurve3([V(a,b,1.08),V(a,b-.05,1.5),V((a+c)/2,(b+d)/2-.2,1.85),V(c,d-.05,1.5),V(c,d,1.08)]),.05,26,8),FIBRAS[f]));
  });
  let atual = 'fibra', giro = .5, vel = 0, arrasta = null, ent = 0;
  const pinta = () => { const g = tudo[atual], e = 1-Math.pow(1-ent,3); g.rotation.y = giro+(g.userData.giro||-.35); g.rotation.x = .1; g.scale.setScalar((.55+.45*e)*(atual==='fibra'?.8:1)); r.render(cena,cam); };
  new ResizeObserver(() => { const w = canvas.clientWidth||1, h = canvas.clientHeight||1; r.setSize(w,h,false); cam.aspect = w/h; cam.fov = w/h < 1.1 ? 42 : 32; cam.updateProjectionMatrix(); pinta(); }).observe(canvas);
  window.mostraModelo = id => { Object.entries(tudo).forEach(([n,g]) => { g.visible = n === id; }); atual = id; ent = calmo ? 1 : 0; giro = 0; vel = 0; pinta(); };
  mostraModelo(document.querySelector('[data-modelo][aria-selected=true]')?.dataset.modelo || 'fibra');
  canvas.addEventListener('pointerdown',e => { arrasta = e.clientX; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove',e => { if (arrasta===null) return; vel = (e.clientX-arrasta)*.01; giro += vel; arrasta = e.clientX; if (calmo) pinta(); }); ['pointerup','pointercancel'].forEach(n => canvas.addEventListener(n,() => { arrasta = null; }));
  if (!calmo) laco(canvas,(t,dt) => { ent = Math.min(1,ent+dt*1.8); if (arrasta===null) { vel *= .94; giro += vel+Math.sin(t*.55)*.0035; } giram.forEach(f => f(t)); pinta(); });
}

try { cidade(); } catch (e) { console.warn('Cena 3D indisponível; a imagem estática continua no lugar.',e); }
try { modelos(); } catch (e) { document.querySelector('.bancada')?.classList.add('sem3d'); }
