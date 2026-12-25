// A. Print, upgraded: a comic cover. Brush-weight ink, hard light with spot blacks, dots only where light turns to shadow, and colour that fades into the distance.
import * as T from 'three';
import { hallShape, addHall } from './hall.js';
const PAL = { navy: '#2c4a7c', navy2: '#25406e', coral: '#f58d6c', coral2: '#ea7d5c', cream: '#ffe9c9', cream2: '#f6d9b0', sky: '#a9dcf0', sky2: '#8fcfe8', brick: '#d98a6e', concrete: '#b9b4c4', steel: '#5a6a96', dark: '#241d4d', white: '#fff6e8', wood: '#e3ae72', plaster: '#fbe3c6', rope: '#fff6e8', green: '#4f8f78', holdN: '#2f4f8c', holdC: '#fff1da', holdS: '#6fbbdd', holdK: '#cf5a44', window: '#eaf8ff', lamp: '#fff6d6' };
const PEN = (w = '1.') => `{ vec3 e=mat3(viewMatrix)*vN; vec2 d=normalize(e.xy+1e-5); float k=.45+1.05*smoothstep(-.7,.9,dot(d,vec2(.55,-.83))); gl_Position.xy+=d*uW*k*${w}*(uRes.y/uRes.x>1.2?uRes.x/460.:uRes.y/569.)*2./uRes*gl_Position.w; gl_Position.z+=.0006*gl_Position.w; }`;
export default {
  key: 'a', fov: 46, back: '#a9dcf0', light: [-.80, .95, .60], drift: 1,
  pics: [['uFig', 'a_fig.webp', 0, 4], ['uWall', 'a_wall.webp', 1, 8], ['uHall', 'a_hall.webp', 0, 2], ['uFolk', 'a_folk.webp', 0, 1]],
  view: { home: (s, wide) => ({ at: [wide ? .6 : .1, 2.62, .2], h: wide ? 5.3 : 4.9, w: 2.7, dir: [.20, -.10], roll: .05 }), climb: (s, wide) => ({ at: [s.cam.p[0] + (wide ? .52 : .02), s.cam.p[1] + .38, .2], h: 4.7, w: 2.75, dir: [.26, -.26], roll: .06 }) },
  quiet: ['#8fcfe8', '#fff1da', '#7cc3e2'], grow: u => .7 + u * .9, life: .9, puffs: .75, puffSize: 1.25, shards: 1, starFor: .62, starSize: 1.12, dot: 4.6, ink: 'void main(){ gl_FragColor=vec4(.105,.078,.25,1.); }', inkClip: PEN(), holdInk: 3.1, figInk: 2.5,
  glsl: `
const vec3 INK=vec3(.105,.078,.25);
float dots(float v){ vec2 q=mat2(.7071,.7071,-.7071,.7071)*gl_FragCoord.xy/uDot; q=fract(q)-.5; float d=length(q)*1.25, a=1.3/uDot; return smoothstep(d-a,d+a,v); } // 0 is all shadow, 1 is all light, dots of each in between
float turn(float v, float at, float w){ return dots(clamp((v-at)/w+.5,0.,1.)*1.12-.06); }
vec3 dusk(vec3 c){ return c*vec3(.56,.55,.86); } // colours in shadow turn violet
// sunlight falling through the high windows: slanted panes with bars between
float panes(vec2 p, float y0){ vec2 q=vec2(p.x+(p.y-y0)*.42,p.y-y0); vec2 f=vec2(fract(q.x/1.9+.18)*1.9,fract(q.y/2.9+.4)*2.9); float b=min(min(f.x-.0,1.9-f.x),min(f.y,2.9-f.y)); float m=min(abs(f.x-.95),abs(f.y-1.45)*1.3); return min(b*1.6,m*2.4); }
`,
  wall: `
void main(){
  float id=floor(vA.x*255.+.5), y=vUv.y; vec2 p=vUv; vec3 N=normalize(vN), c;
  if(id>1.5&&id<2.5){ float k=fract(vUv.x*3.5); c=mix(vec3(.96,.80,.56),vec3(.80,.56,.36),step(.5,k)); c=mix(c,INK,smoothstep(.10,.06,abs(k-.5))*.9); gl_FragColor=vec4(c,1.); return; }
  if(id>2.5){ gl_FragColor=vec4(INK,1.); return; }
  vec2 s=vec2((p.x+2.3)/1.81+(id>.5?.37:0.), p.y/4.25+.13), cell=floor(s), f=fract(s); vec2 u=vec2(p.x/2.4,-p.y/2.4)+cell*vec2(.37,.61); vec3 t=texture2D(uWall,h21(cell)>.5?u:vec2(1.-u.x,u.y)).rgb, w=texture2D(uWall,p*.17+.3).rgb;
  c=mix(vec3(.655,.862,.945),vec3(.60,.825,.925),h21(cell+id*3.)); c=mix(c,vec3(.78,.925,.965),t.g*.55);
  float aa=fwidth(p.x)+.001, far=smoothstep(.022,.008,aa);
  float sh=shadow(3.2), nl=max(dot(N,normalize(uL)),0.), sun=smoothstep(-.02,.16,panes(p,uCam.y*.9)+(t.b-.5)*.07);
  if(id>.5) sun*=.0; float lit=turn(min(sh,mix(.62,1.,sun)),.58,.34); // broad window light is soft at the edge, the climber's own shadow is hard
  float own=turn(sh,.5,.30); vec3 day=c*mix(.93,1.05,sun), shade=mix(dusk(c)*1.16,vec3(.46,.55,.86),.45); vec3 o=mix(day,shade,(1.-sun)*.30*(1.-dots(sun)*.0)); o=mix(mix(shade,vec3(.36,.42,.76),.25),o,own);
  float edge=1.-smoothstep(.0,.05,abs(sun-.5)); o=mix(o,vec3(1.),sun*.12*own);
  o=mix(o,mix(o,INK,.62),(1.-t.r)*.55*far); // grain, drawn
  vec2 e=min(f,1.-f)*vec2(1.81,4.25); float d=min(e.x,e.y), wob=(w.b-.5)*.012; o=mix(o,INK,1.-smoothstep(.007+wob*.5,.007+wob*.5+aa*1.3,d)); o=mix(o,vec3(1.),(1.-smoothstep(.0,aa*1.2,abs(d-.026)))*.6*step(f.y,.5));
  vec2 g=vec2(p.x+(mod(floor(p.y/.44),2.)>.5?.22:0.),p.y), h=(fract(g/.44)-.5)*.44; float r=length(h); o=mix(o,INK,1.-smoothstep(.017,.017+aa*1.2,r)); o=mix(o,vec3(1.),(1.-smoothstep(.0,aa*1.3,abs(r-.030)))*step(h.y,.0)*.75);
  o=mix(o,mix(o,INK,.42),uDim); gl_FragColor=vec4(o,1.);
}`,
  marks: `
void main(){ float r=length(vUv), k=floor(vA.y+.5), a=0.; vec3 c=vec3(1.); vec2 q=vUv;
  if(k<.5){ a=0.; }
  else if(k<1.5){ float n=vn(q*3.+vA.w*40.)*.6+vn(q*10.+vA.w*70.)*.4; a=step(.10,smoothstep(1.,.2,r)*smoothstep(.40,.72,n)*vA.z*1.3-.1)*.85; }
  else if(k<2.5){ float n=vn(vec2(q.x*3.+vA.w*30.,q.y*7.)); a=step(.5,smoothstep(1.,.3,abs(q.x))*smoothstep(.9,.0,abs(q.y+.4*q.x*q.x))*(.55+n))*.8*vA.z; c=INK; }
  else { a=1.-smoothstep(.36,.42,r); c=INK; }
  if(a<.01) discard; gl_FragColor=vec4(c,a); }`,
  hold: `
void main(){ vec3 V=normalize(uCam-vW), N=normalize(vN), L=normalize(uL), c=uC; float me=step(.5,vA.y*255.), ao=vA.x; vec2 gp=abs(N.y)>.62?vec2(vUv.x,vW.z):abs(N.x)>.62?vec2(vW.z+9.,vUv.y):vUv;
  if(me>.5) c=vec3(.66,.68,.80); float g=vn(gp*30.)*.55+vn(gp*70.)*.45; float nl=dot(N,L)+(g-.5)*.10*(1.-me), sh=shadow(2.); float v=min(nl*.5+.5,.28+sh*.8)-(1.-ao)*.45;
  float a=turn(v,.52,.17), b=turn(v,.33,.08); vec3 dk=mix(c*c,c*vec3(.74,.50,.74),.6), o=mix(mix(dk*.70,INK,.25),mix(c*c*.6+c*.38,dk,.35),b); o=mix(o,c,a); o=mix(o,min(vec3(1.),c*1.12+.10),step(.86,nl)*step(.5,sh)*(1.-me));
  float pit=smoothstep(.27,.20,g)*(1.-me); o=mix(o,mix(c*c*.6,INK,.45),pit*.85); float ch=vA.z*smoothstep(.35,.6,vn(gp*8.+3.)*.65+g*.35); o=mix(o,vec3(1.,.99,.97),step(.33,ch)*.92*(1.-me)*mix(.55,1.,a)); // pits, and chalk where hands go
  vec3 H=normalize(L+V); o=mix(o,vec3(1.),step(.965-.0*g,dot(N,H)+(g-.5)*.02)*step(.5,sh)*(1.-me)); float rim=step(.62,1.-max(dot(N,V),0.))*step(.2,dot(N,normalize(vec3(.9,.1,.2))))*step(ao,1.)*step(.6,ao); o=mix(o,min(vec3(1.),c+vec3(.35,.30,.30)),rim*(1.-me)*.85);
  gl_FragColor=vec4(o,1.); }`,
  fig: `
void main(){ vec4 t=texture2D(uFig,vUv); float m=floor(vA.y*255.+.5);
#ifdef HAIR
  if(t.a<.42) discard;
#endif
  vec3 V=normalize(uCam-vW), N=normalize(vN), L=normalize(uL), c=t.rgb; if(!gl_FrontFacing) N=-N; float ao=vA.x, nl=dot(N,L), sh=shadow(1.4), v=min(nl*.5+.5,.26+sh*.8)-(1.-ao)*.42; vec3 o;
  float side=dot(N,normalize(vec3(.92,.10,-.05))), fr=1.-max(dot(N,V),0.);
  if(m<.5){ float a=turn(v,.545,.11), b=turn(v,.34,.07); c=c*1.22; vec3 lo=c*vec3(.60,.44,.56); o=mix(mix(lo*.72,INK,.30),lo,b); o=mix(o,c,a); o=mix(o,min(vec3(1.),c*1.22+vec3(.13,.07,.03)),step(.80,nl)*step(.5,sh)); o=mix(o,vec3(1.,.90,.80),step(.955,dot(N,normalize(L+V)))*step(.5,sh)*.8); }
  else if(m<1.5){ float a=turn(v,.50,.14), b=turn(v,.27,.06); vec3 lo=c*vec3(.66,.40,.58); if(c.b>c.r) lo=c*vec3(.46,.44,.72); o=mix(mix(lo*.55,INK,.55),lo,b); o=mix(o,c,a); o=mix(o,min(vec3(1.),c*1.12+.05),step(.82,nl)*step(.5,sh)); }
  else if(m<2.5){ float a=turn(v,.5,.12); o=mix(c*vec3(.52,.42,.62),c,a); o=mix(o,vec3(1.),step(.95,dot(N,normalize(L+V)))*step(.5,sh)*.9); }
  else { float a=step(.44,v); o=mix(INK*.85,c,a*step(.20,c.r)); o=mix(INK,o,step(.5,a*step(.20,c.r))); }
  float rim=step(.60-.10*step(2.5,m),fr)*step(.40,side)*step(.45,ao); o=mix(o,m<.5?vec3(1.,.80,.62):m<1.5?min(vec3(1.),t.rgb+.42):vec3(.72,.74,1.),rim*.95); // light coming round from the hall
  gl_FragColor=vec4(o,1.); }`,
  folk: `
void main(){ vec4 t=texture2D(uFolk,vUv,-.5); if(t.a<.4) discard; vec3 N=normalize(vN), V=normalize(uCam-vW); if(!gl_FrontFacing) N=-N; vec3 c=t.rgb, L=normalize(vec3(-.7,.8,.5)); float v=dot(N,L)*.5+.5-(1.-vA.x)*.5, a=turn(v,.52,.14); vec3 o=mix(c*vec3(.55,.48,.80),min(vec3(1.),c*1.08),a);
  float nv=abs(dot(N,V)); o=mix(INK,o,smoothstep(.17,.25,nv)); float far=clamp((-vW.z-3.)*.05,0.,.42); o=mix(o,vec3(.74,.80,.93),far*.75); o=mix(o,mix(o,INK,.6),uDim); gl_FragColor=vec4(o,1.); }`,
  under: `void main(){ float r=length(vUv-.5)*2.; if(r>.72) discard; gl_FragColor=vec4(INK,.55); }`,
  // the starburst, with a brush-cut edge and a second, broken ring of rays
  star: `
void main(){ vec2 q=vUv*2.-1.; float r=length(q), a=atan(q.y,q.x), k=a*2.0690143+uAge*.0, i=floor(k), f=abs(fract(k)-.5)*2.; float l=.60+.30*h21(vec2(i,3.)); float edge=mix(.44,l,pow(f,1.25)); float in_=smoothstep(1.5,0.,uAge); edge*=.94+.06*in_; float w=fwidth(r)*1.2+.002; float o=smoothstep(edge+.048,edge+.048-w,r); if(o<.02){ float k2=a*6.4, f2=abs(fract(k2)-.5)*2.; float s=step(.86,f2)*step(edge+.08,r)*step(r,edge+.08+.22*h21(vec2(floor(k2),7.))); if(s<.5) discard; gl_FragColor=vec4(INK,1.-smoothstep(.25,.5,uAge)); return; }
  vec3 c=mix(INK,vec3(1.),smoothstep(edge-.004,edge-.004-w,r)); float r2=r/edge; c=mix(c,mix(vec3(1.),uTier,.42),step(.5,smoothstep(edge-.004,edge-.004-w,r))*(1.-dots(1.62-r2*1.05))*step(.62,r2)); gl_FragColor=vec4(c,o); }`,
  chalk: `float blob(vec2 q, vec2 c, float r){ return length(q-c)-r; }
void main(){ vec2 q=gl_PointCoord*2.-1.; float sm=step(vb.x,.05), u=vb.z; if(vb.y<.04) discard; float A=vb.w*2.4; float k=1.-u*u*.75; vec2 e=vec2(cos(A),sin(A)); float d=blob(q,vec2(0.),.50*k); d=min(d,blob(q,e*.40,.36*k)); d=min(d,blob(q,vec2(-e.y,e.x)*.42,.30*k)); d=min(d,blob(q,-e*.44+vec2(.08,.1),.27*k)); d=min(d,blob(q,vec2(e.y,-e.x)*.38,.24*k)); if(sm>.5) d=length(q)-.8*k; if(d>0.) discard;
  float w=(sm>.5?2.6:3.4)*uRes.y/569./max(px,6.); w=min(w,.22); float s=blob(q,vec2(-.14,-.18),.56*k); vec3 c=mix(vec3(1.),vec3(.78,.84,.98),step(0.,s)); if(sm>.5) c=vc; c=mix(vec3(.105,.078,.25),c,step(d,-w)); gl_FragColor=vec4(c,1.); }`,
  async hall(kit) {
    const { g, h } = await hallShape(kit), pal = { value: h.names.map(n => new T.Color().setStyle(PAL[n] || '#ffffff', T.LinearSRGBColorSpace)) }, n = h.names.length, W = h.names.indexOf('window'), Lm = h.names.indexOf('lamp'), B = h.names.indexOf('brick');
    addHall(kit, g, kit.mat(`void main(){ int id=int(vA.x*255.+.5); vec3 c=uPal[id]; float l=texture2D(uHall,vUv).r, d=-vW.z, far=clamp((d-5.)*.045,0.,.62); float a=dots(clamp((l-.30)/.26,0.,1.)*1.12-.06);
      if(id==${W}){ c=mix(vec3(1.),vec3(.70,.90,.98),smoothstep(5.,14.,vW.y+sin(vW.x*.9)*1.2)); a=1.; } else if(id==${Lm}) a=1.;
      if(id==${B}){ vec2 q=vec2(vW.x/.9+mod(floor(vW.y/.32),2.)*.5,vW.y/.32), f=fract(q); float hh=h21(floor(q)); c=mix(c,c*vec3(.86,.78,.82),step(.72,hh)); float ln=step(f.y,.08)+step(f.x,.03); c=mix(c,c*vec3(.72,.58,.68),min(1.,ln)*step(.45,h21(floor(q)+7.))); }
      vec3 o=mix(c*vec3(.60,.56,.86),c,a); o=mix(o,vec3(.76,.86,.97),far*.72); o=mix(o,mix(o,INK,.6),uDim); gl_FragColor=vec4(o,1.); }`, { fpars: `uniform vec3 uPal[${n}];`, uniforms: { uPal: pal } }));
    // pen lines along every edge: thick and dark close up, thin and blue far off
    const b = new Int16Array(await kit.get('edges.bin')), m = b.length / 7, A = new Float32Array(m * 3), E = new Float32Array(m * 3); for (let i = 0; i < m; i++) for (let k = 0; k < 3; k++) { A[i * 3 + k] = b[i * 7 + k] / 1400; E[i * 3 + k] = b[i * 7 + 3 + k] / 1400; }
    const q = new T.InstancedBufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); q.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); q.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); q.setIndex([0, 1, 2, 0, 2, 3]); q.setAttribute('ea', new T.InstancedBufferAttribute(A, 3)); q.setAttribute('eb', new T.InstancedBufferAttribute(E, 3)); q.instanceCount = m;
    addHall(kit, q, kit.mat('void main(){ gl_FragColor=vec4(mix(mix(INK,vec3(.40,.47,.74),vA.x),INK,uDim),1.); }', { attr: 'attribute vec3 ea, eb;', side: T.DoubleSide, clip: `{ vec4 A=projectionMatrix*viewMatrix*vec4(ea,1.), B=projectionMatrix*viewMatrix*vec4(eb,1.); if(A.w<.3||B.w<.3){ gl_Position=vec4(2.,2.,2.,1.); } else { vec2 d=normalize((B.xy/B.w-A.xy/A.w)*uRes+1e-4); gl_Position=mix(A,B,position.x); float far=clamp((gl_Position.w-9.)*.055,0.,1.), px=mix(2.1,.75,far)*(uRes.y/uRes.x>1.2?uRes.x/460.:uRes.y/569.)*(1.+.35*(position.x-.5)); gl_Position.xy+=vec2(-d.y,d.x)*position.y*px/uRes*gl_Position.w; gl_Position.z-=.0007*gl_Position.w; vA=vec4(far); } }` }), 3.35);
  }
};
