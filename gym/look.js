// B. Graphic novel: painted. Low evening sun from the right, cool shadows, haze you can see the light in, brush marks everywhere, and one thin broken line round the climber and the holds.
import * as T from 'three';
import { hallShape, addHall, shafts, motes } from './hall.js';
export default {
  key: 'b', fov: 30, back: '#8d93b8', light: [1.05, .62, .80], drift: 1.3,
  pics: [['uWall', 'wall.webp', 1, 1, 'wall_s.webp'], ['uFig', 'fig.webp', 0, 2, 'fig_s.webp'], ['uRel', 'fig_n.webp', 0, 1], ['uMop', 'mop.webp', 0, 2, 'mop_s.webp', 1]], hallPic: ['hall.webp', 0, 2], folkPic: ['folk.webp', 0, 1], chip: '#aebfcb',
  look: [-.03, .05], // which side a climb is seen from
  // what each view looks at, how much of it must fit, and which side it's seen from
  view: { home: (s, wide) => ({ at: [s.cam.p[0] + (wide ? .2 : 0), s.cam.p[1] - .5, .2], h: wide ? 4.4 : 4.2, w: 2.6, dir: [-.03, .08] }), climb: (s, wide) => ({ at: [s.cam.p[0] + (wide ? .18 : .02), s.cam.p[1] - .64, .2], h: 4.2, w: 2.6, dir: [-.03, .05] }), route: s => { const n = s.spots.length, lo = 1.4, hi = Math.max(s.spots[n - 1][1] + 1.2, 6); return { at: [.1, (lo + hi) / 2, .2], h: hi - lo, w: 3, dir: [-.05, .02] }; }, dress: () => ({ at: [-1.4, 1.47, 1.75], h: 3.25, w: 1.18, dir: [-.05, .02] }), icon: s => ({ at: [s.cam.p[0] - .2, s.cam.p[1] + .3, .2], h: 2.3, w: 2.1, dir: [-.05, .02] }), right: s => ({ at: [s.cam.p[0], s.cam.p[1] - .64, .35], h: 4.15, w: 2.6, dir: [.94, .04, .34] }), left: s => ({ at: [s.cam.p[0], s.cam.p[1] - .64, .35], h: 4.15, w: 2.6, dir: [-.94, .04, .34] }) },
  quiet: ['#86b3cc', '#e8d3b4', '#6d9dbd'], grow: u => .55 + u * 2.3, life: 1.8, puffs: 1.1, puffSize: 1.7, shards: 1, starFor: 1.3, starSize: 1.45,
  ink: '\n#ifdef FIG\n#define CUT if(uKit.x>.5&&vR.z>5.&&vR.y>2.800-.30*(vR.z-9.)) discard;\n#else\n#define CUT\n#endif\nvoid main(){ CUT vec2 p=vW.xy*vec2(9.,7.); float n=texture2D(uWall,p*.13).r; if(n<.27) discard; gl_FragColor=vec4(.20,.11,.16,1.); }', holdInk: 1.25, figInk: 1.35,
  inkClip: `{ vec3 e=mat3(viewMatrix)*vN; vec2 d=normalize(e.xy+1e-5); float k=.35+1.1*vn(vW.xy*vec2(5.,4.)); gl_Position.xy+=d*uW*k*(uRes.y/uRes.x>1.2?uRes.x/460.:uRes.y/569.)*2./uRes*gl_Position.w; gl_Position.z+=.0006*gl_Position.w; }`,
  glsl: `
const vec3 GOLD=vec3(1.,.80,.52), COOL=vec3(.47,.55,.80);
// paint: light and shade meet along a brushed edge, not a smooth fade
float brush(vec2 p){ return texture2D(uWall,p).r-.5; }
vec3 lay(vec3 c, float l, vec3 warm, vec3 cool){ vec3 sh=c*cool, li=c*warm; vec3 o=mix(sh,li,l); o+=vec3(.30,.05,-.02)*c*smoothstep(0.,.5,l)*smoothstep(1.,.5,l)*.9; return o; } // a warmer band where they meet
vec3 paper(vec3 c){ float g=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(g),c,1.10),0.,1.); }
vec3 air(vec3 c, float z){ float f=clamp((-z-2.)*.034,0.,.55); return mix(c,vec3(.93,.76,.66),f); }
`,
  // the wall's own paint, once: colour in rgb, how rough the brush was in a
  bake: `
void main(){ vec2 s=vec2((p.x+2.3)/1.81, p.y/4.25), cell=floor(s), f=fract(s); vec3 t=texture2D(uWall,p*.30+cell*.31).rgb, u=texture2D(uWall,p.yx*.11+.2).rgb, w=texture2D(uWall,p*.8).rgb, c=mix(vec3(.46,.68,.82),vec3(.66,.84,.92),t.r*.75+u.r*.25);
  c=mix(c,vec3(.80,.80,.74),smoothstep(.45,1.,t.g)*.40); c=mix(c,vec3(.42,.56,.74),smoothstep(.55,.0,u.g)*.35); c*=.95+.09*h21(cell);
  vec2 e=min(f,1.-f)*vec2(1.81,4.25); float d=min(e.x,e.y); c=mix(c,vec3(.20,.18,.32),(1.-smoothstep(.010,.016,d+(w.r-.5)*.012))*.72);
  vec2 g=vec2(p.x+(mod(floor(p.y/.425),2.)>.5?.21:0.),p.y), h=(fract(g/.425)-.5)*.425; float r=length(h)+(w.r-.5)*.008; c=mix(c,vec3(.19,.17,.30),(1.-smoothstep(.013,.019,r))*.85); c=mix(c,c*1.18+.03,(1.-smoothstep(.0,.014,abs(length(h-vec2(.004,-.006))-.027)))*.5);
  gl_FragColor=vec4(c,t.r); }`,
  wall: `
void main(){
  float id=floor(vA.x*255.+.5), y=vUv.y; vec2 p=vUv; vec3 c;
  if(id>2.5){ gl_FragColor=vec4(.36,.26,.34,1.); return; }
  vec4 t=texture2D(uBake,id>1.5?vec2(.1,y*.2):vec2((p.x-PANEL.x)*PANEL.y,p.y*PANEL.z));
  if(id>1.5){ float k=fract(vUv.x*3.5); c=mix(vec3(.98,.78,.50),vec3(.86,.58,.34),smoothstep(.45,.55,k))*(.85+.3*t.a)*1.08; gl_FragColor=vec4(paper(c),1.); return; }
  // the evening sun comes in low from the right, broken up by the window bars
  float e_=(t.a-.5)*.34, pool=0.; if(id<.5){ vec2 q=vec2(p.x*.93-p.y*.30,p.y+p.x*.46-uCam.y*.86); pool=smoothstep(2.7,1.2,abs(q.y-.35)+e_); if(pool>.004){ float bars=smoothstep(.05,.16,abs(fract(q.y/1.25+.30)-.5)*1.25+e_*.10)*smoothstep(.02,.12,abs(fract(q.x/1.55+.12)-.5)*1.55+e_*.10); pool*=mix(.55,1.,bars)*smoothstep(.30,.62,shadow(7.)+e_*.8); } }
  vec3 o=lay(t.rgb,pool,vec3(1.20,1.04,.98),vec3(.60,.68,.88)); o=mix(o,vec3(1.,.90,.76)*(.86+.26*t.a),pool*.46*smoothstep(.35,.5,t.b)); o=mix(o,o*vec3(.86,.86,1.),smoothstep(.2,2.6,uCam.y-p.y+.5)*.5);
  o=mix(o,o*vec3(.62,.58,.76),uDim); gl_FragColor=vec4(paper(o),1.);
}`,
  marks: `
void main(){ float r=length(vUv), k=floor(vA.y+.5), a=0.; vec3 c=vec3(1.); vec2 q=vUv;
  if(k<.5){ a=exp(-r*r*3.2)*.55*vA.z; c=vec3(.22,.17,.36); }
  else if(k<1.5){ float n=texture2D(uWall,q*.16+vA.w).r*.6+vn(q*4.+vA.w*40.)*.4; a=smoothstep(1.,.15,r)*smoothstep(.36,.66,n)*vA.z*.85; c=vec3(.98,.95,.90); }
  else if(k<2.5){ float n=vn(vec2(q.x*2.+vA.w*30.,q.y*5.)); a=smoothstep(1.,.3,abs(q.x))*smoothstep(1.,.0,abs(q.y+.4*q.x*q.x))*smoothstep(.25,.7,n)*vA.z*.6; c=vec3(.24,.18,.30); }
  else { a=(1.-smoothstep(.34,.44,r))*.9; c=vec3(.17,.14,.27); }
  gl_FragColor=vec4(c,a); }`,
  hold: `
void main(){ vec3 V=normalize(uCam-vW), N=normalize(vN), L=normalize(uL), c=uC; float me=step(.5,vA.y*255.), ao=vA.x; vec2 gp=abs(N.y)>.62?vec2(vUv.x,vW.z):abs(N.x)>.62?vec2(vW.z+9.,vUv.y):vUv; if(me>.5) c=vec3(.55,.50,.55);
  vec3 t=texture2D(uWall,gp*.62).rgb; float b=(t.r-.5); N=normalize(N+vec3(b,b*.6,0.)*.34*(1.-me)); c*=1.+b*.30; c=mix(c,c*c*1.05,.18); float ch=vA.z*smoothstep(.25,.62,t.r*.5+t.g*.25+t.b*.4); c=mix(c,vec3(.98,.94,.87),ch*.75*(1.-me));
  float sh=smoothstep(.2,.7,shadow(3.)+b*.3), l=smoothstep(.02,.42,dot(N,L)+b*.12)*sh; vec3 o=lay(c,l,vec3(1.18,1.05,.88),mix(vec3(.52,.48,.72),vec3(.62,.64,.86),N.y*.5+.5)); o*=mix(.60,1.,ao); o+=GOLD*.55*smoothstep(.90,.985,dot(N,normalize(L+V)))*sh*(1.-me*.3); o+=vec3(.55,.62,.90)*.16*pow(1.-max(dot(N,V),0.),2.5)*(1.-l)*ao;
  gl_FragColor=vec4(paper(o),1.); }`,
  fig: `
void main(){ float m=floor(vA.y*255.+.5); vec4 t=m>7.5?texture2D(uMop,vUv):texture2D(uFig,vUv); vec3 k=t.rgb;
#ifdef HAIR
  if(t.a<.42) discard;
#endif
  if((m==3.||m==6.||m>7.5)&&under(vR)) discard;
  // the picture's own colours turned into the ones chosen in the locker
  float g=dot(k,vec3(.3,.59,.11)), rl=floor(vA.w*255.+.5); vec4 look_=vec4(1.,0.,0.,0.);
  if(m<.5){ float bare=mix(1.,smoothstep(.16,.40,g/.232),smoothstep(2.60,2.66,vR.y)); k=mix(uHair.rgb*(uHair.a>.5?.42:.62)*(.6+g*3.),uSkin.rgb*pow(max(k,.004)/vec3(.376,.18,.125),vec3(uSkin.a)),bare); if(uKit.y>.5){ vec2 q=vR.xy*78., i=floor(q), f=fract(q)-.5-(vec2(h21(i),h21(i+7.))-.5)*.6; float on=smoothstep(.30,.16,length(f))*step(.45,h21(i+3.))*step(vR.z,-.175)*smoothstep(.110,.075,abs(vR.x))*smoothstep(2.700,2.722,vR.y)*smoothstep(2.782,2.762,vR.y); k=mix(k,k*vec3(.60,.46,.42),on*.85); } }
  else if(rl>16.5){ look_=vec4(0.,.22,rl>17.5&&rl<18.5?1.1:0.,0.); if(rl<18.5) k=texture2D(uFlat,vF).rgb; else if(uHat.a>1.5) k=mix(k,uHat.rgb*clamp(g/.85,.3,1.15),smoothstep(.35,.55,g)); else if(uHat.a>0.) k=mix(k,uHat.rgb*clamp(g/uHat.a,.35,1.5),smoothstep(.10,.28,max(k.r,max(k.g,k.b))-min(k.r,min(k.g,k.b)))); } // shoes, chalk bags and hats
  else if(rl>.5){ float lg=step(8.5,rl), r=rl-lg*8.; look_=lg>.5?uLegLook:uTopLook; float w=m<1.5?clamp(mix(k.r,.99,step(.42,k.g)*step(k.r,1.1))/.99,.6,1.1):vUv.y>.875?.45+g*.9:clamp(.42+.58*g/.35,.4,1.7); if(m<1.5&&vUv.x>.60&&vUv.x<.69&&vUv.y>.055&&vUv.y<.165) w=max(w,.93); vec3 c=r<1.5?texture2D(uFlat,vF).rgb:r<4.5?(lg>.5?uDye[int(r+1.5)]:uDye[int(r-1.5)]):r<5.5?uSkin.rgb*.84:r<6.5?(lg>.5?uDye[3]:uDye[0])*.50:uDye[1]; if(r>4.5&&r<5.5){ m=0.; w=1.; } k=c*mix(1.,w,min(1.,look_.x)); }
  else if(m<2.5){ float y=smoothstep(.35,.6,k.r-k.b)*step(vUv.x,.75); if(uShoe.a<.5) k=mix(k,uShoe.rgb*clamp(g/.75,.5,1.15),y); if(uTrim.a>.5&&vUv.x<.75) k=mix(k,uTrim.rgb*clamp(.55+g*2.2,.5,1.2),smoothstep(.04,.14,k.b-max(k.r,k.g))); }
  else if(m==3.){ if(uHair.a<.5) k=uHair.rgb*clamp(g/.165,.35,1.9)*.80; }
  else if(m==6.){ k=uHair.rgb*(uHair.a>.5&&uKit.z<.5?.55:1.)*(uKit.z>.5?1.05:mix(.80,1.25,clamp((g-.45)*2.6,0.,1.))); }
  else if(m==7.){ k=uHair.rgb*.55; }
  else if(m>7.5) k=uHair.rgb*(uHair.a>.5?.6:1.)*(.45+g*1.15);
  vec3 V=normalize(uCam-vW), N=normalize(vN), L=normalize(uL), c=k; if(!gl_FrontFacing) N=-N; if(m==4.) m=1.; else if(m==5.) m=2.; else if(m==6.&&uKit.z>.5) m=1.; float ao=vA.x, b=texture2D(uWall,vUv*3.1).r-.5;
  vec2 r=(texture2D(uRel,vUv).rg*2.-1.); vec3 dx=dFdx(vW), dy=dFdy(vW); vec2 ux=dFdx(vUv), uy=dFdy(vUv); vec3 a=cross(dy,N), b2=cross(N,dx), Tn=a*ux.x+b2*uy.x, Bn=a*ux.y+b2*uy.y; float iv=inversesqrt(max(max(dot(Tn,Tn),dot(Bn,Bn)),1e-12)); if(m<2.5&&vUv.y<.75) N=normalize(N+(Tn*r.x-Bn*r.y)*iv*(m<.5?.25*step(rl,.5):1.1*look_.x)); N=normalize(N+vec3(b,-b,b)*.16);
  float sh=smoothstep(.15,.75,shadow(2.2)+b*.25), nl=dot(N,L), l=smoothstep(-.02,.50,nl+b*.10)*sh, fr=1.-max(dot(N,V),0.); vec3 o;
  if(m<.5){ c=c*1.34; o=lay(c,l,vec3(1.28,1.08,.86),vec3(.58,.50,.66)); o+=GOLD*.28*smoothstep(.80,.97,dot(N,normalize(L+V)))*sh; }
  else if(m<1.5){ c*=1.04;
    if(rl>.5){ float fo=clamp((texture2D(uFold,vF).r-.502)*2.6,-1.,1.)*(1.-look_.y*.35), wash=texture2D(uWall,vF*vec2(2.3,1.45)).g-.5, dab=texture2D(uWall,vF*vec2(7.,4.4)+.3).r-.5; l=smoothstep(-.02,.50,nl+b*.10+fo*.50+dab*.10)*sh; // light and shade break along the folds, and bright dye keeps room for the light
      c*=mix(vec3(1.),vec3(.60,.55,.78),max(0.,-fo)*.72); c+=(c*.22+vec3(.07,.05,.03))*max(0.,fo)*(.35+.65*sh); c*=(1.-.13*smoothstep(.65,1.05,max(c.r,max(c.g,c.b))))*(1.+wash*.46+dab*.14); c=mix(c,c.brg*vec3(.9,.9,1.)+c*.35,max(0.,-wash)*.10); } float fz=texture2D(uWall,vR.xy*vec2(5.3,6.1)+vR.z*3.).r-.5; c*=1.+fz*look_.z*.55; float sf=min(1.,look_.z)*.16; l=mix(l,smoothstep(-.25,.75,nl+fz*.35)*sh,min(1.,look_.z)); o=lay(c,l,vec3(1.18,1.05,.88),vec3(.56,.52,.76)); float hi=max(dot(N,normalize(L+V)),0.); o+=(GOLD*.6+c*.4)*look_.y*(.55*smoothstep(.86,.97,hi+b*.03)*sh+.16*smoothstep(.55,.9,dot(N,normalize(vec3(-.6,.7,.3))))); o+=c*sf*pow(fr,2.)*(.5+l); }
  else if(m<2.5){ o=lay(c,l,vec3(1.15,1.04,.9),vec3(.52,.50,.72)); o+=GOLD*.35*smoothstep(.88,.98,dot(N,normalize(L+V)))*sh; }
  else { o=lay(c*1.25,l,vec3(1.25,1.02,.86),vec3(.58,.56,.86)); vec3 D=normalize(vec3(.15,-1.,.25)); D=normalize(D-N*dot(D,N)); float th=dot(D,normalize(L+V)); o+=vec3(1.,.70,.45)*pow(sqrt(max(0.,1.-th*th)),18.)*.40*sh*(.4+t.g*1.6)*max(0.,nl+.3); }
  o*=mix(.50,1.,ao); float rim=smoothstep(.52,.86,fr+b*.12)*smoothstep(.05,.6,dot(N,normalize(vec3(.95,.18,.0)))); o+=vec3(1.,.70,.38)*rim*(m>2.5?.55:.72)*ao; float cool=smoothstep(.55,.95,fr)*smoothstep(.1,.7,dot(N,normalize(vec3(-.9,.35,.1)))); o+=vec3(.34,.44,.72)*cool*.42*ao;
  gl_FragColor=vec4(paper(o),1.); }`,
  folk: `
void main(){ vec4 t=texture2D(uFolk,vUv,-.2); if(t.a<.4) discard; vec3 N=normalize(vN), V=normalize(uCam-vW); if(!gl_FrontFacing) N=-N; vec3 c=t.rgb; float b=texture2D(uWall,vW.xy*.5).r-.5; float l=smoothstep(.0,.45,dot(N,normalize(vec3(.75,.45,-.35)))+b*.2); vec3 o=lay(c*1.05,l,vec3(1.30,1.04,.80),vec3(.60,.56,.74))*mix(.55,1.,vA.x); float fr=1.-max(dot(N,V),0.); o+=vec3(1.,.68,.38)*smoothstep(.45,.85,fr)*smoothstep(.0,.5,dot(N,normalize(vec3(.8,.3,-.5))))*.9; o=air(o,vW.z); o=mix(o,o*vec3(.62,.58,.76),uDim); gl_FragColor=vec4(paper(o),1.); }`,
  under: `void main(){ float r=length(vUv-.5)*2.; gl_FragColor=vec4(.14,.10,.26,smoothstep(1.,.1,r)*.6); }`,
  star: `
void main(){ vec2 q=vUv*2.-1.; float r=length(q), a=atan(q.y,q.x), u=clamp(uAge/1.25,0.,1.), g=1.-pow(1.-min(1.,uAge*7.),3.); float s=texture2D(uWall,q*.21+.4).r-.5, k=a*1.9099, i=floor(k), f=abs(fract(k)-.5)*2.; float R=mix(.34,.56+.36*h21(vec2(i,5.)),pow(f,1.6))*mix(.45,1.,g); float e=r+s*.11; float body=1.-smoothstep(R-.02,R+.03,e); float dry=smoothstep(.0,.30,s+.62-r*.55-u*.55); float al=body*dry*(1.-smoothstep(.45,1.,u)); vec3 c=mix(vec3(1.,.985,.94),mix(vec3(1.,.90,.74),uTier,.40),smoothstep(R*.55,R*1.02,e)); c-=vec3(.10,.09,.02)*smoothstep(.1,-.3,dot(q,vec2(.7,.6))+s*.5)*.8; gl_FragColor=vec4(c,al*.97); }`,
  chalk: `void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(vb.x<.05){ if(r>.8) discard; gl_FragColor=vec4(vc*.95,min(1.,vb.y*2.)); return; } float n=texture2D(uWall,q*.17+vb.w*.37).r; float a=smoothstep(.95,.55,r+(.5-n)*1.0)*vb.y*vb.y*.50*min(1.,vb.z*9.); if(a<.004) discard; vec3 c=mix(vec3(.72,.70,.86),vec3(1.,.95,.86),smoothstep(-.5,.7,dot(q,vec2(.7,-.6))+(n-.5)*1.2)); gl_FragColor=vec4(c*vc,a); }`,
  hall(kit, { g, h }) {
    const W = h.names.indexOf('window'), Lm = h.names.indexOf('lamp'), a = addHall(kit, g, kit.mat(`void main(){ float m=floor(vA.x*255.+.5); vec3 c=texture2D(uHall,vUv).rgb; if(m==${W}.) c=mix(vec3(1.,.93,.74),vec3(1.,.80,.58),smoothstep(5.,14.,vW.y)); if(m==${Lm}.) c=vec3(1.,.95,.8); c=mix(c,c*vec3(1.06,.98,.92),.6); c=air(c,vW.z); c=mix(c,c*vec3(.62,.58,.76),uDim); gl_FragColor=vec4(paper(c),1.); }`));
    const b = shafts(kit, [[[7.5, 14, -19], [9.6, 14, -19], [3.4, 0, -4], [-.6, 0, -4]], [[3.0, 14, -18], [4.6, 14, -18], [-1.5, 0, -5], [-4.6, 0, -5]], [[11.5, 14, -17], [13, 14, -17], [7.6, 0, -4.2], [4.8, 0, -4.2]], [[-4.5, 14, -18], [-3, 14, -18], [-7.4, 0, -4.5], [-10.4, 0, -4.5]]], kit.mat(`void main(){ float s=sin(vUv.x*3.1416); s*=s; float n=texture2D(uWall,vec2(vUv.x*.35+uT*.004,vUv.y*.2-uT*.003)).r; float a=s*pow(1.-vUv.y,.8)*(.45+.9*n)*.34*(1.-uDim*.6); gl_FragColor=vec4(vec3(1.,.80,.50)*a,1.); }`, { blend: T.AdditiveBlending, side: T.DoubleSide }));
    return [a, b, motes(kit, 90, [[-3.5, 5], [0, 12], [-4, 2.5]], 'gl_FragColor=vec4(vec3(1.,.84,.58)*smoothstep(1.,.2,r)*a*.42,1.);', 5)];
  }
};
