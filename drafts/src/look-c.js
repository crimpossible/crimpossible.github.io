// C. Realistic: stained plywood, grainy resin, real cloth, light through high windows. No ink lines.
import * as T from 'three';
import { hallShape, addHall, shafts, motes } from './hall.js';
export default {
  key: 'c', fov: 34, back: '#aebfd0', light: [-.86, .86, .62], drift: 1,
  pics: [['uFig', 'c_fig.webp', 0, 4], ['uRel', 'c_fig_n.webp', 0, 2], ['uWall', 'c_wall.webp', 1, 8], ['uHall', 'c_hall.webp', 0, 4], ['uFolk', 'c_folk.webp', 0, 1]],
  view: { home: (s, wide) => ({ at: [wide ? .55 : .1, 2.62, .2], h: wide ? 5.3 : 4.9, w: 2.7, dir: [.14, .05] }), climb: (s, wide) => ({ at: [s.cam.p[0] + (wide ? .5 : .02), s.cam.p[1] + .28, .2], h: 4.7, w: 2.75, dir: [.17, -.04] }) },
  quiet: ['#8fc6de', '#ddd6c8', '#7fb4cf'], grow: u => .6 + u * 1.9, life: 1.5, puffs: 1.25, puffSize: 1.5, shards: 1, starFor: 1.7, starSize: 1.35,
  // light is added up in linear numbers and turned back at the end
  glsl: `
vec3 lin(vec3 c){ return c*c*(.32*c+.68); } vec3 fin(vec3 c){ c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14)*1.16; return pow(clamp(c,0.,1.),vec3(.4545)); }
const vec3 SUN=vec3(1.,.90,.76)*2.05, UP=vec3(.52,.64,.86)*.52, DN=vec3(.50,.42,.42)*.26;
vec3 amb(vec3 n){ return mix(DN,UP,n.y*.5+.5)+vec3(.30,.22,.16)*max(n.x*.7+n.z*.3,0.)*.5; }
vec3 bumpy(vec3 n, vec3 p, float h){ vec3 dx=dFdx(p), dy=dFdy(p), a=cross(dy,n), b=cross(n,dx); float d=dot(dx,a); return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b)); }
float pool(vec2 p){ vec2 q=p-vec2(uCam.x*.0-.9, uCam.y+.9); return .46+.74*exp(-dot(q,q)*.085); } // the light is strongest up and to the left, and falls away
`,
  wall: `
void main(){
  float id=floor(vA.x*255.+.5), y=vUv.y; vec2 p=vUv; vec3 V=normalize(uCam-vW), N=normalize(vN), c;
  if(id>1.5&&id<2.5){ float k=vUv.x; float l=step(.5,fract(k*4.5)); c=mix(vec3(.80,.63,.42),vec3(.62,.44,.27),l)*(.8+.3*texture2D(uWall,vec2(k*.1,y*.4)).b); }
  else if(id>2.5) c=vec3(.42,.34,.27);
  else {
    vec2 s=vec2((p.x+2.3)/1.81+(id>.5?.37:0.), p.y/4.25+.13); vec2 cell=floor(s), f=fract(s); float fl=h21(cell+id*3.); vec2 u=vec2(p.x/2.2,-p.y/2.2)+cell*vec2(.37,.61); vec3 t=texture2D(uWall,fl>.5?u:vec2(1.-u.x,u.y)).rgb, w=texture2D(uWall,p*.21+.3).rgb;
    c=mix(vec3(.40,.64,.77),vec3(.55,.77,.87),t.r*.8+.1); c=mix(c,vec3(.74,.70,.62),t.g*.40); c*=.93+.14*t.b; c*=.94+.10*fl; c=mix(c,vec3(.93,.95,.96),smoothstep(.55,1.,w.b)*.22); // stain, grain, wear, old chalk
    vec2 e=min(f,1.-f)*vec2(1.81,4.25); float d=min(e.x,e.y), aa=fwidth(p.x)+.001; float gap=1.-smoothstep(.004,.004+aa*1.5,d); c*=1.-.72*gap; c+=.10*(1.-smoothstep(0.,.016,abs(d-.016)));
    // screws along the joins, threaded holes in rows
    vec2 q=vec2(e.x<.09?e.x-.05:9.,fract(p.y/.62)*.62-.31); float r=length(q); c=mix(c,vec3(.56,.58,.60),1.-smoothstep(.016,.016+aa,r)); c*=1.-.6*(1.-smoothstep(.006,.006+aa,min(abs(q.x)+step(.013,abs(q.y)),abs(q.y)+step(.013,abs(q.x)))));
    vec2 g=vec2(p.x+(mod(floor(p.y/.44),2.)>.5?.22:0.),p.y); vec2 h=(fract(g/.44)-.5)*.44; r=length(h); float ring=1.-smoothstep(.026,.026+aa,r), hole=1.-smoothstep(.015,.015+aa,r); c=mix(c,vec3(.50,.50,.49)*(1.+h.y*14.),ring*.55); c=mix(c,vec3(.08,.10,.13),hole*.9); c=mix(c,c*vec3(.90,.92,.95),smoothstep(.10,.0,r)*.5);
    N=bumpy(N,vW,(t.r*.5+t.b*.35)*.006-ring*.002);
  }
  c=lin(c); float sh=shadow(2.6); sh=mix(sh,1.,.05); vec3 L=normalize(uL); float nl=max(dot(N,L),0.); vec3 H=normalize(L+V);
  vec3 o=c*(amb(N)*(.86+.14*sh)+SUN*nl*sh*pool(p)); o+=SUN*sh*.05*pow(max(dot(N,H),0.),26.); o*=1.-uDim*.42;
  gl_FragColor=vec4(fin(o),1.);
}`,
  marks: `
void main(){ float r=length(vUv), k=floor(vA.y+.5), a=0.; vec3 c=vec3(1.); vec2 q=vUv;
  if(k<.5){ a=exp(-r*r*3.4)*.62*vA.z; c=vec3(.10,.15,.22); }
  else if(k<1.5){ float n=vn(q*3.+vA.w*40.)*.6+vn(q*9.+vA.w*70.)*.4; a=smoothstep(1.,.1,r)*smoothstep(.36,.78,n)*vA.z*.62; c=vec3(.97,.98,.99); }
  else if(k<2.5){ float n=vn(vec2(q.x*2.+vA.w*30.,q.y*4.)); a=smoothstep(1.,.3,abs(q.x))*smoothstep(1.,.0,abs(q.y+.3*q.x*q.x))*smoothstep(.2,.8,n)*vA.z*.5; c=vec3(.13,.13,.17); }
  else { float d=1.-smoothstep(.40,.46,r); a=max(d,(1.-smoothstep(.0,1.,r))*.35); c=mix(vec3(.05,.06,.09),vec3(.62,.63,.62),smoothstep(.28,.33,r)*d); }
  gl_FragColor=vec4(c,a); }`,
  hold: `
void main(){ vec3 V=normalize(uCam-vW), N=normalize(vN), L=normalize(uL); vec2 p=vUv; vec2 gp=vUv+vec2(vW.z*.7,-vW.z*.9); float g=vn(gp*64.)*.5+vn(gp*170.)*.5, big=vn(vUv*5.+vS.zz*9.);
  vec3 c=uC; if(vA.y*255.>.5){ c=vec3(.42,.43,.46); N=bumpy(N,vW,g*.0006); } else { c=mix(c,c*c,.18)*(.86+.22*big); c=mix(c,vec3(1.),smoothstep(.74,.92,g)*.16); c*=1.-.22*smoothstep(.25,.08,g); N=bumpy(N,vW,g*.0032); }
  float ch=vA.z*smoothstep(.30,.62,vn(gp*9.+3.)*.7+g*.3); c=mix(c,vec3(.95,.95,.94),ch*.72*(1.-step(.5,vA.y*255.)));
  c=lin(c); float ao=vA.x, sh=shadow(1.8), nl=dot(N,L); vec3 H=normalize(L+V); vec3 o=c*(amb(N)*ao*1.12+SUN*max(nl,0.)*sh*mix(1.,ao,.35)); o+=c*c*SUN*.10*sh*smoothstep(-.35,.25,nl)*(1.-max(nl,0.)); // a little light soaks through resin
  float me=step(.5,vA.y*255.); o+=SUN*sh*mix(.055,.7,me)*pow(max(dot(N,H),0.),mix(14.,40.,me))*ao; o+=vec3(.5,.62,.8)*.10*pow(1.-max(dot(N,V),0.),4.)*ao; o*=1.-uDim*.12;
  gl_FragColor=vec4(fin(o),1.); }`,
  fig: `
void main(){ vec4 t=texture2D(uFig,vUv); float m=floor(vA.y*255.+.5);
#ifdef HAIR
  if(t.a<.42) discard;
#endif
  vec3 V=normalize(uCam-vW), N=normalize(vN), L=normalize(uL); if(!gl_FrontFacing) N=-N; float ao=vA.x;
  vec2 r=(texture2D(uRel,vUv).rg*2.-1.); vec3 dx=dFdx(vW), dy=dFdy(vW); vec2 ux=dFdx(vUv), uy=dFdy(vUv); vec3 a=cross(dy,N), b=cross(N,dx), Tn=a*ux.x+b*uy.x, Bn=a*ux.y+b*uy.y; float iv=inversesqrt(max(max(dot(Tn,Tn),dot(Bn,Bn)),1e-12)); float amt=m<.5?.35:m<1.5?1.15:.8; if(m<2.5) N=normalize(N+(Tn*r.x-Bn*r.y)*iv*amt);
  vec3 c=lin(t.rgb); float sh=shadow(1.5), nl=dot(N,L), nv=max(dot(N,V),0.); vec3 H=normalize(L+V), o; float nh=max(dot(N,H),0.);
  float side=max(dot(N,normalize(vec3(.86,.25,-.30))),0.), rim=pow(1.-nv,2.6)*side;
  if(m<.5){ c=mix(c,c*vec3(1.10,.97,.92),.6)*1.25; vec3 w=clamp((nl+vec3(.42,.20,.12))/(1.+vec3(.42,.20,.12)),0.,1.); o=c*(amb(N)*ao*1.15+SUN*w*mix(vec3(sh),vec3(1.),vec3(.10,.03,.02))*mix(1.,ao,.4)); o+=SUN*sh*(.075*pow(nh,9.)+.10*pow(nh,34.))*ao; o+=vec3(1.,.86,.72)*rim*.55*ao; }
  else if(m<1.5){ c*=1.08; float wv=.94+.12*vn(vUv*900.); o=c*wv*(amb(N)*ao*1.1+SUN*clamp((nl+.12)/1.12,0.,1.)*sh*mix(1.,ao,.3)); o+=c*vec3(1.,.95,.9)*pow(1.-nv,3.)*.30*ao; o+=vec3(1.,.88,.74)*rim*.30*ao; }
  else if(m<2.5){ o=c*(amb(N)*ao*1.1+SUN*max(nl,0.)*sh); o+=SUN*sh*.12*pow(nh,22.)*ao; o+=vec3(1.,.9,.8)*rim*.3*ao; }
  else { vec3 D=normalize(vec3(.15,-1.,.25)); D=normalize(D-N*dot(D,N)); float th=dot(D,H), s=sqrt(max(0.,1.-th*th)); float st=.55+.9*t.g; o=c*1.5*(amb(N)*ao*1.2+SUN*clamp((nl+.3)/1.3,0.,1.)*sh*.8); o+=vec3(.62,.60,.66)*pow(s,26.)*.34*sh*st*ao*max(0.,nl+.35); o+=vec3(.8,.55,.42)*pow(s,8.)*.05*st*ao; o+=vec3(1.,.86,.72)*rim*.25; }
  o*=1.-uDim*.08; gl_FragColor=vec4(fin(o),1.); }`,
  folk: `
void main(){ vec4 t=texture2D(uFolk,vUv,-.3); if(t.a<.4) discard; vec3 N=normalize(vN), V=normalize(uCam-vW); if(!gl_FrontFacing) N=-N; vec3 c=lin(t.rgb)*1.12, L=normalize(vec3(-.35,.85,.45)); float ao=vA.x;
  vec3 o=c*(mix(vec3(.30,.30,.36),vec3(.62,.70,.82),N.y*.5+.5)*ao*.95+vec3(1.,.94,.86)*1.25*clamp((dot(N,L)+.25)/1.25,0.,1.)*mix(ao,1.,.3)); o+=vec3(1.,.95,.88)*pow(1.-max(dot(N,V),0.),3.)*.22*max(0.,-N.z+.5)*ao; vec3 h=fin(o); h=mix(h,vec3(.70,.77,.85),.09+clamp((-vW.z-5.)*.012,0.,.12)); gl_FragColor=vec4(h*(1.-uDim*.4),1.); }`,
  under: `void main(){ float r=length(vUv-.5)*2.; gl_FragColor=vec4(.04,.06,.13,smoothstep(1.,.0,r)*.55); }`,
  star: `
void main(){ vec2 q=vUv*2.-1.; float r=length(q), a=atan(q.y,q.x), u=clamp(uAge/1.6,0.,1.), g=1.-pow(1.-u,4.); float ray=vn(vec2(a*6.+9.,r*1.6))*.6+vn(vec2(a*17.,r*3.))*.4, n=vn(q*5.+3.)*.55+vn(q*14.)*.45; float R=mix(.35,.92,g); float d=smoothstep(R,R*.35,r+(.5-ray)*.75)*(.35+.85*n); float al=d*(1.-smoothstep(.3,1.,u))*1.5; vec3 c=mix(vec3(.98,.98,.97),uTier,.10*smoothstep(.2,.8,r)); gl_FragColor=vec4(c,clamp(al,0.,.95)); }`,
  chalk: `void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q); float solid=step(vb.x,.05); if(solid>.5){ if(r>.8) discard; gl_FragColor=vec4(vc*.9,min(1.,vb.y*2.)); return; } float n=vn(q*2.2+vb.w*7.3+uT*.15)*.6+vn(q*5.+vb.w*3.1)*.4; float a=smoothstep(1.,.15,r+(.5-n)*.9)*vb.y*vb.y*.34*min(1.,vb.z*9.); if(a<.004) discard; gl_FragColor=vec4(mix(vec3(.86,.89,.93),vec3(1.),n)*vc,a); }`,
  async hall(kit) {
    const { g, h } = await hallShape(kit), W = h.names.indexOf('window'), Lm = h.names.indexOf('lamp'); addHall(kit, g, kit.mat(`void main(){ float m=floor(vA.x*255.+.5); vec3 c=texture2D(uHall,vUv,.35).rgb; float d=-vW.z; if(m==${W}.) c=mix(vec3(.93,.97,1.),vec3(.72,.84,.95),smoothstep(5.,14.,vW.y))*1.02; if(m==${Lm}.) c=vec3(1.,.97,.88); float g=dot(c,vec3(.3,.59,.11)); c=mix(vec3(g),c,.92)*.97; c=mix(c,vec3(.80,.85,.90),clamp((d-7.)*.016,0.,.22)); gl_FragColor=vec4(c*(1.-uDim*.4),1.); }`));
    shafts(kit, [[[2.0, 13, -16], [3.6, 13, -16], [1.6, 0, -6.5], [-1.4, 0, -6.5]], [[5.4, 13, -16], [6.9, 13, -16], [6.6, 0, -6], [3.4, 0, -6]], [[-8.6, 13, -16], [-7, 13, -16], [-7.4, 0, -6], [-10.4, 0, -6]]], kit.mat(`void main(){ float s=sin(vUv.x*3.1416); float a=s*s*(1.-vUv.y)*(.75+.25*vn(vec2(vUv.x*7.+uT*.05,uT*.08)))*.20; gl_FragColor=vec4(vec3(1.,.97,.9)*a,1.); }`, { blend: T.AdditiveBlending, side: T.DoubleSide }));
    motes(kit, 70, [[-3, 4.5], [0, 12], [-3, 3]], 'gl_FragColor=vec4(vec3(1.,.96,.88)*smoothstep(1.,0.,r)*a*.34,1.);', 4);
  }
};
