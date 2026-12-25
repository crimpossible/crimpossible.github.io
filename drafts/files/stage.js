var STAGE=(()=>{var Jf=Object.defineProperty;var Vv=Object.getOwnPropertyDescriptor;var Hv=Object.getOwnPropertyNames;var Wv=Object.prototype.hasOwnProperty;var Dm=(s,t)=>{for(var e in t)Jf(s,e,{get:t[e],enumerable:!0})},Xv=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Hv(t))!Wv.call(s,i)&&i!==e&&Jf(s,i,{get:()=>t[i],enumerable:!(n=Vv(t,i))||n.enumerable});return s};var qv=s=>Xv(Jf({},"__esModule",{value:!0}),s);var bT={};Dm(bT,{B:()=>Im,MISS:()=>mm,NAMES:()=>kf,find:()=>_v,makeScene:()=>ST,makeStage:()=>Cm});var xs={};Dm(xs,{ACESFilmicToneMapping:()=>af,AddEquation:()=>Vs,AddOperation:()=>gp,AdditiveAnimationBlendMode:()=>xf,AdditiveBlending:()=>Wa,AgXToneMapping:()=>lf,AlphaFormat:()=>mf,AlwaysCompare:()=>_f,AlwaysDepth:()=>Lo,AlwaysStencilFunc:()=>bp,AmbientLight:()=>Dl,AnimationAction:()=>Hl,AnimationClip:()=>zs,AnimationLoader:()=>hu,AnimationMixer:()=>bu,AnimationObjectGroup:()=>Su,AnimationUtils:()=>cu,ArcCurve:()=>Qo,ArrayCamera:()=>zl,ArrowHelper:()=>Xu,AttachedBindMode:()=>Xh,Audio:()=>Gl,AudioAnalyser:()=>Mu,AudioContext:()=>Ga,AudioListener:()=>_u,AudioLoader:()=>xu,AxesHelper:()=>qu,BackSide:()=>mn,BasicDepthPacking:()=>Mp,BasicShadowMap:()=>ng,BatchedMesh:()=>qo,BezierInterpolant:()=>El,Bone:()=>ma,BooleanKeyframeTrack:()=>Yi,Box2:()=>Wl,Box3:()=>rn,Box3Helper:()=>Hu,BoxGeometry:()=>Fs,BoxHelper:()=>Vu,BufferAttribute:()=>xe,BufferGeometry:()=>oe,BufferGeometryLoader:()=>Bl,ByteType:()=>uf,Cache:()=>Ri,Camera:()=>Sr,CameraHelper:()=>Gu,CanvasTexture:()=>au,CapsuleGeometry:()=>$o,CatmullRomCurve3:()=>tl,CineonToneMapping:()=>rf,CircleGeometry:()=>Jo,ClampToEdgeWrapping:()=>Fn,Clock:()=>Cu,Color:()=>Xt,ColorKeyframeTrack:()=>Fa,ColorManagement:()=>we,Compatibility:()=>Wg,CompressedArrayTexture:()=>su,CompressedCubeTexture:()=>ru,CompressedTexture:()=>gr,CompressedTextureLoader:()=>uu,ConeGeometry:()=>Sa,ConstantAlphaFactor:()=>dp,ConstantColorFactor:()=>up,Controls:()=>Zu,CubeCamera:()=>wr,CubeDepthTexture:()=>_a,CubeReflectionMapping:()=>mi,CubeRefractionMapping:()=>Ji,CubeTexture:()=>Us,CubeTextureLoader:()=>fu,CubicBezierCurve:()=>ba,CubicBezierCurve3:()=>el,CubicInterpolant:()=>Tl,CullFaceBack:()=>Ku,CullFaceFront:()=>$d,CullFaceFrontBack:()=>eg,CullFaceNone:()=>Zd,Curve:()=>Xn,CurvePath:()=>il,CustomBlending:()=>Kd,CustomToneMapping:()=>of,CylinderGeometry:()=>Ma,Cylindrical:()=>Pu,Data3DTexture:()=>ur,DataArrayTexture:()=>hr,DataTexture:()=>an,DataTextureLoader:()=>du,DataUtils:()=>Va,DecrementStencilOp:()=>Mg,DecrementWrapStencilOp:()=>bg,DefaultLoadingManager:()=>Fp,DepthFormat:()=>Ci,DepthStencilFormat:()=>Ui,DepthTexture:()=>fi,DetachedBindMode:()=>xp,DirectionalLight:()=>Ll,DirectionalLightHelper:()=>ku,DiscreteInterpolant:()=>Al,DodecahedronGeometry:()=>Ko,DoubleSide:()=>An,DstAlphaFactor:()=>ap,DstColorFactor:()=>lp,DynamicCopyUsage:()=>Bg,DynamicDrawUsage:()=>Lg,DynamicReadUsage:()=>Ug,EdgesGeometry:()=>jo,EllipseCurve:()=>xr,EqualCompare:()=>Ap,EqualDepth:()=>No,EqualStencilFunc:()=>Eg,EquirectangularReflectionMapping:()=>Ar,EquirectangularRefractionMapping:()=>Er,Euler:()=>Wn,EventDispatcher:()=>Hn,ExternalTexture:()=>ya,ExtrudeGeometry:()=>ol,FileLoader:()=>pi,Float16BufferAttribute:()=>tu,Float32BufferAttribute:()=>kt,FloatType:()=>xn,Fog:()=>Go,FogExp2:()=>ko,FramebufferTexture:()=>va,FrontSide:()=>Di,Frustum:()=>ui,FrustumArray:()=>ga,GLBufferAttribute:()=>Eu,GLSL1:()=>kg,GLSL3:()=>yf,GreaterCompare:()=>Ep,GreaterDepth:()=>Fo,GreaterEqualCompare:()=>vf,GreaterEqualDepth:()=>Uo,GreaterEqualStencilFunc:()=>Pg,GreaterStencilFunc:()=>Cg,GridHelper:()=>Bu,Group:()=>On,HTMLTexture:()=>ou,HalfFloatType:()=>qn,HemisphereLight:()=>Cl,HemisphereLightHelper:()=>Ou,IcosahedronGeometry:()=>ll,ImageBitmapLoader:()=>gu,ImageLoader:()=>ks,ImageUtils:()=>zo,IncrementStencilOp:()=>yg,IncrementWrapStencilOp:()=>Sg,InstancedBufferAttribute:()=>hi,InstancedBufferGeometry:()=>br,InstancedInterleavedBuffer:()=>Ol,InstancedMesh:()=>fs,Int16BufferAttribute:()=>jh,Int32BufferAttribute:()=>Qh,Int8BufferAttribute:()=>Jh,IntType:()=>Yl,InterleavedBuffer:()=>pr,InterleavedBufferAttribute:()=>Ns,Interpolant:()=>ps,InterpolateBezier:()=>qh,InterpolateDiscrete:()=>aa,InterpolateLinear:()=>Bo,InterpolateSmooth:()=>Ao,InterpolationSamplingMode:()=>Hg,InterpolationSamplingType:()=>Vg,InvertStencilOp:()=>wg,KeepStencilOp:()=>Eo,KeyframeTrack:()=>Bn,LOD:()=>Ho,LatheGeometry:()=>cl,Layers:()=>fr,LessCompare:()=>Tp,LessDepth:()=>Do,LessEqualCompare:()=>to,LessEqualDepth:()=>lr,LessEqualStencilFunc:()=>Rg,LessStencilFunc:()=>Ag,Light:()=>Li,LightProbe:()=>Ul,LightShadow:()=>Mr,Line:()=>Pi,Line3:()=>Du,LineBasicMaterial:()=>pn,LineCurve:()=>wa,LineCurve3:()=>nl,LineDashedMaterial:()=>wl,LineLoop:()=>Yo,LineSegments:()=>Kn,LinearFilter:()=>Ue,LinearInterpolant:()=>Ua,LinearMipMapLinearFilter:()=>og,LinearMipMapNearestFilter:()=>ag,LinearMipmapLinearFilter:()=>Qn,LinearMipmapNearestFilter:()=>hf,LinearSRGBColorSpace:()=>ci,LinearToneMapping:()=>nf,LinearTransfer:()=>la,Loader:()=>yn,LoaderUtils:()=>ka,LoadingManager:()=>Ba,LoopOnce:()=>vp,LoopPingPong:()=>yp,LoopRepeat:()=>_p,MOUSE:()=>Q0,Material:()=>en,MaterialBlending:()=>ig,MaterialLoader:()=>Fl,MathUtils:()=>Qg,Matrix2:()=>Lu,Matrix3:()=>pe,Matrix4:()=>ce,MaxEquation:()=>ep,Mesh:()=>Te,MeshBasicMaterial:()=>qi,MeshDepthMaterial:()=>Da,MeshDistanceMaterial:()=>Na,MeshLambertMaterial:()=>Sl,MeshMatcapMaterial:()=>bl,MeshNormalMaterial:()=>Ml,MeshPhongMaterial:()=>_l,MeshPhysicalMaterial:()=>vl,MeshStandardMaterial:()=>La,MeshToonMaterial:()=>yl,MinEquation:()=>tp,MirroredRepeatWrapping:()=>ra,MixOperation:()=>mp,MultiplyBlending:()=>Qu,MultiplyOperation:()=>Xa,NearestFilter:()=>Be,NearestMipMapLinearFilter:()=>rg,NearestMipMapNearestFilter:()=>sg,NearestMipmapLinearFilter:()=>ql,NearestMipmapNearestFilter:()=>qa,NeutralToneMapping:()=>cf,NeverCompare:()=>wp,NeverDepth:()=>Po,NeverStencilFunc:()=>Tg,NoBlending:()=>Gs,NoColorSpace:()=>gi,NoNormalPacking:()=>mg,NoToneMapping:()=>Ni,NormalAnimationBlendMode:()=>Cc,NormalBlending:()=>jn,NormalGAPacking:()=>xg,NormalRGPacking:()=>gg,NotEqualCompare:()=>Rp,NotEqualDepth:()=>Oo,NotEqualStencilFunc:()=>Ig,NumberKeyframeTrack:()=>_r,Object3D:()=>Ne,ObjectLoader:()=>mu,ObjectSpaceNormalMap:()=>Sp,OctahedronGeometry:()=>Ca,OneFactor:()=>ip,OneMinusConstantAlphaFactor:()=>pp,OneMinusConstantColorFactor:()=>fp,OneMinusDstAlphaFactor:()=>op,OneMinusDstColorFactor:()=>cp,OneMinusSrcAlphaFactor:()=>ef,OneMinusSrcColorFactor:()=>rp,OrthographicCamera:()=>$i,PCFShadowMap:()=>Ha,PCFSoftShadowMap:()=>Jd,PMREMGenerator:()=>Nc,Path:()=>Os,PerspectiveCamera:()=>Qe,Plane:()=>ai,PlaneGeometry:()=>di,PlaneHelper:()=>Wu,PointLight:()=>Pl,PointLightHelper:()=>Fu,Points:()=>mr,PointsMaterial:()=>xa,PolarGridHelper:()=>zu,PolyhedronGeometry:()=>ds,PositionalAudio:()=>yu,PropertyBinding:()=>De,PropertyMixer:()=>Vl,QuadraticBezierCurve:()=>Ta,QuadraticBezierCurve3:()=>Aa,Quaternion:()=>dn,QuaternionKeyframeTrack:()=>yr,QuaternionLinearInterpolant:()=>Rl,R11_EAC_Format:()=>ac,RED_GREEN_RGTC2_Format:()=>Qa,RED_RGTC1_Format:()=>Ac,REVISION:()=>Yd,RG11_EAC_Format:()=>ja,RGBADepthPacking:()=>fg,RGBAFormat:()=>vn,RGBAIntegerFormat:()=>jl,RGBA_ASTC_10x10_Format:()=>yc,RGBA_ASTC_10x5_Format:()=>xc,RGBA_ASTC_10x6_Format:()=>vc,RGBA_ASTC_10x8_Format:()=>_c,RGBA_ASTC_12x10_Format:()=>Mc,RGBA_ASTC_12x12_Format:()=>Sc,RGBA_ASTC_4x4_Format:()=>cc,RGBA_ASTC_5x4_Format:()=>hc,RGBA_ASTC_5x5_Format:()=>uc,RGBA_ASTC_6x5_Format:()=>fc,RGBA_ASTC_6x6_Format:()=>dc,RGBA_ASTC_8x5_Format:()=>pc,RGBA_ASTC_8x6_Format:()=>mc,RGBA_ASTC_8x8_Format:()=>gc,RGBA_BPTC_Format:()=>bc,RGBA_ETC2_EAC_Format:()=>rc,RGBA_PVRTC_2BPPV1_Format:()=>nc,RGBA_PVRTC_4BPPV1_Format:()=>ec,RGBA_S3TC_DXT1_Format:()=>$a,RGBA_S3TC_DXT3_Format:()=>Ja,RGBA_S3TC_DXT5_Format:()=>Ka,RGBDepthPacking:()=>dg,RGBFormat:()=>gf,RGBIntegerFormat:()=>lg,RGB_BPTC_SIGNED_Format:()=>wc,RGB_BPTC_UNSIGNED_Format:()=>Tc,RGB_ETC1_Format:()=>ic,RGB_ETC2_Format:()=>sc,RGB_PVRTC_2BPPV1_Format:()=>tc,RGB_PVRTC_4BPPV1_Format:()=>Ql,RGB_S3TC_DXT1_Format:()=>Za,RGDepthPacking:()=>pg,RGFormat:()=>gs,RGIntegerFormat:()=>Kl,RawShaderMaterial:()=>Pa,Ray:()=>us,Raycaster:()=>Ru,RectAreaLight:()=>Nl,RedFormat:()=>Jl,RedIntegerFormat:()=>Ya,ReinhardToneMapping:()=>sf,RenderObjectRefreshType:()=>Xg,RenderTarget:()=>ua,RenderTarget3D:()=>wu,RepeatWrapping:()=>li,ReplaceStencilOp:()=>_g,ReverseSubtractEquation:()=>Qd,RingGeometry:()=>hl,SIGNED_R11_EAC_Format:()=>oc,SIGNED_RED_GREEN_RGTC2_Format:()=>Rc,SIGNED_RED_RGTC1_Format:()=>Ec,SIGNED_RG11_EAC_Format:()=>lc,SRGBColorSpace:()=>Un,SRGBTransfer:()=>Ce,Scene:()=>hs,ShaderChunk:()=>ye,ShaderLib:()=>Fi,ShaderMaterial:()=>_n,ShadowMaterial:()=>xl,Shape:()=>Bs,ShapeGeometry:()=>ul,ShapePath:()=>Yu,ShapeUtils:()=>oi,ShortType:()=>ff,Skeleton:()=>Xo,SkeletonHelper:()=>Uu,SkinnedMesh:()=>Wo,Source:()=>Yh,Sphere:()=>Ke,SphereGeometry:()=>Ia,Spherical:()=>Iu,SphericalHarmonics3:()=>za,SplineCurve:()=>Ea,SpotLight:()=>Il,SpotLightHelper:()=>Nu,Sprite:()=>Vo,SpriteMaterial:()=>pa,SrcAlphaFactor:()=>tf,SrcAlphaSaturateFactor:()=>hp,SrcColorFactor:()=>sp,StaticCopyUsage:()=>Og,StaticDrawUsage:()=>Ic,StaticReadUsage:()=>Ng,StereoCamera:()=>vu,StreamCopyUsage:()=>zg,StreamDrawUsage:()=>Dg,StreamReadUsage:()=>Fg,StringKeyframeTrack:()=>Zi,SubtractEquation:()=>jd,SubtractiveBlending:()=>ju,TOUCH:()=>tg,TangentSpaceNormalMap:()=>Ki,TetrahedronGeometry:()=>fl,Texture:()=>Ve,TextureLoader:()=>pu,TextureSource:()=>Jn,TextureUtils:()=>$u,Timer:()=>kl,TimestampQuery:()=>Gg,TorusGeometry:()=>dl,TorusKnotGeometry:()=>pl,Triangle:()=>Ds,TriangleFanDrawMode:()=>ug,TriangleStripDrawMode:()=>hg,TrianglesDrawMode:()=>cg,TubeGeometry:()=>ml,UVMapping:()=>Xl,Uint16BufferAttribute:()=>fa,Uint32BufferAttribute:()=>da,Uint8BufferAttribute:()=>Ii,Uint8ClampedBufferAttribute:()=>Kh,Uniform:()=>Tu,UniformsGroup:()=>Au,UniformsLib:()=>Yt,UniformsUtils:()=>Up,UnsignedByteType:()=>zn,UnsignedInt101111Type:()=>pf,UnsignedInt248Type:()=>Hs,UnsignedInt5999Type:()=>df,UnsignedIntType:()=>ti,UnsignedShort4444Type:()=>Zl,UnsignedShort5551Type:()=>$l,UnsignedShortType:()=>ms,VSMShadowMap:()=>Tr,Vector2:()=>wt,Vector3:()=>F,Vector4:()=>Se,VectorKeyframeTrack:()=>Oa,VideoFrameTexture:()=>iu,VideoTexture:()=>Zo,WebGL3DRenderTarget:()=>$h,WebGLArrayRenderTarget:()=>Zh,WebGLCoordinateSystem:()=>Vn,WebGLCubeRenderTarget:()=>no,WebGLRenderTarget:()=>on,WebGLRenderer:()=>Uc,WebGLUtils:()=>Gx,WebGPUCoordinateSystem:()=>Ps,WebXRController:()=>dr,WireframeGeometry:()=>gl,WrapAroundEnding:()=>oa,ZeroCurvatureEnding:()=>Cs,ZeroFactor:()=>np,ZeroSlopeEnding:()=>Is,ZeroStencilOp:()=>vg,createCanvasElement:()=>Cp,error:()=>ie,getConsoleFunction:()=>$g,log:()=>ha,setConsoleFunction:()=>Zg,warn:()=>Wt,warnOnce:()=>gn});var Yd="188",Q0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},tg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zd=0,Ku=1,$d=2,eg=3,ng=0,Ha=1,Jd=2,Tr=3,Di=0,mn=1,An=2,Gs=0,jn=1,Wa=2,ju=3,Qu=4,Kd=5,ig=6,Vs=100,jd=101,Qd=102,tp=103,ep=104,np=200,ip=201,sp=202,rp=203,tf=204,ef=205,ap=206,op=207,lp=208,cp=209,hp=210,up=211,fp=212,dp=213,pp=214,Po=0,Lo=1,Do=2,lr=3,No=4,Uo=5,Fo=6,Oo=7,Xa=0,mp=1,gp=2,Ni=0,nf=1,sf=2,rf=3,af=4,of=5,lf=6,cf=7,Xh="attached",xp="detached",Xl=300,mi=301,Ji=302,Ar=303,Er=304,li=1e3,Fn=1001,ra=1002,Be=1003,qa=1004,sg=1004,ql=1005,rg=1005,Ue=1006,hf=1007,ag=1007,Qn=1008,og=1008,zn=1009,uf=1010,ff=1011,ms=1012,Yl=1013,ti=1014,xn=1015,qn=1016,Zl=1017,$l=1018,Hs=1020,df=35902,pf=35899,mf=1021,gf=1022,vn=1023,Ci=1026,Ui=1027,Jl=1028,Ya=1029,gs=1030,Kl=1031,lg=1032,jl=1033,Za=33776,$a=33777,Ja=33778,Ka=33779,Ql=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,ja=37490,lc=37491,cc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,vc=37817,_c=37818,yc=37819,Mc=37820,Sc=37821,bc=36492,wc=36494,Tc=36495,Ac=36283,Ec=36284,Qa=36285,Rc=36286,vp=2200,_p=2201,yp=2202,aa=2300,Bo=2301,Ao=2302,qh=2303,Cs=2400,Is=2401,oa=2402,Cc=2500,xf=2501,cg=0,hg=1,ug=2,Mp=3200,fg=3201,dg=3202,pg=3203,Ki=0,Sp=1,gi="",Un="srgb",ci="srgb-linear",la="linear",Ce="srgb",mg="",gg="rg",xg="ga",vg=0,Eo=7680,_g=7681,yg=7682,Mg=7683,Sg=34055,bg=34056,wg=5386,Tg=512,Ag=513,Eg=514,Rg=515,Cg=516,Ig=517,Pg=518,bp=519,wp=512,Tp=513,Ap=514,to=515,Ep=516,Rp=517,vf=518,_f=519,Ic=35044,Lg=35048,Dg=35040,Ng=35045,Ug=35049,Fg=35041,Og=35046,Bg=35050,zg=35042,kg="100",yf="300 es",Vn=2e3,Ps=2001,Gg={COMPUTE:"compute",RENDER:"render"},Vg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Hg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Wg={TEXTURE_COMPARE:"depthTextureCompare"},Xg={NONE:0,SHARED:1,FULL:2};function Yv(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Nm(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Um(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var qg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qg.Float16Array=Float16Array);function na(s,t){return new qg[s](t)}function Yg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ca(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cp(){let s=ca("canvas");return s.style.display="block",s}var Fm={},Ls=null;function Zg(s){Ls=s}function $g(){return Ls}function ha(...s){let t="THREE."+s.shift();Ls?Ls("log",t,...s):console.log(t,...s)}function Jg(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=Jg(s);let t="THREE."+s.shift();if(Ls)Ls("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ie(...s){s=Jg(s);let t="THREE."+s.shift();if(Ls)Ls("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function gn(...s){let t=s.join(" ");t in Fm||(Fm[t]=!0,Wt(...s))}function Kg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jg={[Po]:Po,[Do]:Fo,[No]:No,[lr]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:lr},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Om=1234567,or=Math.PI/180,cr=180/Math.PI;function xi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function de(s,t,e){return Math.max(t,Math.min(e,s))}function Ip(s,t){return(s%t+t)%t}function Zv(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function $v(s,t,e){return s!==t?(e-s)/(t-s):0}function Ro(s,t,e){return(1-e)*s+e*t}function Jv(s,t,e,n){return Ro(s,t,1-Math.exp(-e*n))}function Kv(s,t=1){return t-Math.abs(Ip(s,t*2)-t)}function jv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Qv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function t_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function e_(s,t){return s+Math.random()*(t-s)}function n_(s){return s*(.5-Math.random())}function i_(s){s!==void 0&&(Om=s);let t=Om+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function s_(s){return s*or}function r_(s){return s*cr}function a_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function o_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Pc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function l_(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Mf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Lp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Mf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Qg={DEG2RAD:or,RAD2DEG:cr,generateUUID:xi,clamp:de,euclideanModulo:Ip,mapLinear:Zv,inverseLerp:$v,lerp:Ro,damp:Jv,pingpong:Kv,smoothstep:jv,smootherstep:Qv,randInt:t_,randFloat:e_,randFloatSpread:n_,seededRandom:i_,degToRad:s_,radToDeg:r_,isPowerOfTwo:a_,ceilPowerOfTwo:o_,floorPowerOfTwo:Pc,setQuaternionFromProperEuler:l_,normalize:Lp,denormalize:Pp},zp=class zp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zp.prototype.isVector2=!0;var wt=zp,dn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kp=class kp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kf.copy(this).projectOnVector(t),this.sub(Kf)}reflect(t){return this.sub(Kf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kp.prototype.isVector3=!0;var F=kp,Kf=new F,Bm=new dn,Gp=class Gp{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],S=i[4],M=i[7],A=i[2],b=i[5],_=i[8];return r[0]=a*x+o*v+l*A,r[3]=a*m+o*S+l*b,r[6]=a*g+o*M+l*_,r[1]=c*x+h*v+u*A,r[4]=c*m+h*S+u*b,r[7]=c*g+h*M+u*_,r[2]=f*x+d*v+p*A,r[5]=f*m+d*S+p*b,r[8]=f*g+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jf.makeScale(t,e)),this}rotate(t){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jf.makeRotation(-t)),this}translate(t,e){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gp.prototype.isMatrix3=!0;var pe=Gp,jf=new pe,zm=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c_(){let s={enabled:!0,workingColorSpace:ci,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(i.r=sa(i.r),i.g=sa(i.g),i.b=sa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?la:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ci]:{primaries:t,whitePoint:n,transfer:la,toXYZ:zm,fromXYZ:km,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:zm,fromXYZ:km,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),s}var we=c_();function cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fr,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=ca("canvas")),Fr.width=t.width,Fr.height=t.height;let i=Fr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},h_=0,Jn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Qf(i[a].image)):r.push(Qf(i[a]))}else r=Qf(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Yh=class extends Jn{constructor(t=null){gn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},u_=0,td=new F,Ve=class s extends Hn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=Ue,a=Qn,o=vn,l=zn,c=s.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=xi(),this.name="",this.source=new Jn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(td).x}get height(){return this.source.getSize(td).y}get depth(){return this.source.getSize(td).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Xl;Ve.DEFAULT_ANISOTROPY=1;var Vp=class Vp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,A=(g+1)/2,b=(h+f)/4,_=(u+x)/4,w=(p+m)/4;return S>M&&S>A?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=b/n,r=_/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=w/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=_/r,i=w/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vp.prototype.isVector4=!0;var Se=Vp,ua=class extends Hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Jn(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Zh=class extends on{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new hr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ur=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},$h=class extends on{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ur(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ju=class Ju{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ju().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f_,t,d_)}lookAt(t,e,n){let i=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ws.crossVectors(n,Zn),ws.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ws.crossVectors(n,Zn)),ws.normalize(),Kc.crossVectors(Zn,ws),i[0]=ws.x,i[4]=Kc.x,i[8]=Zn.x,i[1]=ws.y,i[5]=Kc.y,i[9]=Zn.y,i[2]=ws.z,i[6]=Kc.z,i[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],M=n[11],A=n[15],b=i[0],_=i[4],w=i[8],P=i[12],R=i[1],D=i[5],Y=i[9],U=i[13],Z=i[2],J=i[6],X=i[10],z=i[14],j=i[3],B=i[7],lt=i[11],vt=i[15];return r[0]=a*b+o*R+l*Z+c*j,r[4]=a*_+o*D+l*J+c*B,r[8]=a*w+o*Y+l*X+c*lt,r[12]=a*P+o*U+l*z+c*vt,r[1]=h*b+u*R+f*Z+d*j,r[5]=h*_+u*D+f*J+d*B,r[9]=h*w+u*Y+f*X+d*lt,r[13]=h*P+u*U+f*z+d*vt,r[2]=p*b+x*R+m*Z+g*j,r[6]=p*_+x*D+m*J+g*B,r[10]=p*w+x*Y+m*X+g*lt,r[14]=p*P+x*U+m*z+g*vt,r[3]=v*b+S*R+M*Z+A*j,r[7]=v*_+S*D+M*J+A*B,r[11]=v*w+S*Y+M*X+A*lt,r[15]=v*P+S*U+M*z+A*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*f,S=o*d-c*u,M=o*f-l*u,A=a*d-c*h,b=a*f-l*h,_=a*u-o*h;return e*(x*v-m*S+g*M)-n*(p*v-m*A+g*b)+i*(p*S-x*A+g*_)-r*(p*M-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,S=e*l-i*a,M=e*c-r*a,A=n*l-i*o,b=n*c-r*o,_=i*c-r*l,w=h*x-u*p,P=h*m-f*p,R=h*g-d*p,D=u*m-f*x,Y=u*g-d*x,U=f*g-d*m,Z=v*U-S*Y+M*D+A*R-b*P+_*w;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/Z;return t[0]=(o*U-l*Y+c*D)*J,t[1]=(i*Y-n*U-r*D)*J,t[2]=(x*_-m*b+g*A)*J,t[3]=(f*b-u*_-d*A)*J,t[4]=(l*R-a*U-c*P)*J,t[5]=(e*U-i*R+r*P)*J,t[6]=(m*M-p*_-g*S)*J,t[7]=(h*_-f*M+d*S)*J,t[8]=(a*Y-o*R+c*w)*J,t[9]=(n*R-e*Y-r*w)*J,t[10]=(p*b-x*M+g*v)*J,t[11]=(u*M-h*b-d*v)*J,t[12]=(o*P-a*D-l*w)*J,t[13]=(e*D-n*P+i*w)*J,t[14]=(x*S-p*A-m*v)*J,t[15]=(h*A-u*S+f*v)*J,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,S=l*h,M=l*u,A=n.x,b=n.y,_=n.z;return i[0]=(1-(x+g))*A,i[1]=(d+M)*A,i[2]=(p-S)*A,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(f+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+S)*_,i[9]=(m-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Or.set(i[0],i[1],i[2]).length(),o=Or.set(i[4],i[5],i[6]).length(),l=Or.set(i[8],i[9],i[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,u=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Vn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ps)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Vn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ps)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ju.prototype.isMatrix4=!0;var ce=Ju,Or=new F,bi=new ce,f_=new F(0,0,0),d_=new F(1,1,1),ws=new F,Kc=new F,Zn=new F,Gm=new ce,Vm=new dn,Wn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vm.setFromEuler(this),this.setFromQuaternion(Vm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},p_=0,Hm=new F,Br=new dn,ns=new ce,jc=new F,fo=new F,m_=new F,g_=new dn,Wm=new F(1,0,0),Xm=new F(0,1,0),qm=new F(0,0,1),Ym={type:"added"},x_={type:"removed"},zr={type:"childadded",child:null},ed={type:"childremoved",child:null},nd=!0,id=!0,Ne=class s extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new Wn,n=new dn,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new pe}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=nd,this.matrixWorldAutoUpdate=id,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Wm,t)}rotateY(t){return this.rotateOnAxis(Xm,t)}rotateZ(t){return this.rotateOnAxis(qm,t)}translateOnAxis(t,e){return Hm.copy(t).applyQuaternion(this.quaternion),this.position.add(Hm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wm,t)}translateY(t){return this.translateOnAxis(Xm,t)}translateZ(t){return this.translateOnAxis(qm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jc.copy(t):jc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(fo,jc,this.up):ns.lookAt(jc,fo,this.up),this.quaternion.setFromRotationMatrix(ns),i&&(ns.extractRotation(i.matrixWorld),Br.setFromRotationMatrix(ns),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ym),zr.child=t,this.dispatchEvent(zr),zr.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x_),ed.child=t,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ym),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,m_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,g_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),id=t}};Ne.DEFAULT_UP=new F(0,1,0);var On=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Js={h:0,s:0,l:0};function sd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Ip(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sd(a,r,t+1/3),this.g=sd(a,r,t),this.b=sd(a,r,t-1/3)}return we.colorSpaceToWorking(this,i),this}setStyle(t,e=Un){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=tx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return we.workingToColorSpace(wn.copy(this),t),Math.round(de(wn.r*255,0,255))*65536+Math.round(de(wn.g*255,0,255))*256+Math.round(de(wn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(wn.copy(this),e);let n=wn.r,i=wn.g,r=wn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Un){we.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,i=wn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Js),wi.s===0&&(wi.h=Js.h),Js.s===0&&(Js.h=wi.h);let n=Ro(wi.h,Js.h,e),i=Ro(wi.s,Js.s,e),r=Ro(wi.l,Js.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Xt;Xt.NAMES=tx;var ko=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Go=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new F,is=new F,rd=new F,ss=new F,kr=new F,Gr=new F,Zm=new F,ad=new F,od=new F,ld=new F,cd=new Se,hd=new Se,ud=new Se,Ds=class s{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ti.subVectors(t,e),i.cross(Ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ti.subVectors(i,e),is.subVectors(n,e),rd.subVectors(t,e);let a=Ti.dot(Ti),o=Ti.dot(is),l=Ti.dot(rd),c=is.dot(is),h=is.dot(rd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return cd.setScalar(0),hd.setScalar(0),ud.setScalar(0),cd.fromBufferAttribute(t,e),hd.fromBufferAttribute(t,n),ud.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(cd,r.x),a.addScaledVector(hd,r.y),a.addScaledVector(ud,r.z),a}static isFrontFacing(t,e,n,i){return Ti.subVectors(n,e),is.subVectors(t,e),Ti.cross(is).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ti.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;kr.subVectors(i,n),Gr.subVectors(r,n),ad.subVectors(t,n);let l=kr.dot(ad),c=Gr.dot(ad);if(l<=0&&c<=0)return e.copy(n);od.subVectors(t,i);let h=kr.dot(od),u=Gr.dot(od);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(kr,a);ld.subVectors(t,r);let d=kr.dot(ld),p=Gr.dot(ld);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Gr,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Zm.subVectors(r,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Zm,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(kr,a).addScaledVector(Gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qc.copy(n.boundingBox)),Qc.applyMatrix4(t.matrixWorld),this.union(Qc)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(po),th.subVectors(this.max,po),Vr.subVectors(t.a,po),Hr.subVectors(t.b,po),Wr.subVectors(t.c,po),!fd(__,Vr,Hr,Wr,th)))return!1;Ts.subVectors(Hr,Vr),As.subVectors(Wr,Hr),Ks.subVectors(Vr,Wr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-Ks.z,Ks.y,Ts.z,0,-Ts.x,As.z,0,-As.x,Ks.z,0,-Ks.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-Ks.y,Ks.x,0];return fd(e,Vr,Hr,Wr,th)?(eh.crossVectors(Ts,As),e=[eh.x,eh.y,eh.z],fd(e,Vr,Hr,Wr,th)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new F,new F,new F,new F,new F,new F,new F,new F],Ai=new F,Qc=new rn,Vr=new F,Hr=new F,Wr=new F,Ts=new F,As=new F,Ks=new F,po=new F,th=new F,eh=new F,js=new F,__=[1,0,0,0,1,0,0,0,1];function fd(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){js.fromArray(s,r);let o=i.x*Math.abs(js.x)+i.y*Math.abs(js.y)+i.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),h=n.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tn=new F,nh=new wt,y_=0,xe=class extends Hn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?Mf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nh.fromBufferAttribute(this,e),nh.applyMatrix3(t),this.setXY(e,nh.x,nh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.array)}},Jh=class extends xe{constructor(t,e,n){super(new Int8Array(t),e,n)}},Ii=class extends xe{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Kh=class extends xe{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},jh=class extends xe{constructor(t,e,n){super(new Int16Array(t),e,n)}},fa=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Qh=class extends xe{constructor(t,e,n){super(new Int32Array(t),e,n)}},da=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},tu=class extends xe{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(gn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},kt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},M_=new rn,mo=new F,dd=new F,Ke=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):M_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);let e=mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(mo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(dd)),this.expandByPoint(mo.copy(t.center).sub(dd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},S_=0,ri=new ce,pd=new Ne,Xr=new F,$n=new rn,go=new rn,Vi=new F,ih=new F,sh=new F,oe=class s extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yv(t)?da:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return pd.lookAt(t),pd.updateMatrix(),this.applyMatrix4(pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(ih.addVectors(this.boundingBox.min,$n.min),sh.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(ih),this.boundingBox.expandByPoint(sh)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];go.setFromBufferAttribute(o),this.morphTargetsRelative?(ih.addVectors($n.min,go.min),sh.addVectors($n.max,go.max),$n.expandByPoint(ih),$n.expandByPoint(sh)):($n.expandByPoint(go.min),$n.expandByPoint(go.max))}$n.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Vi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vi.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(t,c),Vi.add(Xr)),i=Math.max(i,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;let h=new F,u=new F,f=new F,d=new wt,p=new wt,x=new wt,m=new F,g=new F;function v(P,R,D){c[P]=c[R]=c[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let Y=1/(p.x*x.y-x.x*p.y);isFinite(Y)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(Y),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(Y),o[P].add(m),o[R].add(m),o[D].add(m),l[P].add(g),l[R].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,R=S.length;P<R;++P){let D=S[P],Y=D.start,U=D.count;for(let Z=Y,J=Math.min(t.count,Y+U);Z<J;Z+=3)v(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let M=new F,A=new F,b=new F,_=new F;function w(P){b.fromBufferAttribute(i,P),_.copy(b);let R=o[P];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,R);let Y=A.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,Y)}for(let P=0,R=n.count;P<R;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$m(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$m(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $m(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=xi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Nn=new F,Ns=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Mf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.data.array)}},md=new F,b_=new F,w_=new pe,ai=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=md.subVectors(n,e).cross(b_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(md),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||w_.getNormalMatrix(t),i=this.coplanarPoint(md).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},T_=0,en=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=jn,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tf,this.blendDst=ef,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pa=class extends en{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,xo=new F,Yr=new F,Zr=new F,$r=new wt,vo=new wt,ex=new ce,rh=new F,_o=new F,ah=new F,Jm=new wt,gd=new wt,Km=new wt,Vo=class extends Ne{constructor(t=new pa){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pr(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Ns(n,3,0,!1)),qr.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),ex.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;oh(rh.set(-.5,-.5,0),Zr,a,Yr,i,r),oh(_o.set(.5,-.5,0),Zr,a,Yr,i,r),oh(ah.set(.5,.5,0),Zr,a,Yr,i,r),Jm.set(0,0),gd.set(1,0),Km.set(1,1);let o=t.ray.intersectTriangle(rh,_o,ah,!1,xo);if(o===null&&(oh(_o.set(-.5,.5,0),Zr,a,Yr,i,r),gd.set(0,1),o=t.ray.intersectTriangle(rh,ah,_o,!1,xo),o===null))return;let l=t.ray.origin.distanceTo(xo);l<t.near||l>t.far||e.push({distance:l,point:xo.clone(),uv:Ds.getInterpolation(xo,rh,_o,ah,Jm,gd,Km,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function oh(s,t,e,n,i,r){$r.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(vo.x=r*$r.x-i*$r.y,vo.y=i*$r.x+r*$r.y):vo.copy($r),s.copy(t),s.x+=vo.x,s.y+=vo.y,s.applyMatrix4(ex)}var lh=new F,jm=new F,Ho=class extends Ne{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){lh.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(lh);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){lh.setFromMatrixPosition(t.matrixWorld),jm.setFromMatrixPosition(this.matrixWorld);let n=lh.distanceTo(jm)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},as=new F,xd=new F,ch=new F,hh=new F,us=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){xd.copy(t).add(e).multiplyScalar(.5),ch.copy(e).sub(t).normalize(),hh.copy(this.origin).sub(xd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ch),o=hh.dot(this.direction),l=-hh.dot(ch),c=hh.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xd).addScaledVector(ch,f),d}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),i=as.dot(as)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),A=Math.abs(c),b=Math.abs(h),_,w,P,R,D,Y,U,Z,J,X,z,j;if(M>=A&&M>=b?(P=l,Y=u,J=p,j=g,l>=0?(_=c,w=h,R=f,D=d,U=x,Z=m,X=v,z=S):(_=h,w=c,R=d,D=f,U=m,Z=x,X=S,z=v)):A>=b?(P=c,Y=f,J=x,j=v,c>=0?(_=h,w=l,R=d,D=u,U=m,Z=p,X=S,z=g):(_=l,w=h,R=u,D=d,U=p,Z=m,X=g,z=S)):(P=h,Y=d,J=m,j=S,h>=0?(_=l,w=c,R=u,D=f,U=p,Z=x,X=g,z=v):(_=c,w=l,R=f,D=u,U=x,Z=p,X=v,z=g)),P===0)return null;let B=_/P,lt=w/P,vt=1/P,xt=R-B*Y,Dt=D-lt*Y,st=U-B*J,_t=Z-lt*J,Bt=X-B*j,qt=z-lt*j,ht=Bt*_t-qt*st,Lt=xt*qt-Dt*Bt,se=st*Dt-_t*xt;if(i){if(ht<0||Lt<0||se<0)return null}else if((ht<0||Lt<0||se<0)&&(ht>0||Lt>0||se>0))return null;let Ut=ht+Lt+se;if(Ut===0)return null;let re=vt*(ht*Y+Lt*J+se*j);return(Ut>0?re<0:re>0)?null:this.at(re/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends en{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qm=new ce,Qs=new us,uh=new Ke,t0=new F,fh=new F,dh=new F,ph=new F,e0=new F,n0=new F,i0=new F,mh=new wt,gh=new wt,xh=new wt,vd=new Se,vh=new Se,s0=new F,_h=new F,Te=class extends Ne{constructor(t=new oe,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){vh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(vd.fromBufferAttribute(a[c],e),o?vh.addScaledVector(vd,u):vh.addScaledVector(vd.sub(n),u))}n.add(vh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uh.copy(n.boundingSphere),uh.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(uh.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(uh,t0)===null||Qs.origin.distanceToSquared(t0)>(t.far-t.near)**2))&&(Qm.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Qm),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=S;M<A;M+=3){let b=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);i=yh(this,g,t,n,c,h,u,b,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);i=yh(this,a,t,n,c,h,u,v,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=S;M<A;M+=3){let b=M,_=M+1,w=M+2;i=yh(this,g,t,n,c,h,u,b,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,S=m+1,M=m+2;i=yh(this,a,t,n,c,h,u,v,S,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function A_(s,t,e,n,i,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Di,o),l===null)return null;_h.copy(o),_h.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(_h);return c<e.near||c>e.far?null:{distance:c,point:_h.clone(),object:s}}function yh(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,fh),s.getVertexAttribute("position",l,dh),s.getVertexAttribute("position",c,ph);let h=A_(s,t,e,n,fh,dh,ph,s0);if(h){let u=new F;Ds.getBarycoord(s0,fh,dh,ph,u),i&&(s.getVertexAttribute("uv",o,mh),s.getVertexAttribute("uv",l,gh),s.getVertexAttribute("uv",c,xh),h.uv=new wt().addScaledVector(mh,u.x).addScaledVector(gh,u.y).addScaledVector(xh,u.z)),r&&(s.getVertexAttribute("uv1",o,mh),s.getVertexAttribute("uv1",l,gh),s.getVertexAttribute("uv1",c,xh),h.uv1=new wt().addScaledVector(mh,u.x).addScaledVector(gh,u.y).addScaledVector(xh,u.z)),a&&(s.getVertexAttribute("normal",o,e0),s.getVertexAttribute("normal",l,n0),s.getVertexAttribute("normal",c,i0),h.normal=new F().addScaledVector(e0,u.x).addScaledVector(n0,u.y).addScaledVector(i0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};Ds.getNormal(fh,dh,ph,f.normal),h.face=f,h.barycoord=u}return h}var yo=new Se,r0=new Se,a0=new Se,o0=new Se,Mo=new Se,Mh=new F,_d=new Ke,l0=new ce,yd=new us,Wo=class extends Te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Mh),this.boundingBox.expandByPoint(Mh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ke),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Mh),this.boundingSphere.expandByPoint(Mh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_d.copy(this.boundingSphere),_d.applyMatrix4(i),t.ray.intersectsSphere(_d)!==!1&&(l0.copy(i).invert(),yd.copy(t.ray).applyMatrix4(l0),!(this.boundingBox!==null&&yd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yd)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Mo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Mo),n.x=Mo.x,n.y=Mo.y,n.z=Mo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;r0.fromBufferAttribute(i.attributes.skinIndex,t),a0.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(yo.copy(e),e.set(0,0,0,0)):(yo.set(e.x,e.y,e.z,1),e.set(0,0,0)),yo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=a0.getComponent(r);if(a!==0){let o=r0.getComponent(r);o0.copy(yo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(o0,a)}}return e.isVector4&&(e.w=yo.w),e.applyMatrix4(this.bindMatrixInverse)}},ma=class extends Ne{constructor(){super(),this.isBone=!0,this.type="Bone"}},an=class extends Ve{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Be,h=Be,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},c0=new ce,E_=new ce,Xo=class s{constructor(t=[],e=[]){this.uuid=xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ce;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:E_;c0.multiplyMatrices(o,e[r]),c0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new an(e,t,t,vn,xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Wt("Skeleton: No bone found with UUID:",r),a=new ma),this.bones.push(a),this.boneInverses.push(new ce().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},hi=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jr=new ce,h0=new ce,Sh=[],u0=new rn,R_=new ce,So=new Te,bo=new Ke,fs=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,R_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),u0.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(u0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ke),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),bo.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Jr),h0.multiplyMatrices(n,Jr),So.matrixWorld=h0,So.raycast(t,Sh);for(let a=0,o=Sh.length;a<o;a++){let l=Sh[a];l.instanceId=r,l.object=this,e.push(l)}Sh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(i*this.count),i,this.count,Jl,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tr=new Ke,C_=new wt(.5,.5),bh=new F,ui=class{constructor(t=new ai,e=new ai,n=new ai,i=new ai,r=new ai,a=new ai){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],A=r[15];if(i[0].setComponents(c-a,d-h,g-p,A-v).normalize(),i[1].setComponents(c+a,d+h,g+p,A+v).normalize(),i[2].setComponents(c+o,d+u,g+x,A+S).normalize(),i[3].setComponents(c-o,d-u,g-x,A-S).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,d-f,g-m,A-M).normalize();else if(i[4].setComponents(c-l,d-f,g-m,A-M).normalize(),e===Vn)i[5].setComponents(c+l,d+f,g+m,A+M).normalize();else if(e===Ps)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=C_.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(bh.x=i.normal.x>0?t.max.x:t.min.x,bh.y=i.normal.y>0?t.max.y:t.min.y,bh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(bh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},f0=new ce,ga=class s{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];f0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ui),n[i].setFromProjectionMatrix(f0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ui),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function I_(s,t){return s-t}function P_(s,t){return s.z-t.z}function L_(s,t){return t.z-s.z}var Ud=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Gn=new ce,D_=new Xt(1,1,1),N_=new ui,U_=new ga,wh=new rn,Hi=new Ke,Md=new F,d0=new F,p0=new F,F_=new F,Sd=new Ud,Tn=new Te,Th=[];function O_(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Wi(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var qo=class extends Te{constructor(t,e,n=e*2,i){super(new oe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new an(e,t,t,Ya,ti)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new an(e,t,t,vn,xn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new an(e,t,t,vn,xn);n.colorSpace=we.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new xe(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new xe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Gn),this.getBoundingBoxAt(r,wh).applyMatrix4(Gn),t.union(wh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Gn),this.getBoundingSphereAt(r,Hi).applyMatrix4(Gn),t.union(Hi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Um(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Gn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(D_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Um(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);O_(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Nm(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Nm(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=t-u;for(let m=h;m<h+f;m++)p[m]=p[m]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+u)*m),p.addUpdateRange(t*m,u*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new rn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Md.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Ke;this.getBoundingBoxAt(t,wh),wh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Md.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Md))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(I_);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Wi(this._multiDrawCounts,i),Wi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Wi(this._mergedDrawCounts,a),Wi(this._mergedDrawStarts,o),Wi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Wi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Wi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Wi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new oe,this._initializeGeometry(r));let a=this.geometry;r.index&&Wi(r.index.array,a.index.array);for(let o in r.attributes)Wi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Hi.copy(this.boundingSphere),Hi.applyMatrix4(r),t.ray.intersectsSphere(Hi)!==!1){Tn.material=this.material,Tn.geometry.index=a.index,Tn.geometry.attributes=a.attributes,Tn.geometry.boundingBox===null&&(Tn.geometry.boundingBox=new rn),Tn.geometry.boundingSphere===null&&(Tn.geometry.boundingSphere=new Ke);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Tn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Tn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Tn.geometry.boundingBox),this.getBoundingSphereAt(c,Tn.geometry.boundingSphere),Tn.raycast(t,Th);for(let u=0,f=Th.length;u<f;u++){let d=Th[u];d.object=this,d.batchId=o,e.push(d)}Th.length=0}Tn.material=null,Tn.geometry.index=null,Tn.geometry.attributes={},Tn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,v=t.isArrayCamera?U_:N_;m&&(t.isArrayCamera?v.setFromArrayCamera(t):(Gn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(Gn,t.coordinateSystem,t.reversedDepth)));let S=0,M=0;if(this.sortObjects){Gn.copy(this.matrixWorld).invert(),d0.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Gn),p0.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Gn);for(let _=0,w=c.length;_<w;_++)if(c[_].visible&&c[_].active){let P=c[_].geometryIndex;this.getMatrixAt(_,Gn),this.getBoundingSphereAt(P,Hi).applyMatrix4(Gn);let R=!1;if(m&&(R=!v.intersectsSphere(Hi)),!R){let D=x[P],Y=F_.subVectors(Hi.center,d0).dot(p0);Sd.push(D.start,D.count,Y,_)}}let A=Sd.list,b=this.customSort;b===null?A.sort(n.transparent?L_:P_):b.call(this,A,t);for(let _=0,w=A.length;_<w;_++){let P=A[_],R=P.start*o*l,D=P.count*l;i==="merged"?M>0&&f[M-1]===R&&d[M-1]===D?p[M-1]++:(f[M]=R,d[M]=D,p[M]=1,M++):(h[S]=R,u[S]=D),g[S]=P.index,S++}Sd.reset()}else for(let A=0,b=c.length;A<b;A++)if(c[A].visible&&c[A].active){let _=c[A].geometryIndex,w=!1;if(m&&(this.getMatrixAt(A,Gn),this.getBoundingSphereAt(_,Hi).applyMatrix4(Gn),w=!v.intersectsSphere(Hi)),!w){let P=x[_],R=P.start*o*l,D=P.count*l;i==="merged"?M>0&&f[M-1]===R&&d[M-1]===D?p[M-1]++:(f[M]=R,d[M]=D,p[M]=1,M++):(h[S]=R,u[S]=D),g[S]=A,S++}}r.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},pn=class extends en{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},eu=new F,nu=new F,m0=new ce,wo=new us,Ah=new Ke,bd=new F,g0=new F,Pi=class extends Ne{constructor(t=new oe,e=new pn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)eu.fromBufferAttribute(e,i-1),nu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=eu.distanceTo(nu);t.setAttribute("lineDistance",new kt(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ah.copy(n.boundingSphere),Ah.applyMatrix4(i),Ah.radius+=r,t.ray.intersectsSphere(Ah)===!1)return;m0.copy(i).invert(),wo.copy(t.ray).applyMatrix4(m0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),S=Eh(this,t,wo,l,g,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Eh(this,t,wo,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=Eh(this,t,wo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Eh(this,t,wo,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eh(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(eu.fromBufferAttribute(o,i),nu.fromBufferAttribute(o,r),e.distanceSqToSegment(eu,nu,bd,g0)>n)return;bd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(bd);if(!(c<t.near||c>t.far))return{distance:c,point:g0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var x0=new F,v0=new F,Kn=class extends Pi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)x0.fromBufferAttribute(e,i),v0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+x0.distanceTo(v0);t.setAttribute("lineDistance",new kt(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Pi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},xa=class extends en{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_0=new ce,Fd=new us,Rh=new Ke,Ch=new F,mr=class extends Ne{constructor(t=new oe,e=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rh.copy(n.boundingSphere),Rh.applyMatrix4(i),Rh.radius+=r,t.ray.intersectsSphere(Rh)===!1)return;_0.copy(i).invert(),Fd.copy(t.ray).applyMatrix4(_0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Ch.fromBufferAttribute(u,m),y0(Ch,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Ch.fromBufferAttribute(u,p),y0(Ch,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function y0(s,t,e,n,i,r,a){let o=Fd.distanceSqToPoint(s);if(o<e){let l=new F;Fd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zo=class extends Ve{constructor(t,e,n,i,r=Ue,a=Ue,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},iu=class extends Zo{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},va=class extends Ve{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Be,this.minFilter=Be,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Jn(Object.assign({},t.image)),this}},gr=class extends Ve{constructor(t=[],e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},su=class extends gr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Fn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ru=class extends gr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,mi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Us=class extends Ve{constructor(t=[],e=mi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},au=class extends Ve{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ou=class extends Ve{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},fi=class extends Ve{constructor(t,e,n=ti,i,r,a,o=Be,l=Be,c,h=Ci,u=1){if(h!==Ci&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_a=class extends fi{constructor(t,e=ti,n=mi,i,r,a=Be,o=Be,l,c=Ci){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fs=class s extends oe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function p(x,m,g,v,S,M,A,b,_,w,P){let R=M/_,D=A/w,Y=M/2,U=A/2,Z=b/2,J=_+1,X=w+1,z=0,j=0,B=new F;for(let lt=0;lt<X;lt++){let vt=lt*D-U;for(let xt=0;xt<J;xt++){let Dt=xt*R-Y;B[x]=Dt*v,B[m]=vt*S,B[g]=Z,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[g]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(xt/_),u.push(1-lt/w),z+=1}}for(let lt=0;lt<w;lt++)for(let vt=0;vt<_;vt++){let xt=f+vt+J*lt,Dt=f+vt+J*(lt+1),st=f+(vt+1)+J*(lt+1),_t=f+(vt+1)+J*lt;l.push(xt,Dt,_t),l.push(Dt,st,_t),j+=6}o.addGroup(d,j,P),d+=j,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$o=class s extends oe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=i+1,m=new F,g=new F;for(let v=0;v<=p;v++){let S=0,M=0,A=0,b=0;if(v<=n){let P=v/n,R=P*Math.PI/2;M=-h-t*Math.cos(R),A=t*Math.sin(R),b=-t*Math.cos(R),S=P*u}else if(v<=n+r){let P=(v-n)/r;M=-h+P*e,A=t,b=0,S=u+P*f}else{let P=(v-n-r)/n,R=P*Math.PI/2;M=h+t*Math.sin(R),A=t*Math.cos(R),b=t*Math.sin(R),S=u+f+P*u}let _=Math.max(0,Math.min(1,S/d)),w=0;v===0?w=-.5/i:v===p&&(w=.5/i);for(let P=0;P<=i;P++){let R=P/i,D=R*Math.PI*2,Y=Math.sin(D),U=Math.cos(D);g.x=-A*U,g.y=M,g.z=A*Y,o.push(g.x,g.y,g.z),m.set(-A*U,b,A*Y),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+w,_)}if(v>0){let P=(v-1)*x;for(let R=0;R<i;R++){let D=P+R,Y=P+R+1,U=v*x+R,Z=v*x+R+1;a.push(D,Y,U),a.push(Y,Z,U)}}}this.setIndex(a),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Jo=class s extends oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ma=class s extends oe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function v(){let M=new F,A=new F,b=0,_=(e-t)/n;for(let w=0;w<=r;w++){let P=[],R=w/r,D=R*(e-t)+t;for(let Y=0;Y<=i;Y++){let U=Y/i,Z=U*l+o,J=Math.sin(Z),X=Math.cos(Z);A.x=D*J,A.y=-R*n+m,A.z=D*X,u.push(A.x,A.y,A.z),M.set(J,_,X).normalize(),f.push(M.x,M.y,M.z),d.push(U,1-R),P.push(p++)}x.push(P)}for(let w=0;w<i;w++)for(let P=0;P<r;P++){let R=x[P][w],D=x[P+1][w],Y=x[P+1][w+1],U=x[P][w+1];(t>0||P!==0)&&(h.push(R,D,U),b+=3),(e>0||P!==r-1)&&(h.push(D,Y,U),b+=3)}c.addGroup(g,b,0),g+=b}function S(M){let A=p,b=new wt,_=new F,w=0,P=M===!0?t:e,R=M===!0?1:-1;for(let Y=1;Y<=i;Y++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let D=p;for(let Y=0;Y<=i;Y++){let Z=Y/i*l+o,J=Math.cos(Z),X=Math.sin(Z);_.x=P*X,_.y=m*R,_.z=P*J,u.push(_.x,_.y,_.z),f.push(0,R,0),b.x=J*.5+.5,b.y=X*.5*R+.5,d.push(b.x,b.y),p++}for(let Y=0;Y<i;Y++){let U=A+Y,Z=D+Y;M===!0?h.push(Z,Z+1,U):h.push(Z+1,Z,U),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sa=class s extends Ma{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ds=class s extends oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new F,M=new F,A=new F;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],M),d(e[b+2],A),l(S,M,A,v)}function l(v,S,M,A){let b=A+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let P=v.clone().lerp(M,w/b),R=S.clone().lerp(M,w/b),D=b-w;for(let Y=0;Y<=D;Y++)Y===0&&w===b?_[w][Y]=P:_[w][Y]=P.clone().lerp(R,Y/D)}for(let w=0;w<b;w++)for(let P=0;P<2*(b-w)-1;P++){let R=Math.floor(P/2);P%2===0?(f(_[w][R+1]),f(_[w+1][R]),f(_[w][R])):(f(_[w][R+1]),f(_[w+1][R+1]),f(_[w+1][R]))}}function c(v){let S=new F;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new F;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(M,1-A)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],A=a[v+4],b=Math.max(S,M,A),_=Math.min(S,M,A);b>.9&&_<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let v=new F,S=new F,M=new F,A=new F,b=new wt,_=new wt,w=new wt;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),b.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),A.copy(v).add(S).add(M).divideScalar(3);let D=m(A);x(b,R+0,v,D),x(_,R+2,S,D),x(w,R+4,M,D)}}function x(v,S,M,A){A<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Ko=class s extends ds{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ih=new F,Ph=new F,wd=new F,Lh=new Ds,jo=class extends oe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(or*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=Lh;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Lh.getNormal(wd),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let S=(v+1)%3,M=u[v],A=u[S],b=Lh[h[v]],_=Lh[h[S]],w=`${M}_${A}`,P=`${A}_${M}`,R=f.get(P);R?(wd.dot(R.normal)<=r&&(d.push(b.x,b.y,b.z),d.push(_.x,_.y,_.z)),f.set(P,null)):f.has(w)||f.set(w,{index0:c[v],index1:c[S],normal:wd.clone()})}}for(let p of f.values())if(p){let{index0:x,index1:m}=p;Ih.fromBufferAttribute(o,x),Ph.fromBufferAttribute(o,m),d.push(Ih.x,Ih.y,Ih.z),d.push(Ph.x,Ph.y,Ph.z)}this.setAttribute("position",new kt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new wt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new ce;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(de(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Xn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qo=class extends xr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dp(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var M0=new F,S0=new F,Td=new Dp,Ad=new Dp,Ed=new Dp,tl=class extends Xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(S0.subVectors(i[0],i[1]).add(i[0]),c=S0);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(M0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=M0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Td.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Ad.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Ed.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Td.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ad.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ed.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Td.calc(l),Ad.calc(l),Ed.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function b0(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function B_(s,t){let e=1-s;return e*e*t}function z_(s,t){return 2*(1-s)*s*t}function k_(s,t){return s*s*t}function Co(s,t,e,n){return B_(s,t)+z_(s,e)+k_(s,n)}function G_(s,t){let e=1-s;return e*e*e*t}function V_(s,t){let e=1-s;return 3*e*e*s*t}function H_(s,t){return 3*(1-s)*s*s*t}function W_(s,t){return s*s*s*t}function Io(s,t,e,n,i){return G_(s,t)+V_(s,e)+H_(s,n)+W_(s,i)}var ba=class extends Xn{constructor(t=new wt,e=new wt,n=new wt,i=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new wt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Io(t,i.x,r.x,a.x,o.x),Io(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends Xn{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Io(t,i.x,r.x,a.x,o.x),Io(t,i.y,r.y,a.y,o.y),Io(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends Xn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Xn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Xn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Co(t,i.x,r.x,a.x),Co(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Xn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Co(t,i.x,r.x,a.x),Co(t,i.y,r.y,a.y),Co(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(b0(o,l.x,c.x,h.x,u.x),b0(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new wt().fromArray(i))}return this}},lu=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:tl,CubicBezierCurve:ba,CubicBezierCurve3:el,EllipseCurve:xr,LineCurve:wa,LineCurve3:nl,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Aa,SplineCurve:Ea}),il=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new lu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Os=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wa(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ta(this.currentPoint.clone(),new wt(t,e),new wt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new ba(this.currentPoint.clone(),new wt(t,e),new wt(n,i),new wt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new xr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bs=class extends Os{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Os().fromJSON(i))}return this}};function X_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=nx(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=J_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sl(r,a,e,o,l,c,0),a}function nx(s,t,e,n,i){let r;if(i===o1(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=w0(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=w0(a/n|0,s[a],s[a+1],r);return r&&Ra(r,r.next)&&(al(r),r=r.next),r}function vr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ra(e,e.next)||Ye(e.prev,e,e.next)===0)){if(al(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sl(s,t,e,n,i,r,a){if(!s)return;!a&&r&&e1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Y_(s,n,i,r):q_(s)){t.push(l.i,s.i,c.i),al(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Z_(vr(s),t),sl(s,t,e,n,i,r,2)):a===2&&$_(s,t,e,n,i,r):sl(vr(s),t,e,n,i,r,1);break}}}function q_(s){let t=s.prev,e=s,n=s.next;if(Ye(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&To(i,o,r,l,a,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Y_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ye(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=Od(d,p,t,e,n),v=Od(x,m,t,e,n),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&To(o,h,l,u,c,f,S.x,S.y)&&Ye(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&To(o,h,l,u,c,f,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&To(o,h,l,u,c,f,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&To(o,h,l,u,c,f,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Z_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ra(n,i)&&sx(n,e,e.next,i)&&rl(n,i)&&rl(i,n)&&(t.push(n.i,e.i,i.i),al(e),al(e.next),e=s=i),e=e.next}while(e!==s);return vr(e)}function $_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s1(a,o)){let l=rx(a,o);a=vr(a,a.next),l=vr(l,l.next),sl(a,t,e,n,i,r,0),sl(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function J_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=nx(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(i1(c))}i.sort(K_);for(let r=0;r<i.length;r++)e=j_(i[r],e);return e}function K_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function j_(s,t){let e=Q_(s,t);if(!e)return t;let n=rx(e,s);return vr(n,n.next),vr(e,e.next)}function Q_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ra(s,e))return e;do{if(Ra(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ix(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);rl(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&t1(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function t1(s,t){return Ye(s.prev,s,t.prev)<0&&Ye(t.next,s,s.next)<0}function e1(s,t,e,n){let i=s;do i.z===0&&(i.z=Od(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,n1(i)}function n1(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Od(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function i1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ix(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function To(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&ix(s,t,e,n,i,r,a,o)}function s1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!r1(s,t)&&(rl(s,t)&&rl(t,s)&&a1(s,t)&&(Ye(s.prev,s,t.prev)||Ye(s,t.prev,t))||Ra(s,t)&&Ye(s.prev,s,s.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ra(s,t){return s.x===t.x&&s.y===t.y}function sx(s,t,e,n){let i=Nh(Ye(s,t,e)),r=Nh(Ye(s,t,n)),a=Nh(Ye(e,n,s)),o=Nh(Ye(e,n,t));return!!(i!==r&&a!==o||i===0&&Dh(s,e,t)||r===0&&Dh(s,n,t)||a===0&&Dh(e,s,n)||o===0&&Dh(e,t,n))}function Dh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Nh(s){return s>0?1:s<0?-1:0}function r1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&sx(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rl(s,t){return Ye(s.prev,s,s.next)<0?Ye(s,t,s.next)>=0&&Ye(s,s.prev,t)>=0:Ye(s,t,s.prev)<0||Ye(s,s.next,t)<0}function a1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function rx(s,t){let e=Bd(s.i,s.x,s.y),n=Bd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function w0(s,t,e,n){let i=Bd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function al(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o1(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var zd=class{static triangulate(t,e,n=2){return X_(t,e,n)}},oi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];T0(t),A0(n,t);let a=t.length;e.forEach(T0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,A0(n,e[l]);let o=zd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function T0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function A0(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ol=class s extends oe{constructor(t=new Bs([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new kt(i,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:l1,S,M=!1,A,b,_,w;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;let ct=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,ct),b=new F,_=new F,w=new F}f||(m=0,d=0,p=0,x=0);let P=o.extractPoints(c),R=P.shape,D=P.holes;!oi.isClockWise(R)&&(R=R.reverse());for(let ct=0,Pt=D.length;ct<Pt;ct++){let It=D[ct];oi.isClockWise(It)&&(D[ct]=It.reverse())}function U(ct){let It=10000000000000001e-36,Ht=ct[0];for(let Ot=1;Ot<=ct.length;Ot++){let ue=Ot%ct.length,Qt=ct[ue],Jt=Qt.x-Ht.x,me=Qt.y-Ht.y,N=Jt*Jt+me*me,E=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Ht.x),Math.abs(Ht.y)),ut=It*E*E;if(N<=ut){ct.splice(ue,1),Ot--;continue}Ht=Qt}}U(R),D.forEach(U);let Z=D.length,J=R;for(let ct=0;ct<Z;ct++){let Pt=D[ct];R=R.concat(Pt)}function X(ct,Pt,It){return Pt||ie("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(Pt,It)}let z=R.length;function j(ct,Pt,It){let Ht,Ot,ue,Qt=ct.x-Pt.x,Jt=ct.y-Pt.y,me=It.x-ct.x,N=It.y-ct.y,E=Qt*Qt+Jt*Jt,ut=Qt*N-Jt*me;if(Math.abs(ut)>Number.EPSILON){let W=Math.sqrt(E),H=Math.sqrt(me*me+N*N),q=Pt.x-Jt/W,it=Pt.y+Qt/W,pt=It.x-N/H,dt=It.y+me/H,C=((pt-q)*N-(dt-it)*me)/(Qt*N-Jt*me);Ht=q+Qt*C-ct.x,Ot=it+Jt*C-ct.y;let T=Ht*Ht+Ot*Ot;if(T<=2)return new wt(Ht,Ot);ue=Math.sqrt(T/2)}else{let W=!1;Qt>Number.EPSILON?me>Number.EPSILON&&(W=!0):Qt<-Number.EPSILON?me<-Number.EPSILON&&(W=!0):Math.sign(Jt)===Math.sign(N)&&(W=!0),W?(Ht=-Jt,Ot=Qt,ue=Math.sqrt(E)):(Ht=Qt,Ot=Jt,ue=Math.sqrt(E/2))}return new wt(Ht/ue,Ot/ue)}let B=[];for(let ct=0,Pt=J.length,It=Pt-1,Ht=ct+1;ct<Pt;ct++,It++,Ht++)It===Pt&&(It=0),Ht===Pt&&(Ht=0),B[ct]=j(J[ct],J[It],J[Ht]);let lt=[],vt,xt=B.concat();for(let ct=0,Pt=Z;ct<Pt;ct++){let It=D[ct];vt=[];for(let Ht=0,Ot=It.length,ue=Ot-1,Qt=Ht+1;Ht<Ot;Ht++,ue++,Qt++)ue===Ot&&(ue=0),Qt===Ot&&(Qt=0),vt[Ht]=j(It[Ht],It[ue],It[Qt]);lt.push(vt),xt=xt.concat(vt)}let Dt;if(m===0)Dt=oi.triangulateShape(J,D);else{let ct=[],Pt=[];for(let It=0;It<m;It++){let Ht=It/m,Ot=d*Math.cos(Ht*Math.PI/2),ue=p*Math.sin(Ht*Math.PI/2)+x;for(let Qt=0,Jt=J.length;Qt<Jt;Qt++){let me=X(J[Qt],B[Qt],ue);Lt(me.x,me.y,-Ot),Ht===0&&ct.push(me)}for(let Qt=0,Jt=Z;Qt<Jt;Qt++){let me=D[Qt];vt=lt[Qt];let N=[];for(let E=0,ut=me.length;E<ut;E++){let W=X(me[E],vt[E],ue);Lt(W.x,W.y,-Ot),Ht===0&&N.push(W)}Ht===0&&Pt.push(N)}}Dt=oi.triangulateShape(ct,Pt)}let st=Dt.length,_t=p+x;for(let ct=0;ct<z;ct++){let Pt=f?X(R[ct],xt[ct],_t):R[ct];M?(_.copy(A.normals[0]).multiplyScalar(Pt.x),b.copy(A.binormals[0]).multiplyScalar(Pt.y),w.copy(S[0]).add(_).add(b),Lt(w.x,w.y,w.z)):Lt(Pt.x,Pt.y,0)}for(let ct=1;ct<=h;ct++)for(let Pt=0;Pt<z;Pt++){let It=f?X(R[Pt],xt[Pt],_t):R[Pt];M?(_.copy(A.normals[ct]).multiplyScalar(It.x),b.copy(A.binormals[ct]).multiplyScalar(It.y),w.copy(S[ct]).add(_).add(b),Lt(w.x,w.y,w.z)):Lt(It.x,It.y,u/h*ct)}for(let ct=m-1;ct>=0;ct--){let Pt=ct/m,It=d*Math.cos(Pt*Math.PI/2),Ht=p*Math.sin(Pt*Math.PI/2)+x;for(let Ot=0,ue=J.length;Ot<ue;Ot++){let Qt=X(J[Ot],B[Ot],Ht);Lt(Qt.x,Qt.y,u+It)}for(let Ot=0,ue=D.length;Ot<ue;Ot++){let Qt=D[Ot];vt=lt[Ot];for(let Jt=0,me=Qt.length;Jt<me;Jt++){let N=X(Qt[Jt],vt[Jt],Ht);M?Lt(N.x,N.y+S[h-1].y,S[h-1].x+It):Lt(N.x,N.y,u+It)}}}Bt(),qt();function Bt(){let ct=i.length/3;if(f){let Pt=0,It=z*Pt;for(let Ht=0;Ht<st;Ht++){let Ot=Dt[Ht];se(Ot[2]+It,Ot[1]+It,Ot[0]+It)}Pt=h+m*2,It=z*Pt;for(let Ht=0;Ht<st;Ht++){let Ot=Dt[Ht];se(Ot[0]+It,Ot[1]+It,Ot[2]+It)}}else{for(let Pt=0;Pt<st;Pt++){let It=Dt[Pt];se(It[2],It[1],It[0])}for(let Pt=0;Pt<st;Pt++){let It=Dt[Pt];se(It[0]+z*h,It[1]+z*h,It[2]+z*h)}}n.addGroup(ct,i.length/3-ct,0)}function qt(){let ct=i.length/3,Pt=0;ht(J,Pt),Pt+=J.length;for(let It=0,Ht=D.length;It<Ht;It++){let Ot=D[It];ht(Ot,Pt),Pt+=Ot.length}n.addGroup(ct,i.length/3-ct,1)}function ht(ct,Pt){let It=ct.length;for(;--It>=0;){let Ht=It,Ot=It-1;Ot<0&&(Ot=ct.length-1);for(let ue=0,Qt=h+m*2;ue<Qt;ue++){let Jt=z*ue,me=z*(ue+1),N=Pt+Ht+Jt,E=Pt+Ot+Jt,ut=Pt+Ot+me,W=Pt+Ht+me;Ut(N,E,ut,W)}}}function Lt(ct,Pt,It){l.push(ct),l.push(Pt),l.push(It)}function se(ct,Pt,It){re(ct),re(Pt),re(It);let Ht=i.length/3,Ot=v.generateTopUV(n,i,Ht-3,Ht-2,Ht-1);te(Ot[0]),te(Ot[1]),te(Ot[2])}function Ut(ct,Pt,It,Ht){re(ct),re(Pt),re(Ht),re(Pt),re(It),re(Ht);let Ot=i.length/3,ue=v.generateSideWallUV(n,i,Ot-6,Ot-3,Ot-2,Ot-1);te(ue[0]),te(ue[1]),te(ue[3]),te(ue[1]),te(ue[2]),te(ue[3])}function re(ct){i.push(l[ct*3+0]),i.push(l[ct*3+1]),i.push(l[ct*3+2])}function te(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return c1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new lu[i.type]().fromJSON(i)),new s(n,t.options)}},l1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new wt(r,a),new wt(o,l),new wt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new wt(a,1-l),new wt(c,1-u),new wt(f,1-p),new wt(x,1-g)]:[new wt(o,1-l),new wt(h,1-u),new wt(d,1-p),new wt(m,1-g)]}};function c1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ll=class s extends ds{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},cl=class s extends oe{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=de(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,f=new wt,d=new F,p=new F,x=new F,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let S=n+v*h*i,M=Math.sin(S),A=Math.cos(S);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*A,a.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),o.push(f.x,f.y);let _=l[3*b+0]*M,w=l[3*b+1],P=l[3*b+0]*A;c.push(_,w,P)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,A=M,b=M+t.length,_=M+t.length+1,w=M+1;r.push(A,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ca=class s extends ds{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},di=class s extends oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let S=0;S<c;S++){let M=S*u-r;p.push(M,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,M=v+c*(g+1),A=v+1+c*(g+1),b=v+1+c*g;d.push(S,M,b),d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},hl=class s extends oe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new F,p=new wt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,M=v+n+1,A=v+n+2,b=v+1;o.push(S,M,b),o.push(M,A,b)}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ul=class s extends oe{constructor(t=new Bs([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new kt(i,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;oi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];oi.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=oi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],S=v[0]+u,M=v[1]+u,A=v[2]+u;n.push(S,M,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return h1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function h1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ia=class s extends oe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,A=t*Math.cos(M),b=Math.sqrt(t*t-A*A),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let P=w/e,R=i+P*r;u.x=-b*Math.cos(R),u.y=A,u.z=b*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+_,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],A=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&d.push(S,M,b),(g!==n-1||l<Math.PI)&&d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fl=class s extends ds{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},dl=class s extends oe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new F,d=new F,p=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,S=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},pl=class s extends oe{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new F,f=new F,d=new F,p=new F,x=new F,m=new F,g=new F;for(let S=0;S<=n;++S){let M=S/n*r*Math.PI*2;v(M,r,a,t,d),v(M+.01,r,a,t,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let A=0;A<=i;++A){let b=A/i*Math.PI*2,_=-e*Math.cos(b),w=e*Math.sin(b);u.x=d.x+(_*g.x+w*x.x),u.y=d.y+(_*g.y+w*x.y),u.z=d.z+(_*g.z+w*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(S/n),h.push(A/i)}}for(let S=1;S<=n;S++)for(let M=1;M<=i;M++){let A=(i+1)*(S-1)+(M-1),b=(i+1)*S+(M-1),_=(i+1)*S+M,w=(i+1)*(S-1)+M;o.push(A,b,w),o.push(b,_,w)}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2));function v(S,M,A,b,_){let w=Math.cos(S),P=Math.sin(S),R=A/M*S,D=Math.cos(R);_.x=b*(2+D)*.5*w,_.y=b*(2+D)*P*.5,_.z=b*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},ml=class s extends oe{constructor(t=new Aa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new wt,h=new F,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){h=t.getPointAt(S/e,h);let M=a.normals[S],A=a.binormals[S];for(let b=0;b<=i;b++){let _=b/i*Math.PI*2,w=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+w*A.x,l.y=P*M.y+w*A.y,l.z=P*M.z+w*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=i;M++){let A=(i+1)*(S-1)+(M-1),b=(i+1)*S+(M-1),_=(i+1)*S+M,w=(i+1)*(S-1)+M;p.push(A,b,w),p.push(b,_,w)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=i;M++)c.x=S/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new lu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},gl=class extends oe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new F,r=new F;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,x=Math.min(o.count,f+d);p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),v=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),E0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),E0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new kt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function E0(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var R0=Object.freeze({__proto__:null,BoxGeometry:Fs,CapsuleGeometry:$o,CircleGeometry:Jo,ConeGeometry:Sa,CylinderGeometry:Ma,DodecahedronGeometry:Ko,EdgesGeometry:jo,ExtrudeGeometry:ol,IcosahedronGeometry:ll,LatheGeometry:cl,OctahedronGeometry:Ca,PlaneGeometry:di,PolyhedronGeometry:ds,RingGeometry:hl,ShapeGeometry:ul,SphereGeometry:Ia,TetrahedronGeometry:fl,TorusGeometry:dl,TorusKnotGeometry:pl,TubeGeometry:ml,WireframeGeometry:gl}),xl=class extends en{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Rr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(C0(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(C0(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function En(s){let t={};for(let e=0;e<s.length;e++){let n=Rr(s[e]);for(let i in n)t[i]=n[i]}return t}function C0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function u1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Np(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Up={clone:Rr,merge:En},f1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends en{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=u1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(i.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pa=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},La=class extends en{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends La{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},_l=class extends en{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xt(16777215),this.specular=new Xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends en{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ml=class extends en{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Sl=class extends en{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Da=class extends en{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends en{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},bl=class extends en{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Xt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ki,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},wl=class extends pn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Ei(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ia(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ax(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function kd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function ox(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function p1(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<e||p>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=Ei(u,c.times.constructor),c.values=Ei(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function m1(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,v=u-h;x=o.values.slice(g,v)}else if(r>=o.times[p]){let g=p*u+h,v=g+u-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new dn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let v=0;v<d;v+=4){let S=g*d+v;dn.multiplyQuaternionsFlat(c.values,S,x,0,c.values,S)}else{let v=g*d+f,S=d-f*2;for(let M=0;M<S;++M)c.values[v+M]-=x[M]}}return s.blendMode=xf,s}var cu=class{static convertArray(t,e){return Ei(t,e)}static isTypedArray(t){return Yg(t)}static hasTangents(t){return ia(t)}static getKeyframeOrder(t){return ax(t)}static sortedArray(t,e,n){return kd(t,e,n)}static flattenJSON(t,e,n,i){ox(t,e,n,i)}static subclip(t,e,n,i,r=30){return p1(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return m1(t,e,n,i)}},ps=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends ps{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cs,endingEnd:Cs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Is:r=t,o=2*e-n;break;case oa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Is:a=t,l=2*n-e;break;case oa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+v*a[c+A]+S*a[l+A]+M*a[u+A];return r}},Ua=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Al=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},El=class extends ps{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,v=u[g],S=u[g+1],M=t*f+p*2,A=h[M],b=h[M+1],_=x1(n,e,v,A,i);r[p]=lx(_,x,S,b,m)}return r}};function lx(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function g1(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function x1(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=lx(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=g1(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ei(e,this.TimeBufferType),this.values=Ei(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ei(t.times,Array),values:Ei(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ia(t.settings)&&(n.settings={inTangents:Ei(t.settings.inTangents,Array),outTangents:Ei(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new El(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ia(this.settings)&&(I0(this.settings.inTangents,t),I0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ia(this.settings)&&(P0(this.settings.inTangents,t),P0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Yg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ia(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function I0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function P0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Bo;var Yi=class extends Bn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=aa;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Fa.prototype.ValueTypeName="color";var _r=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};_r.prototype.ValueTypeName="number";var Rl=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yr=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Bn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=aa;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Oa.prototype.ValueTypeName="vector";var zs=class{constructor(t="",e=-1,n=[],i=Cc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(_1(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=ax(l);l=kd(l,1,h),c=kd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new _r(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function v1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _r;case"vector":case"vector2":case"vector3":case"vector4":return Oa;case"color":return Fa;case"quaternion":return yr;case"bool":case"boolean":return Yi;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function _1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=v1(s.type);if(s.times===void 0){let n=[],i=[];ox(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),ia(s.settings)&&(e.settings={inTangents:Ei(s.settings.inTangents,Float32Array),outTangents:Ei(s.settings.outTangents,Float32Array)}),e}var Ri={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(L0(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!L0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function L0(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ba=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new Ba,yn=class{constructor(t){this.manager=t!==void 0?t:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},Gd=class extends Error{constructor(t,e){super(t),this.response=e}},pi=class extends yn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ri.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(os[t]!==void 0){os[t].push({onLoad:e,onProgress:n,onError:i});return}os[t]=[],os[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Wt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=os[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:S,value:M})=>{if(S)g.close();else{x+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let b=0,_=h.length;b<_;b++){let w=h[b];w.onProgress&&w.onProgress(A)}g.enqueue(M),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Gd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ri.add(`file:${t}`,c);let h=os[t];delete os[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=os[t];if(h===void 0)throw this.manager.itemError(t),c;delete os[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hu=class extends yn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new pi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ie(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=zs.parse(t[n]);e.push(i)}return e}},uu=class extends yn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new gr,l=new pi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Ue),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),a[p].format=f.format,a[p].width=f.width,a[p].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=Ue),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},Kr=new WeakMap,ks=class extends yn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ri.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Kr.get(a);u===void 0&&(u=[],Kr.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=ca("img");function l(){h(),e&&e(this);let u=Kr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Kr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Ri.remove(`image:${t}`);let f=Kr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ri.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},fu=class extends yn{constructor(t){super(t)}load(t,e,n,i){let r=new Us;r.colorSpace=Un;let a=new ks(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},du=class extends yn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new an,o=new pi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ie(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new an;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Fn,t.wrapT=e.wrapT!==void 0?e.wrapT:Fn,t.magFilter=e.magFilter!==void 0?e.magFilter:Ue,t.minFilter=e.minFilter!==void 0?e.minFilter:Ue,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Qn),e.mipmapCount===1&&(t.minFilter=Ue),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},pu=class extends yn{constructor(t){super(t)}load(t,e,n,i){let r=new Ve,a=new ks(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Li=class extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cl=class extends Li{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rd=new ce,D0=new F,N0=new F,Mr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ui,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;D0.setFromMatrixPosition(t.matrixWorld),e.position.copy(D0),N0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(N0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uh=new F,Fh=new dn,Xi=new F,Sr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uh,Fh,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uh,Fh,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Uh,Fh,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uh,Fh,Xi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Es=new F,U0=new wt,F0=new wt,Qe=class extends Sr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,U0,F0),e.subVectors(F0,U0)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vd=class extends Mr{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=cr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Il=class extends Li{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Hd=class extends Mr{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},Pl=class extends Li{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$i=class extends Sr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wd=class extends Mr{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ll=class extends Li{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Wd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Dl=class extends Li{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Nl=class extends Li{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},za=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new F)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Ul=class extends Li{constructor(t=new za,e=1){super(void 0,e),gn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},O0={},Fl=class s extends yn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new pi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ie(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:xl,SpriteMaterial:pa,RawShaderMaterial:Pa,ShaderMaterial:_n,PointsMaterial:xa,MeshPhysicalMaterial:vl,MeshStandardMaterial:La,MeshPhongMaterial:_l,MeshToonMaterial:yl,MeshNormalMaterial:Ml,MeshLambertMaterial:Sl,MeshDepthMaterial:Da,MeshDistanceMaterial:Na,MeshBasicMaterial:qi,MeshMatcapMaterial:bl,LineDashedMaterial:wl,LineBasicMaterial:pn,Material:en,...O0}[t],i;return n===void 0?(gn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new en):i=new n,i}static registerMaterial(t,e){O0[t]=e}},ka=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},br=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ol=class extends pr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Bl=class extends yn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new pi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ie(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,p){if(e[p]!==void 0)return e[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),v=na(m.type,g),S;return m.isInstancedInterleavedBuffer?S=new Ol(v,m.stride,m.meshPerAttribute):S=new pr(v,m.stride),S.uuid=m.uuid,m.usage!==void 0&&S.setUsage(m.usage),e[p]=S,S}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new br:new oe;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let d=na(o.type,o.array);a.setIndex(new xe(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let m=i(t.data,p.data);x=new Ns(m,p.itemSize,p.offset,p.normalized)}else{let m=na(p.type,p.array);p.isInstancedBufferAttribute?x=new hi(m,p.itemSize,p.normalized,p.meshPerAttribute):x=new xe(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let m=0,g=p.length;m<g;m++){let v=p[m],S;if(v.isInterleavedBufferAttribute){let M=i(t.data,v.data);S=new Ns(M,v.itemSize,v.offset,v.normalized)}else{let M=na(v.type,v.array);S=new xe(M,v.itemSize,v.normalized)}v.name!==void 0&&(S.name=v.name),v.usage!==void 0&&S.setUsage(v.usage),v.gpuType!==void 0&&(S.gpuType=v.gpuType),x.push(S)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let x=u[d],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new Ke().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Cd={},mu=class extends yn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?ka.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new pi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),ie("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),ie("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?ka.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new pi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Cd[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Bs().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Xo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Bl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in R0?o=R0[l.type].fromJSON(l,e):l.type in Cd?o=Cd[l.type].fromJSON(l,e):Wt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Fl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=zs.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:na(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Ba(e);r=new ks(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new an(g.data,g.width,g.height)))}i[u.uuid]=new Jn(d)}else{let d=o(u.url);i[u.uuid]=new Jn(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:na(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new ks(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new an(p.data,p.width,p.height)))}n[l.uuid]=new Jn(h)}else{let h=await r(l.url);n[l.uuid]=new Jn(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Wt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Wt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Wt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Us,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new an:h=new Ve,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,y1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],B0),h.wrapT=n(o.wrap[1],B0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,z0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,z0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&Wt("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let m=f[p];n[m]===void 0&&Wt("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[f]===void 0&&Wt("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&Wt("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new hs,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Xt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Go(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new ko(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Qe(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new $i(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Dl(t.color,t.intensity);break;case"DirectionalLight":a=new Ll(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Pl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Nl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Il(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Cl(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new za().fromArray(t.sh);a=new Ul(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new Wo(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Te(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let d=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new fs(h,u,d),a.instanceMatrix=new hi(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new hi(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new qo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,v=null;return m.boundingBox!==void 0&&(g=new rn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new Ke().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:v}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new Ke().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new rn().fromJSON(t.boundingBox));break;case"LOD":a=new Ho;break;case"Line":a=new Pi(o(t.geometry),l(t.material));break;case"LineLoop":a=new Yo(o(t.geometry),l(t.material));break;case"LineSegments":a=new Kn(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new mr(o(t.geometry),l(t.material));break;case"Sprite":a=new Vo(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new On;break;case"Bone":a=new ma;break;default:a=new Ne}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new F().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let p=f[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let f=t.levels;for(let d=0;d<f.length;d++){let p=f[d],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?Wt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Ne}})}},y1={UVMapping:Xl,CubeReflectionMapping:mi,CubeRefractionMapping:Ji,EquirectangularReflectionMapping:Ar,EquirectangularRefractionMapping:Er},B0={RepeatWrapping:li,ClampToEdgeWrapping:Fn,MirroredRepeatWrapping:ra},z0={NearestFilter:Be,NearestMipmapNearestFilter:qa,NearestMipmapLinearFilter:ql,LinearFilter:Ue,LinearMipmapNearestFilter:hf,LinearMipmapLinearFilter:Qn},Id=new WeakMap,gu=class extends yn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Wt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Wt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ri.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Id.has(a)===!0?(i&&i(Id.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ri.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Id.set(l,c),Ri.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ri.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Oh,Ga=class{static getContext(){return Oh===void 0&&(Oh=new(window.AudioContext||window.webkitAudioContext)),Oh}static setContext(t){Oh=t}},xu=class extends yn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new pi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Ga.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):ie(l),r.manager.itemError(t)}}},k0=new ce,G0=new ce,er=new ce,vu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Qe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Qe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,er.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(or*e.fov*.5)/e.zoom,o,l;G0.elements[12]=-i,k0.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,er.elements[0]=2*e.near/(l-o),er.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(er),o=-a*e.aspect-r,l=a*e.aspect-r,er.elements[0]=2*e.near/(l-o),er.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(er)}this.cameraL.matrix.copy(t.matrixWorld).multiply(G0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(k0),this.cameraR.matrixWorldNeedsUpdate=!0}},jr=-90,Qr=1,wr=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(jr,Qr,t,e);i.layers=this.layers,this.add(i);let r=new Qe(jr,Qr,t,e);r.layers=this.layers,this.add(r);let a=new Qe(jr,Qr,t,e);a.layers=this.layers,this.add(a);let o=new Qe(jr,Qr,t,e);o.layers=this.layers,this.add(o);let l=new Qe(jr,Qr,t,e);l.layers=this.layers,this.add(l);let c=new Qe(jr,Qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},kl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=M1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function M1(){this._document.hidden===!1&&this.reset()}var nr=new F,Pd=new dn,S1=new F,ir=new F,sr=new F,_u=class extends Ne{constructor(){super(),this.type="AudioListener",this.context=Ga.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new kl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(nr,Pd,S1),ir.set(0,0,-1).applyQuaternion(Pd),sr.set(0,1,0).applyQuaternion(Pd),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(nr.x,n),e.positionY.linearRampToValueAtTime(nr.y,n),e.positionZ.linearRampToValueAtTime(nr.z,n),e.forwardX.linearRampToValueAtTime(ir.x,n),e.forwardY.linearRampToValueAtTime(ir.y,n),e.forwardZ.linearRampToValueAtTime(ir.z,n),e.upX.linearRampToValueAtTime(sr.x,n),e.upY.linearRampToValueAtTime(sr.y,n),e.upZ.linearRampToValueAtTime(sr.z,n)}else e.setPosition(nr.x,nr.y,nr.z),e.setOrientation(ir.x,ir.y,ir.z,sr.x,sr.y,sr.z)}},Gl=class extends Ne{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Wt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Wt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Wt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Wt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Wt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Wt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Wt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Wt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},rr=new F,V0=new dn,b1=new F,ar=new F,yu=class extends Gl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(rr,V0,b1),ar.set(0,0,1).applyQuaternion(V0);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(rr.x,n),e.positionY.linearRampToValueAtTime(rr.y,n),e.positionZ.linearRampToValueAtTime(rr.z,n),e.orientationX.linearRampToValueAtTime(ar.x,n),e.orientationY.linearRampToValueAtTime(ar.y,n),e.orientationZ.linearRampToValueAtTime(ar.z,n)}else e.setPosition(rr.x,rr.y,rr.z),e.setOrientation(ar.x,ar.y,ar.z)}},Mu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Vl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){dn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;dn.multiplyQuaternionsFlat(t,a,t,e,t,n),dn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},Op="\\[\\]\\.:\\/",w1=new RegExp("["+Op+"]","g"),Bp="[^"+Op+"]",T1="[^"+Op.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",Bp),E1=/(WCOD+)?/.source.replace("WCOD",T1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bp),C1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bp),I1=new RegExp("^"+A1+E1+R1+C1+"$"),P1=["material","materials","bones","map"],Bh=["__proto__","constructor","prototype"],Xd=class{constructor(t,e,n){let i=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w1,"")}static parseTrackName(t){let e=I1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);P1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bh.includes(n)||Bh.includes(e.objectIndex)||Bh.includes(i)||Bh.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Xd;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Su=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=xi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(f);for(let x=0,m=a;x!==m;++x)r[x].push(new De(f,n[x],i[x]))}else if(p<c){o=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[d]=x,t[x]=f;for(let g=0,v=a;g!==v;++g){let S=r[g],M=S[x],A=S[p];S[p]=M,A===void 0&&(A=new De(f,n[g],i[g])),S[x]=A}}else t[p]!==o&&ie("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],p=--a,x=t[p];u!==f&&(e[d.uuid]=u),t[u]=d,f!==p&&(e[x.uuid]=f),t[f]=x,t.pop();for(let m=0,g=i;m!==g;++m){let v=n[m],S=v[f],M=v[p];v[u]=S,v[f]=M,v.pop()}}else{let f=--a,d=t[f];u!==f&&(e[d.uuid]=u),t[u]=d,t.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new De(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Hl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Cs,endingEnd:Cs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=_p,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case xf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Cc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===yp;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===vp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Is,i.endingEnd=Is):(t?i.endingStart=this.zeroSlopeAtStart?Is:Cs:i.endingStart=oa,e?i.endingEnd=this.zeroSlopeAtEnd?Is:Cs:i.endingEnd=oa),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},L1=new Float32Array(1),bu=class extends Hn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new Vl(De.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Ua(new Float32Array(2),new Float32Array(2),1,L1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?zs.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Cc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Hl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?zs.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},wu=class extends ua{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new ur(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Tu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},D1=0,Au=class extends Hn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.usage=Ic,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Eu=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},H0=new ce,Ru=class{constructor(t,e,n=0,i=1/0){this.ray=new us(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return H0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(H0),this}intersectObject(t,e=!0,n=[]){return qd(t,this,n,e),n.sort(W0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)qd(t[i],this,n,e);return n.sort(W0),n}};function W0(s,t){return s.distance-t.distance}function qd(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)qd(r[a],t,e,!0)}}var Cu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Wt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Iu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Pu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Hp=class Hp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Hp.prototype.isMatrix2=!0;var Lu=Hp,X0=new wt,Wl=class{constructor(t=new wt(1/0,1/0),e=new wt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=X0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,X0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},q0=new F,zh=new F,ta=new F,ea=new F,Ld=new F,N1=new F,U1=new F,Du=class{constructor(t=new F,e=new F){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){q0.subVectors(t,this.start),zh.subVectors(this.end,this.start);let n=zh.dot(zh);if(n===0)return 0;let r=zh.dot(q0)/n;return e&&(r=de(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=N1,n=U1){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ta.subVectors(c,o),ea.subVectors(h,l),Ld.subVectors(o,l);let u=ta.dot(ta),f=ea.dot(ea),d=ea.dot(Ld);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=d/f,a=de(a,0,1);else{let p=ta.dot(Ld);if(f<=i)a=0,r=de(-p/u,0,1);else{let x=ta.dot(ea),m=u*f-x*x;m!==0?r=de((x*d-p*f)/m,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=de(-p/u,0,1)):a>1&&(a=1,r=de((x-p)/u,0,1))}}return e.copy(o).addScaledVector(ta,r),n.copy(l).addScaledVector(ea,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Y0=new F,Nu=class extends Ne{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new oe,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new kt(i,3));let r=new pn({fog:!1,toneMapped:!1});this.cone=new Kn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Y0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Y0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Rs=new F,kh=new ce,Dd=new ce,Uu=class extends Kn{constructor(t){let e=cx(t),n=new oe,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new kt(i,3)),n.setAttribute("color",new kt(r,3));let a=new pn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Xt(255),l=new Xt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Dd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(kh.multiplyMatrices(Dd,o.matrixWorld),Rs.setFromMatrixPosition(kh),i.setXYZ(a,Rs.x,Rs.y,Rs.z),kh.multiplyMatrices(Dd,o.parent.matrixWorld),Rs.setFromMatrixPosition(kh),i.setXYZ(a+1,Rs.x,Rs.y,Rs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function cx(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...cx(s.children[e]));return t}var Fu=class extends Te{constructor(t,e,n){let i=new Ia(e,4,2),r=new qi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},F1=new F,Z0=new Xt,$0=new Xt,Ou=class extends Ne{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ca(e);i.rotateY(Math.PI*.5),this.material=new qi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new xe(a,3)),this.add(new Te(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Z0.copy(this.light.color),$0.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Z0:$0;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(F1.setFromMatrixPosition(this.light.matrixWorld).negate())}},Bu=class extends Kn{constructor(t=10,e=10,n=4473924,i=8947848){n=new Xt(n),i=new Xt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,p=-o;f<=e;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new oe;h.setAttribute("position",new kt(l,3)),h.setAttribute("color",new kt(c,3));let u=new pn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},zu=class extends Kn{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Xt(r),a=new Xt(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,p=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,p);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,d=t-t/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;o.push(m,0,g),l.push(f.r,f.g,f.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new oe;c.setAttribute("position",new kt(o,3)),c.setAttribute("color",new kt(l,3));let h=new pn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},J0=new F,Gh=new F,K0=new F,ku=class extends Ne{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new oe;i.setAttribute("position",new kt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new pn({fog:!1,toneMapped:!1});this.lightPlane=new Pi(i,r),this.add(this.lightPlane),i=new oe,i.setAttribute("position",new kt([0,0,0,0,0,1],3)),this.targetLine=new Pi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),J0.setFromMatrixPosition(this.light.matrixWorld),Gh.setFromMatrixPosition(this.light.target.matrixWorld),K0.subVectors(Gh,J0),this.lightPlane.lookAt(Gh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Gh),this.targetLine.scale.z=K0.length()}},Vh=new F,Je=new Sr,Gu=class extends Kn{constructor(t){let e=new oe,n=new pn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new kt(i,3)),e.setAttribute("color",new kt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Xt(16755200),h=new Xt(16711680),u=new Xt(43775),f=new Xt(16777215),d=new Xt(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(Je.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Vn)r=-1,a=1;else if(this.camera.coordinateSystem===Ps)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);je("c",e,t,Je,0,0,r),je("t",e,t,Je,0,0,a),je("n1",e,t,Je,-n,-i,r),je("n2",e,t,Je,n,-i,r),je("n3",e,t,Je,-n,i,r),je("n4",e,t,Je,n,i,r),je("f1",e,t,Je,-n,-i,a),je("f2",e,t,Je,n,-i,a),je("f3",e,t,Je,-n,i,a),je("f4",e,t,Je,n,i,a),je("u1",e,t,Je,n*.7,i*1.1,r),je("u2",e,t,Je,-n*.7,i*1.1,r),je("u3",e,t,Je,0,i*2,r),je("cf1",e,t,Je,-n,0,a),je("cf2",e,t,Je,n,0,a),je("cf3",e,t,Je,0,-i,a),je("cf4",e,t,Je,0,i,a),je("cn1",e,t,Je,-n,0,r),je("cn2",e,t,Je,n,0,r),je("cn3",e,t,Je,0,-i,r),je("cn4",e,t,Je,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function je(s,t,e,n,i,r,a){Vh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Vh.x,Vh.y,Vh.z)}}var Hh=new rn,Vu=class extends Kn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new oe;r.setIndex(new xe(n,1)),r.setAttribute("position",new xe(i,3)),super(r,new pn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Hh.setFromObject(this.object),Hh.isEmpty())return;let t=Hh.min,e=Hh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Hu=class extends Kn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new oe;r.setIndex(new xe(n,1)),r.setAttribute("position",new kt(i,3)),super(r,new pn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Wu=class extends Pi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new oe;a.setAttribute("position",new kt(r,3)),a.computeBoundingSphere(),super(a,new pn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new oe;l.setAttribute("position",new kt(o,3)),l.computeBoundingSphere(),this.add(new Te(l,new qi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},j0=new F,Wh,Nd,Xu=class extends Ne{constructor(t=new F(0,0,1),e=new F(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Wh===void 0&&(Wh=new oe,Wh.setAttribute("position",new kt([0,0,0,0,1,0],3)),Nd=new Sa(.5,1,5,1),Nd.translate(0,-.5,0)),this.position.copy(e),this.line=new Pi(Wh,new pn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Te(Nd,new qi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{j0.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(j0,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},qu=class extends Kn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new oe;i.setAttribute("position",new kt(e,3)),i.setAttribute("color",new kt(n,3));let r=new pn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Xt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Yu=class{constructor(){this.type="ShapePath",this.color=new Xt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Os,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new wt);if(t(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],m=l[(p+1)%d];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);f.push(g)}}return f.length>1&&(f.sort((p,x)=>p-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Wt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=oi.area(c);if(h===0)continue;let u=new Wl;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Bs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Os;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Zu=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},ls=O1();function O1(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function B1(s){Math.abs(s)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),s=de(s,-65504,65504),ls.floatView[0]=s;let t=ls.uint32View[0],e=t>>23&511;return ls.baseTable[e]+((t&8388607)>>ls.shiftTable[e])}function z1(s){let t=s>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[t]+(s&1023)]+ls.exponentTable[t],ls.floatView[0]}var Va=class{static toHalfFloat(t){return B1(t)}static fromHalfFloat(t){return z1(t)}};function k1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function G1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function V1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Sf(s,t,e,n){let i=H1(n);switch(e){case mf:return s*t;case Jl:return s*t/i.components*i.byteLength;case Ya:return s*t/i.components*i.byteLength;case gs:return s*t*2/i.components*i.byteLength;case Kl:return s*t*2/i.components*i.byteLength;case gf:return s*t*3/i.components*i.byteLength;case vn:return s*t*4/i.components*i.byteLength;case jl:return s*t*4/i.components*i.byteLength;case Za:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(s,16)*Math.max(t,8)/4;case Ql:case ec:return Math.max(s,8)*Math.max(t,8)/2;case ic:case sc:case ac:case oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case rc:case ja:case lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bc:case wc:case Tc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ac:case Ec:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Qa:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H1(s){switch(s){case zn:case uf:return{byteLength:1,components:1};case ms:case ff:case qn:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case ti:case Yl:case xn:return{byteLength:4,components:1};case df:case pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var $u=class{static contain(t,e){return k1(t,e)}static cover(t,e){return G1(t,e)}static fill(t){return V1(t)}static getByteLength(t,e,n,i){return Sf(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Px(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function W1(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var X1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,j1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ry=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,py=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,my=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_y=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",My=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,by=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ay=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Py=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Fy=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,By=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ky=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,oM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_M=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,yM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,EM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,RM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,CM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,IM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,LM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,NM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,BM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,HM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$M=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,KM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,QM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_S=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,MS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,SS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ye={alphahash_fragment:X1,alphahash_pars_fragment:q1,alphamap_fragment:Y1,alphamap_pars_fragment:Z1,alphatest_fragment:$1,alphatest_pars_fragment:J1,aomap_fragment:K1,aomap_pars_fragment:j1,batching_pars_vertex:Q1,batching_vertex:ty,begin_vertex:ey,beginnormal_vertex:ny,bsdfs:iy,iridescence_fragment:sy,bumpmap_pars_fragment:ry,clipping_planes_fragment:ay,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:ly,clipping_planes_vertex:cy,color_fragment:hy,color_pars_fragment:uy,color_pars_vertex:fy,color_vertex:dy,common:py,defaultnormal_vertex:my,displacementmap_pars_vertex:gy,displacementmap_vertex:xy,emissivemap_fragment:vy,emissivemap_pars_fragment:_y,colorspace_fragment:yy,colorspace_pars_fragment:My,envmap_fragment:Sy,envmap_common_pars_fragment:by,envmap_pars_fragment:wy,envmap_pars_vertex:Ty,envmap_physical_pars_fragment:Fy,envmap_vertex:Ay,fog_vertex:Ey,fog_pars_vertex:Ry,fog_fragment:Cy,fog_pars_fragment:Iy,gradientmap_pars_fragment:Py,lightmap_pars_fragment:Ly,lights_lambert_fragment:Dy,lights_lambert_pars_fragment:Ny,lights_pars_begin:Uy,lights_toon_fragment:Oy,lights_toon_pars_fragment:By,lights_phong_fragment:zy,lights_phong_pars_fragment:ky,lights_physical_fragment:Gy,lights_physical_pars_fragment:Vy,lights_fragment_begin:Hy,lights_fragment_maps:Wy,lights_fragment_end:Xy,lightprobes_pars_fragment:qy,logdepthbuf_fragment:Yy,logdepthbuf_pars_fragment:Zy,logdepthbuf_pars_vertex:$y,logdepthbuf_vertex:Jy,map_fragment:Ky,map_pars_fragment:jy,map_particle_fragment:Qy,map_particle_pars_fragment:tM,metalnessmap_fragment:eM,metalnessmap_pars_fragment:nM,morphinstance_vertex:iM,morphcolor_vertex:sM,morphnormal_vertex:rM,morphtarget_pars_vertex:aM,morphtarget_vertex:oM,normal_fragment_begin:lM,normal_fragment_maps:cM,normal_pars_fragment:hM,normal_pars_vertex:uM,normal_vertex:fM,normalmap_pars_fragment:dM,clearcoat_normal_fragment_begin:pM,clearcoat_normal_fragment_maps:mM,clearcoat_pars_fragment:gM,iridescence_pars_fragment:xM,opaque_fragment:vM,packing:_M,premultiplied_alpha_fragment:yM,project_vertex:MM,dithering_fragment:SM,dithering_pars_fragment:bM,roughnessmap_fragment:wM,roughnessmap_pars_fragment:TM,shadowmap_pars_fragment:AM,shadowmap_pars_vertex:EM,shadowmap_vertex:RM,shadowmask_pars_fragment:CM,skinbase_vertex:IM,skinning_pars_vertex:PM,skinning_vertex:LM,skinnormal_vertex:DM,specularmap_fragment:NM,specularmap_pars_fragment:UM,tonemapping_fragment:FM,tonemapping_pars_fragment:OM,transmission_fragment:BM,transmission_pars_fragment:zM,uv_pars_fragment:kM,uv_pars_vertex:GM,uv_vertex:VM,worldpos_vertex:HM,background_vert:WM,background_frag:XM,backgroundCube_vert:qM,backgroundCube_frag:YM,cube_vert:ZM,cube_frag:$M,depth_vert:JM,depth_frag:KM,distance_vert:jM,distance_frag:QM,equirect_vert:tS,equirect_frag:eS,linedashed_vert:nS,linedashed_frag:iS,meshbasic_vert:sS,meshbasic_frag:rS,meshlambert_vert:aS,meshlambert_frag:oS,meshmatcap_vert:lS,meshmatcap_frag:cS,meshnormal_vert:hS,meshnormal_frag:uS,meshphong_vert:fS,meshphong_frag:dS,meshphysical_vert:pS,meshphysical_frag:mS,meshtoon_vert:gS,meshtoon_frag:xS,points_vert:vS,points_frag:_S,shadow_vert:yS,shadow_frag:MS,sprite_vert:SS,sprite_frag:bS},no=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Us(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Fs(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Gs});r.uniforms.tEquirect.value=e;let a=new Te(i,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Ue),new wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Tf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wr(1,10,null),this._boxMesh=new Te(new Fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=ux(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ux(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Af(s,t,e){return new no(s,{minFilter:Qn,generateMipmaps:t,type:qn,colorSpace:ci,depthBuffer:e})}function io(s,t,e){return new _n({name:s,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:mn,blending:Gs,depthTest:!1,depthWrite:!1})}function hx(s){return io(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ux(s){return io(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wS=256,fx=256,TS=512,qp=class{constructor(t){this._cubeMapGenerator=new Tf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Pc(6/r),16),wS),o=Math.min(2*a,fx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Af(a,!1,!1),n.texture.minFilter=Ue);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=AS());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===mi||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pc(i),fx),TS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Af(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function AS(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Yt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Fi={basic:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:En([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:En([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:En([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:En([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:En([Yt.points,Yt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:En([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:En([Yt.common,Yt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:En([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:En([Yt.sprite,Yt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:En([Yt.common,Yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:En([Yt.lights,Yt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Fi.physical={uniforms:En([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var bf={r:0,b:0,g:0},ES=new ce,Lx=new pe;Lx.set(-1,0,0,0,1,0,0,0,1);function RS(s,t,e,n,i,r){let a=new Xt(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let _=b.mapping;(_===mi||_===Ji||_===Ar||_===Er)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,_=d.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(A,_));let w=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new qp(s)),_.renderTarget=p.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(A){let b=!1,_=x(A);_===null?S(a,o):_&&_.isColor&&(S(_,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(A,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Te(new Fs(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Rr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ES.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lx),c.material.toneMapped=we.getTransfer(_.colorSpace)!==Ce,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Te(new di(2,2),new _n({name:"BackgroundMaterial",uniforms:Rr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=we.getTransfer(_.colorSpace)!==Ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,b){A.getRGB(bf,Np(s)),e.buffers.color.setClear(bf.r,bf.g,bf.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:g,addToRenderList:v,dispose:M}}function CS(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(D,Y,U,Z,J){let X=!1,z=u(D,Z,U,Y);r!==z&&(r=z,c(r.object)),X=d(D,Z,U,J),X&&p(D,Z,U,J),J!==null&&t.update(J,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(D,Y,U,Z),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,Y,U,Z){let J=Z.wireframe===!0,X=n[Y.id];X===void 0&&(X={},n[Y.id]=X);let z=D.isInstancedMesh===!0?D.id:0,j=X[z];j===void 0&&(j={},X[z]=j);let B=j[U.id];B===void 0&&(B={},j[U.id]=B);let lt=B[J];return lt===void 0&&(lt=f(l()),B[J]=lt),lt}function f(D){let Y=[],U=[],Z=[];for(let J=0;J<e;J++)Y[J]=0,U[J]=0,Z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:U,attributeDivisors:Z,object:D,attributes:{},index:null}}function d(D,Y,U,Z){let J=r.attributes,X=Y.attributes,z=0,j=U.getAttributes();for(let B in j)if(j[B].location>=0){let vt=J[B],xt=X[B];if(xt===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor)),vt===void 0||vt.attribute!==xt||xt&&vt.data!==xt.data)return!0;z++}return r.attributesNum!==z||r.index!==Z}function p(D,Y,U,Z){let J={},X=Y.attributes,z=0,j=U.getAttributes();for(let B in j)if(j[B].location>=0){let vt=X[B];vt===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(vt=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(vt=D.instanceColor));let xt={};xt.attribute=vt,vt&&vt.data&&(xt.data=vt.data),J[B]=xt,z++}r.attributes=J,r.attributesNum=z,r.index=Z}function x(){let D=r.newAttributes;for(let Y=0,U=D.length;Y<U;Y++)D[Y]=0}function m(D){g(D,0)}function g(D,Y){let U=r.newAttributes,Z=r.enabledAttributes,J=r.attributeDivisors;U[D]=1,Z[D]===0&&(s.enableVertexAttribArray(D),Z[D]=1),J[D]!==Y&&(s.vertexAttribDivisor(D,Y),J[D]=Y)}function v(){let D=r.newAttributes,Y=r.enabledAttributes;for(let U=0,Z=Y.length;U<Z;U++)Y[U]!==D[U]&&(s.disableVertexAttribArray(U),Y[U]=0)}function S(D,Y,U,Z,J,X,z){z===!0?s.vertexAttribIPointer(D,Y,U,J,X):s.vertexAttribPointer(D,Y,U,Z,J,X)}function M(D,Y,U,Z){x();let J=Z.attributes,X=U.getAttributes(),z=Y.defaultAttributeValues;for(let j in X){let B=X[j];if(B.location>=0){let lt=J[j];if(lt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor)),lt!==void 0){let vt=lt.normalized,xt=lt.itemSize,Dt=t.get(lt);if(Dt===void 0)continue;let st=Dt.buffer,_t=Dt.type,Bt=Dt.bytesPerElement,qt=_t===s.INT||_t===s.UNSIGNED_INT||lt.gpuType===Yl;if(lt.isInterleavedBufferAttribute){let ht=lt.data,Lt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,se=lt.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Ut=0;Ut<B.locationSize;Ut++)g(B.location+Ut,ht.meshPerAttribute);D.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ut=0;Ut<B.locationSize;Ut++)m(B.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,st);for(let Ut=0;Ut<B.locationSize;Ut++)S(B.location+Ut,xt/B.locationSize,_t,vt,Lt*Bt,(se+xt/B.locationSize*Ut)*Bt,qt)}else{if(lt.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)g(B.location+ht,lt.meshPerAttribute);D.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ht=0;ht<B.locationSize;ht++)m(B.location+ht);s.bindBuffer(s.ARRAY_BUFFER,st);for(let ht=0;ht<B.locationSize;ht++)S(B.location+ht,xt/B.locationSize,_t,vt,xt*Bt,xt/B.locationSize*ht*Bt,qt)}}else if(z!==void 0){let vt=z[j];if(vt!==void 0)switch(vt.length){case 2:s.vertexAttrib2fv(B.location,vt);break;case 3:s.vertexAttrib3fv(B.location,vt);break;case 4:s.vertexAttrib4fv(B.location,vt);break;default:s.vertexAttrib1fv(B.location,vt)}}}}v()}function A(){P();for(let D in n){let Y=n[D];for(let U in Y){let Z=Y[U];for(let J in Z){let X=Z[J];for(let z in X)h(X[z].object),delete X[z];delete Z[J]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let Y=n[D.id];for(let U in Y){let Z=Y[U];for(let J in Z){let X=Z[J];for(let z in X)h(X[z].object),delete X[z];delete Z[J]}}delete n[D.id]}function _(D){for(let Y in n){let U=n[Y];for(let Z in U){let J=U[Z];if(J[D.id]===void 0)continue;let X=J[D.id];for(let z in X)h(X[z].object),delete X[z];delete J[D.id]}}}function w(D){for(let Y in n){let U=n[Y],Z=D.isInstancedMesh===!0?D.id:0,J=U[Z];if(J!==void 0){for(let X in J){let z=J[X];for(let j in z)h(z[j].object),delete z[j];delete J[X]}delete U[Z],Object.keys(U).length===0&&delete n[Y]}}}function P(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function IS(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function PS(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==vn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==zn&&_!==xn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:b}}function LS(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ai,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=h(p,f,S,d);for(let A=0;A!==S;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var dx=256,DS=3,NS=20,Dx=256,Nx=16,US=3,FS=new F,OS=new Xt,Nc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=FS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(OS));let m=new wr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dx,Pc(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Ji?this._setSize(t.image.length===0?dx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Af(t,!1,!1),n=Math.log2(t)-DS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Af(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=BS(),this._integrationMaterial=zS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nx);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-US)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Dx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function BS(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zS(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kS(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${NS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function GS(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ar||d===Er)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new no(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ar||d===Er,x=d===mi||d===Ji;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Nc(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Nc(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Ar?f.mapping=mi:d===Er&&(f.mapping=Ji),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function VS(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&gn("WebGLRenderer: "+n+" extension not supported."),i}}}function HS(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?da:fa,M=new S(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,P=0;w<v;w+=3){let R=_[w+0],D=_[w+1],Y=_[w+2];A[P++]=R,A[P++]=D,A[P++]=D,A[P++]=Y,A[P++]=Y,A[P++]=R}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){let P=_+0,R=_+1,D=_+2;A[w++]=P,A[w++]=R,A[w++]=R,A[w++]=D,A[w++]=D,A[w++]=P}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function WS(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function XS(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qS(s,t,e){let n=new WeakMap,i=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*A*4*u),_=new hr(b,M,A,u);_.type=xn,_.needsUpdate=!0;let w=S*4;for(let R=0;R<u;R++){let D=m[R],Y=g[R],U=v[R],Z=M*A*4*R;for(let J=0;J<D.count;J++){let X=J*w;d===!0&&(i.fromBufferAttribute(D,J),b[Z+X+0]=i.x,b[Z+X+1]=i.y,b[Z+X+2]=i.z,b[Z+X+3]=0),p===!0&&(i.fromBufferAttribute(Y,J),b[Z+X+4]=i.x,b[Z+X+5]=i.y,b[Z+X+6]=i.z,b[Z+X+7]=0),x===!0&&(i.fromBufferAttribute(U,J),b[Z+X+8]=i.x,b[Z+X+9]=i.y,b[Z+X+10]=i.z,b[Z+X+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new wt(M,A)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function YS(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ZS={[nf]:"LINEAR_TONE_MAPPING",[sf]:"REINHARD_TONE_MAPPING",[rf]:"CINEON_TONE_MAPPING",[af]:"ACES_FILMIC_TONE_MAPPING",[lf]:"AGX_TONE_MAPPING",[cf]:"NEUTRAL_TONE_MAPPING",[of]:"CUSTOM_TONE_MAPPING"};function $S(s,t,e,n,i,r){let a=new on(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new oe;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,u),d=new $i(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,S=[],M=!1,A=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<S.length;w++){let P=S[w];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,w=a.height;S.length>0&&o===null&&(o=new on(_,w,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new on(_,w,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&S.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new fi(_,w),r===!0&&(c.format=Ui,c.type=Hs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<S.length;R++){let D=S[R];D.setSize&&D.setSize(_,w),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Ni&&S.length===0)return!1;if(v=_,_!==null){let w=_.width,P=_.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ni,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),w=(_-A)/1e3;A=_;let P=a,R=o;for(let D=0;D<S.length;D++){let Y=S[D];Y.enabled!==!1&&(Y.render(b,R,P,w),Y.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},we.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let D=ZS[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ux=new Ve,Fx=new fi(1,1),Ox=new _a(1),Bx=new hr,zx=new ur,kx=new Us,px=[],mx=[],gx=new Float32Array(16),xx=new Float32Array(9),vx=new Float32Array(4);function so(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=px[i];if(r===void 0&&(r=new Float32Array(i),px[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ln(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function cn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ef(s,t){let e=mx[t];e===void 0&&(e=new Int32Array(t),mx[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function JS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function KS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2fv(this.addr,t),cn(e,t)}}function jS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;s.uniform3fv(this.addr,t),cn(e,t)}}function QS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4fv(this.addr,t),cn(e,t)}}function tb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;vx.set(n),s.uniformMatrix2fv(this.addr,!1,vx),cn(e,n)}}function eb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;xx.set(n),s.uniformMatrix3fv(this.addr,!1,xx),cn(e,n)}}function nb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;gx.set(n),s.uniformMatrix4fv(this.addr,!1,gx),cn(e,n)}}function ib(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2iv(this.addr,t),cn(e,t)}}function rb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;s.uniform3iv(this.addr,t),cn(e,t)}}function ab(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4iv(this.addr,t),cn(e,t)}}function ob(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function lb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2uiv(this.addr,t),cn(e,t)}}function cb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;s.uniform3uiv(this.addr,t),cn(e,t)}}function hb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4uiv(this.addr,t),cn(e,t)}}function Rf(s){return s.version===0&&(s.compareFunction=_f,s.needsUpdate=!0),s}function ub(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Rf(Fx):r=Ux,e.setTexture2D(t||r,i)}function fb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zx,i)}function db(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Rf(Ox):r=kx,e.setTextureCube(t||r,i)}function pb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bx,i)}function mb(s){switch(s){case 5126:return JS;case 35664:return KS;case 35665:return jS;case 35666:return QS;case 35674:return tb;case 35675:return eb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(s,t){s.uniform1fv(this.addr,t)}function xb(s,t){let e=so(t,this.size,2);s.uniform2fv(this.addr,e)}function vb(s,t){let e=so(t,this.size,3);s.uniform3fv(this.addr,e)}function _b(s,t){let e=so(t,this.size,4);s.uniform4fv(this.addr,e)}function yb(s,t){let e=so(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Mb(s,t){let e=so(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sb(s,t){let e=so(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bb(s,t){s.uniform1iv(this.addr,t)}function wb(s,t){s.uniform2iv(this.addr,t)}function Tb(s,t){s.uniform3iv(this.addr,t)}function Ab(s,t){s.uniform4iv(this.addr,t)}function Eb(s,t){s.uniform1uiv(this.addr,t)}function Rb(s,t){s.uniform2uiv(this.addr,t)}function Cb(s,t){s.uniform3uiv(this.addr,t)}function Ib(s,t){s.uniform4uiv(this.addr,t)}function Pb(s,t,e){let n=this.cache,i=t.length,r=Ef(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Rf(Fx):a=Ux;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Lb(s,t,e){let n=this.cache,i=t.length,r=Ef(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||zx,r[a])}function Db(s,t,e){let n=this.cache,i=t.length,r=Ef(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Rf(Ox):a=kx;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Nb(s,t,e){let n=this.cache,i=t.length,r=Ef(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Bx,r[a])}function Ub(s){switch(s){case 5126:return gb;case 35664:return xb;case 35665:return vb;case 35666:return _b;case 35674:return yb;case 35675:return Mb;case 35676:return Sb;case 5124:case 35670:return bb;case 35667:case 35671:return wb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Eb;case 36294:return Rb;case 36295:return Cb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Nb}}var Yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mb(e.type)}},Zp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ub(e.type)}},$p=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Wp=/(\w+)(\])?(\[|\.)?/g;function _x(s,t){s.seq.push(t),s.map[t.id]=t}function Fb(s,t,e){let n=s.name,i=n.length;for(Wp.lastIndex=0;;){let r=Wp.exec(n),a=Wp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){_x(e,c===void 0?new Yp(o,s,t):new Zp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new $p(o),_x(e,u)),e=u}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fb(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function yx(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ob=37297,Bb=0;function zb(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Mx=new pe;function kb(s){we._getMatrix(Mx,we.workingColorSpace,s);let t=`mat3( ${Mx.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(s)){case la:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Sx(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zb(s.getShaderSource(t),o)}else return r}function Gb(s,t){let e=kb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vb={[nf]:"Linear",[sf]:"Reinhard",[rf]:"Cineon",[af]:"ACESFilmic",[lf]:"AgX",[cf]:"Neutral",[of]:"Custom"};function Hb(s,t){let e=Vb[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wf=new F;function Wb(){we.getLuminanceCoefficients(wf);let s=wf.x.toFixed(4),t=wf.y.toFixed(4),e=wf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dc).join(`
`)}function qb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Dc(s){return s!==""}function bx(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jp(s){return s.replace(Zb,$b)}function $b(s,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jp(e)}var Jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tx(s){return s.replace(Jb,Kb)}function Kb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ax(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var jb={[Ha]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function Qb(s){return jb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tw={[Ji]:"ENVMAP_MODE_REFRACTION"};function ew(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nw={[Xa]:"ENVMAP_BLENDING_MULTIPLY",[mp]:"ENVMAP_BLENDING_MIX",[gp]:"ENVMAP_BLENDING_ADD"};function iw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nw[s.combine]||"ENVMAP_BLENDING_NONE"}function sw(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ew(e),u=iw(e),f=Xb(e),d=qb(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Dc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Dc).join(`
`),m.length>0&&(m+=`
`)):(x=[Ax(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dc).join(`
`),m=[Ax(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Hb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Gb("linearToOutputTexel",e.outputColorSpace),Wb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dc).join(`
`)),a=Jp(a),a=bx(a,e),a=wx(a,e),o=Jp(o),o=bx(o,e),o=wx(o,e),a=Tx(a),o=Tx(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,M=yx(i,i.VERTEX_SHADER,v),A=yx(i,i.FRAGMENT_SHADER,S);i.attachShader(p,M),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(R){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",Y=i.getShaderInfoLog(M)||"",U=i.getShaderInfoLog(A)||"",Z=D.trim(),J=Y.trim(),X=U.trim(),z=!0,j=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,A);else{let B=Sx(i,M,"vertex"),lt=Sx(i,A,"fragment");ie("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Z+`
`+B+`
`+lt)}else Z!==""?Wt("WebGLProgram: Program Info Log:",Z):(J===""||X==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:Z,vertexShader:{log:J,prefix:x},fragmentShader:{log:X,prefix:m}})}i.deleteShader(M),i.deleteShader(A),_=new eo(i,p),w=Yb(i,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,Ob)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var rw=0,Kp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jp(t),e.set(t,n)),n}},jp=class{constructor(t){this.id=rw++,this.code=t,this.usedTimes=0}};function aw(s){return s===gs||s===ja||s===Qa}function ow(s,t,e,n,i,r){let a=new fr,o=new Kp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,P,R,D,Y){let U=R.fog,Z=D.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||J,X),j=f[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&Wt("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=lt!==void 0?lt.length:0,xt=0;Z.morphAttributes.position!==void 0&&(xt=1),Z.morphAttributes.normal!==void 0&&(xt=2),Z.morphAttributes.color!==void 0&&(xt=3);let Dt,st,_t,Bt;if(j){let yt=Fi[j];Dt=yt.vertexShader,st=yt.fragmentShader}else{Dt=_.vertexShader,st=_.fragmentShader;let yt=o.getVertexShaderStage(_),ne=o.getFragmentShaderStage(_);o.update(_,yt,ne),_t=yt.id,Bt=ne.id}let qt=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Lt=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,Ut=!!_.map,re=!!_.matcap,te=!!z,ct=te&&z.isPMREMTexture===!0,Pt=!!_.aoMap,It=!!_.lightMap,Ht=!!_.bumpMap&&_.wireframe===!1,Ot=!!_.normalMap,ue=!!_.displacementMap,Qt=!!_.emissiveMap,Jt=!!_.metalnessMap,me=!!_.roughnessMap,N=_.anisotropy>0,E=_.clearcoat>0,ut=_.diffuseRoughness>0,W=_.dispersion>0,H=_.retroreflectivity>0,q=_.iridescence>0,it=_.sheen>0,pt=_.transmission>0,dt=N&&!!_.anisotropyMap,C=E&&!!_.clearcoatMap,T=E&&!!_.clearcoatNormalMap,Q=E&&!!_.clearcoatRoughnessMap,tt=ut&&!!_.diffuseRoughnessMap,k=q&&!!_.iridescenceMap,et=q&&!!_.iridescenceThicknessMap,Tt=it&&!!_.sheenColorMap,ot=it&&!!_.sheenRoughnessMap,rt=!!_.specularMap,Mt=!!_.specularColorMap,St=!!_.specularIntensityMap,L=pt&&!!_.transmissionMap,$=pt&&!!_.thicknessMap,at=!!_.gradientMap,bt=!!_.alphaMap,Et=_.alphaTest>0,ft=!!_.alphaHash,Ft=!!_.extensions,K=Ni;_.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(K=s.toneMapping);let At=ct?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Rt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Dt,fragmentShader:st,defines:_.defines,customVertexShaderID:_t,customFragmentShaderID:Bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&D.instanceColor!==null,instancingMorph:Lt&&D.morphTexture!==null,outputColorSpace:qt===null?s.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:re,envMap:te,envMapMode:te&&z.mapping,envMapPMREM:ct,envMapMaxLod:ct?At.length-1:null,envMapSize:ct?At[0].width:null,aoMap:Pt,lightMap:It,bumpMap:Ht,normalMap:Ot,displacementMap:ue,emissiveMap:Qt,normalMapObjectSpace:Ot&&_.normalMapType===Sp,normalMapTangentSpace:Ot&&_.normalMapType===Ki,packedNormalMap:Ot&&_.normalMapType===Ki&&aw(_.normalMap.format),metalnessMap:Jt,roughnessMap:me,anisotropy:N,anisotropyMap:dt,clearcoat:E,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:ut,diffuseRoughnessMap:tt,dispersion:W,retroreflection:H,iridescence:q,iridescenceMap:k,iridescenceThicknessMap:et,sheen:it,sheenColorMap:Tt,sheenRoughnessMap:ot,specularMap:rt,specularColorMap:Mt,specularIntensityMap:St,transmission:pt,transmissionMap:L,thicknessMap:$,gradientMap:at,opaque:_.transparent===!1&&_.blending===jn&&_.alphaToCoverage===!1,alphaMap:bt,alphaTest:Et,alphaHash:ft,combine:_.combine,mapUv:Ut&&d(_.map.channel),aoMapUv:Pt&&d(_.aoMap.channel),lightMapUv:It&&d(_.lightMap.channel),bumpMapUv:Ht&&d(_.bumpMap.channel),normalMapUv:Ot&&d(_.normalMap.channel),displacementMapUv:ue&&d(_.displacementMap.channel),emissiveMapUv:Qt&&d(_.emissiveMap.channel),metalnessMapUv:Jt&&d(_.metalnessMap.channel),roughnessMapUv:me&&d(_.roughnessMap.channel),anisotropyMapUv:dt&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:k&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:et&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ot&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:Mt&&d(_.specularColorMap.channel),specularIntensityMapUv:St&&d(_.specularIntensityMap.channel),transmissionMapUv:L&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:bt&&d(_.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ot||N),vertexNormals:!!Z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Z.attributes.uv&&(Ut||bt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Z.attributes.normal===void 0&&Ot===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:xt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:K,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&we.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:Qt&&_.emissiveMap.isVideoTexture===!0&&we.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ft&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&_.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=f[_.type],P;if(w){let R=Fi[w];P=Up.clone(R.uniforms)}else P=_.uniforms;return P}function S(_,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new sw(s,w,_,i),c.push(P),h.set(w,P)),P}function M(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:b}}function lw(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ex(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rx(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(f,d,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):e.push(S)}function c(f,d,p,x,m,g){let v=o(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||cw),n.length>1&&n.sort(d||Ex),i.length>1&&i.sort(d||Ex)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function hw(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Rx,s.set(n,[a])):i>=r.length?(a=new Rx,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function uw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Xt};break;case"SpotLight":e={position:new F,direction:new F,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function fw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var dw=0;function pw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mw(s){let t=new uw,e=fw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new ce,a=new ce;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,S=0,M=0,A=0,b=0,_=0,w=0,P=0;c.sort(pw);for(let D=0,Y=c.length;D<Y;D++){let U=c[D],Z=U.color,J=U.intensity,X=U.distance,z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===gs?z=U.shadow.map.texture:z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=Z.r*J,u+=Z.g*J,f+=Z.b*J;else if(U.isSunLight){let j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let B=U.shadow,lt=e.get(U);lt.shadowIntensity=B.intensity,lt.shadowBias=B.bias,lt.shadowNormalBias=B.normalBias,lt.shadowRadius=B.radius,lt.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=lt,n.sunShadowMap[p]=z;let vt=B.getViewportCount();for(let xt=0;xt<vt;xt++)n.sunShadowMatrix[x+xt]=B.getMatrix(xt),n.sunShadowCascade[x+xt]=B._cascadeData[xt];x+=vt,p++}n.sun[d]=j,d++}else if(U.isDirectionalLight){let j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let B=U.shadow,lt=e.get(U);lt.shadowIntensity=B.intensity,lt.shadowBias=B.bias,lt.shadowNormalBias=B.normalBias,lt.shadowRadius=B.radius,lt.shadowMapSize=B.mapSize,n.directionalShadow[m]=lt,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=U.shadow.matrix,A++}n.directional[m]=j,m++}else if(U.isSpotLight){let j=t.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(Z).multiplyScalar(J),j.distance=X,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[v]=j;let B=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,B.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[v]=B.matrix,U.castShadow){let lt=e.get(U);lt.shadowIntensity=B.intensity,lt.shadowBias=B.bias,lt.shadowNormalBias=B.normalBias,lt.shadowRadius=B.radius,lt.shadowMapSize=B.mapSize,n.spotShadow[v]=lt,n.spotShadowMap[v]=z,_++}v++}else if(U.isRectAreaLight){let j=t.get(U);j.color.copy(Z).multiplyScalar(J),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[S]=j,S++}else if(U.isPointLight){let j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let B=U.shadow,lt=e.get(U);lt.shadowIntensity=B.intensity,lt.shadowBias=B.bias,lt.shadowNormalBias=B.normalBias,lt.shadowRadius=B.radius,lt.shadowMapSize=B.mapSize,lt.shadowCameraNear=B.camera.near,lt.shadowCameraFar=B.camera.far,n.pointShadow[g]=lt,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=U.shadow.matrix,b++}n.point[g]=j,g++}else if(U.isHemisphereLight){let j=t.get(U);j.skyColor.copy(U.color).multiplyScalar(J),j.groundColor.copy(U.groundColor).multiplyScalar(J),n.hemi[M]=j,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=w,n.version=dw++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),f++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Cx(s){let t=new mw(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Cx(s),t.set(i,[o])):r>=a.length?(o=new Cx(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_w=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],yw=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ix=new ce,Lc=new F,Xp=new F;function Mw(s,t,e){let n=new ui,i=new wt,r=new wt,a=new Se,o=new Da,l=new Na,c={},h=e.maxTextureSize,u={[Di]:mn,[mn]:Di,[An]:An},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:xw,fragmentShader:vw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new oe;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let g=this.type;this.render=function(b,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Jd&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Gs),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let U=g!==this.type;U&&_.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(J=>J.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,J=b.length;Z<J;Z++){let X=b[Z],z=X.shadow;if(z===void 0){Wt("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let j=z.getFrameExtents();i.multiply(j),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,z.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Tr){if(X.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new on(i.x,i.y,{format:gs,type:qn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new fi(i.x,i.y,xn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Be,z.map.depthTexture.magFilter=Be}else X.isPointLight?(z.map=new no(i.x),z.map.depthTexture=new _a(i.x,ti)):(z.map=new on(i.x,i.y),z.map.depthTexture=new fi(i.x,i.y,ti)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Ci,this.type===Ha?(z.map.depthTexture.compareFunction=B?vf:to,z.map.depthTexture.minFilter=Ue,z.map.depthTexture.magFilter=Ue):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Be,z.map.depthTexture.magFilter=Be);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let lt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,w);let vt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let xt=0;xt<lt;xt++){let Dt=z.getCamera(xt);if(X.isPointLight){let st=z.camera,_t=z.matrix,Bt=X.distance||st.far;Bt!==st.far&&(st.far=Bt,st.updateProjectionMatrix()),Lc.setFromMatrixPosition(X.matrixWorld),st.position.copy(Lc),Xp.copy(st.position),Xp.add(_w[xt]),st.up.copy(yw[xt]),st.lookAt(Xp),st.updateMatrixWorld(),_t.makeTranslation(-Lc.x,-Lc.y,-Lc.z),Ix.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ix,st.coordinateSystem,st.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,xt),s.clear();else{xt===0&&(s.setRenderTarget(z.map),s.clear());let st=z.getViewport(xt);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),Y.viewport(a)}n=z.getFrustum(xt),M(_,w,Dt,X,vt,this.type)}z.isPointLightShadow!==!0&&this.type===Tr&&v(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,D)};function v(b,_){let w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new on(i.x,i.y,{format:gs,type:qn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,w,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,w,d,x,null)}function S(b,_,w,P){let R=null,D=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Y=R.uuid,U=_.uuid,Z=c[Y];Z===void 0&&(Z={},c[Y]=Z);let J=Z[U];J===void 0&&(J=R.clone(),Z[U]=J,_.addEventListener("dispose",A)),R=J}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Tr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let Y=s.properties.get(R);Y.light=w}return R}function M(b,_,w,P,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let Z=t.update(b),J=b.material;if(Array.isArray(J)){let X=Z.groups;for(let z=0,j=X.length;z<j;z++){let B=X[z],lt=J[B.materialIndex];if(lt&&lt.visible){let vt=S(b,lt,P,D);b.onBeforeShadow(s,b,_,w,Z,vt,B),s.renderBufferDirect(w,null,Z,vt,b,B),b.onAfterShadow(s,b,_,w,Z,vt,B)}}}else if(J.visible){let X=S(b,J,P,D);b.onBeforeShadow(s,b,_,w,Z,X,null),s.renderBufferDirect(w,null,Z,X,b,null),b.onAfterShadow(s,b,_,w,Z,X,null)}}let U=b.children;for(let Z=0,J=U.length;Z<J;Z++)M(U[Z],_,w,P,R,D)}function A(b){b.target.removeEventListener("dispose",A);for(let w in c){let P=c[w],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Sw(s,t){function e(){let L=!1,$=new Se,at=null,bt=new Se(0,0,0,0);return{setMask:function(Et){at!==Et&&!L&&(s.colorMask(Et,Et,Et,Et),at=Et)},setLocked:function(Et){L=Et},setClear:function(Et,ft,Ft,K,At){At===!0&&(Et*=K,ft*=K,Ft*=K),$.set(Et,ft,Ft,K),bt.equals($)===!1&&(s.clearColor(Et,ft,Ft,K),bt.copy($))},reset:function(){L=!1,at=null,bt.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,at=null,bt=null,Et=null;return{setReversed:function(ft){if($!==ft){let Ft=t.get("EXT_clip_control");ft?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),$=ft;let K=Et;Et=null,this.setClear(K)}},getReversed:function(){return $},setTest:function(ft){ft?ht(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(ft){at!==ft&&!L&&(s.depthMask(ft),at=ft)},setFunc:function(ft){if($&&(ft=jg[ft]),bt!==ft){switch(ft){case Po:s.depthFunc(s.NEVER);break;case Lo:s.depthFunc(s.ALWAYS);break;case Do:s.depthFunc(s.LESS);break;case lr:s.depthFunc(s.LEQUAL);break;case No:s.depthFunc(s.EQUAL);break;case Uo:s.depthFunc(s.GEQUAL);break;case Fo:s.depthFunc(s.GREATER);break;case Oo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}bt=ft}},setLocked:function(ft){L=ft},setClear:function(ft){Et!==ft&&(Et=ft,$&&(ft=1-ft),s.clearDepth(ft))},reset:function(){L=!1,at=null,bt=null,Et=null,$=!1}}}function i(){let L=!1,$=null,at=null,bt=null,Et=null,ft=null,Ft=null,K=null,At=null;return{setTest:function(Rt){L||(Rt?ht(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(Rt){$!==Rt&&!L&&(s.stencilMask(Rt),$=Rt)},setFunc:function(Rt,yt,ne){(at!==Rt||bt!==yt||Et!==ne)&&(s.stencilFunc(Rt,yt,ne),at=Rt,bt=yt,Et=ne)},setOp:function(Rt,yt,ne){(ft!==Rt||Ft!==yt||K!==ne)&&(s.stencilOp(Rt,yt,ne),ft=Rt,Ft=yt,K=ne)},setLocked:function(Rt){L=Rt},setClear:function(Rt){At!==Rt&&(s.clearStencil(Rt),At=Rt)},reset:function(){L=!1,$=null,at=null,bt=null,Et=null,ft=null,Ft=null,K=null,At=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,M=null,A=null,b=null,_=null,w=new Xt(0,0,0),P=0,R=!1,D=null,Y=null,U=null,Z=null,J=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=j>=2);let lt=null,vt={},xt=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),st=new Se().fromArray(xt),_t=new Se().fromArray(Dt);function Bt(L,$,at,bt){let Et=new Uint8Array(4),ft=s.createTexture();s.bindTexture(L,ft),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<at;Ft++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,bt,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D($+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return ft}let qt={};qt[s.TEXTURE_2D]=Bt(s.TEXTURE_2D,s.TEXTURE_2D,1),qt[s.TEXTURE_CUBE_MAP]=Bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[s.TEXTURE_2D_ARRAY]=Bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),qt[s.TEXTURE_3D]=Bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(lr),Ot(!1),ue(Ku),ht(s.CULL_FACE),It(Gs);function ht(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Lt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function se(L,$){return L===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===$&&f[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),f[s.DRAW_FRAMEBUFFER]=$,f[s.READ_FRAMEBUFFER]=$,!0):f[L]===$?!1:(s.bindFramebuffer(L,$),f[L]=$,!0)}function Ut(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),f[L]||null}function re(L,$){let at=p,bt=!1;if(L){at=d.get($),at===void 0&&(at=[],d.set($,at));let Et=L.textures;if(at.length!==Et.length||at[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Ft=Et.length;ft<Ft;ft++)at[ft]=s.COLOR_ATTACHMENT0+ft;at.length=Et.length,bt=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,bt=!0);bt&&s.drawBuffers(at)}function te(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let ct={[Vs]:s.FUNC_ADD,[jd]:s.FUNC_SUBTRACT,[Qd]:s.FUNC_REVERSE_SUBTRACT};ct[tp]=s.MIN,ct[ep]=s.MAX;let Pt={[np]:s.ZERO,[ip]:s.ONE,[sp]:s.SRC_COLOR,[tf]:s.SRC_ALPHA,[hp]:s.SRC_ALPHA_SATURATE,[lp]:s.DST_COLOR,[ap]:s.DST_ALPHA,[rp]:s.ONE_MINUS_SRC_COLOR,[ef]:s.ONE_MINUS_SRC_ALPHA,[cp]:s.ONE_MINUS_DST_COLOR,[op]:s.ONE_MINUS_DST_ALPHA,[up]:s.CONSTANT_COLOR,[fp]:s.ONE_MINUS_CONSTANT_COLOR,[dp]:s.CONSTANT_ALPHA,[pp]:s.ONE_MINUS_CONSTANT_ALPHA};function It(L,$,at,bt,Et,ft,Ft,K,At,Rt){if(L===Gs){m===!0&&(Lt(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),L!==Kd){if(L!==g||Rt!==R){if((v!==Vs||A!==Vs)&&(s.blendEquation(s.FUNC_ADD),v=Vs,A=Vs),Rt)switch(L){case jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.ONE,s.ONE);break;case ju:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ie("WebGLState: Invalid blending: ",L);break}else switch(L){case jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ju:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",L);break}S=null,M=null,b=null,_=null,w.set(0,0,0),P=0,g=L,R=Rt}return}Et=Et||$,ft=ft||at,Ft=Ft||bt,($!==v||Et!==A)&&(s.blendEquationSeparate(ct[$],ct[Et]),v=$,A=Et),(at!==S||bt!==M||ft!==b||Ft!==_)&&(s.blendFuncSeparate(Pt[at],Pt[bt],Pt[ft],Pt[Ft]),S=at,M=bt,b=ft,_=Ft),(K.equals(w)===!1||At!==P)&&(s.blendColor(K.r,K.g,K.b,At),w.copy(K),P=At),g=L,R=!1}function Ht(L,$){L.side===An?Lt(s.CULL_FACE):ht(s.CULL_FACE);let at=L.side===mn;$&&(at=!at),Ot(at),L.blending===jn&&L.transparent===!1?It(Gs):It(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let bt=L.stencilWrite;o.setTest(bt),bt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Jt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(L){D!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),D=L)}function ue(L){L!==Zd?(ht(s.CULL_FACE),L!==Y&&(L===Ku?s.cullFace(s.BACK):L===$d?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),Y=L}function Qt(L){L!==U&&(z&&s.lineWidth(L),U=L)}function Jt(L,$,at){L?(ht(s.POLYGON_OFFSET_FILL),(Z!==$||J!==at)&&(Z=$,J=at,a.getReversed()&&($=-$,at=-at),s.polygonOffset($,at))):Lt(s.POLYGON_OFFSET_FILL)}function me(L){L?ht(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function N(L){L===void 0&&(L=s.TEXTURE0+X-1),lt!==L&&(s.activeTexture(L),lt=L)}function E(L,$,at){at===void 0&&(lt===null?at=s.TEXTURE0+X-1:at=lt);let bt=vt[at];bt===void 0&&(bt={type:void 0,texture:void 0},vt[at]=bt),(bt.type!==L||bt.texture!==$)&&(lt!==at&&(s.activeTexture(at),lt=at),s.bindTexture(L,$||qt[L]),bt.type=L,bt.texture=$)}function ut(){let L=vt[lt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function W(){try{s.compressedTexImage2D(...arguments)}catch(L){ie("WebGLState:",L)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(L){ie("WebGLState:",L)}}function q(){try{s.texSubImage2D(...arguments)}catch(L){ie("WebGLState:",L)}}function it(){try{s.texSubImage3D(...arguments)}catch(L){ie("WebGLState:",L)}}function pt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){ie("WebGLState:",L)}}function dt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){ie("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){ie("WebGLState:",L)}}function T(){try{s.texStorage3D(...arguments)}catch(L){ie("WebGLState:",L)}}function Q(){try{s.texImage2D(...arguments)}catch(L){ie("WebGLState:",L)}}function tt(){try{s.texImage3D(...arguments)}catch(L){ie("WebGLState:",L)}}function k(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function et(L,$){u[L]!==$&&(s.pixelStorei(L,$),u[L]=$)}function Tt(L){st.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),st.copy(L))}function ot(L){_t.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),_t.copy(L))}function rt(L,$){let at=c.get($);at===void 0&&(at=new WeakMap,c.set($,at));let bt=at.get(L);bt===void 0&&(bt=s.getUniformBlockIndex($,L.name),s.uniformBlockBinding($,bt,bt),at.set(L,bt))}function Mt(L,$,at){let Et=c.get($).get(L);l[Et]!==at&&(s.bindBufferBase(s.UNIFORM_BUFFER,Et,at),l[Et]=at)}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},lt=null,vt={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,M=null,A=null,b=null,_=null,w=new Xt(0,0,0),P=0,R=!1,D=null,Y=null,U=null,Z=null,J=null,st.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Lt,bindFramebuffer:se,getBoundFramebuffer:Ut,drawBuffers:re,useProgram:te,setBlending:It,setMaterial:Ht,setFlipSided:Ot,setCullFace:ue,setLineWidth:Qt,setPolygonOffset:Jt,setScissorTest:me,activeTexture:N,bindTexture:E,unbindTexture:ut,compressedTexImage2D:W,compressedTexImage3D:H,texImage2D:Q,texImage3D:tt,pixelStorei:et,getParameter:k,updateUBOMapping:rt,uniformBlockBinding:Mt,texStorage2D:C,texStorage3D:T,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:pt,compressedTexSubImage3D:dt,scissor:Tt,viewport:ot,reset:St}}function bw(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):ca("canvas")}function v(C,T,Q){let tt=1,k=dt(C);if((k.width>Q||k.height>Q)&&(tt=Q/Math.max(k.width,k.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let et=Math.floor(tt*k.width),Tt=Math.floor(tt*k.height);f===void 0&&(f=g(et,Tt));let ot=T?g(et,Tt):f;return ot.width=et,ot.height=Tt,ot.getContext("2d").drawImage(C,0,0,et,Tt),Wt("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+et+"x"+Tt+")."),ot}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),C;return C}function S(C){return C.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){s.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(C,T,Q,tt,k,et=!1){if(C!==null){if(s[C]!==void 0)return s[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Tt;tt&&(Tt=t.get("EXT_texture_norm16"),Tt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=T;if(T===s.RED&&(Q===s.FLOAT&&(ot=s.R32F),Q===s.HALF_FLOAT&&(ot=s.R16F),Q===s.UNSIGNED_BYTE&&(ot=s.R8),Q===s.UNSIGNED_SHORT&&Tt&&(ot=Tt.R16_EXT),Q===s.SHORT&&Tt&&(ot=Tt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ot=s.R8UI),Q===s.UNSIGNED_SHORT&&(ot=s.R16UI),Q===s.UNSIGNED_INT&&(ot=s.R32UI),Q===s.BYTE&&(ot=s.R8I),Q===s.SHORT&&(ot=s.R16I),Q===s.INT&&(ot=s.R32I)),T===s.RG&&(Q===s.FLOAT&&(ot=s.RG32F),Q===s.HALF_FLOAT&&(ot=s.RG16F),Q===s.UNSIGNED_BYTE&&(ot=s.RG8),Q===s.UNSIGNED_SHORT&&Tt&&(ot=Tt.RG16_EXT),Q===s.SHORT&&Tt&&(ot=Tt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ot=s.RG8UI),Q===s.UNSIGNED_SHORT&&(ot=s.RG16UI),Q===s.UNSIGNED_INT&&(ot=s.RG32UI),Q===s.BYTE&&(ot=s.RG8I),Q===s.SHORT&&(ot=s.RG16I),Q===s.INT&&(ot=s.RG32I)),T===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),Q===s.UNSIGNED_INT&&(ot=s.RGB32UI),Q===s.BYTE&&(ot=s.RGB8I),Q===s.SHORT&&(ot=s.RGB16I),Q===s.INT&&(ot=s.RGB32I)),T===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),Q===s.UNSIGNED_INT&&(ot=s.RGBA32UI),Q===s.BYTE&&(ot=s.RGBA8I),Q===s.SHORT&&(ot=s.RGBA16I),Q===s.INT&&(ot=s.RGBA32I)),T===s.RGB&&(Q===s.UNSIGNED_SHORT&&Tt&&(ot=Tt.RGB16_EXT),Q===s.SHORT&&Tt&&(ot=Tt.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ot=s.R11F_G11F_B10F)),T===s.RGBA){let rt=et?la:we.getTransfer(k);Q===s.FLOAT&&(ot=s.RGBA32F),Q===s.HALF_FLOAT&&(ot=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(ot=rt===Ce?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&Tt&&(ot=Tt.RGBA16_EXT),Q===s.SHORT&&Tt&&(ot=Tt.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(C,T){let Q;return C?T===null||T===ti||T===Hs?Q=s.DEPTH24_STENCIL8:T===xn?Q=s.DEPTH32F_STENCIL8:T===ms&&(Q=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ti||T===Hs?Q=s.DEPTH_COMPONENT24:T===xn?Q=s.DEPTH_COMPONENT32F:T===ms&&(Q=s.DEPTH_COMPONENT16),Q}function w(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Be&&C.minFilter!==Ue?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),x.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function D(C){U(C.target)}function Y(C){Z(C.target)}function U(C){C.removeEventListener("dispose",D),R(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function Z(C){C.removeEventListener("dispose",Y),R(C),j(C)}function J(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?Z(T):U(T))}p.clear(),u.clear()}function X(C){let T=n.get(C);if(T.__webglInit===void 0)return;let Q=C.source,tt=d.get(Q);if(tt){let k=tt[T.__cacheKey];k.usedTimes--,k.usedTimes===0&&z(C),Object.keys(tt).length===0&&d.delete(Q)}n.remove(C)}function z(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let Q=C.source,tt=d.get(Q);delete tt[T.__cacheKey],a.memory.textures--}function j(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=C.depthTexture;if(Q&&Q.renderTarget===C&&U(Q),C.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(T.__webglFramebuffer[k]))for(let et=0;et<T.__webglFramebuffer[k].length;et++)s.deleteFramebuffer(T.__webglFramebuffer[k][et]);else s.deleteFramebuffer(T.__webglFramebuffer[k]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[k])}else{if(Array.isArray(T.__webglFramebuffer))for(let k=0;k<T.__webglFramebuffer.length;k++)s.deleteFramebuffer(T.__webglFramebuffer[k]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let k=0;k<T.__webglColorRenderbuffer.length;k++)T.__webglColorRenderbuffer[k]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[k]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let tt=C.textures;for(let k=0,et=tt.length;k<et;k++){let Tt=n.get(tt[k]);Tt.__webglTexture&&(s.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(tt[k])}n.remove(C)}let B=0;function lt(){B=0}function vt(){return B}function xt(C){B=C}function Dt(){let C=B;return C>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,C}function st(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function _t(C,T){let Q=n.get(C);if(C.isVideoTexture&&it(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Q.__version!==C.version){let tt=C.image;if(tt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{It(Q,C,T);return}}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+T)}function Bt(C,T){let Q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){It(Q,C,T);return}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+T)}function qt(C,T){let Q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){It(Q,C,T);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+T)}function ht(C,T){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){Ht(Q,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+T)}let Lt={[li]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[ra]:s.MIRRORED_REPEAT},se={[Be]:s.NEAREST,[qa]:s.NEAREST_MIPMAP_NEAREST,[ql]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[hf]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},Ut={[wp]:s.NEVER,[_f]:s.ALWAYS,[Tp]:s.LESS,[to]:s.LEQUAL,[Ap]:s.EQUAL,[vf]:s.GEQUAL,[Ep]:s.GREATER,[Rp]:s.NOTEQUAL};function re(C,T){let Q=T.magFilter,tt=T.minFilter;if(T.type===xn&&T.format!==Ci&&T.format!==Ui&&t.has("OES_texture_float_linear")===!1&&((Q!==Be||tt!==Be&&tt!==qa)&&gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Be,tt=tt!==Be&&tt!==Ue&&T.mipmaps.length>0?qa:Be),s.texParameteri(C,s.TEXTURE_WRAP_S,Lt[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Lt[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Lt[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,se[Q]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,se[tt]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Be||T.minFilter!==ql&&T.minFilter!==Qn||T.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(C,T){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),P(T));let tt=T.source,k=d.get(tt);k===void 0&&(k={},d.set(tt,k));let et=st(T);if(et!==C.__cacheKey){k[et]===void 0&&(k[et]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),k[et].usedTimes++;let Tt=k[C.__cacheKey];Tt!==void 0&&(k[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&z(T)),C.__cacheKey=et,C.__webglTexture=k[et].texture}return Q}function ct(C,T,Q){return Math.floor(Math.floor(C/Q)/T)}function Pt(C,T,Q,tt){let et=C.updateRanges;if(et.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Q,tt,T.data);else{et.sort((St,L)=>St.start-L.start);let Tt=0;for(let St=1;St<et.length;St++){let L=et[Tt],$=et[St],at=L.start+L.count,bt=ct($.start,T.width,4),Et=ct(L.start,T.width,4);$.start<=at+1&&bt===Et&&ct($.start+$.count-1,T.width,4)===bt?L.count=Math.max(L.count,$.start+$.count-L.start):(++Tt,et[Tt]=$)}et.length=Tt+1;let ot=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),Mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let St=0,L=et.length;St<L;St++){let $=et[St],at=Math.floor($.start/4),bt=Math.ceil($.count/4),Et=at%T.width,ft=Math.floor(at/T.width),Ft=bt,K=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(s.TEXTURE_2D,0,Et,ft,Ft,K,Q,tt,T.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ot),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function It(C,T,Q){let tt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(tt=s.TEXTURE_3D);let k=te(C,T),et=T.source;e.bindTexture(tt,C.__webglTexture,s.TEXTURE0+Q);let Tt=n.get(et);if(et.version!==Tt.__version||k===!0){if(e.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let K=we.getPrimaries(we.workingColorSpace),At=T.colorSpace===gi?null:we.getPrimaries(T.colorSpace),Rt=T.colorSpace===gi||K===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=v(T.image,!1,i.maxTextureSize);rt=pt(T,rt);let Mt=r.convert(T.format,T.colorSpace),St=r.convert(T.type),L=b(T.internalFormat,Mt,St,T.normalized,T.colorSpace,T.isVideoTexture);re(tt,T);let $,at=T.mipmaps,bt=T.isVideoTexture!==!0,Et=Tt.__version===void 0||k===!0,ft=et.dataReady,Ft=w(T,rt);if(T.isDepthTexture)L=_(T.format===Ui,T.type),Et&&(bt?e.texStorage2D(s.TEXTURE_2D,1,L,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,L,rt.width,rt.height,0,Mt,St,null));else if(T.isDataTexture)if(at.length>0){bt&&Et&&e.texStorage2D(s.TEXTURE_2D,Ft,L,at[0].width,at[0].height);for(let K=0,At=at.length;K<At;K++)$=at[K],bt?ft&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,$.width,$.height,Mt,St,$.data):e.texImage2D(s.TEXTURE_2D,K,L,$.width,$.height,0,Mt,St,$.data);T.generateMipmaps=!1}else bt?(Et&&e.texStorage2D(s.TEXTURE_2D,Ft,L,rt.width,rt.height),ft&&Pt(T,rt,Mt,St)):e.texImage2D(s.TEXTURE_2D,0,L,rt.width,rt.height,0,Mt,St,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){bt&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,L,at[0].width,at[0].height,rt.depth);for(let K=0,At=at.length;K<At;K++)if($=at[K],T.format!==vn)if(Mt!==null)if(bt){if(ft)if(T.layerUpdates.size>0){let Rt=Sf($.width,$.height,T.format,T.type);for(let yt of T.layerUpdates){let ne=$.data.subarray(yt*Rt/$.data.BYTES_PER_ELEMENT,(yt+1)*Rt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,yt,$.width,$.height,1,Mt,ne)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,$.width,$.height,rt.depth,Mt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,L,$.width,$.height,rt.depth,0,$.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,$.width,$.height,rt.depth,Mt,St,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,L,$.width,$.height,rt.depth,0,Mt,St,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{bt&&Et&&e.texStorage2D(s.TEXTURE_2D,Ft,L,at[0].width,at[0].height);for(let K=0,At=at.length;K<At;K++)$=at[K],T.format!==vn?Mt!==null?bt?ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,$.width,$.height,Mt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,K,L,$.width,$.height,0,$.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?ft&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,$.width,$.height,Mt,St,$.data):e.texImage2D(s.TEXTURE_2D,K,L,$.width,$.height,0,Mt,St,$.data)}else if(T.isDataArrayTexture)if(bt){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,L,rt.width,rt.height,rt.depth),ft)if(T.layerUpdates.size>0){let K=Sf(rt.width,rt.height,T.format,T.type);for(let At of T.layerUpdates){let Rt=rt.data.subarray(At*K/rt.data.BYTES_PER_ELEMENT,(At+1)*K/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,At,rt.width,rt.height,1,Mt,St,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,St,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,rt.width,rt.height,rt.depth,0,Mt,St,rt.data);else if(T.isData3DTexture)bt?(Et&&e.texStorage3D(s.TEXTURE_3D,Ft,L,rt.width,rt.height,rt.depth),ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,St,rt.data)):e.texImage3D(s.TEXTURE_3D,0,L,rt.width,rt.height,rt.depth,0,Mt,St,rt.data);else if(T.isFramebufferTexture){if(Et)if(bt)e.texStorage2D(s.TEXTURE_2D,Ft,L,rt.width,rt.height);else{let K=rt.width,At=rt.height;for(let Rt=0;Rt<Ft;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,L,K,At,0,Mt,St,null),K>>=1,At>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let K=s.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==K){K.appendChild(rt),u.add(T),K.onpaint=ne=>{let Me=ne.changedElements;for(let Pe of u)Me.includes(Pe.image)&&(Pe.needsUpdate=!0)},K.requestPaint();return}let At;try{At=K.getElementImageDefaultSize(rt)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;K.requestPaint();return}let Rt=Math.ceil(At.width),yt=Math.ceil(At.height);if(Rt===0||yt===0)return;(Et||C.__width!==Rt||C.__height!==yt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,yt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Rt,C.__height=yt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,rt,{width:Rt,height:yt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(at.length>0){if(bt&&Et){let K=dt(at[0]);e.texStorage2D(s.TEXTURE_2D,Ft,L,K.width,K.height)}for(let K=0,At=at.length;K<At;K++)$=at[K],bt?ft&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Mt,St,$):e.texImage2D(s.TEXTURE_2D,K,L,Mt,St,$);T.generateMipmaps=!1}else if(bt){if(Et){let K=dt(rt);e.texStorage2D(s.TEXTURE_2D,Ft,L,K.width,K.height)}ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,St,rt)}else e.texImage2D(s.TEXTURE_2D,0,L,Mt,St,rt);S(T)&&T.mipmapsAutoUpdate===!0&&M(tt),Tt.__version=et.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ht(C,T,Q){if(T.image.length!==6)return;let tt=te(C,T),k=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Q);let et=n.get(k);if(k.version!==et.__version||tt===!0){e.activeTexture(s.TEXTURE0+Q);let Tt=we.getPrimaries(we.workingColorSpace),ot=T.colorSpace===gi?null:we.getPrimaries(T.colorSpace),rt=T.colorSpace===gi||Tt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,L=[];for(let yt=0;yt<6;yt++)!Mt&&!St?L[yt]=v(T.image[yt],!0,i.maxCubemapSize):L[yt]=St?T.image[yt].image:T.image[yt],L[yt]=pt(T,L[yt]);let $=L[0],at=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),Et=b(T.internalFormat,at,bt,T.normalized,T.colorSpace),ft=T.isVideoTexture!==!0,Ft=et.__version===void 0||tt===!0,K=k.dataReady,At=w(T,$);re(s.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(Et=_(T.format===Ui,T.type),Ft)if(ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Et,$.width,$.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Et,$.width,$.height,0,at,bt,null)}else if(Mt){ft&&Ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,Et,$.width,$.height);for(let yt=0;yt<6;yt++){Rt=L[yt].mipmaps;for(let ne=0;ne<Rt.length;ne++){let Me=Rt[ne];T.format!==vn?at!==null?ft?K&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ne,0,0,Me.width,Me.height,at,Me.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ne,Et,Me.width,Me.height,0,Me.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ne,0,0,Me.width,Me.height,at,bt,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ne,Et,Me.width,Me.height,0,at,bt,Me.data)}}}else{if(Rt=T.mipmaps,ft&&Ft){Rt.length>0&&At++;let yt=dt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,At,Et,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(St){ft?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,L[yt].width,L[yt].height,at,bt,L[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Et,L[yt].width,L[yt].height,0,at,bt,L[yt].data);for(let ne=0;ne<Rt.length;ne++){let Pe=Rt[ne].image[yt].image;ft?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ne+1,0,0,Pe.width,Pe.height,at,bt,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ne+1,Et,Pe.width,Pe.height,0,at,bt,Pe.data)}}else{ft?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,at,bt,L[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Et,at,bt,L[yt]);for(let ne=0;ne<Rt.length;ne++){let Me=Rt[ne];ft?K&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ne+1,0,0,at,bt,Me.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ne+1,Et,at,bt,Me.image[yt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),et.__version=k.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ot(C,T,Q,tt,k,et){let Tt=r.convert(Q.format,Q.colorSpace),ot=r.convert(Q.type),rt=b(Q.internalFormat,Tt,ot,Q.normalized,Q.colorSpace),Mt=n.get(T),St=n.get(Q);if(St.__renderTarget=T,!Mt.__hasExternalTextures){let L=Math.max(1,T.width>>et),$=Math.max(1,T.height>>et);k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?e.texImage3D(k,et,rt,L,$,T.depth,0,Tt,ot,null):e.texImage2D(k,et,rt,L,$,0,Tt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),q(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,k,St.__webglTexture,0,H(T)):(k===s.TEXTURE_2D||k>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,k,St.__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(C,T,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let tt=T.depthTexture,k=tt&&tt.isDepthTexture?tt.type:null,et=_(T.stencilBuffer,k),Tt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;q(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,H(T),et,T.width,T.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,H(T),et,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,et,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,C)}else{let tt=T.textures;for(let k=0;k<tt.length;k++){let et=tt[k],Tt=r.convert(et.format,et.colorSpace),ot=r.convert(et.type),rt=b(et.internalFormat,Tt,ot,et.normalized,et.colorSpace);q(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,H(T),rt,T.width,T.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,H(T),rt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,rt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Qt(C,T,Q){let tt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(T.depthTexture);k.__renderTarget=T;let et=tt?T.depthTexture.image[0]:T.depthTexture.image;(!k.__webglTexture||et.width!==T.width||et.height!==T.height)&&(et.width=T.width,et.height=T.height,T.depthTexture.needsUpdate=!0),tt?ht(T.depthTexture,0):_t(T.depthTexture,0);let Tt=k.__webglTexture,ot=H(T),rt=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,Mt=T.depthTexture.format===Ui?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ci)q(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,rt,Tt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,rt,Tt,0);else if(T.depthTexture.format===Ui)q(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,rt,Tt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,rt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(C){let T=n.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),tt){let k=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,tt.removeEventListener("dispose",k)};tt.addEventListener("dispose",k),T.__depthDisposeCallback=k}T.__boundDepthTexture=tt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let tt=0;tt<6;tt++)Qt(T.__webglFramebuffer[tt],C,tt);else C.texture.mipmaps.length>0?Qt(T.__webglFramebuffer[0],C,0):Qt(T.__webglFramebuffer,C,0);else if(Q){T.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[tt]),T.__webglDepthbuffer[tt]===void 0)T.__webglDepthbuffer[tt]=s.createRenderbuffer(),ue(T.__webglDepthbuffer[tt],C,!1);else{let k=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,et)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ue(T.__webglDepthbuffer,C,!1);else{let k=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function me(C,T,Q){let tt=n.get(C);T!==void 0&&Ot(tt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Jt(C)}function N(C){let T=C.texture,Q=n.get(C),tt=n.get(T);C.addEventListener("dispose",Y),P(C);let k=C.textures,et=C.isWebGLCubeRenderTarget===!0,Tt=k.length>1;if(Tt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=T.version,a.memory.textures++),et){Q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0){Q.__webglFramebuffer[ot]=[];for(let rt=0;rt<T.mipmaps.length;rt++)Q.__webglFramebuffer[ot][rt]=s.createFramebuffer()}else Q.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ot=0;ot<T.mipmaps.length;ot++)Q.__webglFramebuffer[ot]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let ot=0,rt=k.length;ot<rt;ot++){let Mt=n.get(k[ot]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&q(C)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ot=0;ot<k.length;ot++){let rt=k[ot];Q.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[ot]);let Mt=r.convert(rt.format,rt.colorSpace),St=r.convert(rt.type),L=b(rt.internalFormat,Mt,St,rt.normalized,rt.colorSpace,C.isXRRenderTarget===!0),$=H(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,Q.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(Q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),re(s.TEXTURE_CUBE_MAP,T);for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Ot(Q.__webglFramebuffer[ot][rt],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,rt);else Ot(Q.__webglFramebuffer[ot],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);S(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ot=0,rt=k.length;ot<rt;ot++){let Mt=k[ot],St=n.get(Mt),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,St.__webglTexture),re(L,Mt),Ot(Q.__webglFramebuffer,C,Mt,s.COLOR_ATTACHMENT0+ot,L,0),S(Mt)&&M(L)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ot=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,tt.__webglTexture),re(ot,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Ot(Q.__webglFramebuffer[rt],C,T,s.COLOR_ATTACHMENT0,ot,rt);else Ot(Q.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,ot,0);S(T)?M(ot):T.mipmaps.length>0&&s.texParameteri(ot,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Jt(C)}function E(C){let T=C.textures;for(let Q=0,tt=T.length;Q<tt;Q++){let k=T[Q];if(S(k)&&k.mipmapsAutoUpdate===!0){let et=A(C),Tt=n.get(k).__webglTexture;e.bindTexture(et,Tt),M(et),e.unbindTexture()}}}let ut=[];function W(C){if(C.samples>0){if(q(C)===!1){let T=C.textures,Q=C.width,tt=C.height,k=s.COLOR_BUFFER_BIT,et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(C),ot=T.length>1;if(ot)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(k|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(k|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);let St=n.get(T[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,Q,tt,0,0,Q,tt,k,s.NEAREST),l===!0&&(ut.length=0,ut.push(s.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ut.push(et),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);let St=n.get(T[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function H(C){return Math.min(i.maxSamples,C.samples)}function q(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function it(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function pt(C,T){let Q=C.colorSpace,tt=C.format,k=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Q!==ci&&Q!==gi&&(we.getTransfer(Q)===Ce?(tt!==vn||k!==zn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Q)),T}function dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=lt,this.getTextureUnits=vt,this.setTextureUnits=xt,this.setTexture2D=_t,this.setTexture2DArray=Bt,this.setTexture3D=qt,this.setTextureCube=ht,this.rebindTextures=me,this.setupRenderTarget=N,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=q,this.dispose=J}function Gx(s,t){function e(n,i=gi){let r,a=we.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Zl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return s.UNSIGNED_SHORT_5_5_5_1;if(n===df)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===uf)return s.BYTE;if(n===ff)return s.SHORT;if(n===ms)return s.UNSIGNED_SHORT;if(n===Yl)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===qn)return s.HALF_FLOAT;if(n===mf)return s.ALPHA;if(n===gf)return s.RGB;if(n===vn)return s.RGBA;if(n===Ci)return s.DEPTH_COMPONENT;if(n===Ui)return s.DEPTH_STENCIL;if(n===Jl)return s.RED;if(n===Ya)return s.RED_INTEGER;if(n===gs)return s.RG;if(n===Kl)return s.RG_INTEGER;if(n===jl)return s.RGBA_INTEGER;if(n===Za||n===$a||n===Ja||n===Ka)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===ja||n===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===wc||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Ec||n===Qa||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ww=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:ww,fragmentShader:Tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tm=class extends Hn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Qp,g={},v=e.getContextAttributes(),S=null,M=null,A=[],b=[],_=new wt,w=null,P=null,R=new Qe;R.viewport=new Se;let D=new Qe;D.viewport=new Se;let Y=[R,D],U=new zl,Z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let _t=A[st];return _t===void 0&&(_t=new dr,A[st]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(st){let _t=A[st];return _t===void 0&&(_t=new dr,A[st]=_t),_t.getGripSpace()},this.getHand=function(st){let _t=A[st];return _t===void 0&&(_t=new dr,A[st]=_t),_t.getHandSpace()};function X(st){let _t=b.indexOf(st.inputSource);if(_t===-1)return;let Bt=A[_t];Bt!==void 0&&(Bt.update(st.inputSource,st.frame,c||a),Bt.dispatchEvent({type:st.type,data:st.inputSource}))}function z(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",j);for(let st=0;st<A.length;st++){let _t=b[st];_t!==null&&(b[st]=null,A[st].disconnect(_t))}Z=null,J=null,m.reset();for(let st in g)delete g[st];if(t.setRenderTarget(S),d=null,f=null,u=null,i=null,M=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),P!==null){let st=P.camera;st.fov=P.fov,st.zoom=P.zoom,st.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(st){if(i=st,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",z),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,qt=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=v.stencil?Ui:Ci,qt=v.stencil?Hs:ti);let Lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Lt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new on(f.textureWidth,f.textureHeight,{format:vn,type:zn,depthTexture:new fi(f.textureWidth,f.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Bt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new on(d.framebufferWidth,d.framebufferHeight,{format:vn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Dt.setContext(i),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(st){for(let _t=0;_t<st.removed.length;_t++){let Bt=st.removed[_t],qt=b.indexOf(Bt);qt>=0&&(b[qt]=null,A[qt].disconnect(Bt))}for(let _t=0;_t<st.added.length;_t++){let Bt=st.added[_t],qt=b.indexOf(Bt);if(qt===-1){for(let Lt=0;Lt<A.length;Lt++)if(Lt>=b.length){b.push(Bt),qt=Lt;break}else if(b[Lt]===null){b[Lt]=Bt,qt=Lt;break}if(qt===-1)break}let ht=A[qt];ht&&ht.connect(Bt)}}function B(st,_t){_t===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(_t.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(i===null)return;let _t=st.near,Bt=st.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Bt=m.depthFar)),U.near=D.near=R.near=_t,U.far=D.far=R.far=Bt,(Z!==U.near||J!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),Z=U.near,J=U.far),U.layers.mask=st.layers.mask|6,R.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let qt=st.parent,ht=U.cameras;B(U,qt);for(let Lt=0;Lt<ht.length;Lt++)B(ht[Lt],qt);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&st.isPerspectiveCamera&&(P={camera:st,fov:st.fov,zoom:st.zoom}),lt(st,U,qt)};function lt(st,_t,Bt){Bt===null?st.matrix.copy(_t.matrixWorld):(st.matrix.copy(Bt.matrixWorld),st.matrix.invert(),st.matrix.multiply(_t.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(_t.projectionMatrix),st.projectionMatrixInverse.copy(_t.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=cr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(st){return g[st]};let vt=null;function xt(st,_t){if(h=_t.getViewerPose(c||a),p=_t,h!==null){let Bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let qt=!1;Bt.length!==U.cameras.length&&(U.cameras.length=0,qt=!0);for(let Ut=0;Ut<Bt.length;Ut++){let re=Bt[Ut],te=null;if(d!==null)te=d.getViewport(re);else{let Pt=u.getViewSubImage(f,re);te=Pt.viewport,Ut===0&&(t.setRenderTargetTextures(M,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(M))}let ct=Y[Ut];ct===void 0&&(ct=new Qe,ct.layers.enable(Ut),ct.viewport=new Se,Y[Ut]=ct),ct.matrix.fromArray(re.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(re.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(te.x,te.y,te.width,te.height),Ut===0&&(U.matrix.copy(ct.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),qt===!0&&U.cameras.push(ct)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ut=u.getDepthInformation(Bt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,i.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<Bt.length;Ut++){let re=Bt[Ut].camera;if(re){let te=g[re];te||(te=new ya,g[re]=te);let ct=u.getCameraImage(re);te.sourceTexture=ct}}}}for(let Bt=0;Bt<A.length;Bt++){let qt=b[Bt],ht=A[Bt];qt!==null&&ht!==void 0&&ht.update(qt,_t,c||a)}vt&&vt(st,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Dt=new Px;Dt.setAnimationLoop(xt),this.setAnimationLoop=function(st){vt=st},this.dispose=function(){}}},Aw=new ce,Vx=new pe;Vx.set(-1,0,0,0,1,0,0,0,1);function Ew(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Np(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Aw.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Rw(s,t,e,n){let i={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,S){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(v,A);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let S=s.createBuffer(),M=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],M=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,_=M.length;b<_;b++){let w=M[b];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)h(w[P],b,P,A);else h(w,b,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,M,A){if(f(v,S,M,A)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){let R=_[P],D=x(R,!0);u(R,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,A){let b=v.value,_=S+"_"+M;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let w=A[_],P=!1;for(let R=0;R<b.length;R++)d(b[R],w,R)===!0&&(P=!0);return P}return d(b,A,_)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let A=S[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,A=16;for(let _=0,w=S.length;_<w;_++){let P=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,D=P.length;R<D;R++){let Y=P[R],U=Array.isArray(Y.value)?Y.value:[Y.value],Z=Array.isArray(S[_])||Array.isArray(Y.value),J=M;for(let z=0,j=U.length;z<j;z++){let B=U[z],lt=x(B,Z),vt=M%A,xt=vt%lt.boundary,Dt=vt+xt;M+=xt,Dt!==0&&A-Dt<lt.storage&&(M+=A-Dt),z===0&&(J=M),M+=lt.storage}let X=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new X((M-J)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=J}}let b=M%A;return b>0&&(M+=A-b),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var Cw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function Iw(){return ji===null&&(ji=new an(Cw,16,16,gs,qn),ji.name="DFG_LUT",ji.minFilter=Ue,ji.magFilter=Ue,ji.wrapS=Fn,ji.wrapT=Fn,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Uc=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([jl,Kl,Ya]),g=new Set([zn,ti,ms,Hs,Zl,$l]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,_=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,Y=null,U=null,Z=null,J=null;this._outputColorSpace=Un;let X=0,z=0,j=null,B=-1,lt=null,vt=new Se,xt=new Se,Dt=null,st=new Xt(0),_t=0,Bt=e.width,qt=e.height,ht=1,Lt=null,se=null,Ut=new Se(0,0,Bt,qt),re=new Se(0,0,Bt,qt),te=!1,ct=new ui,Pt=new ga,It=!1,Ht=!1,Ot=new ce,ue=new F,Qt=new Se,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function N(){return j===null?ht:1}let E=n;function ut(y,I){return e.getContext(y,I)}let W,H,q,it,pt,dt,C,T,Q,tt,k,et,Tt,ot,rt,Mt,St,L,$,at,bt,Et,ft;try{let y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),E===null){let I="webgl2";if(E=ut(I,y),E===null)throw ut(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(y){throw e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ie("WebGLRenderer: "+y.message),y}function Ft(){W=new VS(E),W.init(),bt=new Gx(E,W),H=new PS(E,W,t,bt),q=new Sw(E,W),H.reversedDepthBuffer&&f&&q.buffers.depth.setReversed(!0),U=E.createFramebuffer(),Z=E.createFramebuffer(),J=E.createFramebuffer(),it=new XS(E),pt=new lw,dt=new bw(E,W,q,pt,H,bt,it),C=new GS(R),T=new W1(E),Et=new CS(E,T),Q=new HS(E,T,it,Et),tt=new YS(E,Q,T,Et,it),L=new qS(E,H,dt),rt=new LS(pt),k=new ow(R,C,W,H,Et,rt),et=new Ew(R,pt),Tt=new hw,ot=new gw(W),St=new RS(R,C,q,tt,p,l),Mt=new Mw(R,tt,H),ft=new Rw(E,it,H,q),$=new IS(E,W,it),at=new WS(E,W,it),it.programs=k.programs,R.capabilities=H,R.extensions=W,R.properties=pt,R.renderLists=Tt,R.shadowMap=Mt,R.state=q,R.info=it}x!==zn&&(P=new $S(x,e.width,e.height,o,i,r));let K=new tm(R,E);this.xr=K,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let y=W.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=W.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(y){y===void 0||y===ht||(ht=y,this.setSize(Bt,qt,!1))},this.getSize=function(y){return y.set(Bt,qt)},this.setSize=function(y,I,V=!0){if(K.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=y,qt=I,e.width=Math.floor(y*ht),e.height=Math.floor(I*ht),V===!0&&(e.style.width=y+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Bt*ht,qt*ht).floor()},this.setDrawingBufferSize=function(y,I,V){Bt=y,qt=I,ht=V,e.width=Math.floor(y*V),e.height=Math.floor(I*V),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(x===zn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(vt)},this.getViewport=function(y){return y.copy(Ut)},this.setViewport=function(y,I,V,O){y.isVector4?Ut.set(y.x,y.y,y.z,y.w):Ut.set(y,I,V,O),q.viewport(vt.copy(Ut).multiplyScalar(N()).round())},this.getScissor=function(y){return y.copy(re)},this.setScissor=function(y,I,V,O){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,I,V,O),q.scissor(xt.copy(re).multiplyScalar(N()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(y){q.setScissorTest(te=y)},this.setOpaqueSort=function(y){Lt=y},this.setTransparentSort=function(y){se=y},this.getClearColor=function(y){return y.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,V=!0){let O=0;if(y){let G=!1;if(j!==null){let nt=j.texture.format;G=m.has(nt)}if(G){let nt=j.texture.type,mt=g.has(nt),gt=St.getClearColor(),Ct=St.getClearAlpha(),zt=gt.r,Zt=gt.g,fe=gt.b;mt?(v[0]=zt,v[1]=Zt,v[2]=fe,v[3]=Ct,E.clearBufferuiv(E.COLOR,0,v)):(S[0]=zt,S[1]=Zt,S[2]=fe,S[3]=Ct,E.clearBufferiv(E.COLOR,0,S))}else O|=E.COLOR_BUFFER_BIT}I&&(O|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&E.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),Y=y},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),P!==null&&P.dispose(),St.dispose(),Tt.dispose(),ot.dispose(),dt.dispose(),pt.dispose(),C.dispose(),tt.dispose(),Q.dispose(),Et.dispose(),ft.dispose(),k.dispose(),K.dispose(),K.removeEventListener("sessionstart",Vt),K.removeEventListener("sessionend",Kt),jt.stop()};function At(y){y.preventDefault(),ha("WebGLRenderer: Context Lost."),D=!0}function Rt(){ha("WebGLRenderer: Context Restored."),D=!1;let y=it.autoReset,I=Mt.enabled,V=Mt.autoUpdate,O=Mt.needsUpdate,G=Mt.type;Ft(),it.autoReset=y,Mt.enabled=I,Mt.autoUpdate=V,Mt.needsUpdate=O,Mt.type=G}function yt(y){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ne(y){let I=y.target;I.removeEventListener("dispose",ne),Me(I)}function Me(y){Pe(y),pt.remove(y)}function Pe(y){let I=pt.get(y).programs;I!==void 0&&(I.forEach(function(V){k.releaseProgram(V)}),(y.isShaderMaterial||y.isNodeMaterial)&&k.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,V,O,G,nt){I===null&&(I=Jt);let mt=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=ho(y,I,V,O,G);q.setMaterial(O,mt);let Ct=V.index,zt=1;if(O.wireframe===!0){if(Ct=Q.getWireframeAttribute(V),Ct===void 0)return;zt=2}let Zt=V.drawRange,fe=V.attributes.position,$t=Zt.start*zt,ve=(Zt.start+Zt.count)*zt;nt!==null&&($t=Math.max($t,nt.start*zt),ve=Math.min(ve,(nt.start+nt.count)*zt)),Ct!==null?($t=Math.max($t,0),ve=Math.min(ve,Ct.count)):fe!=null&&($t=Math.max($t,0),ve=Math.min(ve,fe.count));let $e=ve-$t;if($e<0||$e===1/0)return;Et.setup(G,O,gt,V,Ct);let Ge,Oe=$;if(Ct!==null&&(Ge=T.get(Ct),Oe=at,Oe.setIndex(Ge)),G.isMesh)O.wireframe===!0?(q.setLineWidth(O.wireframeLinewidth*N()),Oe.setMode(E.LINES)):Oe.setMode(E.TRIANGLES);else if(G.isLine){let Mn=O.linewidth;Mn===void 0&&(Mn=1),q.setLineWidth(Mn*N()),G.isLineSegments?Oe.setMode(E.LINES):G.isLineLoop?Oe.setMode(E.LINE_LOOP):Oe.setMode(E.LINE_STRIP)}else G.isPoints?Oe.setMode(E.POINTS):G.isSprite&&Oe.setMode(E.TRIANGLES);if(G.isBatchedMesh)if(W.get("WEBGL_multi_draw"))Oe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Mn=G._multiDrawStarts,ee=G._multiDrawCounts,Dn=G._multiDrawCount,Re=Ct?T.get(Ct).bytesPerElement:1,Zs=pt.get(O).currentProgram.getUniforms();for(let Sn=0;Sn<Dn;Sn++)Zs.setValue(E,"_gl_DrawID",Sn),Oe.render(Mn[Sn]/Re,ee[Sn])}else if(G.isInstancedMesh)Oe.renderInstances($t,$e,G.count);else if(V.isInstancedBufferGeometry){let Mn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ee=Math.min(V.instanceCount,Mn);Oe.renderInstances($t,$e,ee)}else Oe.render($t,$e)};function Ze(y,I,V,O){Y!==null&&y.isNodeMaterial&&Y.setObject(O,y),It===!0&&rt.setState(y,V,!1),y.transparent===!0&&y.side===An&&y.forceSinglePass===!1?(y.side=mn,y.needsUpdate=!0,Ss(y,I,O),y.side=Di,y.needsUpdate=!0,Ss(y,I,O),y.side=An):Ss(y,I,O)}this.compile=function(y,I,V=null){V===null&&(V=y),Y!==null&&Y.renderStart(y,I,V),b=ot.get(V),b.init(I),w.push(b),V.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),y!==V&&y.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),Y!==null&&Y.updateLights(b.state.lightsArray),Ht=this.localClippingEnabled,It=rt.init(this.clippingPlanes,Ht),It===!0&&rt.setGlobalState(this.clippingPlanes,I),Y!==null&&Mt.render(b.state.shadowsArray,V,I);let O=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let nt=G.material;if(nt)if(Array.isArray(nt))for(let mt=0;mt<nt.length;mt++){let gt=nt[mt];Ze(gt,V,I,G),O.add(gt)}else Ze(nt,V,I,G),O.add(nt)}),b=w.pop(),Y!==null&&Y.renderEnd(),O},this.compileAsync=function(y,I,V=null){let O=this.compile(y,I,V);return new Promise(G=>{function nt(){if(O.forEach(function(mt){let Ct=pt.get(mt).currentProgram;(Ct===void 0||Ct.isReady())&&O.delete(mt)}),O.size===0){G(y);return}setTimeout(nt,10)}W.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Ms=null;function Nt(y){Ms&&Ms(y)}function Vt(){jt.stop()}function Kt(){jt.start()}let jt=new Px;jt.setAnimationLoop(Nt),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(y){Ms=y,K.setAnimationLoop(y),y===null?jt.stop():jt.start()},K.addEventListener("sessionstart",Vt),K.addEventListener("sessionend",Kt),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;Y!==null&&Y.renderStart(y,I);let V=K.enabled===!0&&K.isPresenting===!0,O=P!==null&&(j===null||V)&&P.begin(R,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(I),I=K.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,I,j),b=ot.get(y,w.length),b.init(I),b.state.textureUnits=dt.getTextureUnits(),w.push(b),Ot.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Pt.setFromArrayCamera(I):ct.setFromProjectionMatrix(Ot,Vn,I.reversedDepth),Ht=this.localClippingEnabled,It=rt.init(this.clippingPlanes,Ht),A=Tt.get(y,_.length),A.init(),_.push(A),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let mt=R.xr.getDepthSensingMesh();mt!==null&&Le(mt,I,-1/0,R.sortObjects)}Le(y,I,0,R.sortObjects),A.finish(),Y!==null&&Y.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(Lt,se),me=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,me&&St.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),It===!0&&rt.beginShadows();let G=b.state.shadowsArray;if(Mt.render(G,y,I),It===!0&&rt.endShadows(),(O&&P.hasRenderPass())===!1){let mt=A.opaque,gt=A.transmissive;if(b.setupLights(),I.isArrayCamera){let Ct=I.cameras;if(gt.length>0)for(let zt=0,Zt=Ct.length;zt<Zt;zt++){let fe=Ct[zt];Mi(mt,gt,y,fe)}me&&St.render(y);for(let zt=0,Zt=Ct.length;zt<Zt;zt++){let fe=Ct[zt];Pn(A,y,fe,fe.viewport)}}else gt.length>0&&Mi(mt,gt,y,I),me&&St.render(y),Pn(A,y,I)}j!==null&&z===0&&(dt.updateMultisampleRenderTarget(j),dt.updateRenderTargetMipmap(j)),O&&P.end(R),y.isScene===!0&&y.onAfterRender(R,y,I),Et.resetDefaultState(),B=-1,lt=null,w.pop(),w.length>0?(b=w[w.length-1],dt.setTextureUnits(b.state.textureUnits),It===!0&&rt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,Y!==null&&Y.renderEnd()};function Le(y,I,V,O){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let mt=I.isArrayCamera?Pt:ct;if(!y.frustumCulled||y.intersectsFrustum(mt)){O&&Qt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ot);let gt=tt.update(y),Ct=y.material;Ct.visible&&A.push(y,gt,Ct,V,Qt.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let mt=I.isArrayCamera?Pt:ct;if(!y.frustumCulled||y.intersectsFrustum(mt)){let gt=tt.update(y),Ct=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Qt.copy(y.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Qt.copy(gt.boundingSphere.center)),Qt.applyMatrix4(y.matrixWorld).applyMatrix4(Ot)),Array.isArray(Ct)){let zt=gt.groups;for(let Zt=0,fe=zt.length;Zt<fe;Zt++){let $t=zt[Zt],ve=Ct[$t.materialIndex];ve&&ve.visible&&A.push(y,gt,ve,V,Qt.z,$t,I)}}else Ct.visible&&A.push(y,gt,Ct,V,Qt.z,null,I)}}}let nt=y.children;for(let mt=0,gt=nt.length;mt<gt;mt++)Le(nt[mt],I,V,O)}function Pn(y,I,V,O){let{opaque:G,transmissive:nt,transparent:mt}=y;b.setupLightsView(V),It===!0&&rt.setGlobalState(R.clippingPlanes,V),O&&q.viewport(vt.copy(O)),G.length>0&&qs(G,I,V),nt.length>0&&qs(nt,I,V),mt.length>0&&qs(mt,I,V),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Mi(y,I,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[O.id]===void 0){let $t=W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[O.id]=new on(1,1,{generateMipmaps:!0,type:$t?qn:zn,minFilter:Qn,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let nt=b.state.transmissionRenderTarget[O.id],mt=O.viewport||vt;nt.setSize(mt.z*R.transmissionResolutionScale,mt.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(nt),R.getClearColor(st),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),me&&St.render(V);let Zt=R.toneMapping;R.toneMapping=Ni;let fe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),b.setupLightsView(O),It===!0&&rt.setGlobalState(R.clippingPlanes,O),qs(y,V,O),dt.updateMultisampleRenderTarget(nt),dt.updateRenderTargetMipmap(nt),W.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ve=0,$e=I.length;ve<$e;ve++){let Ge=I[ve],{object:Oe,geometry:Mn,material:ee,group:Dn}=Ge;if(ee.side===An&&Oe.layers.test(O.layers)){let Re=ee.side;ee.side=mn,ee.needsUpdate=!0,Zc(Oe,V,O,Mn,ee,Dn),ee.side=Re,ee.needsUpdate=!0,$t=!0}}$t===!0&&(dt.updateMultisampleRenderTarget(nt),dt.updateRenderTargetMipmap(nt))}R.setRenderTarget(gt,Ct,zt),R.setClearColor(st,_t),fe!==void 0&&(O.viewport=fe),R.toneMapping=Zt}function qs(y,I,V){let O=I.isScene===!0?I.overrideMaterial:null;for(let G=0,nt=y.length;G<nt;G++){let mt=y[G],{object:gt,geometry:Ct,group:zt}=mt,Zt=mt.material;Zt.allowOverride===!0&&O!==null&&(Zt=O),gt.layers.test(V.layers)&&Zc(gt,I,V,Ct,Zt,zt)}}function Zc(y,I,V,O,G,nt){Y!==null&&G.isNodeMaterial&&Y.setObject(y,G),y.onBeforeRender(R,I,V,O,G,nt),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(R,I,V,O,y,nt),G.transparent===!0&&G.side===An&&G.forceSinglePass===!1?(G.side=mn,G.needsUpdate=!0,R.renderBufferDirect(V,I,O,G,y,nt),G.side=Di,G.needsUpdate=!0,R.renderBufferDirect(V,I,O,G,y,nt),G.side=An):R.renderBufferDirect(V,I,O,G,y,nt),y.onAfterRender(R,I,V,O,G,nt)}function Ys(y){let I=0;for(let V of y)V.texture!==null&&I++;return I}function Ss(y,I,V){I.isScene!==!0&&(I=Jt);let O=pt.get(y),G=b.state.lights,nt=b.state.shadowsArray,mt=G.state.version,gt=k.getParameters(y,G.state,nt,I,V,b.state.lightProbeGridArray),Ct=k.getProgramCacheKey(gt),zt=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Zt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=C.get(y.envMap||O.environment,Zt),O.envMapRotation=O.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,zt===void 0&&(y.addEventListener("dispose",ne),zt=new Map,O.programs=zt,O.programVariants=new Map);let fe=zt.get(Ct);if(fe!==void 0){if(O.currentProgram===fe&&O.lightsStateVersion===mt)return Ur(y,gt),fe}else gt.uniforms=k.getUniforms(y),Y!==null&&y.isNodeMaterial&&Y.build(y,V,gt),y.onBeforeCompile(gt,R),fe=k.acquireProgram(gt,Ct),zt.set(Ct,fe),O.uniforms=gt.uniforms;let $t=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&($t.clippingPlanes=rt.uniform),Ur(y,gt),O.needsLights=Pm(y),O.lightsStateVersion=mt,O.needsLights&&($t.ambientLightColor.value=G.state.ambient,$t.sunLights.value=G.state.sun,$t.sunLightShadows.value=G.state.sunShadow,$t.directionalLights.value=G.state.directional,$t.directionalLightShadows.value=G.state.directionalShadow,$t.spotLights.value=G.state.spot,$t.spotLightShadows.value=G.state.spotShadow,$t.rectAreaLights.value=G.state.rectArea,$t.ltc_1.value=G.state.rectAreaLTC1,$t.ltc_2.value=G.state.rectAreaLTC2,$t.pointLights.value=G.state.point,$t.pointLightShadows.value=G.state.pointShadow,$t.hemisphereLights.value=G.state.hemi,$t.sunShadowMatrix.value=G.state.sunShadowMatrix,$t.sunShadowCascade.value=G.state.sunShadowCascade,$t.directionalShadowMatrix.value=G.state.directionalShadowMatrix,$t.spotLightMatrix.value=G.state.spotLightMatrix,$t.spotLightMap.value=G.state.spotLightMap,$t.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=Ys(b.state.lightProbeGridArray),O.currentProgram=fe,O.uniformsList=null,fe}function $c(y,I,V,O,G){let nt=pt.get(y),mt=nt.currentProgram.id+","+O+","+G,gt=nt.programVariants.get(mt);return gt===void 0?(gt=Ss(y,I,V),nt.programVariants.set(mt,gt)):(nt.currentProgram=gt,nt.uniformsList=null,nt.outputColorSpace=O,nt.toneMapping=G),gt}function Ln(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=eo.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Ur(y,I){let V=pt.get(y);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function ho(y,I,V,O,G){I.isScene!==!0&&(I=Jt),dt.resetTextureUnits();let nt=I.fog,mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,gt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:we.workingColorSpace,Ct=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,zt=C.get(O.envMap||mt,Ct),Zt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,fe=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),$t=!!V.morphAttributes.position,ve=!!V.morphAttributes.normal,$e=!!V.morphAttributes.color,Ge=Ni;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ge=R.toneMapping);let Oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Mn=Oe!==void 0?Oe.length:0,ee=pt.get(O),Dn=b.state.lights;if(It===!0&&(Ht===!0||y!==lt)){let He=y===lt&&O.id===B;rt.setState(O,y,He)}let Re=!1,Zs=!1;O.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==Dn.state.version||G.isBatchedMesh&&ee.batching===!1||!G.isBatchedMesh&&ee.batching===!0||G.isBatchedMesh&&ee.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&ee.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&ee.instancing===!1||!G.isInstancedMesh&&ee.instancing===!0||G.isSkinnedMesh&&ee.skinning===!1||!G.isSkinnedMesh&&ee.skinning===!0||G.isInstancedMesh&&ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ee.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ee.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ee.instancingMorph===!1&&G.morphTexture!==null||ee.envMap!==zt||O.fog===!0&&ee.fog!==nt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==rt.numPlanes||ee.numIntersection!==rt.numIntersection)||ee.vertexAlphas!==Zt||ee.vertexTangents!==fe||ee.morphTargets!==$t||ee.morphNormals!==ve||ee.morphColors!==$e||ee.morphTargetsCount!==Mn||ee.numLightProbeGrids!==Ys(b.state.lightProbeGridArray)?Re=!0:(ee.outputColorSpace!==gt||ee.toneMapping!==Ge)&&(Zs=!0):(Re=!0,ee.__version=O.version);let Sn=ee.currentProgram;(Re===!0||Zs===!0)&&(Sn=Zs===!0?$c(O,I,G,gt,Ge):Ss(O,I,G),Y&&O.isNodeMaterial&&Y.onUpdateProgram(O,Sn,ee));let Jc=!1,bs=!1,$s=!1,Ee=Sn.getUniforms(),fn=ee.uniforms;if(q.useProgram(Sn.program)&&(Jc=!0,bs=!0,$s=!0),O.id!==B&&(B=O.id,bs=!0),Jc||lt!==y){q.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ee.setValue(E,"projectionMatrix",y.projectionMatrix),Ee.setValue(E,"viewMatrix",y.matrixWorldInverse);let sn=Ee.map.cameraPosition;sn!==void 0&&sn.setValue(E,ue.setFromMatrixPosition(y.matrixWorld)),H.logarithmicDepthBuffer&&Ee.setValue(E,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ee.setValue(E,"isOrthographic",y.isOrthographicCamera===!0),lt!==y&&(lt=y,bs=!0,$s=!0)}if(ee.needsLights&&(Dn.state.sunShadowMap.length>0&&Ee.setValue(E,"sunShadowMap",Dn.state.sunShadowMap,dt),Dn.state.directionalShadowMap.length>0&&Ee.setValue(E,"directionalShadowMap",Dn.state.directionalShadowMap,dt),Dn.state.spotShadowMap.length>0&&Ee.setValue(E,"spotShadowMap",Dn.state.spotShadowMap,dt),Dn.state.pointShadowMap.length>0&&Ee.setValue(E,"pointShadowMap",Dn.state.pointShadowMap,dt)),G.isSkinnedMesh){Ee.setOptional(E,G,"bindMatrix"),Ee.setOptional(E,G,"bindMatrixInverse");let He=G.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ee.setValue(E,"boneTexture",He.boneTexture,dt))}G.isBatchedMesh&&(Ee.setOptional(E,G,"batchingTexture"),Ee.setValue(E,"batchingTexture",G._matricesTexture,dt),Ee.setOptional(E,G,"batchingIdTexture"),Ee.setValue(E,"batchingIdTexture",G._indirectTexture,dt),Ee.setOptional(E,G,"batchingColorTexture"),G._colorsTexture!==null&&Ee.setValue(E,"batchingColorTexture",G._colorsTexture,dt));let Si=V.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&L.update(G,V,Sn),(bs||ee.receiveShadow!==G.receiveShadow)&&(ee.receiveShadow=G.receiveShadow,Ee.setValue(E,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(fn.envMapIntensity.value=I.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Iw()),bs){if(Ee.setValue(E,"toneMappingExposure",R.toneMappingExposure),ee.needsLights&&$f(fn,$s),nt&&O.fog===!0&&et.refreshFogUniforms(fn,nt),et.refreshMaterialUniforms(fn,O,ht,qt,b.state.transmissionRenderTarget[y.id]),ee.needsLights&&ee.numLightProbeGrids>0){let He=M,sn=0;for(let Gi of b.state.lightProbeGridArray)Gi.texture!==null&&(He.textures[sn]=Gi.texture,He.min[sn]=Gi.boundingBox.min,He.max[sn]=Gi.boundingBox.max,He.resolution[sn]=Gi.resolution,He.intensity[sn]=Gi.intensity,sn++);for(let Gi in He)He[Gi].length=sn;fn.probesSH.value=He.textures,fn.probesMin.value=He.min,fn.probesMax.value=He.max,fn.probesResolution.value=He.resolution,fn.probesIntensity.value=He.intensity}eo.upload(E,Ln(ee),fn,dt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(eo.upload(E,Ln(ee),fn,dt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ee.setValue(E,"center",G.center),Ee.setValue(E,"modelViewMatrix",G.modelViewMatrix),Ee.setValue(E,"normalMatrix",G.normalMatrix),Ee.setValue(E,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){let He=O.uniformsGroups;for(let sn=0,Gi=He.length;sn<Gi;sn++){let Lm=He[sn];ft.update(Lm,Sn),ft.bind(Lm,Sn)}}return Sn}function $f(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Pm(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,I,V){let O=pt.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),pt.get(y.texture).__webglTexture=I,pt.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let V=pt.get(y);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,V=0){j=y,X=I,z=V;let O=null,G=!1,nt=!1;if(y){let gt=pt.get(y);if(gt.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(E.FRAMEBUFFER,gt.__webglFramebuffer),vt.copy(y.viewport),xt.copy(y.scissor),Dt=y.scissorTest,q.viewport(vt),q.scissor(xt),q.setScissorTest(Dt),B=-1;return}else if(gt.__webglFramebuffer===void 0)dt.setupRenderTarget(y);else if(gt.__hasExternalTextures)dt.rebindTextures(y,pt.get(y.texture).__webglTexture,pt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Zt=y.depthTexture;if(gt.__boundDepthTexture!==Zt){if(Zt!==null&&pt.has(Zt)&&(y.width!==Zt.image.width||y.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(y)}}let Ct=y.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(nt=!0);let zt=pt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[I])?O=zt[I][V]:O=zt[I],G=!0):y.samples>0&&dt.useMultisampledRTT(y)===!1?O=pt.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[V]:O=zt,vt.copy(y.viewport),xt.copy(y.scissor),Dt=y.scissorTest}else vt.copy(Ut).multiplyScalar(ht).round(),xt.copy(re).multiplyScalar(ht).round(),Dt=te;if(V!==0&&(O=U),q.bindFramebuffer(E.FRAMEBUFFER,O)&&q.drawBuffers(y,O),q.viewport(vt),q.scissor(xt),q.setScissorTest(Dt),G){let gt=pt.get(y.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+I,gt.__webglTexture,V)}else if(nt){let gt=I;for(let Ct=0;Ct<y.textures.length;Ct++){let zt=pt.get(y.textures[Ct]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ct,zt.__webglTexture,V,gt)}}else if(y!==null&&V!==0){let gt=pt.get(y.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,gt.__webglTexture,V)}B=-1};function uo(y){let I=pt.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=H.textureFormatReadable(y.format),I.__typeReadable=H.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,V,O,G,nt,mt,gt=0){if(!(y&&y.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(Ct=Ct[mt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let zt=q.getBoundFramebuffer(E.READ_FRAMEBUFFER);q.bindFramebuffer(E.READ_FRAMEBUFFER,Ct);try{let Zt=y.textures[gt],fe=Zt.format,$t=Zt.type;y.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+gt);let ve=uo(Zt);if(ve.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-O&&V>=0&&V<=y.height-G&&E.readPixels(I,V,O,G,bt.convert(fe),bt.convert($t),nt)}finally{q.bindFramebuffer(E.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(y,I,V,O,G,nt,mt,gt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(Ct=Ct[mt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(I>=0&&I<=y.width-O&&V>=0&&V<=y.height-G){let zt=q.getBoundFramebuffer(E.READ_FRAMEBUFFER);q.bindFramebuffer(E.READ_FRAMEBUFFER,Ct);let Zt=y.textures[gt],fe=Zt.format,$t=Zt.type;y.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+gt);let ve=uo(Zt);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,$e),E.bufferData(E.PIXEL_PACK_BUFFER,nt.byteLength,E.STREAM_READ),E.readPixels(I,V,O,G,bt.convert(fe),bt.convert($t),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(E.READ_FRAMEBUFFER,zt);let Ge=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Kg(E,Ge,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,$e),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,nt),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer($e),E.deleteSync(Ge),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,V=0){let O=Math.pow(2,-V),G=Math.floor(y.image.width*O),nt=Math.floor(y.image.height*O),mt=I!==null?I.x:0,gt=I!==null?I.y:0;dt.setTexture2D(y,0),q.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,V,0,0,mt,gt,G,nt),q.unbindTexture()},this.copyTextureToTexture=function(y,I,V=null,O=null,G=0,nt=0){let mt,gt,Ct,zt,Zt,fe,$t,ve,$e,Ge=y.isCompressedTexture?y.mipmaps[nt]:y.image;if(V!==null)mt=V.max.x-V.min.x,gt=V.max.y-V.min.y,Ct=V.isBox3?V.max.z-V.min.z:1,zt=V.min.x,Zt=V.min.y,fe=V.isBox3?V.min.z:0;else{let Ee=Math.pow(2,-G);mt=Math.floor(y.width*Ee),gt=Math.floor(y.height*Ee),y.isDataArrayTexture?Ct=Ge.depth:y.isData3DTexture?Ct=Math.floor(Ge.depth*Ee):Ct=1,zt=0,Zt=0,fe=0}O!==null?($t=O.x,ve=O.y,$e=O.z):($t=0,ve=0,$e=0);let Oe=bt.convert(I.format),Mn=bt.convert(I.type),ee;I.isData3DTexture?(dt.setTexture3D(I,0),ee=E.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(dt.setTexture2DArray(I,0),ee=E.TEXTURE_2D_ARRAY):(dt.setTexture2D(I,0),ee=E.TEXTURE_2D),q.activeTexture(E.TEXTURE0),q.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,I.flipY),q.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),q.pixelStorei(E.UNPACK_ALIGNMENT,I.unpackAlignment);let Dn=q.getParameter(E.UNPACK_ROW_LENGTH),Re=q.getParameter(E.UNPACK_IMAGE_HEIGHT),Zs=q.getParameter(E.UNPACK_SKIP_PIXELS),Sn=q.getParameter(E.UNPACK_SKIP_ROWS),Jc=q.getParameter(E.UNPACK_SKIP_IMAGES);q.pixelStorei(E.UNPACK_ROW_LENGTH,Ge.width),q.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ge.height),q.pixelStorei(E.UNPACK_SKIP_PIXELS,zt),q.pixelStorei(E.UNPACK_SKIP_ROWS,Zt),q.pixelStorei(E.UNPACK_SKIP_IMAGES,fe);let bs=y.isDataArrayTexture||y.isData3DTexture,$s=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let Ee=pt.get(y),fn=pt.get(I),Si=pt.get(Ee.__renderTarget),He=pt.get(fn.__renderTarget);q.bindFramebuffer(E.READ_FRAMEBUFFER,Si.__webglFramebuffer),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let sn=0;sn<Ct;sn++)bs&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pt.get(y).__webglTexture,G,fe+sn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pt.get(I).__webglTexture,nt,$e+sn)),E.blitFramebuffer(zt,Zt,zt+mt,Zt+gt,$t,ve,$t+mt,ve+gt,E.DEPTH_BUFFER_BIT,E.NEAREST);q.bindFramebuffer(E.READ_FRAMEBUFFER,null),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||pt.has(y)){let Ee=pt.get(y),fn=pt.get(I);q.bindFramebuffer(E.READ_FRAMEBUFFER,Z),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,J);for(let Si=0;Si<Ct;Si++)bs?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ee.__webglTexture,G,fe+Si):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ee.__webglTexture,G),$s?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,fn.__webglTexture,nt,$e+Si):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,fn.__webglTexture,nt),G!==0?E.blitFramebuffer(zt,Zt,zt+mt,Zt+gt,$t,ve,$t+mt,ve+gt,E.COLOR_BUFFER_BIT,E.NEAREST):$s?E.copyTexSubImage3D(ee,nt,$t,ve,$e+Si,zt,Zt,mt,gt):E.copyTexSubImage2D(ee,nt,$t,ve,zt,Zt,mt,gt);q.bindFramebuffer(E.READ_FRAMEBUFFER,null),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else $s?y.isDataTexture||y.isData3DTexture?E.texSubImage3D(ee,nt,$t,ve,$e,mt,gt,Ct,Oe,Mn,Ge.data):I.isCompressedArrayTexture?E.compressedTexSubImage3D(ee,nt,$t,ve,$e,Ge.width,Ge.height,Ct,Oe,Ge.data):E.texSubImage3D(ee,nt,$t,ve,$e,mt,gt,Ct,Oe,Mn,Ge):y.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,nt,$t,ve,mt,gt,Oe,Mn,Ge.data):y.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,nt,$t,ve,Ge.width,Ge.height,Oe,Ge.data):E.texSubImage2D(E.TEXTURE_2D,nt,$t,ve,mt,gt,Oe,Mn,Ge);q.pixelStorei(E.UNPACK_ROW_LENGTH,Dn),q.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Re),q.pixelStorei(E.UNPACK_SKIP_PIXELS,Zs),q.pixelStorei(E.UNPACK_SKIP_ROWS,Sn),q.pixelStorei(E.UNPACK_SKIP_IMAGES,Jc),nt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&E.generateMipmap(ee),q.unbindTexture()},this.initRenderTarget=function(y){pt.get(y).__webglFramebuffer===void 0&&dt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?dt.setTextureCube(y,0):y.isData3DTexture?dt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?dt.setTexture2DArray(y,0):dt.setTexture2D(y,0),q.unbindTexture()},this.resetState=function(){X=0,z=0,j=null,q.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Gt=(s,t,e=1)=>[s[0]+t[0]*e,s[1]+t[1]*e,s[2]+t[2]*e],le=(s,t)=>Gt(s,t,-1),ei=s=>Math.hypot(...s),Cf=(s,t)=>ei(le(s,t)),ze=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Xe=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],hn=(s,t,e)=>s.map((n,i)=>n+(t[i]-n)*e),ke=(s,t,e)=>s+(t-s)*e,ae=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),em=s=>(s=ae(s),s*s*(3-2*s)),he=s=>{let t=ei(s)||1;return s.map(e=>e/t)},_e=(s,t)=>he(Gt(s,t,-ze(s,t)));var vs=(s,t,e)=>[...s.length===4?s.flat():[s,s,s,s].flat(),t,...e],RT={relax:vs([[.25,.4,.25],[.3,.5,.3],[.36,.58,.35],[.42,.66,.4]],.04,[.5,0,.45,.3,.25]),open:vs([.1,.3,.15],.12,[.95,0,.3,.15,.1]),flat:vs([.02,.06,.02],.16,[1.05,0,.06,.05,.02]),jug:vs([.62,.8,.55],.03,[.35,0,.75,.5,.45]),pinch:vs([[.48,.2,.12],[.6,.32,.12],[.72,.44,.12],[.84,.56,.12]],0,[.44,.43,.82,.69,.02]),sloper:vs([[.2,.2,.16],[.22,.2,.16],[.22,.2,.16],[.2,.2,.16]],.17,[1,0,.28,.1,.1]),crimp:vs([[.42,1.62,-.3],[.36,1.68,-.32],[.38,1.66,-.32],[.52,1.5,-.25]],.015,[-.5,.5,1,.5,.35]),mono:vs([[1.35,1.65,.9],[.5,1.05,.25],[1.4,1.65,.9],[1.45,1.6,.9]],.01,[-.2,.3,1.15,.75,.6]),fist:vs([1.45,1.65,1],.01,[-.1,.2,1.2,.8,.7])};var ge=Math.PI/180,kn=(s,t,e)=>(e=ae((e-s)/(t-s)),e*e*(3-2*e)),Ae=(s,t)=>{let[e,n,i]=s;return[e[0]*t[0]+n[0]*t[1]+i[0]*t[2],e[1]*t[0]+n[1]*t[1]+i[1]*t[2],e[2]*t[0]+n[2]*t[1]+i[2]*t[2]]},Cn=(s,t)=>[ze(s[0],t),ze(s[1],t),ze(s[2],t)],We=(s,t,e)=>{let n=Math.cos(e),i=Math.sin(e),r=ze(t,s)*(1-n),a=Xe(t,s);return[s[0]*n+a[0]*i+t[0]*r,s[1]*n+a[1]*i+t[1]*r,s[2]*n+a[2]*i+t[2]*r]},_s=(s,t,e)=>{let n=ze(s,t),i=Xe(s,t);if(n<-.9999)return e;let r=Xe(i,e),a=ze(i,e)/(1+n);return[e[0]*n+r[0]+i[0]*a,e[1]*n+r[1]+i[1]*a,e[2]*n+r[2]+i[2]*a]},Ws=(s,t,e)=>Math.atan2(ze(Xe(s,t),e),ze(s,t)),nn=(s,t)=>(t=_e(t,s),[Xe(s,t),s,t]),Pw=(s,t)=>t.map(e=>Ae(s,e)),Hx=(s,t)=>{let e=Math.cos(t),n=Math.sin(t),[i,r,a]=s;return[i,Gt(r.map(o=>o*e),a,n),Gt(a.map(o=>o*e),r,-n)]},Wx=(s,t)=>{let e=Math.cos(t),n=Math.sin(t),[i,r,a]=s;return[Gt(i.map(o=>o*e),a,-n),r,Gt(a.map(o=>o*e),i,n)]},Xx=(s,t)=>{let e=Math.cos(t),n=Math.sin(t),[i,r,a]=s;return[Gt(i.map(o=>o*e),r,n),Gt(r.map(o=>o*e),i,-n),a]},Rn={hipFlex:[-18,134],hipOut:[-28,45],hipOutBent:68,hipTurn:[-42,50],knee:[0,142],shinTurn:35,ankle:[-62,35],ankleRoll:[-20,30],spineBend:[-25,50],spineSide:[-30,30],spineTwist:[-40,40],shoulderUp:[-8,34],shoulderFwd:[-22,25],armBack:60,armAcross:45,armTurn:[-80,90],elbow:[0,150],forearm:[-85,85],wristBend:[-75,70],wristSide:[-35,25],neckTurn:[-70,70],neckNod:[-50,60]},un=4*ge,Oi=s=>Rn[s].map((t,e)=>t*ge+(e?-un:un));function Nf(s){let t=(r,a)=>hn(s[r],s[a],.5),e=t("upperleg01.L","upperleg01.R"),n=["spine05","spine04","spine03","spine02","spine01"],i=(r,a)=>ei(le(s[r],s[a]));return{J:s,H0:e,SP:n,step:n.map((r,a)=>le(s[r],a?s[n[a-1]]:e)),top:s.spine01,C0:le(t("upperarm01.L","upperarm01.R"),s.spine01),side:[".L",".R"].map(r=>{let a=l=>s[l+r],o=s["finger2-1"+r];return{s:r,hip:le(a("upperleg01"),e),thigh:i("upperleg01"+r,"lowerleg01"+r),shin:i("lowerleg01"+r,"foot"+r),ankle:a("foot"),cl:le(a("clavicle"),s.spine01),bar:le(a("upperarm01"),a("clavicle")),upper:i("upperarm01"+r,"lowerarm01"+r),fore:i("lowerarm01"+r,"wrist"+r)}})}}var qx=[.12,.38,.62,.85,1],Lw=[.04,.16,.36,.72,1],nm=[.05,0,-.365],im=[0,.03,.04],sm=[.015,.1,-.285],be=15,Uf=(s,t,e,n,i,r,a)=>{let o=le(t,s),l=ei(o)||1e-6,c=o.map(x=>x/l),h=Math.sqrt(e*e+n*n+2*e*n*Math.cos(r)),u=Math.sqrt(e*e+n*n+2*e*n*Math.cos(a)),f=ae(l,u,h),d=(e*e-n*n+f*f)/(2*f),p=Math.sqrt(Math.max(0,e*e-d*d));return{mid:Gt(Gt(s,c,d),i,p),end:Gt(s,c,f),u:c,over:l-h,under:u-l,bend:Math.acos(ae((f*f-e*e-n*n)/(2*e*n),-1,1))}},Yx=Rn.wristBend.map(s=>s*ge*.93),Zx=Rn.wristSide.map(s=>s*ge*.9),$x=Rn.forearm.map(s=>s*ge*.95);function Dw(s,t,e,n){let i=Cn(s,t),r=_e(e,t),a=Xe(r,t).map(p=>p*n),o=_e(s[2],t),l=Math.atan2(-i[2],i[1]),c=Math.asin(ae(i[0]*n,-1,1)),h=Math.atan2(ze(o,a),ze(o,r)),u=ae(l,Yx[0],Yx[1]),f=ae(c,Zx[0],Zx[1]),d=ae(h,$x[0],$x[1]);return u===l&&f===c&&d===h?s:tv(t,r,n,u,f,d)}function tv(s,t,e,n,i,r){let a=_e(t,s),o=Xe(a,s).map(f=>f*e),l=Math.cos(i),c=[e*Math.sin(i),l*Math.cos(n),-l*Math.sin(n)],h=nn(c,[0,0,1]),u=nn(s,Gt(a.map(f=>f*Math.cos(r)),o,Math.sin(r)));return[0,1,2].map(f=>[0,1,2].map(d=>u[0][d]*h[0][f]+u[1][d]*h[1][f]+u[2][d]*h[2][f]))}var ev=(s,t)=>t*Math.tanh(s/t);function nv(s,t){let e=[t[0],t[1],t[2]],n=Xx(Hx(Wx([[1,0,0],[0,1,0],[0,0,1]],t[3]),-t[4]),t[5]),i=[],r=e,a=n;for(let o=0;o<5;o++)r=Gt(r,Ae(a,s.step[o])),a=Hx(Xx(Wx(n,t[8]*Lw[o]),t[7]*qx[o]),-t[6]*qx[o]),i.push({p:r,R:a});return{H:e,P:n,sp:i,R:a,p:r,C:Gt(r,Ae(a,s.C0))}}function rm(s,t,e,n,i){let r=s.side[n],a=n?1:-1,o=Gt(t.p,Ae(t.R,r.cl)),l=Cn(t.R,le(i.p,o)),c=ei(l),h=l.map(P=>P/c),u=(kn(-.35,.95,h[1])*(24+8*(i.hang??.5))-4)*ge,f=ae((-h[2]-.25)*16+kn(.95,1.2,c)*10-4,-18,21)*ge,d=We(We(r.bar,[0,0,1],a*u),[0,1,0],a*f),p=Gt(o,Ae(t.R,d)),x=he([a*.3,.6,-.74]),m=_e([a*.6,-.7,.3],x),g=i.a||he(le(i.p,p)),v,S=i.R,M,A,b=i.l||null;for(let P=0;P<4;P++){let R=i.R[1],D=Math.acos(ae(ze(R,g),-1,1)),Y=D>1e-4?ev(D*(i.give??0),.95)/D:0,U=he(Gt(R.map(J=>J*Math.sin((1-Y)*D)),g,Math.sin(Y*D)));S=D>1e-4?[_s(R,U,i.R[0]),U,_s(R,U,i.R[2])]:i.R,b&&(S=Dw(S,g,b,a));let Z=le(i.p,Ae(S,i.part));A=Cn(t.R,he(le(Z,p))),M=Ae(t.R,We(_e(_s(x,A,m),A),A,a*e[13+n])),v=Uf(p,Z,r.upper,r.fore,M,4*ge,146*ge),g=he(le(v.end,v.mid)),b=he(Xe(M,v.u)).map(J=>J*a)}let _=Gt(v.end,Ae(S,i.part)),w=he(le(v.mid,p));return{sh:p,cl:o,lift:u,fwd:f,el:v.mid,wr:v.end,R:S,held:_,bend:v.bend,gap:Math.max(0,v.over),under:Math.max(0,v.under),t1:w,t2:g,e:M,lat:b}}function Fc(s,t,e,n,i){let r=s.side[n],a=n?1:-1,o=Gt(t.H,Ae(t.P,r.hip)),l=e[9+n*2],c=e[10+n*2],h=Math.cos(c),u=[a*Math.sin(l)*h,Math.sin(c),-Math.cos(l)*h],f=he([-u[2],0,u[0]]),d=Xe(u.map(_=>-_),f),p=i.hook?[a*(i.hook==="heel"?im:sm)[0],(i.hook==="heel"?im:sm)[1]-r.ankle[1],(i.hook==="heel"?im:sm)[2]-r.ankle[2]]:le([r.ankle[0]-a*nm[0]*(i.edge??1)+a*.03,nm[1],nm[2]],r.ankle),x=_=>{let w=Math.cos(_),P=Math.sin(_),R=Gt(f.map(Y=>Y*w),d,P),D=Gt(d.map(Y=>Y*w),f,-P);return[R,D,u.map(Y=>-Y)]},m=x(0),g=le(i.p,Ae(m,p)),v=he(le(g,o)),S=Math.atan(-ze(f,v)/Math.min(-.15,ze(d,v))),M=ev(S,i.tilt||.5);m=x(M),g=le(i.p,Ae(m,p)),v=he(le(g,o));let A=he(Xe(_e(m[0],v),v)),b=Uf(o,g,r.thigh,r.shin,A,4*ge,138*ge);return{hj:o,kn:b.mid,an:b.end,F:m,held:Gt(b.end,Ae(m,p)),bend:b.bend,gap:Math.max(0,b.over),under:Math.max(0,b.under),e:A,u:b.u,t1:he(le(b.mid,o)),t2:he(le(b.end,b.mid)),f:u,toe:p}}var Nw=s=>{let[t,e,n]=s,i=[t[0],e[0],n[0],t[1],e[1],n[1],t[2],e[2],n[2]],r=i[0]+i[4]+i[8];if(r>0){let o=Math.sqrt(r+1)*2;return[(i[7]-i[5])/o,(i[2]-i[6])/o,(i[3]-i[1])/o,o/4]}if(i[0]>i[4]&&i[0]>i[8]){let o=Math.sqrt(1+i[0]-i[4]-i[8])*2;return[o/4,(i[1]+i[3])/o,(i[2]+i[6])/o,(i[7]-i[5])/o]}if(i[4]>i[8]){let o=Math.sqrt(1+i[4]-i[0]-i[8])*2;return[(i[1]+i[3])/o,o/4,(i[5]+i[7])/o,(i[2]-i[6])/o]}let a=Math.sqrt(1+i[8]-i[0]-i[4])*2;return[(i[2]+i[6])/a,(i[5]+i[7])/a,a/4,(i[3]-i[1])/a]},Uw=([s,t,e,n])=>[[1-2*(t*t+e*e),2*(s*t+e*n),2*(s*e-t*n)],[2*(s*t-e*n),1-2*(s*s+e*e),2*(t*e+s*n)],[2*(s*e+t*n),2*(t*e-s*n),1-2*(s*s+t*t)]],Fw=(s,t,e)=>{let n=s.reduce((o,l,c)=>o+l*t[c],0),i=n<0?-1:1;if(n*=i,n>.9995){let o=s.map((c,h)=>c+(t[h]*i-c)*e),l=Math.hypot(...o);return o.map(c=>c/l)}let r=Math.acos(n),a=Math.sin(r);return s.map((o,l)=>(o*Math.sin((1-e)*r)+t[l]*i*Math.sin(e*r))/a)},Ow=(s,t)=>t.map(e=>Cn(s,e)),Cr=(s,[t,e])=>ae(s,t,e),iv=(s,t,e)=>Gt(s.map(n=>n*Math.cos(e)),t,-Math.sin(e)),Jx=(s,t,e)=>Gt(t.map(n=>n*Math.cos(e)),s,Math.sin(e)),sv=(s,t)=>ae(t,Rn.hipOut[0]*ge+un,Df(s)-un),oo=(s,t,e,n)=>{let[i,r,a]=lv(s.P,t,e),o=Cr(i,qe.f),l=Nw(Ow(nn(t.t2,t.e),t.F));return n?{f:i,o:r,r:a,b:t.bend,c:l}:{f:o,o:sv(o,r),r:Cr(a,qe.r),b:t.bend,c:l}},zc=(s,t,e,n)=>{let[i,r,a,o]=cm(s.R,t,e),[l,c,h]=cv(t,e);return n?{d:Cn(s.R,t.t1),r:o,b:t.bend,w:l,s:c,p:h,lift:t.lift,fwd:t.fwd}:{d:Cn(s.R,t.t1),r:Cr(o,qe.t),b:t.bend,w:Cr(l,qe.w),s:Cr(c,qe.s),p:Cr(h,qe.p),lift:t.lift,fwd:t.fwd}},If=(s,t,e)=>{let n=Math.acos(ae(ze(s,t),-1,1));return n<.02?he(hn(s,t,e)):he(Gt(s.map(i=>i*Math.sin((1-e)*n)),t,Math.sin(e*n)))},rv=(s,t,e)=>s[2]<t?[s[0],s[1],ke(t,s[2],e)]:s,av=s=>Math.max(kn(.5,1,s),1-kn(0,.45,s)),Oc=s=>(Rn.shinTurn*kn(0,60*ge,s)+4)*ge,am=(s,t,e,n)=>{let i=_e(s,e),r=_e(n[2].map(a=>-a),e);return Math.abs(ze(n[2],e))>.97?0:Ws(i,r,e)};function om(s,t,e,n,i,r,a,o,l){let c=s.side[e],h=e?1:-1,u=Gt(t.H,Ae(t.P,c.hip)),f=ke(n.f,i.f,r)+a*.35,d=ke(n.o,i.o,r),p=ke(d,sv(f,d),kn(0,.3,r)),x=ke(n.r,i.r,r),m=Math.cos(f),g=Math.sin(f),v=Math.sin(p),S=Math.cos(p),M=Math.sin(x),A=Math.cos(x),b=ae(ke(n.b,i.b,r)+a,5*ge,136*ge),_=Ae(t.P,[h*v,-S*m,-S*g]),w=Ae(t.P,[h*S*M,v*m*M+g*A,v*g*M-m*A]),P=Gt(u,_,c.thigh),R=iv(_,w,b),D=Gt(P,R,c.shin),Y=Uw(Fw(n.c,i.c,r)),U=rv(D,l(D[0],D[1])+.12,av(r));if(U!==D){let J=Uf(u,U,c.thigh,c.shin,_e(w,he(le(U,u))),4*ge,138*ge);P=J.mid,D=J.end,b=J.bend,_=he(le(P,u)),R=he(le(D,P)),w=_e(w,_)}let Z=Pw(nn(R,Jx(_,w,b)),Y);{let[J]=Lf({t2:R,F:Z,f:Z[2].map(z=>-z)},h),X=Cr(J,qe.a);if(X!==J){let z=Z.map(B=>We(B,Z[0],X-J)),[j]=Lf({t2:R,F:z,f:z[2].map(B=>-B)},h);Z=Math.abs(j-X)<.02?z:Z.map(B=>We(B,Z[0],J-X))}}{let J=am(Jx(_,w,b),_,R,Z),X=ae(J,-Oc(b),Oc(b));X!==J&&r>0&&(Z=Z.map(z=>We(z,R,(X-J)*kn(0,.3,r))))}return{hj:u,kn:P,an:D,F:Z,held:Gt(D,Ae(Z,o||[0,-.1,-.2])),bend:b,gap:0,under:0,e:_e(w,he(le(D,u))),t1:_,t2:R,f:Z[2].map(J=>-J),toe:o}}var ov=(s,t)=>{for(let e=0;e<2;e++){let n=hm(Math.acos(ae(-s[1],-1,1)))-.07,i=-Math.sin(Rn.armAcross*ge-un);if(s[2]>n){let r=Math.sqrt((1-n*n)/Math.max(1e-6,s[0]*s[0]+s[1]*s[1]));s=[s[0]*r,s[1]*r,n]}if(s[0]*t<i){let r=Math.sqrt((1-i*i)/Math.max(1e-6,s[1]*s[1]+s[2]*s[2]));s=[i*t,s[1]*r,s[2]*r]}}return s},Bw=(s,t,e,n)=>{let i=kn(.25,-.8,ze(s,t));if(!i)return If(s,t,e);let r=he(Gt(Gt(s,t),[n*.8,-.1,-.55],1.6*i));return If(If(s,r,e),If(r,t,e),e)},Kx=(s,t)=>{let e=he([t*.3,.6,-.74]);return _e(_s(e,s,_e([t*.6,-.7,.3],e)),s)};function lm(s,t,e,n,i,r,a,o,l,c){let h=s.side[e],u=e?1:-1,f=Gt(t.p,Ae(t.R,h.cl)),d=(j,B)=>ke(j,B,r),p=Gt(f,Ae(t.R,We(We(h.bar,[0,0,1],u*d(n.lift,i.lift)),[0,1,0],u*d(n.fwd,i.fwd)))),x=Bw(n.d,i.d,r,u),m=he(hn(x,ov(x,u),kn(0,.3,r))),g=ae(d(n.b,i.b)+a,5*ge,144*ge),v=We(_e(_s([u*.5,0,-.866],m,[-u*.853,.174,-.492]),m),m,u*d(n.r,i.r)).map(j=>-j),S=Gt(m.map(j=>j*h.upper),iv(m,v,g),h.fore),M=he(S),A=Ws(Kx(M,u),_e(v,M),M),b=Gt(p,Ae(t.R,S)),_=rv(b,l(b[0],b[1])+.1,av(r)),w=Cn(t.R,he(le(_,p))),P=Kx(w,u),R=j=>{let B=Uf(p,_,h.upper,h.fore,Ae(t.R,We(P,w,A+j)),4*ge,146*ge),lt=he(le(B.mid,p));return{Q:B,t1:lt,e:_e(Ae(t.R,We(P,w,A+j)),lt)}},D=j=>{let B=R(j),[lt,vt,xt,Dt]=cm(t.R,B,u);return(vi(Dt,qe.t)**2+Math.max(0,Math.sin(vt)-hm(lt)+.02)**2+Math.max(0,xt-Rn.armAcross*ge+un)**2)*60+j*j*.5+(j-c.a)**2*3};if(r>=1)c.a=0;else{let j=c.a;for(let B=0;B<3;B++){let vt=D(j-.02),xt=D(j),Dt=D(j+.02),st=(Dt-vt)/(2*.02),_t=Math.max(2,(vt-2*xt+Dt)/(.02*.02));j-=ae(st/_t,-.1,.1)}c.a=j*(1-kn(.85,1,r))}let{Q:Y,t1:U,e:Z}=R(c.a),J=he(le(Y.end,Y.mid)),X=he(Xe(Z,U)).map(j=>j*u),z=tv(J,X,u,d(n.w,i.w),d(n.s,i.s),d(n.p,i.p));return{sh:p,cl:f,lift:d(n.lift,i.lift),fwd:d(n.fwd,i.fwd),el:Y.mid,wr:Y.end,R:z,held:Gt(Y.end,Ae(z,o||[0,.1,0])),bend:Y.bend,gap:0,under:0,t1:U,t2:J,e:_e(Z,he(le(Y.end,p))),lat:X}}function lv(s,t,e){let n=Cn(s,t.t1),i=Math.asin(ae(e*n[0],-1,1)),r=Math.atan2(-n[2],-n[1]),a=Math.cos(r),o=Math.sin(r),l=Cn(s,_e(t.e,t.t1));return[r,i,Math.atan2(l[0]*e*Math.cos(i)+Math.sin(i)*(l[1]*a+l[2]*o),l[1]*o-l[2]*a)]}function Lf(s,t){let e=s.t2.map(i=>-i),n=ze(e,s.F[0])*t;return[Math.asin(ae(ze(s.f,e)/Math.sqrt(Math.max(1e-6,1-n*n)),-1,1)),-Math.asin(ae(n,-1,1))]}function cm(s,t,e){let n=Cn(s,t.t1),i=[e*.5,0,-.866],r=Math.acos(ae(-n[1],-1,1)),a=[-e*.853,.174,-.492],o=_e(_s(i,n,a),n),l=Cn(s,_e(t.e,t.t1)).map(c=>-c);return[r,Math.asin(ae(n[2],-1,1)),Math.asin(ae(-e*n[0],-1,1)),Ws(o,l,n)*e]}function cv(s,t){let e=Cn(s.R,s.t2),n=_e(s.R[2],s.t2),i=Xe(s.lat,s.t2).map(a=>a*t),r=_e(s.lat,s.t2);return[Math.atan2(-e[2],e[1]),Math.asin(ae(e[0]*t,-1,1)),Math.atan2(ze(n,i),ze(n,r))]}var Df=s=>(Rn.hipOut[1]+(Rn.hipOutBent-Rn.hipOut[1])*kn(10*ge,75*ge,s))*ge,hm=s=>Math.sin(ke(Rn.armBack,18,kn(40*ge,120*ge,s))*ge);var Qi={hips:.142,belly:.139,chest:.216,head:.081,thigh:.1,shin:.0465,foot:.0145,upper:.028,fore:.016,hand:.006};function um(s,t){let e=[0,0,0],n=(r,a)=>{e[0]+=r[0]*a,e[1]+=r[1]*a,e[2]+=r[2]*a},i=t.T;n(Gt(i.H,i.P[1],.06),Qi.hips),n(i.sp[2].p,Qi.belly),n(Gt(i.p,i.R[1],-.06),Qi.chest),n(Gt(i.p,i.R[1],.5),Qi.head);for(let r of t.leg)n(hn(r.hj,r.kn,.433),Qi.thigh),n(hn(r.kn,r.an,.433),Qi.shin),n(hn(r.an,r.held,.5),Qi.foot);for(let r of t.arm)n(hn(r.sh,r.el,.436),Qi.upper),n(hn(r.el,r.wr,.43),Qi.fore),n(r.held,Qi.hand);return e}function zw(s,t){let e=Array.from({length:6},()=>new Float64Array(7));e[1][6]=1;let n=t.map(({p:r,w:a})=>{let o=le(r,s),l=[[1,0,0],[0,1,0],[0,0,1],[0,-o[2],o[1]],[o[2],0,-o[0]],[-o[1],o[0],0]];for(let c=0;c<6;c++)for(let h=0;h<6;h++)e[c][h]+=(l[c][0]*l[h][0]+l[c][1]*l[h][1]+l[c][2]*l[h][2])*a;return l});for(let r=0;r<6;r++)e[r][r]+=1e-5;for(let r=0;r<6;r++){let a=e[r][r];for(let o=r;o<7;o++)e[r][o]/=a;for(let o=0;o<6;o++)if(o!==r){let l=e[o][r];if(l)for(let c=r;c<7;c++)e[o][c]-=l*e[r][c]}}return t.map(({w:r},a)=>[0,1,2].map(o=>{let l=0;for(let c=0;c<6;c++)l+=n[a][c][o]*e[c][6];return l*r}))}var kw=Array.from({length:be},(s,t)=>t<6?[1,1,1,1]:t<9?[0,0,1,1]:t<11?[1,0,0,0]:t<13?[0,1,0,0]:t<14?[0,0,1,0]:[0,0,0,1]);function jx(s,t,e){let n=nv(s,t),i=a=>e.foot[a].skip||Fc(s,n,t,a,e.foot[a]),r=a=>e.hand[a].skip||rm(s,n,t,a,e.hand[a]);return{T:n,leg:[i(0),i(1)],arm:[r(0),r(1)]}}var qe={f:Oi("hipFlex"),r:Oi("hipTurn"),a:Oi("ankle"),v:Oi("ankleRoll"),t:Oi("armTurn"),w:Oi("wristBend"),s:Oi("wristSide"),p:Oi("forearm")},Gw=[Oi("spineBend"),Oi("spineSide"),Oi("spineTwist")],vi=(s,[t,e])=>s<t?s-t:s>e?s-e:0,ro=14,Bc=12;function hv(s,t,e,n,i,r,a,o){{let g=am(s.e,s.t1,s.t2,s.F),v=Oc(s.bend);a[o+13]=Math.max(0,Math.abs(g)-v)*12}let l=e?1:-1,c=t.w??1,[h,u,f]=lv(i,s,l),[d,p]=Lf(s,l),x=g=>n(g[0],g[1]);a[o]=s.gap*60*c,a[o+1]=s.under*40,a[o+2]=vi(h,qe.f)*14,a[o+3]=(u>Df(h)-un?u-Df(h)+un:u<Rn.hipOut[0]*ge+un?u-Rn.hipOut[0]*ge-un:0)*14,a[o+4]=vi(f,qe.r)*14,a[o+5]=vi(d,qe.a)*14,a[o+6]=vi(p,qe.v)*14;let m=(g,v,S,M)=>{let A=g[0]+(v[0]-g[0])*S,b=g[1]+(v[1]-g[1])*S;return Math.max(0,n(A,b)+M-g[2]-(v[2]-g[2])*S)};a[o+7]=(Math.max(0,x(s.kn)+.115-s.kn[2])+m(s.hj,s.kn,.6,.115)+m(s.kn,s.an,.5,.075))*26,a[o+8]=Math.max(0,x(s.an)+.07-s.an[2])*20,a[o+9]=t.hook==="heel"?Math.max(0,n(s.an[0],s.an[1])+.05-(s.an[2]-.06*s.F[1][2]-.33*s.F[2][2]))*20:Math.max(0,.13-s.kn[1])*20,a[o+10]=r&&r.knee?(s.bend-r.knee[e])*r.kneeW:0,a[o+11]=u*.1+Math.max(0,u-.55)*(r?1.1:.2),a[o+12]=r?Math.max(0,Math.abs(f)-.45)*.9+Math.max(0,d-.3)*.9:0}function uv(s,t,e,n,i,r,a,o){let l=e?1:-1,c=t.w??1,[h,u,f,d]=cm(i.R,s,l),[p,x,m]=cv(s,l);a[o]=s.gap*60*c,a[o+1]=s.under*40,a[o+2]=Math.max(0,Math.sin(u)-hm(h)+.06)*14,a[o+3]=Math.max(0,f-(Rn.armAcross*ge-un))*14,a[o+4]=vi(d,qe.t)*10,a[o+5]=vi(p,qe.w)*10,a[o+6]=vi(x,qe.s)*10,a[o+7]=vi(m,qe.p)*10,a[o+8]=Math.max(0,n(s.el[0],s.el[1])+.1-s.el[2])*26,a[o+9]=r&&r.elbow?(s.bend-r.elbow[e])*r.elbowW[e]:0,a[o+10]=x*.3,a[o+11]=(s.fwd>.3?s.fwd-.3:0)*3}var fv=40,ao=be+2*ro+2*Bc+fv;function dv(s,t,e,n,i,r,a,o){let l=t.T,c=r.style,h=p=>i(p[0],p[1]),u=o;for(let p=0;p<3;p++)a[u++]=vi(e[6+p],Gw[p])*14;a[u++]=Math.max(0,h(l.H)+.245-l.H[2])*26,a[u++]=Math.max(0,h(l.sp[2].p)+.235-l.sp[2].p[2])*26;let f=Gt(Gt(l.p,l.R[1],-.08),l.R[2],-.17),d=Gt(Gt(l.p,l.R[1],.58),l.R[2],-.13);a[u++]=Math.max(0,h(f)+.07-f[2])*26;for(let p of[-1,1]){let x=Gt(Gt(l.p,l.R[0],p*.21),l.R[1],-.1);a[u++]=Math.max(0,h(x)+.13-x[2])*26}if(a[u++]=Math.max(0,h(d)+.06-d[2])*26,a[u++]=Math.max(0,.5-l.H[1])*20,a[u++]=vi(e[4],[-.35,.75])*6,a[u++]=vi(e[5],[-.45,.45])*6,c){let p=um(s,t);if(t.mid=p,c.mid&&(a[u++]=(p[0]-c.mid[0])*c.midW[0],a[u++]=(p[1]-c.mid[1])*c.midW[1]),c.off&&(a[u++]=(l.H[2]-c.wall(l.H[0],l.H[1])-c.off)*c.offW),c.load){let x=[];[...t.leg,...t.arm].forEach((v,S)=>{let M=S<2?n.foot[S]:n.hand[S-2];M.w>.5&&M.load!==0&&x.push({p:v.held,w:M.load??(S<2?1:.45),h:M,foot:S<2})});let m=zw(p,x),g=[0,1,0];m.forEach(v=>{g=le(g,v)}),a[u++]=ei(g)*4*c.load,x.forEach((v,S)=>{let M=m[S],A=v.foot;a[u++]=(A?.25:1.1)*ei(M)*c.load,a[u++]=Math.max(0,.02-M[1])*5*c.load,a[u++]=Math.max(0,A?M[2]*-1:M[2]-0)*1.5*c.load*(A?1:0)+(A?0:Math.max(0,-M[2]-(v.h.out??.3))*5*c.load)})}c.shoulders&&(a[u++]=(e[5]+e[7])*c.shoulders)}for(;u<o+fv;)a[u++]=0}var Vw=(s,t)=>s<t[0]-un?t[0]-un:s>t[1]+un?t[1]+un:s;function Ff(s,t,e,n,i,r,a){let o=n?1:-1,l=0,c=(d,p)=>{let x=Vw(d,p);return Math.abs(x-d)>.002&&(l=1),x};if(i){let d=oo(t,e,o,1),[p,x]=Lf(e,o),m=am(e.e,e.t1,e.t2,e.F);return d.f=c(d.f,qe.f),d.o=c(d.o,[Rn.hipOut[0]*ge+un,Df(d.f)-un]),d.r=c(d.r,qe.r),c(p,qe.a),c(x,qe.v),c(m,[-Oc(e.bend),Oc(e.bend)]),l?om(s,t,n,d,d,1,0,e.toe,a):e}let h=zc(t,e,o,1),u=ov(h.d,o),f=ei(le(u,h.d));return h.r=c(h.r,qe.t),h.w=c(h.w,qe.w),h.s=c(h.s,qe.s),h.p=c(h.p,qe.p),f>un&&(l=1,h.d=he(hn(u,h.d,un/f))),l?lm(s,t,n,h,h,1,0,r.part,a,{a:0}):e}var Pf=new Float64Array(16);function Of(s,t,e,n,i){let r=0;n?hv(s.leg[e],t,e,i,s.T.P,null,Pf,0):uv(s.arm[e],t,e,i,s.T,null,Pf,0);for(let a=0;a<10;a++)r+=Pf[a]*Pf[a];return r}var Hw=()=>({r:new Float64Array(ao),r2:new Float64Array(ao),J:new Float64Array(ao*be),A:Array.from({length:be},()=>new Float64Array(be+1))}),Ww=Hw();function pv(s,t,e,n,i,r,a){let o=t.T;for(let l=0;l<4;l++){if(!a[l])continue;let c=l&1,h=l<2?e.foot[c]:e.hand[c],u=be+(l<2?c*ro:2*ro+c*Bc),f=l<2?ro:Bc,d=h.ramp??1;if(h.skip||!d){r.fill(0,u,u+f);continue}if(l<2?hv(t.leg[c],h,c,n,o.P,i.style,r,u):uv(t.arm[c],h,c,n,o,i.style,r,u),d<1)for(let p=u;p<u+f;p++)r[p]*=d}}function Qx(s,t,e,n,i,r,a){for(let l=0;l<be;l++)a[l]=(e[l]-r.q[l])*r.w[l];pv(s,t,n,i,r,a,[1,1,1,1]),dv(s,t,e,n,i,r,a,be+2*ro+2*Bc);let o=0;for(let l=0;l<ao;l++)o+=a[l]*a[l];return o}var Xw=[.12,.12,.12,.25,.2,.2,.2,.2,.25,.4,.3,.4,.3,.5,.5];function Ir(s,t,e,n,i,r=2,a=.001){let{r:o,r2:l,J:c,A:h}=Ww;t=Float64Array.from(t);let u=jx(s,t,e),f=Qx(s,u,t,e,n,i,o);for(let d=0;d<r;d++){for(let x=0;x<be;x++){let g=t[x],v=kw[x],S=e.foot,M=e.hand;t[x]+=1e-4;let A=x<9?nv(s,t):u.T,b={T:A,leg:[v[0]&&!S[0].skip?Fc(s,A,t,0,S[0]):u.leg[0],v[1]&&!S[1].skip?Fc(s,A,t,1,S[1]):u.leg[1]],arm:[v[2]&&!M[0].skip?rm(s,A,t,0,M[0]):u.arm[0],v[3]&&!M[1].skip?rm(s,A,t,1,M[1]):u.arm[1]]};l.set(o),l[x]=(t[x]-i.q[x])*i.w[x],pv(s,b,e,n,i,l,v),(x<9||i.style)&&dv(s,b,t,e,n,i,l,be+2*ro+2*Bc),t[x]=g;for(let _=0;_<ao;_++)c[_*be+x]=(l[_]-o[_])/1e-4}for(let x=0;x<be;x++)for(let m=x;m<=be;m++){let g=0;for(let v=0;v<ao;v++){let S=c[v*be+x];S&&(g+=S*(m<be?c[v*be+m]:-o[v]))}h[x][m]=g,m<be&&(h[m][x]=g)}let p=!1;for(let x=0;x<4&&!p;x++){let m=h.map(b=>Float64Array.from(b));for(let b=0;b<be;b++)m[b][b]=m[b][b]*(1+a)+1e-4+a;for(let b=0;b<be;b++){let _=m[b][b];for(let w=b+1;w<be;w++){let P=m[w][b]/_;if(P)for(let R=b;R<=be;R++)m[w][R]-=P*m[b][R]}}let g=new Float64Array(be);for(let b=be-1;b>=0;b--){let _=m[b][be];for(let w=b+1;w<be;w++)_-=m[b][w]*g[w];g[b]=_/m[b][b]}let v=1;for(let b=0;b<be;b++)v=Math.max(v,Math.abs(g[b])/Xw[b]);let S=t.map((b,_)=>b+g[_]/v),M=jx(s,S,e),A=Qx(s,M,S,e,n,i,l);if(A<f){if(t=S,u=M,p=f-A>1e-7,f=A,o.set(l),a=Math.max(1e-5,a*.3),!p)return{q:t,B:u,cost:f}}else a=a*8+1e-4}if(!p)break}return{q:t,B:u,cost:f}}function gv(s,t=".R"){let e=s["wrist"+t],n=h=>le(h,e),i=he(n(s["finger3-1"+t])),r=_e(Xe(le(s["finger2-1.R"],s["finger5-1.R"]),he(le(s["finger3-1.R"],s["wrist.R"]))),he(le(s["finger3-1.R"],s["wrist.R"]))),a=ze(r,le(s["finger3-3.R"],s["finger3-1.R"]))>0?r.map(h=>-h):r,o=_e(t===".R"?a:[-a[0],a[1],a[2]],i),l=Xe(i,o).map(h=>t===".R"?h:-h),c=[l,i,o];return{R:[Xe(i,o),i,o],F:[1,2,3,4,5].map(h=>{let u=[1,2,3].map(d=>s[`finger${h}-${d}${t}`]).concat([s[`finger${h}-3${t}^`]]),f=n(u[0]);return{at:c.map(d=>ze(d,f)),l:[0,1,2].map(d=>ei(le(u[d+1],u[d])))}})}}var mv=[[.02,.018,.015],[.0185,.017,.0135],[.0185,.017,.0135],[.0175,.016,.013],[.016,.0145,.012]];function xv(s,t){let e=[];for(let u=0;u<4;u++){let f=(u-1.5)*-t[12],d=Math.cos(f),p=Math.sin(f),x=s.F[u+1].at,m=0;for(let g=0;g<3;g++){m+=t[u*3+g];let v=Math.cos(m),S=Math.sin(m),M=[-p*v,d*v,-S],A=s.F[u+1].l[g];e.push({a:x,t:M,z:[-p*S,d*S,v],l:A,r:mv[u+1][g],f:u+1,n:g}),x=Gt(x,M,A)}}let[n,i,r,a,o]=t.slice(13),l=u=>We(We(u,[0,1,0],i),[0,0,1],n),c=s.F[0].at,h=r;for(let u=0;u<3;u++){h+=[0,a,o][u];let f=l([0,Math.cos(h),-Math.sin(h)]);e.push({a:c,t:f,z:l([0,Math.sin(h),Math.cos(h)]),l:s.F[0].l[u],r:mv[0][u],f:0,n:u}),c=Gt(c,f,s.F[0].l[u])}return e}var Bf=(s,t,e)=>[...s.length===4?s.flat():[s,s,s,s].flat(),t,...e],_i={relax:Bf([[.25,.4,.25],[.3,.5,.3],[.36,.58,.35],[.42,.66,.4]],.04,[.5,0,.45,.3,.25]),open:Bf([.1,.3,.15],.1,[.8,0,.3,.15,.1]),flat:Bf([.02,.08,.04],.12,[.9,0,.1,.05,.02]),fist:Bf([1.4,1.65,.95],.01,[.1,.3,.9,.7,.6]),jug:[.64,.58,.72,.79,.59,.68,.72,.42,.48,1.3,.76,.33,-.31,.67,.47,.58,.64,.44],pinch:[.52,.48,.23,.97,.3,-.04,1.17,.06,-.3,1.17,.15,-.2,-.53,-.12,.56,.86,.6,-.06],sloper:[.17,.04,.15,.27,0,.15,.28,0,.11,.22,0,.05,.22,.77,-.02,.2,-.03,0],crimp:[1.17,1.56,-.03,1.07,1.77,.03,1.05,1.76,.03,1.13,1.48,-.05,.02,-.14,.47,.63,.33,.35],mono:[1.47,1.64,.8,.48,.86,.14,1.35,1.6,.8,1.4,1.6,.8,.23,-.03,.5,.98,.76,.6],underjug:[.64,1.29,-.23,.18,.99,-.39,.71,1.39,-.38,.58,1.26,-.38,-.01,-.22,-.06,.3,.18,.55],undercrimp:[.74,.79,.55,.91,.91,.48,.85,.8,.52,.63,.52,.38,.11,.5,0,.4,.3,.3],chip:[.57,1.3,-.4,.64,1.34,-.4,.62,1.27,-.4,.57,1.24,-.26,-.48,.22,.39,.72,.52,.4]},qw=[null,{g:"jug",y:[.053,.797,-.602],z:[-.188,.6,.778],at:[0,.057,.282],part:[-.004,.195,-.056]},{g:"pinch",y:[.611,.785,.102],z:[.01,-.137,.991],at:[.017,-.026,.267],part:[-.033,.188,-.109]},{g:"sloper",y:[-.145,.88,-.451],z:[.043,.461,.886],at:[0,.138,.232],part:[.016,.161,-.031]},{g:"crimp",y:[.059,.731,-.68],z:[.041,.679,.733],at:[0,.23,.047],part:[-.019,.221,.016]},{g:"mono",y:[-.31,.893,-.326],z:[.229,.402,.886],at:[0,-.045,.172],part:[.023,.126,-.113]},{g:"chip",y:[-.091,.946,-.31],z:[-.006,.311,.95],at:[0,.07,.07],part:[.006,.2,-.099]},{g:"underjug",y:[-.118,-.053,-.992],z:[.291,.953,-.085],at:[0,.057,.282],part:[.044,.214,-.048]},{g:"undercrimp",y:[-.041,-.532,-.846],z:[.202,.825,-.528],at:[0,.23,.047],part:[-.002,.108,.013]}],fm=(s,t)=>{let e=Math.cos(s.a),n=Math.sin(s.a),i=t[0]*e-t[1]*n,r=t[0]*n+t[1]*e,a=Math.cos(s.b),o=Math.sin(s.b);return[i,r*a-t[2]*o,r*o+t[2]*a]};function vv(s,t,e=0){let n=qw[s.t],i=l=>[l[0]*t,l[1],l[2]],r=he(fm(s,i(n.y))),a=_e(fm(s,i(n.z)),r),o=i(n.at);return{p:Gt(s.p,fm(s,[o[0]*1.02+e,o[1]*1.02,o[2]])),R:[Xe(r,a),r,a],part:i(n.part),g:_i[n.g]}}var pm=s=>{s=Math.floor(s)%2147483646+1;let t=()=>(s=s*16807%2147483647)/2147483647;return t(),t(),t},Yw=3.05,Zw=3.05,$w=1.32,Bi=[0,[.38,.27,.31],[.11,.38,.33],[.4,.285,.27],[.4,.13,.23],[.29,.28,.23]],yi=[0,[.054,.27],0,[.235,.13],[.069,.16],[.225,.12]],kf={static:"Static reach",flag:"Side flag",inside:"Inside flag",outside:"Outside flag",backstep:"Backstep",drop:"Drop knee",high:"High step and rock-over",heel:"Heel hook",toe:"Toe hook",swap:"Foot swap",smear:"Smear",lock:"Lock-off",cross:"Cross-through",match:"Match",bump:"Bump",side:"Sidepull",gaston:"Gaston",under:"Undercling",dead:"Deadpoint",lunge:"One-handed lunge",dyno:"Dyno",cut:"Feet cut loose",campus:"Campus move",slap:"Miss: slaps and slides off",barn:"Miss: swings open like a door",pop:"Miss: a foot slips",short:"Miss: jumps and falls short"},dm=["dyno","heel","toe"],mm=["slap","barn","pop","short"],Jw=(s,t,e,n=0)=>Math.hypot((s-e[0])/(.38+n),(t-e[1])/(.27+n))<1;function Gf(s,t){let e=pm(t*7919+13),n=[],i=[],r=[],a=[],o="norm",l=-(.3+e()*.2),c=Yw+(e()-.5)*.1,h=0;n.push([l,c,Math.round((e()-.5)*24),""]);for(let d=1;d<s;d++){let p="norm";if(d>1){if(!a.length){a=["long","wide","cross","near","norm"];for(let w=4;w>0;w--){let P=Math.floor(e()*(w+1));[a[w],a[P]]=[a[P],a[w]]}}let _=a.findIndex(w=>w!==o&&!(w==="cross"&&l*(h?1:-1)>.5)&&!(d<3&&w==="wide"));p=a.splice(Math.max(0,_),1)[0]}let x=1-h,m=x?1:-1,g=e(),v=e(),S=e(),M,A,b="";p==="long"?(M=l*.35+m*(.14+g*.16),A=.82+v*.08):p==="wide"?(M=m*(.68+g*.12),A=.28+v*.12,b=S<.45?"side":""):p==="cross"?(M=l-m*(.28+g*.1),A=.42+v*.1):p==="near"?(M=l+m*(.36+g*.12),A=.26+v*.1,b=S<.4?"under":S<.75?"gaston":""):(M=m*(.4+g*.18),l*m>.3&&(M=l+m*.14),A=.5+v*.12),l=ae(M,-.82,.82),c+=A,h=x,o=p,n.push([l,c,Math.round((e()-.5)*24),b])}let u=(d,p,x)=>!n.some((m,g)=>g!==x&&Jw(d,p,m,.05))&&Math.abs(d)<1.1,f=(d,p,x)=>{for(let[m,g]of[[0,0],[.1,0],[-.1,0],[0,-.1],[.18,-.05],[-.18,-.05],[0,.1],[.28,0],[-.28,0],[0,-.2]])if(u(d+m,p+g,x))return[d+m,p+g];return[d,p]};i.push(null);for(let d=1;d<=s;d++){let p=d&1?1:-1,x=n[d-1],m=n[d]||[x[0]*.5,x[1]+.5],g=i[d-1]||[-.2,0],v=ae(m[1]-Zw+(e()-.5)*.08,Math.max(.36,g[1]+.24),Math.max(.42,g[1]+.64)),M=(x[0]+m[0])*.3+p*(.17+e()*.07);Math.abs(M-g[0])<.27&&(M=g[0]+p*.27),i.push([...f(M,v,-1),Math.round((e()-.5)*20)])}return n.forEach((d,p)=>r.push([...f(d[0]*.94,d[1]-.47,p),Math.round((e()-.5)*20)])),{spots:n,low:i,high:r}}var kc=(s,t,e)=>{let n=s[3];return e===1||e===4?n==="side"?-t*78:n==="gaston"?t*74:n==="under"?180+s[2]*.4:s[2]:e===2?n==="side"?-t*32:n==="gaston"?t*24:s[2]:s[2]},gm=()=>({hand:[null,null],last:"",lastMiss:"",used:{},show:0}),zf=[0,1,0,1,1,0],Kw=[0,1,1,0,1,0];function Gc(s,t,e,n,i,r,a){let{spots:o,low:l,high:c}=s,h=o.length,u=o[t],f=xt=>xt?i[xt.k]?o[xt.k]:c[xt.k]:null,[d,p]=n.hand,x=d&&p&&d.k===p.k,m=x?1:d&&(!p||d.k>p.k)?0:1,g=f(n.hand[m]),v=g?x?u[0]>=g[0]?1:0:1-m:t&1,S=v?1:-1,M=g&&i[n.hand[m].k]||0,A={k:t,t:e,i:v,held:M};if(t<1||!g)return{...A,type:e?"static":"slap"};let b=l[t],_=l[t-1]||[-.2*(b[0]>0?1:-1),0],w=b[0]>_[0]?1:0,P=1-w,R=u[0]-g[0],D=u[1]-g[1],Y=Math.hypot(R,D),U=!x&&R*-S>.1,Z=(u[0]+g[0])*.3,J=g[1]-1.75,X=u[1]-1.72,z=u[1]>4.6,j=pm(r*131+t*977+e*31),B={};if(Object.assign(A,{up:w}),!e)B.slap=1,B.barn=M===5?0:.9,B.pop=t>1?.9:0,B.short=Kw[M]&&t>1&&!U?.8:0,B[n.lastMiss]=0;else{let xt=null,Dt=null,st=null;for(let ht=t-2;ht>=0;ht--){let Lt=i[ht],se=o[ht];if(!Lt||n.hand.some(Pt=>Pt&&Pt.k===ht)||Math.abs(kc(se,1,Lt))>60)continue;let Ut=se[0]>Z?1:0,re=Ut?1:-1,te=Math.abs(se[0]-Z),ct=se[1]+(yi[Lt]?yi[Lt][0]:0);yi[Lt]&&!xt&&Ut===P&&te>.5&&te<1.15&&ct-J<.3&&ct-b[1]<1.42&&ct-J>-.3&&ct-X>-.62&&(xt={j:ht,at:[se[0]-re*Bi[Lt][0]*.35,ct]}),Lt!==4&&!Dt&&Ut===P&&te>.5&&te<.95&&se[1]-J>-.75&&se[1]-J<.15&&(Dt={j:ht,dir:re,at:[se[0]+re*(Bi[Lt][0]+.015),se[1]]}),yi[Lt]&&!st&&ct-J>-.62&&ct-J<.06&&te<.55&&se[0]>b[0]==(P===1)&&(st={j:ht,at:[ae(b[0]+(P?1:-1)*.3,se[0]-Bi[Lt][0]*.6,se[0]+Bi[Lt][0]*.6),ct]})}P===1&&Z>-.12&&J>1.2&&(Dt={edge:1,at:[$w+.012,J-.1]});for(let ht=0;ht<t-1&&!st;ht++){let Lt=c[ht];Lt[1]-J>-.62&&Lt[1]-J<.06&&Math.abs(Lt[0]-Z)<.5&&Lt[0]>b[0]==(P===1)&&!n.hand.some(se=>se&&se.k===ht)&&(st={chip:ht,at:[Lt[0],Lt[1]+.052]})}let _t=null;if(w===v&&e!==3&&l[t+1])for(let ht=t-2;ht>=0&&!_t;ht--){let Lt=i[ht],se=o[ht],Ut=c[ht],re=(te,ct)=>(te-Z)*S>.12&&(te-Z)*S<.8&&X-ct>.72&&X-ct<1.2&&Math.abs(te-l[t+1][0])>.4&&Math.abs(te-l[t+1][0])<1.3&&Math.abs(ct-l[t+1][1])<.4;Lt&&yi[Lt]&&!n.hand.some(te=>te&&te.k===ht)&&Math.abs(kc(se,1,Lt))<60&&re(se[0],se[1]+yi[Lt][0])?_t={j:ht,at:[se[0],se[1]+yi[Lt][0]]}:re(Ut[0],Ut[1]+.052)&&(_t={chip:ht,at:[Ut[0],Ut[1]+.052]})}if(w===v&&_t===null)for(let ht of l)ht&&ht!==b&&ht!==l[t+1]&&(ht[0]-Z)*S>.12&&X-ht[1]>.72&&X-ht[1]<1.2&&Math.abs(ht[0]-l[t+1][0])>.4&&(_t={chip:-1,at:[ht[0],ht[1]+.052]});Object.assign(A,{heel:xt,toe:Dt,step:st,drop:_t});let Bt=e===5||M===5||M===3||!M,qt=e===4||e===2;U?(B.cross=1,zf[M]&&(B.match=1)):(w===v?(B.flag=e===5?.5:.6,B.backstep=qt?.9:e===1?.35:0):(B.inside=1.3,B.outside=1.3),_t&&(B.drop=qt||e===5?1.8:.8),B.swap=.5,B.static=Y<.75?.7:0,st&&(B.high=.9),(e===1||e===3)&&D<.72&&(B.smear=.8),M!==3&&M!==5&&Y>.5&&(B.lock=e>3?.7:.3),e!==5&&Y<.85&&(B.bump=e===3?.7:.45),zf[M]&&!x&&Y<.7&&(B.match=.5),Bt||(D>.45&&(B.dead=.7),D>.7&&e!==3&&(B.lunge=1),D>.7&&zf[e]&&!u[3]&&(B.dyno=e===4?1.4:3),e<3&&Y>.55&&z&&(B.cut=.8),e===1&&M===1&&Y<.75&&z&&(B.campus=1))),B.lock=B.lock||.04,B.static=B.static||.03,xt&&(B.heel=4),Dt&&(B.toe=Dt.edge?.5:1),u[3]==="side"&&(e===1||e===2||e===4)&&(B.side=1.5),u[3]==="gaston"&&(e===1||e===2||e===4)&&(B.gaston=1.4),u[3]==="under"&&(e===1||e===4)&&(B.under=1.8),n.show>1?dm.forEach(ht=>{B[ht]&&(B[ht]*=.06)}):!n.show&&t>=h-3&&dm.forEach(ht=>{B[ht]&&(B[ht]*=3)})}let lt=null,vt=0;for(let xt of Object.keys(kf)){if(!B[xt])continue;let Dt=B[xt]*(xt===n.last?0:.22**(n.used[xt]||0))*(.55+j()*.9);Dt>vt&&(vt=Dt,lt=xt)}return A.can=Object.keys(B).filter(xt=>B[xt]),a&&B[a]&&(lt=a),{...A,type:lt||(U?"cross":w===v?"flag":"outside")}}function Vf(s,t,e,n){let i=[...s.hand],{k:r,i:a,type:o}=t,l=a?1:-1;if(o==="match"?(i[a]={k:i[1-a].k,off:l*.22},i[1-a]={k:r,off:0}):o==="dyno"?(i[0]={k:r,off:-.14},i[1]={k:r,off:.14}):i[a]={k:r,off:0},r===n-1&&zf[t.t]){let c=i[0]&&i[0].k===r&&!(i[1]&&i[1].k===r)?1:i[1]&&i[1].k===r&&!(i[0]&&i[0].k===r)?0:-1;c>=0&&(i[c]={k:r,off:(c?1:-1)*.22,late:1})}return{hand:i,last:o,lastMiss:t.t?s.lastMiss:o,used:{...s.used,[o]:(s.used[o]||0)+1},show:s.show+(dm.includes(o)?1:0)}}function _v(s,t=7,e=0){for(let n=1;n<900;n++){let i=pm(n*53+5),r=Gf(t,n),a=[],o=gm();for(let l=0;l<t;l++){let c=mm.includes(s)&&l>2?0:1+Math.floor(i()*5),h=Gc(r,l,c,o,a,n);if(h.type===s&&l>(s==="static"?1:2)&&e--<1)return{seed:n,tiers:[...a],t:c,k:l};a.push(c),o=Vf(o,h,a,t)}}return null}var Hf=[{off:.46,elbow:.3,under:.35,hang:.6,open:.05,lean:0,low:0,heel:0,bend:.1,pitch:.04},{off:.74,elbow:.06,under:.4,hang:1,open:.25,lean:0,low:.12,heel:-.15,bend:.26,pitch:.02},{off:.46,elbow:.62,under:.15,hang:.4,open:-.15,lean:.3,low:-.02,heel:0,bend:.04,pitch:.04,roll:.2},{off:.33,elbow:.05,under:1,hang:.8,open:0,lean:0,low:.24,heel:-.3,bend:-.04,pitch:.1,out:.8},{off:.2,elbow:1.15,under:.45,hang:.05,open:.62,in:1,lean:0,low:-.1,heel:.32,bend:-.12,pitch:-.3},{off:.3,elbow:.14,under:1,hang:.15,open:0,lean:0,low:.06,heel:.1,bend:-.05,pitch:-.12,other:1.1}],jw=[{off:.36,elbow:.25},{off:.42,elbow:.16},{off:.36,elbow:.34},{off:.29,elbow:.1},{off:.225,elbow:.42},{off:.27,elbow:.28}],yv=[{sag:.05,hand:.32,push:.14,sit:.5,give:.4},{sag:.09,hand:.34,push:.17,sit:.55,give:1},{sag:.05,hand:.36,push:.14,sit:.5,give:.5},{sag:.03,hand:.46,push:.1,sit:.8,give:.1},{sag:.04,hand:.36,push:.12,sit:.45,give:.18},{sag:.03,hand:.46,push:.1,sit:.9,give:.06}],Mv={drop:.44,heel:.42,toe:.4,dyno:.34,match:.38,high:.36,bump:.3,swap:.3,campus:.34,lunge:.2,cross:.1,lock:.1,smear:.26,dead:.06,short:.3,pop:.1},Qw=[.86,.86,.86,.9,.9,.9,1,1,1,.8,.8,.8,.8,1,1],tT=new Float64Array([1.4,1.4,1.4,1.6,1.3,1,1.1,1,1.1,.5,.5,.5,.5,.35,.35]),In=()=>new Float64Array(be);function Sv(s,t,e={}){let n=Nf(s),i={t:0,calm:30,on:e,spots:[],tiers:[],holds:[],sk:n},r=[],a=N=>[i.spots[N][0],i.spots[N][1],t(i.spots[N][0],i.spots[N][1])],o=(N,E)=>r.push([i.t+N,E]),l=N=>N?1:-1,c=N=>Math.atan((t(0,N+.05)-t(0,N-.05))*10),h=N=>({p:[N],v:[0]}),u=N=>i.spots[N][0]<0?-1:1,f=(N,E,ut,W,H)=>{for(let q=0;q<N.p.length;q++)N.v[q]+=((E[q]-N.p[q])*ut-N.v[q]*W)*H,N.p[q]+=N.v[q]*H};i.turnOf=(N,E=i.tiers[N])=>kc(i.spots[N],u(N),E);let d=(N,E)=>{let ut=t(N,E);for(let W=Math.max(0,i.tiers.length-8);W<i.tiers.length;W++){let H=i.tiers[W];if(!H)continue;let q=i.spots[W],it=Math.abs(Math.abs(i.turnOf(W))-90)<45,[pt,dt,C]=Bi[H],T=it?dt:pt,Q=it?pt:dt,tt=Math.hypot((N-q[0])/(T+.05),(E-q[1])/(Q+.05));tt<1.5&&(ut+=C*.85*kn(1.5,.55,tt)*(i.holds[W]?i.holds[W].up:1))}return ut},p={p:[0,0,0],R:[[1,0,0],[0,1,0],[0,0,1]],part:[0,.1,0],w:0,give:1,hang:1,g:_i.relax,k:null},x=(N,E,ut)=>{if(!N)return null;let{k:W,off:H}=N,q=ut[W]||0,it=q?i.spots[W]:i.route.high[W],pt=q?kc(it,u(W),q):it[2],dt=Math.abs(pt)>120,C={p:[it[0],it[1],t(it[0],it[1])],a:pt*ge,b:c(it[1]),t:q?dt&&{1:7,4:8}[q]||q:6};return{...vv(C,l(E)*(dt?-1:1),q?dt?-H:H:0),w:1,give:[.5,.5,.45,.5,.4,.4][q],hang:Hf[q].hang,load:[.35,.6,.4,.5,.4,.16][q],out:[.12,.6,.3,.06,.3,.25][q],k:W,t:q,off:H}},m=(N,E,ut=0)=>{let W=i.spots[N],H=l(E),q=c(W[1]),it=he([H*-.1,Math.cos(q),Math.sin(q)]),pt=_e([0,-Math.sin(q),Math.cos(q)],it);return{p:[W[0],W[1]-ut,t(W[0],W[1])+.004+ut*.6],R:[Xe(it,pt),it,pt],part:[0,.12,-.036],w:ut?0:1,give:ut?.8:.1,hang:.5,load:.02,out:0,g:ut?_i.open:_i.flat,k:null,t:0}},g=(N,E,ut=.06,W)=>({p:[N,E,t(N,E)+ut],w:1,edge:1,load:1,on:"hold",...W}),v=(N,E)=>({p:[N,0,E],w:1,edge:0,load:1,on:"mat"}),S=(N,E=1)=>{let ut=i.route.low[N];return ut?g(ut[0],ut[1]+.052,.06,{edge:E}):v((i.route.low[1][0]>0?-1:1)*.2,.52)},M=(N,E,ut)=>({p:[N,E,ut],w:0,edge:0,load:0,on:null}),A=(N,E,ut=1,W)=>{for(let H=i.tiers.length-1;H>=0;H--){let q=i.tiers[H],it=i.spots[H];if(!q||Math.abs(N-it[0])>Bi[q][0]+.12)continue;let pt=yi[q];if(pt&&!W&&Math.abs(i.turnOf(H))<50&&Math.abs(E-it[1])<.34){let dt=ae(N,it[0]-Bi[q][0]*.55,it[0]+Bi[q][0]*.55);return g(dt,it[1]+pt[0],pt[1],{edge:.8,load:.6})}Math.abs(E-it[1])<Bi[q][1]+.15&&(E=it[1]-Bi[q][1]-.17)}return{p:[N,E,t(N,E)+.012],w:ut,edge:.6,load:.4,on:"wall"}};function*b(N,E,ut=16){let W=[E.x,E.y,0],H=In(),q=In();W[2]=t(E.x,E.y)+E.off,q.set([...W,E.yaw||0,E.pitch??.04,E.roll||0,E.bend||0,0,E.twist??-(E.yaw||0)*.45,E.ph[0],E.th[0],E.ph[1],E.th[1],E.wing?.[0]||0,E.wing?.[1]||0]),H.set([.15,E.yW??.12,.1,1.6,.9,.5,.8,.45,.8,.3,.45,.3,.45,.22,.22]),E.wing&&(H[13]=H[14]=.7),E.yawW&&(H[3]=E.yawW);let it={q,w:H,style:{elbow:E.elbow,elbowW:E.elbowW,knee:E.knee,kneeW:E.kneeW??.35,off:E.off,offW:5,wall:t,mid:[E.x,0],midW:[E.xW??2.4,0],load:E.load??.5,shoulders:.3}},pt=null;if(E.from){let dt={q:E.from,cost:1e9};for(let C=0;C<ut;C++){let T=dt.cost;if(dt=Ir(n,dt.q,N,d,it,1,.001),yield,T-dt.cost<2e-4*T&&C>5)break}if(dt.cost<3)return{q:dt.q,B:dt.B,cost:dt.cost,c:N,W:it};pt=dt}for(let[dt,C,T]of[[0,0,0],[.26,0,0],[.18,-.26,0],[.14,.22,0],[.2,0,.2],[.2,0,-.2]]){let Q=Float64Array.from(q);Q[0]+=T,Q[1]+=C,Q[2]+=dt;let tt={q:Q,cost:1e9};for(let k=0;k<ut;k++){let et=tt.cost;if(tt=Ir(n,tt.q,N,d,it,1,.001),yield,et-tt.cost<2e-4*et&&k>5||pt&&k>7&&tt.cost>pt.cost*2)break}if((!pt||tt.cost<pt.cost)&&(pt=tt),pt.cost<(E.ok??5))break}return{q:pt.q,B:pt.B,cost:pt.cost,c:N,W:it}}let _=(N,E)=>N?E[N.k]?i.spots[N.k]:i.route.high[N.k]:null;function*w(N,E,ut,W){let H=yield*P(N,E,ut,W);if(H.cost<5||N<0)return H;let q=yield*P(N,E,ut,H.q,1);return q.cost<H.cost?q:H}function*P(N,E,ut,W,H){if(N<0){let Ft={hand:[{...p},{...p}],foot:[v(-.2,.92),v(.21,.84)]},K=In();K.set([0,1.5,1.32,0,.02,0,.02,0,0,.2,0,.24,0,0,0]),Ft.hand.forEach((Rt,yt)=>{Rt.p=[l(yt)*.4,1.36,1.26],Rt.R=[[0,0,l(yt)],[0,-1,0],[l(yt),0,0]],Rt.give=.6});let At;for(let Rt=0;Rt<6;Rt++)At=Ir(n,At?At.q:K,Ft,d,{q:K,w:In().fill(1.2)},1),yield;return{...At,c:Ft}}let q=[0,1].map(Ft=>x(ut.hand[Ft],Ft,E)),it=S(N),pt=S(N+1),dt=pt.p[0]>it.p[0]?1:0,C=[null,null];C[dt]=pt,C[1-dt]=it,it.on==="mat"&&(it.p[0]=l(1-dt)*.2);let T=!q[1]||q[0]&&q[0].p[1]>q[1].p[1]?0:1,Q=q[T],tt=q[1-T],k=l(T),et=Hf[H?0:Q.t],Tt=Hf[tt?tt.t:0],ot=(Ft,K=.3)=>et[Ft]*(1-K)+Tt[Ft]*K;tt||(q[1-T]={...p,p:[-k*.5,Q.p[1]-1.3,.75]});let rt=[et.out??.5,et.out??.5],Mt=[.42,.42];Mt[dt]=1.3,et.in&&pt.on!=="mat"&&(C[dt]={...pt,edge:-1},rt[dt]=-.45,rt[1-dt]=.8,Mt[dt]=.9);let St=(C[0].p[0]+C[1].p[0])/2,L=Q.p[0],$=ke(St*.55+(L+(tt?tt.p[0]:0))*.2,L,et.under*.5)-k*et.lean,at=et.other||Math.max(.12,Tt.elbow),bt=[at,at],Et=[.5,.5];bt[T]=et.elbow,Et[T]=1.1;let ft=-ot("heel");return yield*b({hand:q,foot:C},{from:W,off:ot("off"),x:$,y:Math.max(it.p[1]+.74,Q.p[1]-1.62-et.low),yW:.7,xW:2.6,yaw:(et.in?l(dt):k)*ot("open",.15),yawW:et.in?3:2,roll:k*(et.roll||0),pitch:et.pitch,bend:ot("bend"),elbow:bt,elbowW:Et,knee:Mt,kneeW:.3,ph:rt,th:it.on==="mat"?[dt?0:ft,dt?ft:0]:[ft,ft]})}function*R(N,E,ut){let{k:W,i:H,t:q,type:it}=N,pt=1-H,dt=l(H),C=ut.slice(0,W),T=[...C,q],Q=Vf(E,N,T,i.spots.length),tt=W-1===i.i&&i.P?i.P:yield*w(W-1,C,E),k=q?x({k:W,off:0},H,T):m(W,H,it==="short"?.2:0),et=tt.c.hand[pt],Tt=tt.c.hand[H],ot=jw[q],rt=yv[q],Mt=W?N.up:1,St=1-Mt,L=(q?q===5?1.08:.92:.5)+(Mv[it]||0),$=S(W),at=[],bt=Nt=>({...Nt,p:[...Nt.p]}),Et=(Nt,Vt)=>M(Nt,Vt,t(Nt,Vt)+.34),ft=et.w?et.p[0]:k.p[0],Ft=k.p[1]-1.72,K={off:ot.off,x:ke($.p[0],(k.p[0]+ft)/2,.38)+(q===3||q===5?(k.p[0]-$.p[0])*.2:0),y:Ft,bend:-.03,elbow:[1.1,1.1],elbowW:[.05,.05],knee:[.45,.45],kneeW:.4,ph:[.5,.5],th:[0,0],load:q?.4:.1};K.elbow[H]=ot.elbow,K.elbowW[H]=1.6,K.th[Mt]=-Hf[q].heel*.8;let At=Nt=>{let Vt=[et,et];return Vt[H]=Nt,Vt[pt]=et,Vt},Rt=(Nt,Vt)=>{let Kt=[Nt,Nt];return Kt[Mt]=Nt,Kt[St]=Vt,Kt},yt=function*(Nt,Vt,Kt,jt,Le,Pn={}){let Mi=yield*b({hand:Kt,foot:jt},{from:(at[at.length-1]||tt).q,...K,...Le});return at.push({at:Nt,dur:Vt,...Mi,...Pn}),Mi},ne=l(St),Me=(Nt,Vt,Kt=.8)=>{let jt=A(Nt,Vt,Kt);return K.ph[St]=.9,K.th[St]=jt.on==="wall"?.5:0,jt},Pe=()=>(K.ph[St]=.2,K.th[St]=-.5,Et(K.x+ne*.22,Ft-1.12)),Ze={hand:L-rt.hand};if(W===0){let Nt=v(l(0)*.2,.6),Vt=v(.22,.6);K.th=[-.35,-.3],yield*yt(rt.push,L-rt.push,At(k),[Nt,Vt],{},Ze)}else if(it==="flag"||it==="gaston"||it==="lock"||it==="static"||it==="side"||it==="under"||it==="dead"){let Nt=it==="static"||it==="lock"||it==="under"||q===5,Vt=Me($.p[0]+ne*(Nt?.46:.74),$.p[1]+(Nt?.08:.22)),Kt={};if(it==="lock"&&(K.elbow[pt]=2.35,K.elbowW[pt]=.9,Kt.off=.25,Ze.hand=L-.5,Ze.air=.5),it==="static"&&(Ze.hand=L-.48,Ze.air=.48),it==="side"&&(Kt.x=K.x-dt*.2,Kt.yaw=dt*.35,Kt.xW=3,K.elbow[H]=.12),it==="gaston"&&(Kt.x=K.x+dt*.1,Kt.yaw=-dt*.2,K.elbow[H]=1.25,Kt.wing=H?[0,.9]:[.9,0]),it==="under"&&(Kt.y=k.p[1]-1.3,Kt.yW=1,Kt.off=.34,K.elbow[H]=1.15,K.knee=[.3,.3]),it==="dead"){let jt=bt(tt.c.foot[St]);yield*yt(0,.34,[tt.c.hand[0],tt.c.hand[1]],Rt($,jt),{y:et.p[1]-1.98,off:.62,x:ke(K.x,ft,.4),elbow:[.08,.08],elbowW:[.6,.6],knee:[1.4,1.4]}),Kt.off=.24,Kt.yaw=dt*.1,yield*yt(.32,L-.32,At(k),Rt($,Vt),Kt,{hand:L-.25,air:.25,rush:1})}else yield*yt(rt.push,L-rt.push,At(k),Rt($,Vt),Kt,Ze)}else if(it==="inside"||it==="outside"){let Nt=$.p[0]-ne*(it==="inside"?.42:.5),Vt=$.p[1]+(it==="inside"?.1:.02),Kt=it==="inside"?A(Nt,Vt,.8,1):Et(Nt,Vt);it==="outside"&&(Kt.p[2]+=.14),K.ph[St]=-.55,K.th[St]=it==="inside"?.3:-.4,K.ph[Mt]=it==="inside"?.75:.25,K.knee[Mt]=it==="inside"?.75:.4,yield*yt(rt.push,L-rt.push,At(k),Rt($,Kt),{off:it==="inside"?.46:ot.off+.04,yaw:-dt*.15},Ze)}else if(it==="backstep"){let Nt=Me($.p[0]+ne*.86,$.p[1]+.26),Vt={...$,edge:-1};K.ph[Mt]=-.4,K.knee[Mt]=.35,yield*yt(rt.push,L-rt.push,At(k),Rt(Vt,Nt),{yaw:l(Mt)*.64,off:ot.off},Ze)}else if(it==="drop"){let Nt=N.drop,Vt=S(W+1),Kt=g(Nt.at[0],Nt.at[1],Nt.chip===void 0?yi[C[Nt.j]][1]:.06),jt=ke(Vt.p[0],Kt.p[0],.5),Le=Rt(Kt,Vt);K.ph=[.5,.5],K.x=ke(jt,K.x,.3),yield*yt(0,.5,[tt.c.hand[0],tt.c.hand[1]],Le,{y:Math.min(et.p[1]-1.8,Math.max(Vt.p[1],Kt.p[1])+1),off:.52,elbow:[.4,.4],elbowW:[.3,.3],knee:[1.2,1.2]},{foot:.02,step:.24,gap:.22,first:St}),K.ph[Mt]=-.95,K.th[Mt]=-.35,K.knee[Mt]=1.7,K.kneeW=.5,K.ph[St]=.9,K.knee[St]=.6,yield*yt(.52,L-.52,At(k),Rt({...Kt,edge:-1},Vt),{y:Math.min(Ft,Kt.p[1]+1.02),yW:.3,yaw:l(Mt)*.95,yawW:3,off:.25},Ze)}else if(it==="high"){let Nt=N.step,Vt=g(Nt.at[0],Nt.at[1],Nt.chip===void 0?yi[C[Nt.j]][1]:.06),Kt=Rt($,Vt);K.ph[St]=.8;let jt=K.th[Mt];K.th[Mt]=0,yield*yt(0,.4,[tt.c.hand[0],tt.c.hand[1]],Kt,{x:ke(tt.q[0],Vt.p[0],.25),y:et.p[1]-1.74,off:.44,elbow:[.4,.4],elbowW:[.3,.3],knee:[1,1]},{foot:.02,step:.36}),K.th[Mt]=-.5,yield*yt(.4,L-.4,At(k),Rt(Et(K.x-ne*.28,Ft-1.18),Vt),{x:ke(Vt.p[0],(k.p[0]+ft)/2,.25),off:.3,knee:[1.2,1.2]},Ze)}else if(it==="heel"||it==="toe"){let Nt=N[it],Vt=it==="heel",Kt=Vt?yi[C[Nt.j]][1]:0,jt=Vt?{p:[Nt.at[0],Nt.at[1],t(...Nt.at)+Kt],hook:"heel",tilt:1.1}:Nt.edge?{p:[Nt.at[0],Nt.at[1],t(...Nt.at)-.06],hook:"toe",tilt:1.5}:{p:[Nt.at[0],Nt.at[1],t(...Nt.at)+.13],hook:"toe",tilt:1.5};Object.assign(jt,{w:1,load:Vt?.9:.5,on:it,edge:0}),K.ph[St]=Vt?1:.15,K.th[St]=Vt?.6:.25;let Le=Rt($,jt),Pn=jt.p[0]-K.x;yield*yt(0,.44,[tt.c.hand[0],tt.c.hand[1]],Le,{x:Vt?jt.p[0]-ne*Math.max(.62,Math.abs(jt.p[0]-tt.q[0])):tt.q[0]-Math.sign(Pn)*.06,y:Vt?ae(jt.p[1]+.04,et.p[1]-1.72,$.p[1]+1.34):et.p[1]-1.74,yW:Vt?1:.12,off:Vt?.52:.46,roll:Vt?ne*.4:0,pitch:Vt?-.12:.04,elbow:[.5,.5],elbowW:[.25,.25],knee:Vt?[1.6,1.6]:[.5,.5],kneeW:Vt?.5:.3},{foot:.02,step:.4}),Vt?(K.knee[St]=1.75,K.kneeW=.6):K.knee[St]=.35,yield*yt(.46,L-.46,At(k),Le,{x:Vt?jt.p[0]-ne*Math.max(.5,Math.abs(jt.p[0]-K.x)*.85):K.x-Math.sign(Pn)*.1,y:Vt?ae(jt.p[1]+.24,Ft-.34,Ft):Ft,yW:Vt?.6:.12,off:Vt?.4:.42,roll:Vt?ne*.3:ne*.06,pitch:Vt?-.05:.04,yaw:Vt?0:-ne*.12},Ze),at.keep=.3}else if(it==="swap"){let Nt=Rt($,$),Vt=[null,null];Vt[St]=$,Vt[Mt]=Et($.p[0]+l(Mt)*.2,$.p[1]+.1),K.ph=[.2,.2],yield*yt(0,.4,[tt.c.hand[0],tt.c.hand[1]],Vt,{x:tt.q[0],y:tt.q[1],off:.5,knee:[1.1,1.1]},{swap:1});let Kt=A($.p[0]+l(Mt)*.74,$.p[1]+.2,.8),jt=[null,null];jt[St]=$,jt[Mt]=Kt,K.ph[Mt]=.9,K.th[Mt]=Kt.on==="wall"?.5:0,K.ph[St]=.3,yield*yt(.42,L-.42,At(k),jt,{},Ze)}else if(it==="smear"){let Nt=K.x,Vt=Math.max(.35,Ft-1.14),Kt=[A(Nt-.24,Vt,1,1),A(Nt+.24,Vt+.08,1,1)];K.th=[.85,.85],K.ph=[.3,.3];let jt=Math.max(.3,tt.q[1]-1),Le=[A(Nt-.24,jt,1,1),bt(Kt[1])];Le[1].p[1]=jt+.1,Le[1].p[2]=t(Nt,jt+.1)+.012,yield*yt(0,.38,[tt.c.hand[0],tt.c.hand[1]],Le,{x:tt.q[0],y:tt.q[1],off:.58,elbow:[.2,.2],elbowW:[.4,.4],knee:[.9,.9]},{foot:0,step:.26,gap:.1}),yield*yt(.38,L-.38,At(k),Le,{off:.5,knee:[.2,.2]},Ze)}else if(it==="cross"){let Nt=Me($.p[0]+ne*.6,$.p[1]+.16);K.elbow[H]=.3,yield*yt(rt.push,L-rt.push,At(k),Rt($,Nt),{x:ke(ft,K.x,.5)-dt*.06,yaw:-dt*.34,off:ot.off+.06,twist:-dt*.3},{hand:L-.46,air:.46})}else if(it==="match"){let Nt=x({k:E.hand[pt].k,off:dt*.22},H,C),Vt=At(Nt);yield*yt(0,.42,Vt,[tt.c.foot[0],tt.c.foot[1]],{x:ke(tt.q[0],ft,.4),y:tt.q[1]+.05,off:tt.q[2]-t(tt.q[0],tt.q[1]),elbow:[.6,.6],elbowW:[.2,.2],knee:[.9,.9]},{hand:.04,air:.36,who:H});let Kt=q?x({k:W,off:0},pt,T):k,jt=[Nt,Nt];jt[pt]=Kt,K.elbow=[1.1,1.1],K.elbowW=[.05,.05],K.elbow[pt]=ot.elbow,K.elbowW[pt]=1.6;let Le=Me($.p[0]+ne*.6,$.p[1]+.16);yield*yt(.44,L-.44,jt,Rt($,Le),{},{...Ze,who:pt})}else if(it==="bump"){let Nt={...x({k:W,off:0},H,C),k:null},Vt=Me($.p[0]+ne*.6,$.p[1]+.16);yield*yt(rt.push,.48,At(Nt),Rt($,bt(tt.c.foot[St])),{y:Ft-.3,knee:[.9,.9],x:K.x},{hand:.16,air:.34}),yield*yt(.62,L-.62,At(k),Rt($,Vt),{},{hand:L-.26,air:.26})}else if(it==="dyno"||it==="lunge"||it==="short"||it==="cut"||it==="campus"){let Nt=it==="dyno",Vt=it==="dyno"||it==="lunge"||it==="short",Kt=K.x;if(Vt){yield*yt(0,.42,[tt.c.hand[0],tt.c.hand[1]],Rt($,bt(tt.c.foot[St])),{x:ke(tt.q[0],ft,.3),y:et.p[1]-2.04,yW:.5,off:.74,elbow:[.06,.06],elbowW:[1,1],knee:[1.5,1.5],pitch:.14,bend:.16});let jt=Nt?.84:.72;K.ph[St]=.3,K.th=[-.55,-.55],yield*yt(.42,jt-.42,At({...k,w:0,ramp:0}),Rt($,Pe()),{x:Kt,y:$.p[1]+1.36,yW:.8,off:.36,elbow:[1.6,1.6],elbowW:[.1,.1],knee:[.12,.12],kneeW:.8,bend:-.1,load:0},{rise:Nt?1.9:1.2,foot:.12});let Le=Nt?[0,1].map(Mi=>x({k:W,off:l(Mi)*.14},Mi,T)):At(k),Pn=[M(Kt-.16,Ft-1.22,t(Kt,Ft-1.2)+.3),M(Kt+.14,Ft-1.14,t(Kt,Ft-1.1)+.22)];K.th=[-.7,-.7],K.ph=[.2,.2],Nt&&(K.elbow=[.55,.55],K.elbowW=[1.2,1.2]),yield*yt(jt,L-jt,Le,Nt||it==="short"?Pn:Rt($,Pn[St]),{x:Nt?k.p[0]:Kt,y:Ft+.08,off:.4,knee:[.7,.5],load:0},{hand:Nt?H?[jt-.03,.6]:[.6,jt-.03]:.6,end:L,both:Nt,cut:Nt||it==="short",rush:1})}else{let jt=Le=>[M(Kt-.15,Le-1.16,t(Kt,Le-1.2)+.3),M(Kt+.15,Le-1.1,t(Kt,Le-1.1)+.22)];K.th=[-.6,-.6],K.ph=[.2,.2],it==="campus"?(yield*yt(0,.4,[tt.c.hand[0],tt.c.hand[1]],jt(tt.q[1]),{x:ke(tt.q[0],ft,.35),y:tt.q[1]-.04,off:.6,elbow:[.12,.12],elbowW:[.8,.8],knee:[.6,.9],load:0},{cut:1,foot:.02}),K.elbow[pt]=1.9,K.elbowW[pt]=.5,yield*yt(.42,L-.42,At(k),jt(Ft),{off:.46,knee:[1.1,1.3],load:0,x:ke(ft,k.p[0],.5)},{hand:L-.36,air:.36,cut:1})):yield*yt(rt.push,L-rt.push,At(k),Rt($,Pe()),{},{...Ze,leave:L-.06})}if(it!=="short"){let jt=Ft-.12,Le=[M(k.p[0]-.15-dt*.08,jt-1.02,t(Kt,jt)+.72),M(k.p[0]+.17-dt*.08,jt-.94,t(Kt,jt)+.62)],Pn=at[at.length-1].c.hand;K.th=[-.5,-.5],K.elbow=[.12,.12],K.elbowW=[.8,.8],at.swing=yield*b({hand:Pn,foot:Le},{...K,x:ke(k.p[0],ft,Nt?0:.35),y:jt,off:.74,pitch:.02,bend:.02,knee:[.5,.3],load:0})}}else{let Nt=Me($.p[0]+ne*.7,$.p[1]+.2);yield*yt(rt.push,L-rt.push,At(k),Rt($,Nt),{},{hand:L-.32,air:.32})}if(it==="barn"){let Nt=Rt($,M(K.x+dt*.95,$.p[1]+.35,t(0,$.p[1])+.85)),Vt=At({...p,p:[et.p[0]+dt*1.05,et.p[1]-.55,et.p[2]+.75],R:[[1,0,0],[0,.3,.95],[0,-.95,.3]]});Mt!==pt&&(Nt[pt]=S(W),Nt[H]=Nt[H]===Nt[pt]?M(K.x+dt*.7,$.p[1]+.3,.9):Nt[H],Nt[H]=M(K.x+dt*.7,$.p[1]+.3,t(0,$.p[1])+.9)),K.elbow[pt]=.25,K.elbowW[pt]=1,K.elbowW[H]=.02,K.ph[H]=1,at.swing=yield*b({hand:Vt,foot:Nt},{...K,x:ke(et.p[0],$.p[0],.5),y:Ft-.34,off:.62,yaw:dt*-1,twist:-dt*.3,load:.1,xW:1.2})}else if(it==="pop"||it==="short"){let Nt=ke(et.p[0],K.x,.4),Vt=et.p[1]-1.92,Kt=[tt.c.hand[0],tt.c.hand[1]];K.elbow=[.1,.1],K.elbowW=[.8,.8],K.th=[-.4,-.4];let jt=[M(Nt-.22,Vt-1.16,t(Nt,Vt)+.42),M(Nt+.2,Vt-1.08,t(Nt,Vt)+.34)];it==="pop"&&S(W-1).on==="hold"&&(jt[St]=S(W-1)),at.swing=yield*b({hand:Kt,foot:jt},{...K,x:Nt,y:Vt,off:.66,knee:[.5,.5],load:0,bend:.12})}let Ms=yield*w(W,T,Q,(at.swing||at[at.length-1]).q);return{m:N,H:L,beats:at,rest:Ms,end:Q}}let D=()=>performance.now(),Y=N=>{let E;for(;!(E=N.next()).done;);return E.value};function*U(N,E){E[N]||(E[N]=yield*R(Gc(i.route,i.i+1,N,i.st,i.tiers,i.seed,i.force),i.st,i.tiers.slice(0,i.i+1)))}function*Z(){let N=i.plan;for(let E of[1,3,4,2,5,0])yield*U(E,N)}let J,X=null,z=null,j=0,B=1,lt=(N,E,ut)=>{let W=N.dur*Qw[E],H=ae((ut-N.t0)/W),q=N.b[E]-N.a[E],it=N.v[E]*W,pt=N.c[E]*W*W,dt=N.e[E]*W,C=H*H,T=C*H,Q=10*q-6*it-1.5*pt-4*dt,tt=-15*q+8*it+1.5*pt+7*dt,k=6*q-3*it-.5*pt-3*dt;return H>=1?[N.b[E]+N.e[E]*Math.min(.05,ut-N.t0-W),N.e[E],0]:[N.a[E]+it*H+pt*C/2+Q*T+tt*C*C+k*C*T,(it+pt*H+3*Q*C+4*tt*T+5*k*C*C)/W,(pt+6*Q*H+12*tt*C+20*k*T)/W/W]},vt=(N,E,ut=0)=>{let W={t0:i.t,dur:E,a:In(),v:In(),c:In(),e:In(),b:Float64Array.from(N)};W.e[1]=ut;for(let H=0;H<be;H++)[W.a[H],W.v[H],W.c[H]]=lt(J,H,i.t);J=W},xt=N=>(i.plan[N]||Y(U(N,i.plan)),i.plan[N]),Dt=(N,E)=>{i.off.v[N]+=E},st=N=>{i.cheer=Math.max(i.cheer,N)},_t=(N,E=.5)=>{i.lookTo=N,i.lookHold=i.t+E},Bt=(N,E)=>N.on===E.on&&N.hook===E.hook&&N.w>=.5&&Cf(N.p,E.p)<.02,qt=N=>{if(!(N.fly&&!N.fly.to)){for(let E=0;E<be;E++)i.off.p[E]+=i.q[E]-i.tq[E],i.off.v[E]+=ae(i.vq[E],-.6,.6),i.tq[E]=i.q[E];i.vq.fill(0)}},ht=(N,E,ut,W={})=>{let H=i.foot[N],q=E.c.foot[N],it=q.w>.4&&!W.B;qt(H),i.foot[N]={...q,w:it?1:0,on:null,ramp:0,skip:it?null:i.B.leg[N],fly:{u:0,bad:0,A:oo(i.B.T,i.B.leg[N],l(N),1),B:W.B||(()=>oo(E.B.T,E.B.leg[N],l(N))),t0:i.t,dur:ut,fold:.35,...W,to:it?q:null}}},Lt=(N,E,ut,W={})=>{let H=i.hand[N],q=E.c.hand[N],it=q.w>.4&&!W.B;qt(H),i.hand[N]={...q,w:it?1:0,k:null,g0:H.g,g:H.g,ramp:0,skip:it?null:i.B.arm[N],fly:{a:0,u:0,bad:0,A:zc(i.B.T,i.B.arm[N],l(N),1),B:W.B||(()=>zc(E.B.T,E.B.arm[N],l(N))),t0:i.t,dur:ut,fold:.5,...W,to:it?q:null}}},se=(N,E=.12)=>{let ut=[0,1].filter(W=>!Bt(i.foot[W],N.c.foot[W])||i.foot[W].fly).sort((W,H)=>N.c.foot[H].p[1]-N.c.foot[W].p[1]);return ut.forEach((W,H)=>{let q=N.c.foot[W].p;o(E+H*.26,()=>_t([...q],.36)),o(E+.1+H*.26,()=>ht(W,N,.36))}),E+.46+Math.max(0,ut.length-1)*.26};i.load=(N,E,ut)=>{i.seed=Array.isArray(ut)?7:ut,i.route=Array.isArray(ut)?{...Gf(ut.length,7),spots:ut.map(H=>[H[0],H[1],H[2]||0,H[3]||""])}:Gf(N,ut),i.spots=i.route.spots,i.tiers=[...E],i.i=E.length-1,i.st=gm();for(let H=0;H<E.length;H++){let q=Gc(i.route,H,E[H],i.st,E,i.seed);i.st=Vf(i.st,q,E,i.spots.length),i.move=q.type}r.length=0,Object.assign(i,{fly:null,shake:0,kick:h(0),slow:1,slowTo:1,dim:0,dimTo:0,zoom:0,zoomTo:0,cheer:0,dog:0,tremble:0,smile:0,pump:0,dangle:0,flash:0,flashT:1,busy:!1,glow:0,lastHit:null,blink:0,blinkAt:i.t+2,bag:h(0),holds:i.tiers.map(()=>({wob:0,up:1,spin:h(0),size:h(1)})),off:{p:Array(be).fill(0),v:Array(be).fill(0)}});let W=i.P=Y(w(i.i,i.tiers,i.st));i.q=W.q,i.B=W.B,i.hand=W.c.hand.map(H=>({...H})),i.foot=W.c.foot.map(H=>({...H})),i.tq=Float64Array.from(W.q),i.q=Float64Array.from(W.q),i.vq=In(),i.edge=[],i.dt=0,i.hand.forEach((H,q)=>{H.w||Pt(q)}),J={t0:i.t-9,dur:1,a:W.q,b:W.q,v:In(),c:In(),e:In()},i.chest={p:[...W.B.T.C]},i.hip={p:[...W.B.T.H],was:W.B.T.H[0]},i.view=W.B.T.C,i.cam={p:[.2,i.view[1],0],v:[0,0,0]},i.shakeAt=i.t+6+Math.random()*4,j=i.t+2,i.hair=Array.from({length:5},(H,q)=>({p:Gt(i.view,[0,.3-q*.12,.4]),o:Gt(i.view,[0,.3-q*.12,.4])})),_t(a(Math.min(i.i+1,N-1)),2),[i.yaw,i.pit]=re(),Ut()};let Ut=()=>{X=null,i.plan={},z=i.i<i.spots.length-1?Z():null},re=()=>{let N=i.lookTo;if(N==="cam")return[-1.5,.06];if(N==="crowd")return[1.4,-.05];if(N==="down")return[-.45,-.7];let E=i.B.T.R,ut=Gt(Gt(i.B.T.p,E[1],.62),E[2],-.12),W=he(le(N,ut));return[ae(Math.atan2(W[0],Math.max(.25,-W[2])),-1.2,1.2),ae(Math.asin(W[1]),-.95,.8)]},te=(N,E,ut,W={})=>{let H=W.g||_i.relax,q=()=>{let[it,pt,dt,C=0,T=-.03]=E(N);return{d:he([it[0]*l(N),it[1],it[2]]),r:pt*ge,b:dt,w:C,s:0,p:0,lift:T,fwd:0}};Lt(N,{c:{hand:[{...p,g:H},{...p,g:H}]}},ut,{fold:.3,...W,B:q})},ct=()=>[[.22,-.97,-.06],18,.32,.15],Pt=N=>te(N,ct,.01),It=()=>[[.78,.38,-.22+(i.pump?Math.sin(i.t*13)*.05:0)],48,1.25-(i.pump?Math.sin(i.t*13)*.22:0),0,.28],Ht=(N,E=1)=>{let ut=i.t;return()=>{let W=i.B.T,H=l(N),q=Math.sin((i.t-ut)*5.2+N*.9)*.16*E,it={p:Gt(W.H,Gt(Gt(W.P[0].map(dt=>dt*H*.17),[0,-1,0],1.12-N*.08),W.P[2],.12+q)),w:0,edge:0},pt=In();return pt.set([0,0,0,0,0,0,0,0,0,.15,-.5,.15,-.5,0,0]),oo(W,Fc(n,W,pt,N,it),H)}};i.answer=(N,E,ut)=>{if(i.busy||i.i>=i.spots.length-1)return!1;i.busy=!0,X=N;let W=i.i+1,H=Gc(i.route,W,N,i.st,i.tiers,i.seed,i.force),q=Mv[H.type]||0,it=N?(N===5?.72:.56)+q*.7:.5+q,pt=(N?N===5?1.08:.92:.5)+q,dt=a(W),C=[.55,.6,.75,.8,1,1.35][N],T=yv[N];i.move=H.type,_t(H.heel&&H.type==="heel"?[...H.heel.at,0]:H.toe&&H.type==="toe"?[...H.toe.at,0]:H.type==="high"?[...H.step.at,0]:dt,.3),o(.32,()=>_t(dt,pt)),i.view=Gt(i.view,[0,dt[1]-(W?i.spots[W-1][1]:dt[1]-.3),0]),e.move&&e.move(H.type,W);let Q=i.route.low[W],tt=um(n,i.B),k=Float64Array.from(i.P.q);Q&&!["dyno","dead","lunge","short","high","heel","toe","match","swap","smear","campus"].includes(H.type)&&(k[0]+=ae((Q[0]-tt[0])*.7,-.14,.14),k[1]-=T.sag,k[2]+=T.sag*.4,vt(k,T.push+.1));let et=()=>{let St=i.plan[N];if(!St)return o(.001,et);i.way=St;let L=H.i,$=i.t-.09;St.beats.forEach((at,bt)=>{let Et=Math.max(0,at.at-.09),ft=bt===St.beats.length-1,Ft=[0,1];o(Et,()=>{vt(at.q,at.dur,at.rise||0),i.edge=at.c.foot.map(Rt=>Rt.edge);let K=0,At=at.swap?[H.up,1-H.up]:at.first===1?[1,0]:Ft;for(let Rt of At){let yt=at.c.foot[Rt];if(yt.w<.5?i.foot[Rt].fly&&!i.foot[Rt].fly.to&&!at.cut&&bt&&!ft:Bt(i.foot[Rt],yt))continue;let ne=(at.foot??(ft?.1:.04))+K;K+=at.gap||(at.swap?.1:0),o(ne,()=>ht(Rt,at,at.step||Math.max(.24,Math.min(.5,at.dur-ne-.06)),yt.w<.5&&at.cut?{B:Ht(Rt),dur:.3}:{fold:yt.w<.5?.15:.35}))}at.leave&&o(at.leave-at.at,()=>{Ft.forEach(Rt=>ht(Rt,at,.3,{B:Ht(Rt,1.3),to:null})),i.dangle=1})}),at.hand!==void 0&&(at.both?[0,1]:[at.who??L]).forEach((At,Rt)=>{let yt=at.hand[At]??at.hand;o(Math.max(0,yt-.09),()=>Lt(At,at,at.end?at.end-yt:at.air||T.hand,{fold:at.rush?.25:.5,done:()=>{ft&&!Rt?Tt(St,At):ft||e.grab&&e.grab(W,1,.3,i.hand[At].p)}}))})})};if(o(.09,et),N){let St=H.i;i.fly={k:W,t:N,t0:i.t+.1+q*.5,dur:it-.1-q*.5,from:[dt[0]+(St?2.4:-2.4)*.7,dt[1]-2.6,9],to:dt},N>=4&&(i.dimTo=N===5?1:.45),o(it,()=>{i.fly=null,i.tiers[W]=N,i.holds[W]={wob:0,up:0,spin:{p:[N===5?-7:-3.2],v:[0]},size:{p:[1.45],v:[-4]}},i.shake=C,i.kick.v[0]-=2.6*C,i.flash=1,i.flashT=N,i.lastHit={p:dt,at:i.t,t:N},i.holds.forEach((L,$)=>{$!==W&&(L.wob=.5*C)}),i.dog=1,N===5?(i.slow=.3,o(.16,()=>{i.slowTo=1}),i.zoomTo=1):N===4&&(i.zoomTo=.5),e.hit&&e.hit(W,N,C,dt),E&&E()})}let Tt=(St,L)=>{let $=St.rest,at=l(H.i);i.i=W,i.P=$,i.st=St.end;let bt;if(!N)return Mt(St);if(i.hand[L].k=W,i.holds[W].size.v[0]-=2.4,i.glow=C,st(C),N===4&&(i.tremble=1),e.grab&&e.grab(W,N,C,i.hand[L].p),ut&&ut(),Dt(1,-1.5*T.give),Dt(2,.6*T.give),Dt(3,at*.7*T.give),St.beats.swing){let ft=St.beats.swing;i.dangle=1,vt(ft.q,.4),[0,1].forEach(Ft=>ht(Ft,ft,.4,{fold:0,to:null})),o(.4,()=>{vt($.q,.72),[0,1].forEach(Ft=>ht(Ft,$,.34,{B:Ht(Ft,.8),to:null,fold:0}))}),o(.62,()=>{i.dangle=0}),bt=.62+ot($,.62)}else{let ft=St.beats.keep||0;i.edge=$.c.foot.map(Ft=>Ft.edge),vt($.q,T.sit+.12+ft),bt=se($,.1+ft)}let Et=[0,1].find(ft=>$.c.hand[ft].w>.5&&($.c.hand[ft].k!==i.hand[ft].k||Cf($.c.hand[ft].p,i.hand[ft].p)>.02)&&ft!==L);Et!==void 0&&!i.hand[Et].fly&&(o(.34,()=>{_t($.c.hand[Et].p,.4),Lt(Et,$,.4,{done:()=>{i.hand[Et].k=W,e.grab&&e.grab(W,1,.5,i.hand[Et].p)}})}),bt=Math.max(bt,.8)),N===5&&o(1,()=>{let ft=1-L;if(!i.hand[ft].w||i.hand[ft].fly)return;let Ft=i.hand[ft];_t("cam",1.8),te(ft,It,.4,{g:_i.fist,done:()=>{i.pump=1,st(1),o(.8,()=>{i.pump=0,_t(Ft.p,.4),Lt(ft,$,.42,{done:()=>{i.hand[ft].k=Ft.k}})})}})}),(N===4||N===3)&&o(.95,()=>_t("cam",1)),o(1.1,()=>{i.dimTo=0,i.zoomTo=0}),o(Math.max(bt,N===5?2.75:1.1),rt)},ot=(St,L)=>(o(L,()=>se(St,0)),.8),rt=()=>{i.busy=!1,Ut(),j=i.t+1.5},Mt=St=>{let L=St.rest,$=H.i,at=l($),bt=St.beats.swing;i.shake=.5,i.kick.v[0]-=1.4,i.dog=.8,i.tiers[W]=0,i.holds[W]={wob:0,up:0,spin:h(0),size:h(1)},e.miss&&e.miss(W,i.hand[$].p),E&&E(),ut&&ut(),_t("down",.7);let Et=.42;if(te($,()=>[[.86,-.42+Math.sin(i.t*8)*.06,.12],-12,.75+Math.sin(i.t*9)*.12,-.3],.34,{fold:0}),H.type==="slap"){let ft=Float64Array.from(L.q);ft[1]-=.04,ft[2]+=.1,ft[3]+=at*.3,vt(ft,.4)}else Et=H.type==="barn"?.72:.62,vt(bt.q,H.type==="barn"?.55:.34),H.type==="barn"?[0,1].forEach(ft=>{bt.c.foot[ft].w<.5&&ht(ft,bt,.5,{to:null,fold:0})}):(H.type==="pop"&&(i.off.v[1]-=1.2),[0,1].forEach(ft=>{bt.c.foot[ft].w<.5&&ht(ft,bt,.26,{B:Ht(ft,1.2),to:null,fold:.1})}),i.dangle=1,o(Et,()=>{i.dangle=0}));o(Et,()=>{vt(L.q,.62),o(.1,()=>se(L,.04));let ft=L.c.hand[$];_t(ft.p,.3),o(.06,()=>Lt($,L,.44,{done:()=>{i.hand[$].k=W,e.grab&&e.grab(W,1,.4,i.hand[$].p)}}))}),o(Et+1,rt)};return!0};let Ot=()=>{let[N,E]=i.hand;return i.i<0?1:N.w<.9||E.w<.9||N.fly||E.fly?-1:N.p[1]<E.p[1]?0:1};i.top=()=>{if(i.busy)return;let N=Ot();if(N<0)return;let E=i.hand[N];i.busy=!0,i.cheer=1.4,i.dog=1,i.smile=1,_t("cam",2.6),te(N,It,.42,{g:_i.fist,done:()=>{i.pump=1,o(1.8,()=>{if(i.pump=0,i.i<0){Pt(N),i.busy=!1;return}Lt(N,i.P,.42,{done:()=>{i.hand[N].k=E.k,i.busy=!1}})})}})};let ue=N=>{let E=i.busy?-1:Ot();if(E<0)return!1;i.busy=!0;let ut=l(E),W=i.hand[E],H=i.hand[1-E].p,q=Float64Array.from(i.P.q);i.i>=0&&(q[0]+=ae((H[0]-q[0])*.28,-.12,.12),q[1]-=.02,q[3]-=ut*.1,vt(q,.7));let it=0,pt=C=>Gt(C.H,Gt(Gt(C.P[0].map(T=>T*ut*.06),C.P[1],.05),C.P[2],.3)),dt=N?()=>[[.4,-.7,.56],-72,1.18+(it?Math.sin((i.t-it)*16)*.05:0),-.1]:()=>{let C=it?Math.min(1,(i.t-it)*3):0;return[[.28,-.95,.06],20+Math.sin(i.t*23)*9*C,.34+Math.sin(i.t*23+1)*.1*C,.2+Math.sin(i.t*23)*.3*C]};return o(i.i>=0?.22:0,()=>{_t(N?"down":a(Math.min(i.i+1,i.spots.length-1)),1),te(E,dt,.5,{fold:.4,done:()=>{if(it=i.t,N)for(let C=0;C<3;C++)o(.1+C*.16,()=>e.chalk&&e.chalk(pt(i.B.T)));o(N?.62:1.3,()=>{if(i.i<0){Pt(E),i.busy=!1;return}_t(W.p,.5),vt(i.P.q,.6),Lt(E,i.P,.46,{done:()=>{i.hand[E].k=W.k,i.busy=!1}})})}})}),!0};i.chalk=()=>ue(1),i.shakeOut=()=>ue(0);function Qt(N){for(let[E,ut]of[[i.hand,0],[i.foot,1]])E.forEach((W,H)=>{if(W.fly||!W.w)return;W.sore=Of(N,W,H,ut,d)>3?(W.sore||0)+1:0;let q=ut?"leg":"arm",it=N[q][H],pt=N[q][H]=Ff(n,N.T,it,H,ut,W,d);if(W.sore<2&&(pt===it||Cf(pt.held,W.p)<.03))return;let dt={...W,sore:0},C={c:{hand:[dt,dt],foot:[dt,dt]},B:N};i.regrips=(i.regrips||0)+1,ut?ht(H,C,.2,{fold:.12}):Lt(H,C,.2,{fold:.15,done:()=>{i.hand[H].k=dt.k}})})}function Jt(N){for(let E of[i.hand,i.foot])E.forEach((ut,W)=>{let H=ut.fly;if(!H)return;let q=H.u=Math.min(1,H.u+i.dt/H.dur*(H.to&&H.u>.4&&N<H.t0+H.dur+.5?ae(1.2-H.bad*.3,.1,1):1));if(H.to&&q<1)ut.ramp=kn(.3,.97,q);else if(H.to){let it=E[W]={...H.to,a:ut.a,l:ut.l};E===i.foot&&it.on==="hold"&&e.step&&e.step(it.p),H.done&&H.done()}else if(q>=1&&H.done){let it=H.done;H.done=null,it()}});i.foot.forEach((E,ut)=>{let W=i.edge[ut];!E.fly&&W!==void 0&&E.edge!==W&&(E.edge+=ae(W-E.edge,-i.dt*6,i.dt*6))})}function me(N,E){i.foot.forEach((ut,W)=>{let H=ut.fly;if(!H)return;let q=H.u;H.to&&(H.bad=Of(N,ut,W,1,d)),N.leg[W]=om(n,N.T,W,H.A,H.to?oo(N.T,N.leg[W],l(W)):H.B(),em(q),H.fold*Math.sin(Math.PI*q),H.to?N.leg[W].toe:null,d),H.to||(ut.skip=N.leg[W])}),i.hand.forEach((ut,W)=>{let H=ut.fly;if(!H)return;let q=H.u;H.to&&(H.bad=Of(N,ut,W,0,d));let it=H.to?_i.open:ut.g0,pt=H.to?H.to.g:H.g||_i.relax;N.arm[W]=lm(n,N.T,W,H.A,H.to?zc(N.T,N.arm[W],l(W)):H.B(),em(q),H.fold*Math.sin(Math.PI*q),ut.part,d,H),H.to||(ut.skip=N.arm[W]),ut.g=q<.3?hn(ut.g0,H.to?it:pt,q/.3):q<.7?H.to?it:pt:H.to?hn(it,pt,(q-.7)/.3):pt})}return i.step=N=>{i.slow=ke(i.slow,i.slowTo,1-Math.exp(-N*5));let E=i.dt=N*i.slow;i.t+=E;let ut=i.t;Jt(ut);for(let k=0;k<r.length;k++)if(r[k][0]<=ut){let et=r[k][1];r.splice(k--,1),et()}if(z){X!==null&&!i.plan[X]&&(z=U(X,i.plan),X=null);let k=D(),et=i.busy?5:3;do z.next().done&&(z=null);while(z&&D()-k<et)}let W=(k,et,Tt)=>{i[k]=ke(i[k],et,1-Math.exp(-E*Tt))};W("shake",0,6),W("dim",i.dimTo,7),W("zoom",i.zoomTo,4),W("cheer",0,1.1),W("dog",0,.8),W("tremble",0,.9),W("smile",i.t<i.lookHold&&i.lookTo==="cam"?1:.15,3),W("flash",0,6),W("glow",0,3),f(i.kick,[0],420,11,E);for(let k of i.holds)k.wob*=Math.exp(-E*5),k.up=Math.min(1,k.up+E*2.5),f(k.spin,[0],150,15,E),f(k.size,[1],320,17,E);if(!i.busy&&ut>j){j=ut+2.4+Math.random()*1.8,B=-B;let k=Float64Array.from(i.P.q),et=.5+Math.random()*.5;k[0]+=B*.055*et,k[1]-=.02*et,k[3]+=B*.1*et,k[5]-=B*.03*et,vt(k,1.5),Math.random()<.5&&_t(a(Math.min(i.i+1,i.spots.length-1)),1.6)}if(!i.busy&&i.i>=0&&ut>i.shakeAt&&(i.shakeAt=ut+8+Math.random()*6,ue(Math.random()<.3)),ut>i.lookHold){let k=Math.min(i.i+1,i.spots.length-1),et=Math.random();_t(et<.55?a(k):et<.7?"cam":et<.85?"crowd":a(Math.max(0,i.i)),1.4+Math.random()*2)}f(i.off,Array(be).fill(0),95,15,E);let H=In();for(let k=0;k<be;k++)H[k]=lt(J,k,ut)[0]+i.off.p[k];let q=Math.sin(ut*2.1);H[6]+=q*.012,H[1]+=q*.004,i.tremble>.02&&(H[13]+=Math.sin(ut*61)*i.tremble*.03,H[0]+=Math.sin(ut*73)*i.tremble*.004);let it=Float64Array.from(i.q);for(let k=0;k<be;k++)it[k]+=H[k]-i.tq[k];let pt={q:In(),w:In()},dt=i.calm*Math.min(2,1/60/Math.max(E,.001));for(let k=0;k<be;k++){let et=tT[k]**2,Tt=et*dt;pt.q[k]=(H[k]*et+it[k]*Tt)/(et+Tt),pt.w[k]=Math.sqrt(et+Tt)}let C=Ir(n,it,{hand:i.hand,foot:i.foot},d,pt,2,1e-4);for(let k=0;k<be;k++)i.vq[k]=(C.q[k]-i.q[k]-H[k]+i.tq[k])/Math.max(E,.001);i.tq=H,i.q=C.q,i.B={T:C.B.T,leg:[...C.B.leg],arm:[...C.B.arm]},i.hand.forEach((k,et)=>{k.skip||(k.a=i.B.arm[et].t2,k.l=i.B.arm[et].lat)}),Qt(i.B),me(i.B,ut),i.hand.forEach((k,et)=>{k.fly&&(i.B.arm[et]=Ff(n,i.B.T,i.B.arm[et],et,0,k,d))}),i.foot.forEach((k,et)=>{k.fly&&(i.B.leg[et]=Ff(n,i.B.T,i.B.leg[et],et,1,k,d))}),i.cost=C.cost,C.cost>2&&(J.t0+=E*Math.min(.85,(C.cost-2)/8)),i.chest.p=C.B.T.C,i.hip.p=C.B.T.H;let T=(i.hip.p[0]-i.hip.was)/Math.max(E,.001);i.hip.was=i.hip.p[0],f(i.bag,[-ae(T,-3,3)*.28+Math.sin(ut*.9)*.05],70,5,E);{let[k,et]=re(),Tt=i.q[3]+i.q[8],ot=(rt,Mt,St)=>rt+ae((Mt-rt)*(1-Math.exp(-E*9)),-St*E,St*E);i.yaw=ae(ot(i.yaw,k,6),Tt-1.12,Tt+1.12),i.pit=ot(i.pit,et,4.5)}ut>i.blinkAt&&(i.blink=1,i.blinkAt=ut+1.6+Math.random()*3),i.blink=Math.max(0,i.blink-E*7);let Q=i.fly,tt=[i.chest.p[0]*.3+.12,i.view[1],0];if((Q||i.lastHit&&ut-i.lastHit.at<.7)&&(tt[1]+=.2),f(i.cam,tt,26,10,E),i.hairRoot){let k=i.hair;k[0].p=[...i.hairRoot];for(let et=1;et<k.length;et++){let Tt=k[et],ot=le(Tt.p,Tt.o);Tt.o=[...Tt.p],Tt.p=Gt(Gt(Tt.p,ot,.93),[Math.sin(ut*1.3+et)*.02,-9,0],E*E);let rt=le(Tt.p,k[et-1].p),Mt=ei(rt)||1;Tt.p=Gt(k[et-1].p,rt,.125/Mt)}}return E},i.still=()=>{i.hairRoot&&i.hair.forEach((N,E)=>{N.p=Gt(i.hairRoot,[0,-.125*E,0]),N.o=[...N.p]})},i.body=()=>{let N=Math.cos(i.pit);return{B:i.B,look:[Math.sin(i.yaw)*N,Math.sin(i.pit),-Math.cos(i.yaw)*N],grip:i.hand.map(E=>E.g),flex:i.foot.map((E,ut)=>E.on==="mat"?ae(-i.q[10+ut*2],0,.6):E.on==="wall"?.35:0),hair:i.hair.map(E=>E.p),bag:i.bag.p[0]}},i.ground=d,i.tilt=c,i.at=a,i.try=(N,E,ut,W)=>{i.load(7,N,ut),i.force=W;let H=xt(E);return i.force=null,H},i}var ni=Uint8Array,lo=Uint16Array,eT=Int32Array,bv=new ni([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wv=new ni([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),nT=new ni([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Tv=function(s,t){for(var e=new lo(31),n=0;n<31;++n)e[n]=t+=1<<s[n-1];for(var i=new eT(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)i[r]=r-e[n]<<5|n;return{b:e,r:i}},Av=Tv(bv,2),Ev=Av.b,iT=Av.r;Ev[28]=258,iT[258]=28;var Rv=Tv(wv,0),sT=Rv.b,qT=Rv.r,_m=new lo(32768);for(Ie=0;Ie<32768;++Ie)ys=(Ie&43690)>>1|(Ie&21845)<<1,ys=(ys&52428)>>2|(ys&13107)<<2,ys=(ys&61680)>>4|(ys&3855)<<4,_m[Ie]=((ys&65280)>>8|(ys&255)<<8)>>1;var ys,Ie,Vc=(function(s,t,e){for(var n=s.length,i=0,r=new lo(t);i<n;++i)s[i]&&++r[s[i]-1];var a=new lo(t);for(i=1;i<t;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(e){o=new lo(1<<t);var l=15-t;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=t-s[i],u=a[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[_m[u]>>l]=c}else for(o=new lo(n),i=0;i<n;++i)s[i]&&(o[i]=_m[a[s[i]-1]++]>>15-s[i]);return o}),Hc=new ni(288);for(Ie=0;Ie<144;++Ie)Hc[Ie]=8;var Ie;for(Ie=144;Ie<256;++Ie)Hc[Ie]=9;var Ie;for(Ie=256;Ie<280;++Ie)Hc[Ie]=7;var Ie;for(Ie=280;Ie<288;++Ie)Hc[Ie]=8;var Ie,Cv=new ni(32);for(Ie=0;Ie<32;++Ie)Cv[Ie]=5;var Ie;var rT=Vc(Hc,9,1);var aT=Vc(Cv,5,1),xm=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},zi=function(s,t,e){var n=t/8|0;return(s[n]|s[n+1]<<8)>>(t&7)&e},vm=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},oT=function(s){return(s+7)/8|0},lT=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new ni(s.subarray(t,e))};var cT=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ki=function(s,t,e){var n=new Error(t||cT[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,ki),!e)throw n;return n},hT=function(s,t,e,n){var i=s.length,r=n?n.length:0,a=i*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,x=t.m,m=t.n;if(!i||h&&!d)return o?new ni(0):e.subarray(0,t.b||0);o&&(e=new ni(i*3));var g=function(Ut){var re=e.length;if(Ut>re){var te=new ni(Math.max(re*2,Ut));te.set(e),e=te}};do{if(!d){h=zi(s,u,1);var v=zi(s,u+1,3);if(u+=3,v)if(v==1)d=rT,p=aT,x=9,m=5;else if(v==2){var b=zi(s,u,31)+257,_=zi(s,u+10,15)+4,w=b+zi(s,u+5,31)+1;u+=14;for(var P=new ni(w),R=new ni(19),D=0;D<_;++D)R[nT[D]]=zi(s,u+D*3,7);u+=_*3;for(var Y=xm(R),U=(1<<Y)-1,Z=Vc(R,Y,1),D=0;D<w;){var J=Z[zi(s,u,U)];u+=J&15;var S=J>>4;if(S<16)P[D++]=S;else{var X=0,z=0;for(S==16?(z=3+zi(s,u,3),u+=2,X=P[D-1]):S==17?(z=3+zi(s,u,7),u+=3):S==18&&(z=11+zi(s,u,127),u+=7);z--;)P[D++]=X}}var j=P.subarray(0,b),B=P.subarray(b);x=xm(j),m=xm(B),d=Vc(j,x,1),p=Vc(B,m,1)}else ki(1);else{var S=oT(u)+4,M=s[S-4]|s[S-3]<<8,A=S+M;if(A>i){l&&ki(0);break}c&&g(f+M),e.set(s.subarray(S,Math.min(A,S+e.length-f)),f),t.b=f+=M,t.p=u=A*8,t.f=h;continue}if(u>a){l&&ki(0);break}}c&&g(f+131072);for(var lt=(1<<x)-1,vt=(1<<m)-1,xt=u;;xt=u){var X=d[vm(s,u)&lt],Dt=X>>4;if(u+=X&15,u>a){l&&ki(0);break}if(X||ki(2),Dt<256)e[f++]=Dt;else if(Dt==256){xt=u,d=null;break}else{var st=Dt-254;if(Dt>264){var D=Dt-257,_t=bv[D];st=zi(s,u,(1<<_t)-1)+Ev[D],u+=_t}var Bt=p[vm(s,u)&vt],qt=Bt>>4;Bt||ki(3),u+=Bt&15;var B=sT[qt];if(qt>3){var _t=wv[qt];B+=vm(s,u)&(1<<_t)-1,u+=_t}if(u>a){l&&ki(0);break}c&&g(f+131072);var ht=f+st;if(f<B){var Lt=r-B,se=Math.min(B,ht);for(Lt+f<0&&ki(3);f<se;++f)e[f]=n[Lt+f]}for(;f<ht;++f)e[f]=e[f-B]}}t.l=d,t.p=xt,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=p,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&o?lT(e,0,f):e.subarray(0,f)};var uT=new ni(0);var fT=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&ki(6,"invalid gzip data");var t=s[3],e=10;t&4&&(e+=(s[10]|s[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!s[e++]);return e+(t&2)},dT=function(s){var t=s.length;return(s[t-4]|s[t-3]<<8|s[t-2]<<16|s[t-1]<<24)>>>0};function Iv(s,t){var e=fT(s),n=s.length-e-8,i=dT(s);return(n<0||i>n*1032)&&ki(6,"invalid gzip data"),hT(s.subarray(e,-8),{i:2},t&&t.out||new ni(i),t&&t.dictionary)}var pT=typeof TextDecoder<"u"&&new TextDecoder,mT=0;try{pT.decode(uT,{stream:!0}),mT=1}catch{}function Mm(s){let t=Iv(new Uint8Array(s)),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),i=n.S/2,r=n.v,a=new ArrayBuffer(r*n.S+n.i*2+2),o=new Int16Array(a),l=4+e,c=(h,u,f)=>{let d=0;for(let p=0;p<h;p++)d=d+(t[l+p]|t[l+h+p]<<8)&65535,o[u+p*f]=d;l+=h*2};for(let h=0;h<i;h++)c(r,h,i);return c(n.i,r*i,1),{b:a,h:n}}function Wf(s){let{b:t,h:e}=Mm(s),n=e.v,i=0,r=24,a=new Float32Array(n*3),o=new Int8Array(n*4),l=new Uint16Array(n*2),c=new Uint8Array(n*4),h=new Uint8Array(n*4),u=new Uint8Array(n*4),f=new Int16Array(t,i,n*r/2),d=new Int8Array(t,i,n*r),p=new Uint8Array(t,i,n*r),x=new Uint16Array(t,i,n*r/2);for(let v=0;v<n;v++){let S=v*r,M=S>>1;for(let A=0;A<3;A++)a[v*3+A]=f[M+A]/e.s,o[v*4+A]=d[S+8+A];c[v*4]=p[S+6],c[v*4+1]=p[S+7],l[v*2]=x[M+6],l[v*2+1]=x[M+7];for(let A=0;A<4;A++)h[v*4+A]=p[S+16+A],u[v*4+A]=p[S+20+A]}let m=new oe,g=(v,S,M,A)=>m.setAttribute(v,new xe(S,M,A));return g("position",a,3),g("normal",o,4,!0),g("uv",l,2,!0),g("ao",c,4,!1),g("bi",h,4),g("bw",u,4,!0),m.setIndex(new xe(new Uint16Array(t,n*r,e.i),1)),{g:m,h:e}}var Wc="vec3 qr(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); } void bend(vec4 a0, vec4 a1, vec4 b0, vec4 b1, vec4 c0, vec4 c1, vec4 d0, vec4 d1, vec4 w, inout vec3 p, inout vec3 n){ w.yzw*=sign(vec3(dot(a0,b0),dot(a0,c0),dot(a0,d0))+1e-9); vec4 r=a0*w.x+b0*w.y+c0*w.z+d0*w.w, d=a1*w.x+b1*w.y+c1*w.z+d1*w.w; float l=1./length(r); r*=l; d*=l; p=qr(r,p)+2.*(r.w*d.xyz-d.w*r.xyz+cross(r.xyz,d.xyz)); n=qr(r,n); }",Yn=[[1,0,0],[0,1,0],[0,0,1]],ym=(s,t,e)=>nn(he(hn(s[1],t[1],e)),hn(s[2],t[2],e));function Xf(s){let t=s.joints,e=Nf(t),n=Object.fromEntries(s.bones.map((d,p)=>[d,p])),i=d=>d in n,r=new Float32Array(s.bones.length*8),a={},o=(d,p,x,m,g)=>{let v=[0,0,0,0,0,0,0,0,0];for(let R=0;R<3;R++)for(let D=0;D<3;D++)v[R*3+D]=m[0][R]*p[0][D]+m[1][R]*p[1][D]+m[2][R]*p[2][D];let S=[0,1,2].map(R=>g[R]-v[R*3]*x[0]-v[R*3+1]*x[1]-v[R*3+2]*x[2]);a[d]={m:v,t:S};let M=v[0]+v[4]+v[8],A,b,_,w;if(M>0){let R=Math.sqrt(M+1)*2;w=R/4,A=(v[7]-v[5])/R,b=(v[2]-v[6])/R,_=(v[3]-v[1])/R}else if(v[0]>v[4]&&v[0]>v[8]){let R=Math.sqrt(1+v[0]-v[4]-v[8])*2;w=(v[7]-v[5])/R,A=R/4,b=(v[1]+v[3])/R,_=(v[2]+v[6])/R}else if(v[4]>v[8]){let R=Math.sqrt(1+v[4]-v[0]-v[8])*2;w=(v[2]-v[6])/R,A=(v[1]+v[3])/R,b=R/4,_=(v[5]+v[7])/R}else{let R=Math.sqrt(1+v[8]-v[0]-v[4])*2;w=(v[3]-v[1])/R,A=(v[2]+v[6])/R,b=(v[5]+v[7])/R,_=R/4}let P=n[d]*8;r[P]*A+r[P+1]*b+r[P+2]*_+r[P+3]*w<0&&(A=-A,b=-b,_=-_,w=-w),r[P]=A,r[P+1]=b,r[P+2]=_,r[P+3]=w,r[P+4]=.5*(S[0]*w+S[1]*_-S[2]*b),r[P+5]=.5*(S[1]*w+S[2]*A-S[0]*_),r[P+6]=.5*(S[2]*w+S[0]*b-S[1]*A),r[P+7]=-.5*(S[0]*A+S[1]*b+S[2]*_)},l=(d,p)=>{let{m:x,t:m}=a[d];return[0,1,2].map(g=>x[g*3]*p[0]+x[g*3+1]*p[1]+x[g*3+2]*p[2]+m[g])},c=[".L",".R"].map(d=>{let p=R=>t[R+d],x=p("upperarm01"),m=p("lowerarm01"),g=p("wrist"),v=p("upperleg01"),S=p("lowerleg01"),M=p("foot"),A=(R,D)=>he(le(D,R)),b=A(x,m),_=A(m,g),w=gv(t,d),P=i("finger2-1"+d)&&[1,2,3,4,5].map(R=>[1,2,3].map(D=>{let Y=p(`finger${R}-${D}`),U=D<3?p(`finger${R}-${D+1}`):t[`finger${R}-3${d}^`];return{a:Y,R:nn(A(Y,U),w.R[2])}}));return{s:d,sh:x,el:m,wr:g,hj:v,kn:S,an:M,toe:p("toe3-1"),t1:b,t2:_,e:_e(le(m,hn(x,g,.5)),he(le(g,x))),HD:w,F:P,k1:A(v,S),k2:A(S,M)}}),h=[0,2.8,.1],u=Yn;function f(d){let{T:p,leg:x,arm:m}=d.B,g=p.P;for(let U of["root","pelvis.L","pelvis.R"])o(U,Yn,e.H0,p.P,p.H);e.SP.forEach((U,Z)=>o(U,Yn,t[U],p.sp[Z].R,p.sp[Z].p));let v=Cn(p.R,he(d.look)),S=ae(Math.atan2(v[0],-v[2]),-66*ge,66*ge),M=ae(Math.asin(ae(v[1],-1,1)),-46*ge,56*ge),A=d.tip||0,b=U=>Ae(p.R,We(We(We(U,[0,0,1],A),[1,0,0],M),[0,1,0],-S)),_=Yn.map(b),w=ym(p.R,_,.3),P=ym(p.R,_,.62),R=Gt(p.p,Ae(p.R,le(t.neck01,t.spine01))),D=Gt(R,Ae(w,le(t.neck02,t.neck01)));o("neck01",Yn,t.neck01,w,R),o("neck02",Yn,t.neck02,P,D);let Y=Gt(D,Ae(P,le(t.head,t.neck02)));if(o("head",Yn,t.head,_,Y),u=_,t.knot&&(h=l("head",t.knot)),i("tail1")){let U=d.hair,Z=.47/3,J=[Xe([0,-1,0],[0,0,1]),[0,-1,0],[0,0,1]],X=p.R[2],z=[h];for(let j=1;j<4;j++){let B=U?Gt(U[Math.min(j,U.length-1)],le(h,U[0])):Gt(z[j-1],[0,-1,.1],Z);j===1&&(B=Gt(B,_[2],.05));let lt=ze(le(B,p.C),X),vt=.2;lt<vt&&(B=Gt(B,X,vt-lt)),z.push(Gt(z[j-1],he(le(B,z[j-1])),Z))}for(let j=0;j<3;j++)o("tail"+(j+1),J,[t.knot[0],t.knot[1]-j*Z,t.knot[2]+.03],nn(he(le(z[j+1],z[j])),_[2]),z[j])}if(i("bag")){let U=p.P,Z=(d.bag||0)*1.3;o("bag",Yn,t.bag,nn(he(Gt(U[1],U[0],Z)),U[2]),Gt(p.H,Ae(U,le(t.bag,e.H0))))}c.forEach((U,Z)=>{let J=Z?1:-1,X=U.s,z=m[Z],j=Yn.map(Jt=>Ae(p.R,We(We(Jt,[0,0,1],J*z.lift),[0,1,0],J*z.fwd)));o("clavicle"+X,Yn,t["clavicle"+X],j,z.cl);let B=Jt=>_s(Ae(j,U.t1),z.t1,Ae(j,Jt)),lt=_e(B(U.e),z.t1),vt=Ws(lt,_e(z.e,z.t1),z.t1),xt=nn(U.t1,U.e),Dt=Jt=>nn(z.t1,We(lt,z.t1,vt*Jt)),st=Dt(.3),_t=Yn.map(Jt=>Ae(st,Cn(xt,Jt)));o("shoulder01"+X,Yn,U.sh,ym(j,_t,.35),z.sh),o("upperarm01"+X,xt,U.sh,st,z.sh),o("upperarm02"+X,xt,U.sh,Dt(.85),z.sh);let Bt=nn(U.t2,U.e),qt=nn(z.t2,z.e),ht=_e(U.HD.R[2],U.t2),Lt=Ws(Ae(qt,Cn(Bt,ht)),_e(z.R[2],z.t2),z.t2),se=Jt=>nn(z.t2,We(qt[2],z.t2,Lt*Jt));if(o("lowerarm01"+X,Bt,U.el,se(.22),z.el),o("lowerarm02"+X,Bt,U.el,se(.78),z.el),o("wrist"+X,U.HD.R,U.wr,z.R,z.wr),U.F)for(let Jt of xv(U.HD,d.grip?d.grip[Z]:_i.relax)){let me=U.F[Jt.f][Jt.n],N=E=>Ae(z.R,[E[0]*J,E[1],E[2]]);o(`finger${Jt.f+1}-${Jt.n+1}${X}`,me.R,me.a,nn(N(Jt.t),N(Jt.z)),Gt(z.wr,N(Jt.a)))}let Ut=x[Z],re=_e(_s(Ae(p.P,U.k1),Ut.t1,Ae(p.P,[0,0,-1])),Ut.t1),te=Ws(re,_e(Ut.e,Ut.t1),Ut.t1),ct=nn(U.k1,[0,0,-1]),Pt=Jt=>nn(Ut.t1,We(re,Ut.t1,te*Jt));o("upperleg01"+X,ct,U.hj,Pt(.5),Ut.hj),o("upperleg02"+X,ct,U.hj,Pt(.92),Ut.hj);let It=nn(U.k2,[0,0,-1]),Ht=nn(Ut.t2,Ut.e),Ot=Ae(Ut.F,_e([0,0,-1],U.k2)),ue=ae(Ws(Ht[2],_e(Ot,Ut.t2),Ut.t2),-.6,.6);o("lowerleg01"+X,It,U.kn,Ht,Ut.kn),o("lowerleg02"+X,It,U.kn,nn(Ut.t2,We(Ht[2],Ut.t2,ue*.6)),Ut.kn),o("foot"+X,Yn,U.an,Ut.F,Ut.an);let Qt=d.flex?d.flex[Z]:0;o("toe"+X,Yn,U.toe,Qt?Ut.F.map(Jt=>We(Jt,Ut.F[0],Qt)):Ut.F,l("foot"+X,U.toe))})}return{dq:r,update:f,sk:e,J:t,H:c.map(d=>d.HD),get hairRoot(){return h},get head(){return u},joint:l}}function Pv(s){let{b:t,h:e}=Mm(s),n=16,i=e.v,r=new Float32Array(i*3),a=new Int8Array(i*4),o=new Uint16Array(i*2),l=new Uint8Array(i*4),c=new Int16Array(t),h=new Int8Array(t),u=new Uint8Array(t),f=new Uint16Array(t);for(let p=0;p<i;p++){let x=p*n;for(let m=0;m<3;m++)r[p*3+m]=c[x/2+m]/e.s,a[p*4+m]=h[x+8+m];l[p*4]=u[x+6],o[p*2]=f[x/2+6],o[p*2+1]=f[x/2+7]}let d=new oe;return d.setAttribute("position",new xe(r,3)),d.setAttribute("normal",new xe(a,4,!0)),d.setAttribute("uv",new xe(o,2,!0)),d.setAttribute("ao",new xe(l,4)),d.setIndex(new xe(new Uint16Array(t,i*n,e.i),1)),{g:d,h:e}}function Sm(s,t,e,n=3.3){let i=new Te(t,e);return i.frustumCulled=!1,i.renderOrder=n,i.matrixAutoUpdate=!1,s.sc.add(i),i}function Lv(s,t,e){let n=[],i=[],r=[],a=[];t.forEach((l,c)=>{l.forEach((h,u)=>{n.push(...h),r.push(0,0,1),i.push(u===1||u===2?1:0,u>1?1:0)}),a.push(c*4,c*4+1,c*4+2,c*4,c*4+2,c*4+3)});let o=new oe;return o.setAttribute("position",new kt(n,3)),o.setAttribute("normal",new kt(r,3)),o.setAttribute("uv",new kt(i,2)),o.setAttribute("ao",new Ii(new Uint8Array(n.length/3*4),4)),o.setIndex(a),Sm(s,o,e,8)}function Dv(s,t,e,n,i=5){let r=xs,a=new Float32Array(t*3),o=new Float32Array(t);for(let h=0;h<t;h++){for(let u=0;u<3;u++)a[h*3+u]=s.R(e[u][0],e[u][1]);o[h]=s.rnd()}let l=new r.BufferGeometry;l.setAttribute("position",new r.BufferAttribute(a,3)),l.setAttribute("b",new r.BufferAttribute(o,1));let c=new r.Points(l,new r.ShaderMaterial({transparent:!0,depthWrite:!1,blending:r.AdditiveBlending,uniforms:s.U,vertexShader:`attribute float b; uniform float uT; uniform vec2 uRes; varying float a; void main(){ vec3 p=position+vec3(sin(uT*.11+b*40.),sin(uT*.17+b*70.)*.7-mod(uT*.03+b,1.)*.4,cos(uT*.13+b*50.))*.5; a=.35+.65*pow(.5+.5*sin(uT*(.6+b)+b*60.),2.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uRes.y*${(i/1e3).toFixed(4)}*(.5+b)*6./-m.z; }`,fragmentShader:`precision highp float; varying float a; void main(){ float r=length(gl_PointCoord-.5)*2.; ${n} }`}));return c.frustumCulled=!1,c.renderOrder=8,s.sc.add(c),c}var gT=(s,t,e)=>{let n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5;return n-Math.floor(n)},bm=(s,t,e)=>{let n=Math.floor(s),i=Math.floor(t),r=Math.floor(e),a=f=>f*f*(3-2*f),o=a(s-n),l=a(t-i),c=a(e-r),h=(f,d,p)=>f+(d-f)*p,u=(f,d,p)=>gT(n+f,i+d,r+p);return h(h(h(u(0,0,0),u(1,0,0),o),h(u(0,1,0),u(1,1,0),o),l),h(h(u(0,0,1),u(1,0,1),o),h(u(0,1,1),u(1,1,1),o),l),c)},Nv=(s,t)=>{let e=t*(s.length-1),n=Math.min(s.length-2,Math.floor(e)),i=e-n,r=a=>s[Math.max(0,Math.min(s.length-1,a))];return s[0].map((a,o)=>{let l=r(n-1)[o],c=r(n)[o],h=r(n+1)[o],u=r(n+2)[o];return .5*(2*c+(h-l)*i+(2*l-5*c+4*h-u)*i*i+(3*c-l-3*h+u)*i*i*i)})};function wm(s,t,e,n=.012){let i=[],r=[],a=[];for(let l=0;l<=s;l++)for(let c=0;c<=t;c++){let[h,u,f,d=1,p=0]=e(l/s,c/t),x=Math.min(1,f*14);if(i.push(h+(bm(h*7+3,u*7,f*7)-.5)*n*2.4*x,u+(bm(h*7,u*7+9,f*7)-.5)*n*2.4*x,f+(bm(h*9,u*9,f*9+5)-.5)*n*x),r.push(d*255,0,p*255,0),l<s&&c<t){let m=l*(t+1)+c,g=m+t+1;a.push(m,g,m+1,g,g+1,m+1)}}let o=new oe;return o.setAttribute("position",new kt(i,3)),o.setAttribute("ao",new Ii(r,4)),o.setIndex(a),o.computeVertexNormals(),o}var Uv=(s,t)=>{let e=s.attributes.normal,n=e.count/(t+1);for(let i=0;i<n;i++){let r=i*(t+1),a=r+t,o=[e.getX(r)+e.getX(a),e.getY(r)+e.getY(a),e.getZ(r)+e.getZ(a)],l=Math.hypot(...o)||1;e.setXYZ(r,o[0]/l,o[1]/l,o[2]/l),e.setXYZ(a,o[0]/l,o[1]/l,o[2]/l)}return s},xT=s=>{let t=s.index.array;for(let e=0;e<t.length;e+=3){let n=t[e];t[e]=t[e+1],t[e+1]=n}return s.computeVertexNormals(),s},qf=(s,t,e,n=.5,i)=>xT(wm(Math.max(26,s.length*3),30,(r,a)=>{let o=Math.sin((a-.5)*Math.PI),l=Math.pow(Math.max(0,1-o*o),n*.5),[c,h,u,f]=Nv(s,r);return[o*t,c*(.34+.66*l)+e*(1-l)+(i?i(r)*o*o:0),h*l,u,f*l]})),qc=(s,t=20,e=40)=>Uv(wm(t,e,(n,i)=>{let r=i*6.2832;return s(n,Math.cos(r),Math.sin(r),r)}),e);function Pr(s,t,e,n=0,i=.046){let r=Uv(wm(5,12,(o,l)=>{let c=-l*6.2832,h=[[.052,-.02,1],[.052,.012,1],[.04,.016,1],[.026,.014,.5],[.022,-.012,.12],[0,-.012,.1]][Math.round(o*5)];return[Math.cos(c)*h[0],Math.sin(c)*h[0],h[1],h[2]]},0),12);{let o=r.index.array;for(let l=0;l<o.length;l+=3){let c=o[l];o[l]=o[l+1],o[l+1]=c}for(let l=0,c=r.attributes.normal;l<c.count*3;l++)c.array[l]*=-1}let a=r.attributes.ao;for(let o=0;o<a.count;o++)a.setY(o,1);return r.scale(i/.046,i/.046,1),r.rotateX(n),r.translate(s,t,e),r}function Xs(s){let t=[],e=[],n=[],i=[],r=0;for(let o of s)t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),n.push(...o.attributes.ao.array),i.push(...[...o.index.array].map(l=>l+r)),r+=o.attributes.position.count;let a=new oe;return a.setAttribute("position",new kt(t,3)),a.setAttribute("normal",new kt(e,3)),a.setAttribute("ao",new Ii(n,4)),a.setIndex(i),a}var Xc=s=>()=>s().scale(.86,.86,.86),Fv={1:Xc(()=>Xs([qf([[-.27,0,.55,0],[-.285,.08,.7,0],[-.235,.2,.85,0],[-.145,.295,.95,0],[-.045,.35,1,.2],[.03,.36,1,.8],[.064,.328,1,1],[.04,.29,.85,1],[-.04,.268,.4,.5],[-.115,.235,.12,.2],[-.142,.18,.06,.1],[-.115,.125,.05,.1],[-.02,.1,.05,.1],[.13,.092,.1,0],[.185,.1,.8,.2],[.27,.094,1,.1],[.315,.045,1,0],[.32,0,.9,0]],.45,-.02,.62,s=>.15*Math.exp(-(((s-.36)/.13)**2))+.09*Math.max(0,s-.6)/.4),Pr(0,.235,.108,.05)])),2:Xc(()=>Xs([qc((s,t,e)=>{let n=Math.cos(s*3.1416*.5),i=Math.sin(s*3.1416*.5),r=e*i,a=t*i,o=.092+.115*r*r+.02*Math.sin(r*5+1);return[a*o*1.02,r*.435,n*.3*(.95+.1*r)+.12*Math.min(1,(1-s)*12),.55+.45*Math.min(1,(1-s)*4),Math.exp(-r*r*3)*.9]}),Pr(0,.22,.395,.1)])),3:Xc(()=>Xs([qc((s,t,e,n)=>{let i=Math.sin(s*1.5708),r=Math.cos(s*1.5708),a=1+.025*Math.sin(n*3+1);return[t*i*.462*a,e*i*.33*a,r*.25+.06*Math.min(1,(1-s)*10),.5+.5*Math.min(1,(1-s)*4),Math.max(0,e*i+.25)*.9]}),Pr(.02,-.12,.285,.28)])),4:Xc(()=>Xs([qf([[-.18,0,.55,0],[-.185,.07,.75,0],[-.12,.175,.95,0],[-.01,.238,1,.2],[.06,.266,1,.8],[.09,.262,1,1],[.092,.23,.95,1],[.082,.17,.8,.9],[.084,.1,.7,.5],[.1,.05,.8,.2],[.105,0,.7,0]],.47,0,1.05),Pr(0,-.075,.19,.35)])),5:Xc(()=>Xs([qc((s,t,e,n)=>{let i=1+.05*Math.sin(n*2+.6)+.03*Math.sin(n*5),[r,a,o,l]=Nv([[.325,0,.55,0],[.32,.07,.75,0],[.285,.15,.95,0],[.23,.215,1,.2],[.175,.256,1,.8],[.14,.262,1,1],[.115,.238,.8,1],[.102,.18,.35,.6],[.096,.1,.12,.2],[.05,.08,.06,0],[0,.08,.05,0]],1-s),c=1+(i-1)*Math.min(1,Math.max(0,(r-.12)*8));return[t*r*c,e*r*c,a,o,l]},26,40),Pr(0,.22,.2,-.6,.03)]))},Ov=[()=>Xs([qc((s,t,e)=>{let n=Math.sin(s*1.5708),i=Math.cos(s*1.5708);return[t*n*.15,e*n*.11,i*.1+.01,.5+.5*Math.min(1,(1-s)*4),.3]},8,18)]),()=>Xs([qf([[-.12,0,.55,0],[-.12,.06,.8,0],[-.05,.12,1,0],[.03,.13,1,.7],[.05,.1,.95,1],[.055,0,.7,0]],.42,.02,.6),Pr(.2,-.05,.1,.3,.036)]),()=>Xs([qc((s,t,e,n)=>{let i=Math.sin(s*1.5708),r=Math.cos(s*1.5708),a=1+.16*Math.cos(3*n+.5);return[t*i*.27*a,e*i*.27*a,r*.15+.01,.5+.5*Math.min(1,(1-s)*4),Math.max(0,e*i)*.6]},10,30),Pr(.04,-.04,.155,.1,.038)])],Bv=()=>qf([[-.075,0,.6,0],[-.07,.045,.8,0],[-.03,.085,.95,0],[.02,.1,1,.2],[.045,.092,1,.5],[.052,.06,.95,.5],[.056,0,.75,0]],.125,0,.8);var Dr=16,Tm=7,Lr=Dr+1+Tm,vT=8,Yf=Math.cos,Fe=Math.sin,Nr=({sx:s=0,dy:t=0,up:e=0,ln:n=0,hy:i=0,sy:r=0,look:a=[0,0],hands:o,feet:l=[[-.19,-.24],[.19,-.3]]})=>({q:[s,1.55-t+e,-.03+n*.35,i,.02+n*.8,0,.03+n*.5,0,r-i,.22,-e*3,.22,-e*3,0,0],look:[Fe(a[0])*Yf(a[1]),Fe(a[1]),-Yf(a[0])*Yf(a[1])],c:{hand:o.map(([c,h,u])=>{let f=he(h),d=_e(u,f);return{p:[c[0],c[1]+e,c[2]],R:[Xe(f,d),f,d],part:[0,.06,0],w:1,give:.9,hang:1,out:.15,load:0}}),foot:l.map(([c,h])=>({p:[c,e,h],w:1,edge:0,load:1}))}}),Am=(s,t=0,e=0)=>[[s*.42+e,1.42,-.08+t],[s*.05,-1,-.12],[s,0,-.1]],_T=(s,t=0)=>[[s*.3+t,1.6,-.02],[-s*.7,-.5,-.3],[s*.5,.3,.8]],yT={watch:s=>{let t=Fe(s),e=t*.05;return Nr({sx:e,hy:t*.06,sy:t*.1,look:[.08*Fe(s*2),.3+.06*Yf(s)],hands:[[[.1+e,1.94,-.36],[1,.22,.1],[0,.3,-1]],[[-.13+e,1.84,-.42],[-1,.12,.15],[0,.3,-1]]]})},talk:s=>{let t=Fe(s),e=ae(Fe(s*3)*1.4),n=-t*.06;return Nr({sx:n,sy:.12*Fe(s*2),look:[.12*Fe(s*2+1),.02+.1*Fe(s*3)],hands:[_T(-1,n),[[.38+.1*Fe(s*3)*e,1.62+e*.42,-.42-e*.08],[.25+.3*Fe(s*3),.5+e*.6,-.9],[.3,.4,.7]]]})},listen:s=>{let t=.07*Fe(s);return Nr({sx:t,hy:-.08*Fe(s),look:[-.1+.15*Fe(s+1),.05*Fe(s*4)],hands:[Am(-1,0,t),Am(1,.03*Fe(s),t)]})},rail:s=>{let t=.06*Fe(s);return Nr({sx:t,ln:.3,dy:.03,sy:.08*Fe(s),look:[.25*Fe(s)-.1,-.16+.06*Fe(s*2)],hands:[[[0,1.8,-.62],[.9,0,-.4],[0,1,0]],[[.14,1.84,-.64],[-.8,.05,-.5],[0,1,0]]],feet:[[-.18,-.14],[.2,-.2]]})},belay:s=>{let t=(Fe(s*2)+1)/2,e=.04*Fe(s);return Nr({sx:e,dy:.03,ln:-.04,look:[.05*Fe(s),.66],hands:[[[-.1,2+t*.22,-.4],[.1,1,-.25],[-.6,0,-.7]],[[.14,1.5-t*.1,-.4],[-.2,-.6,-.8],[.9,.1,0]]]})},phone:s=>{let t=-.05*Fe(s);return Nr({sx:t,look:[.05,-.42+.4*ae(Fe(s)*3-1.9)],hands:[[[-.1,1.88,-.42],[.5,.5,-.7],[-.4,-.4,-.7]],[[.12,1.9,-.42],[-.45,.5,-.7],[.4,-.4,-.7]]]})}},MT=(s,t)=>{let e=Math.abs(Fe(s)),n=t%3,i=(a,o=0)=>[[a*(.46+.06*Fe(s*2)),2.96+e*.08+o,-.1],[a*.15,1,0],[a*.5,0,.8]],r=a=>[[a*(.05+.1*Math.abs(Fe(s*2))),2.1,-.48],[-a*.2,.7,-.6],[a,.1,.2]];return Nr({dy:.07-e*.07,look:[0,.3],up:n===0?e*.09:0,sx:.02*Fe(s),hands:n===0?[i(-1),i(1)]:n===1?[r(-1),r(1)]:[Am(-1),i(1,.02)]})},ii=[[0,"talk",2.45,0,-4.6,2.5,0],[1,"listen",3.75,0,-4.9,-2.3,.3],[2,"rail",4,4.6,-7.95,3,.1],[3,"rail",5.35,4.6,-7.95,3.35,.55],[4,"belay",-5.1,0,-6.6,.7,.2],[5,"watch",-3.95,0,-4.4,1.2,.6],[2,"phone",6.4,0,-9.4,2.6,.5],[4,"watch",4.7,9.6,-7.9,2.9,.8]];function zv(s,t,{g:e,h:n}){let i=n.bones.length,r=i*2,a=new Float32Array(r*Lr*ii.length*4),o={},l=ii.length;for(let X in e.attributes)o[X]=e.attributes[X];let c=n.people.map((X,z)=>{let j=n.groups.filter(Dt=>Dt[0][0]===String(z)),B=j[0][1],lt=j[j.length-1][1]+j[j.length-1][2],vt=1e9,xt=0;for(let Dt=B;Dt<lt;Dt++){let st=e.index.array[Dt];vt=Math.min(vt,st),xt=Math.max(xt,st)}return{a:B,b:lt,lo:vt,n:xt-vt+1}}),h={},u=[],f=0,d=ii.reduce((X,z)=>X+c[z[0]].n,0);for(let X in o)h[X]=new o[X].array.constructor(d*o[X].itemSize);ii.forEach(([X],z)=>{let j=c[X];for(let B in o){let lt=o[B].itemSize;h[B].set(o[B].array.subarray(j.lo*lt,(j.lo+j.n)*lt),f*lt)}for(let B=0;B<j.n;B++)h.ao[(f+B)*4+1]=z;for(let B=j.a;B<j.b;B++)u.push(e.index.array[B]-j.lo+f);f+=j.n});let p=new oe;for(let X in o)p.setAttribute(X,new xe(h[X],o[X].itemSize,o[X].normalized));p.setIndex(u);let x=[];{let X=0;ii.forEach(([z])=>{let j=c[z].b-c[z].a;x.push([X,j]),X+=j})}let m=new an(new Uint16Array(a.length),r,Lr*l,vn,qn);m.minFilter=m.magFilter=Ue;let g=(function*(){let X=new Float64Array(be).fill(1.2);X[1]=4,X[2]=3,X[13]=X[14]=.4;for(let z=0;z<l;z++){let[j,B]=ii[z],lt=Xf({joints:n.people[j],bones:n.bones}),vt=n.people[j]["upperleg01.L"][1]/1.54,xt=null;for(let Dt=0;Dt<Lr;Dt++){let st=Dt<=Dr?yT[B](Dt/Dr*6.2832):MT((Dt-Dr-1)/(Tm-1)*3.1416,z);for(let qt of[...st.c.hand,...st.c.foot])qt.p=qt.p.map(ht=>ht*vt);for(let qt of[0,1,2])st.q[qt]*=vt;let _t={q:Float64Array.from(st.q),w:X},Bt;for(let qt=xt?Dt===Dr+1?6:1:7;qt--;)Bt=Ir(lt.sk,xt||_t.q,st.c,()=>-50,_t,1,.001),xt=Bt.q,yield;lt.update({B:Bt.B,look:st.look}),a.set(lt.dq,(z*Lr+Dt)*r*4)}}for(let z=0;z<a.length;z++)m.image.data[z]=Va.toHalfFloat(a[z]);m.needsUpdate=!0})(),v={value:ii.map(X=>new Se(X[2],X[3],X[4],X[5]))},S={value:ii.map(()=>new Se)},M=`attribute vec4 bi, bw; uniform sampler2D uB; uniform vec4 uP[${l}], uQ[${l}]; ${Wc} void bone(float b, vec4 Q, out vec4 r, out vec4 d){ vec2 k=1./vec2(${r}.,${Lr*l}.); float x=(b*2.+.5)*k.x, y=(Q.x+.5)*k.y, z=(Q.z+.5)*k.y; r=texture2D(uB,vec2(x,y)); d=texture2D(uB,vec2(x+k.x,y)); if(Q.y>.01){ vec4 s=texture2D(uB,vec2(x,z)), e=texture2D(uB,vec2(x+k.x,z)); float f=dot(r,s)<0.?-Q.y:Q.y; r=r*(1.-Q.y)+s*f; d=d*(1.-Q.y)+e*f; } }`,A=new Te(p,s.mat(t.folk,{uniforms:{uB:{value:m},uP:v,uQ:S},pars:M,vert:"int id=int(ao.y+.5); vec4 P=uP[id], Q=uQ[id], a0,a1,b0,b1,c0,c1,d0,d1; bone(bi.x,Q,a0,a1); bone(bi.y,Q,b0,b1); c0=d0=a0; c1=d1=a1; if(bw.z>.02) bone(bi.z,Q,c0,c1); if(bw.w>.02) bone(bi.w,Q,d0,d1); bend(a0,a1,b0,b1,c0,c1,d0,d1,bw,transformed,objectNormal); float c=cos(P.w), s=sin(P.w); mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c); transformed=Y*transformed+P.xyz; objectNormal=Y*objectNormal;"}));A.frustumCulled=!1,A.renderOrder=3,A.visible=!1,s.sc.add(A);let b=null;if(t.under){let X=new di(1,1).rotateX(-Math.PI/2),z=new ce;b=new fs(X,s.mat(t.under,{attr:" ",inst:1,blend:jn,lift:1}),l),ii.forEach((j,B)=>b.setMatrixAt(B,z.makeScale(1.7,1,1.3).setPosition(j[2]-.12,j[3]+.02,j[4]))),b.frustumCulled=!1,b.visible=!1,b.renderOrder=3.4,s.sc.add(b)}let _=ii.map(()=>0),w=new ui,P=new ce,R=new Ke(new F,2),D=[A.material],Y=1,U=0,Z=0,J=!1;return{mesh:A,cast:ii,tx:m,work:g,show(){J=A.visible=!0,b&&(b.visible=!0)},update(X,z,j,B){if(Z+=z,!J||U++%Y)return;B&&(w.setFromProjectionMatrix(P.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)),p.groups.length=0,ii.forEach((vt,xt)=>{R.center.set(vt[2],vt[3]+1.6,vt[4]),w.intersectsSphere(R)&&p.addGroup(...x[xt],0)}),A.material=D);let lt=Z;Z=0,ii.forEach((vt,xt)=>{let Dt=j.cheer>.25+xt%4*.07&&j.lastHit&&j.t-j.lastHit.at>.12+xt*.37%1*.3?1:0;_[xt]+=ae(Dt-_[xt],-lt*1.8,lt*4);let st=_[xt]*_[xt]*(3-2*_[xt]),_t=(X/vT+vt[6])%1*Dr,Bt=Math.abs((X*2.6+xt*.37)%2-1)*(Tm-1);S.value[xt].set(xt*Lr+_t,st,xt*Lr+Dr+1+Bt,0)})},slower(){return Y>1?!1:(Y=2,!0)}}}var Zf=[0,"#f6c21c","#ff7a2b","#1fb898","#f0428f","#5c2bdf"].map(s=>new Xt().setStyle(s||"#000",ci)),kv=[.5,.55,.65,.75,.95,1.4],ts=-2.3,co=1.32,Gv=15.5,es=(s,t)=>{let e=t-3.3;return e<-.4?0:e>.4?e*.17:.17*(e+.4)*(e+.4)/1.6},Rm=11,Yc=()=>(Rm=Rm*16807%2147483647)/2147483647,si=(s,t)=>s+Yc()*(t-s),Em="float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }";async function Cm(s,t,e,n={}){var uo;Rm=11;let i=new Uc({canvas:s,antialias:!0,stencil:!1,powerPreference:"high-performance"}),r=Math.min(devicePixelRatio||1,2),a=1;i.setPixelRatio(r),i.outputColorSpace=ci,i.autoClear=!0,i.info.autoReset=!1,i.sortObjects=!0;let o=new hs,l=new Qe(t.fov,1,.5,80);o.background=new Xt().setStyle(t.back,ci);let c={uHall:{value:null},uFolk:{value:null}},h=y=>{let I=new an(new Uint8Array(y),1,1);return I.needsUpdate=!0,I},u=y=>createImageBitmap(new Blob([y]),{premultiplyAlpha:"none"}).catch(async()=>{let I=new Image;return I.src=URL.createObjectURL(new Blob([y],{type:"image/webp"})),await I.decode(),I}),f=async(y,I,V)=>{let O=new Ve(await u(await e(y)));return O.flipY=!1,O.premultiplyAlpha=!1,O.colorSpace=gi,I&&(O.wrapS=O.wrapT=li),O.anisotropy=V||1,O.needsUpdate=!0,O},d=async(y,I,V)=>{let O=await u(await e(y)),G=O.width,nt=O.height,mt=Math.ceil(nt/512);if(!G||typeof ImageBitmap>"u"||!(O instanceof ImageBitmap)){let zt=new Ve(O);return Object.assign(zt,{flipY:!1,premultiplyAlpha:!1,needsUpdate:!0,anisotropy:V||1}),I&&(zt.wrapS=zt.wrapT=li),{t:zt,steps:[()=>i.initTexture(zt)]}}let gt=new va(G,nt);Object.assign(gt,{magFilter:Ue,minFilter:Qn,generateMipmaps:!0,anisotropy:V||1}),I&&(gt.wrapS=gt.wrapT=li);let Ct=await Promise.all(Array.from({length:mt},(zt,Zt)=>createImageBitmap(O,0,Zt*nt/mt,G,nt/mt,{premultiplyAlpha:"none"})));return O.close(),{t:gt,steps:[()=>i.initTexture(gt),...Ct.map((zt,Zt)=>()=>{let fe=new Ve(zt);fe.flipY=!1,fe.premultiplyAlpha=!1,gt.generateMipmaps=Zt===mt-1,i.copyTextureToTexture(fe,gt,null,new wt(0,Zt*nt/mt)),zt.close()})]}},p=e("climber.bin").then(Wf);await Promise.all(t.pics.map(async([y,,I,,V])=>{c[y]={value:V?await f(V,I):h([128,128,255,255])},i.initTexture(c[y].value)}));let x=1024,m=new on(x,x,{depthBuffer:!0});m.depthTexture=new fi(x,x,ms),m.depthTexture.compareFunction=to,m.depthTexture.minFilter=m.depthTexture.magFilter=Ue;let g=new hs,v=new F(...t.light).normalize(),S=new $i(-3.1,3.1,3.1,-3.1,1,16),M=(y,I)=>new _n({colorWrite:!1,side:An,vertexShader:y,fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",...I}),A=M("void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }"),b={uShadow:{value:m.depthTexture},uSM:{value:new ce},uL:{value:v},uCam:{value:new F},uT:{value:0},uHit:{value:new Se(0,0,9,0)},uRes:{value:new wt(1,1)},uDot:{value:5},uDim:{value:0},uFlash:{value:0},...c},_=`precision highp float; precision highp sampler2DShadow; uniform sampler2DShadow uShadow; uniform sampler2D ${[...t.pics.map(y=>y[0]),"uHall","uFolk"].join(", ")}; uniform vec3 uL, uCam; uniform float uT, uDot, uDim, uFlash; uniform vec2 uRes; varying vec3 vN, vW, vS; varying vec2 vUv; varying vec4 vA;
${Em}
float shadow(float soft){ vec3 s=vS; if(s.x<.01||s.x>.99||s.y<.01||s.y>.99) return 1.; s.z-=.0016; float r=soft/${x}.; float a=0.; a+=texture(uShadow,s+vec3(-.9*r,.3*r,0)); a+=texture(uShadow,s+vec3(.35*r,.95*r,0)); a+=texture(uShadow,s+vec3(.9*r,-.35*r,0)); a+=texture(uShadow,s+vec3(-.3*r,-.9*r,0)); return a*.25; }
`,w=`uniform vec4 uHit; float rip(vec2 p){ float r=distance(p,uHit.xy); return r<3.5 ? -.11*uHit.w*exp(-uHit.z*4.-r*.7)*cos(r*3.4-uHit.z*17.)*clamp(uHit.z*7.-r+1.,0.,1.) : 0.; }
`,{g:P,h:R}=await p,D=Xf(R),Y={value:D.dq},U=`attribute vec4 bi, bw; uniform vec4 uB[${R.bones.length*2}]; ${Wc}`,Z="ivec4 J=ivec4(bi+.5)*2; bend(uB[J.x],uB[J.x+1],uB[J.y],uB[J.y+1],uB[J.z],uB[J.z+1],uB[J.w],uB[J.w+1],bw,transformed,objectNormal);";function J(y,I={}){return new _n({uniforms:{...b,...I.skin?{uB:Y}:{},...I.uniforms},side:I.side??Di,transparent:!!I.blend,depthWrite:!I.blend,blending:I.blend||jn,polygonOffset:!!I.lift,polygonOffsetFactor:-2,polygonOffsetUnits:-2,defines:I.defines||{},vertexShader:`${I.attr||"attribute vec4 ao;"} ${I.skin?U:""} uniform mat4 uSM; uniform vec3 uCam; uniform float uT; uniform vec2 uRes; varying vec3 vN, vW, vS; varying vec2 vUv; varying vec4 vA;
${Em}
${w}${I.pars||""}
void main(){ vec3 objectNormal=normal; vec3 transformed=position; vA=vec4(${I.attr?"0.":"ao/255."}); ${I.nouv?"vUv=position.xy;":"vUv=uv;"}${I.skin?Z:""}
${I.vert||""}
 vec4 w=modelMatrix*${I.inst?"instanceMatrix*":""}vec4(transformed,1.); vN=normalize(mat3(modelMatrix)*${I.inst?"mat3(instanceMatrix)*":""}objectNormal); ${I.world||""} vW=w.xyz; vS=(uSM*vec4(w.xyz+vN*.02,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*w; ${I.clip||""} }`,fragmentShader:(I.fpars||"")+_+t.glsl+y})}let X={T:xs,U:b,pics:c,mat:J,gl:i,sc:o,wallZ:es,XL:ts,XR:co,TOP:Gv,rnd:Yc,R:si,get:e,loadBin:Wf,COL:Zf},z=[],j=[],B=[],lt=[],vt=[],xt=(y,I,V)=>{let O=z.length/3,G=62;for(let nt=0;nt<=G;nt++)for(let mt=0;mt<=I;mt++){let gt=-.02+nt/G*(Gv+.02),[Ct,zt,Zt,fe]=y(mt/I,gt);if(z.push(Ct,gt,zt),j.push(...fe),B.push(Zt,gt),lt.push(V,0,0,0),mt<I&&nt<G){let $t=O+nt*(I+1)+mt,ve=$t+I+1;vt.push($t,$t+1,ve,ve,$t+1,ve+1)}}},Dt=y=>y<2.9?0:y>3.7?.17:.17*(y-2.9)/.8,st=(y,I)=>he([y[0],-Dt(I)*y[2],y[2]]);xt((y,I)=>[ts+y*(co-ts),es(0,I),ts+y*(co-ts),st([0,0,1],I)],26,0),xt((y,I)=>[ts-1.25+y*1.25,es(0,I)-1.75*(1-y),ts-2.15*(1-y),st(he([-.81,0,.58]),I)],6,1),xt((y,I)=>[co,es(0,I)-y*.13,y,[1,0,0]],1,2),xt((y,I)=>[co-y*.3,es(0,I)-.13-y*1.2,y,he([.9,0,.1])],1,3);let _t=new oe;_t.setAttribute("position",new kt(z,3)),_t.setAttribute("normal",new kt(j,3)),_t.setAttribute("uv",new kt(B,2)),_t.setAttribute("ao",new Ii(lt,4)),_t.setIndex(vt);let Bt=co-ts,qt=8.5,ht=new on(1024,2048,{depthBuffer:!1,generateMipmaps:!0,minFilter:Qn,wrapS:li,wrapT:li}),Lt=new hs,se=new $i(-1,1,1,-1,0,1),Ut=new Te(new di(2,2),new _n({uniforms:b,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){ p=vec2(${ts.toFixed(3)}+uv.x*${Bt.toFixed(3)},uv.y*${qt}); gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`precision highp float; varying vec2 p; uniform sampler2D uWall;
${Em}
${t.bake}`}));Lt.add(Ut),b.uBake={value:ht.texture};let re=()=>{i.setRenderTarget(ht),i.render(Lt,se),i.setRenderTarget(null)};re();let te=new Te(_t,J(t.wall,{fpars:`uniform sampler2D uBake; const vec3 PANEL=vec3(${ts.toFixed(3)},${(1/Bt).toFixed(6)},${(1/qt).toFixed(6)});`,vert:"transformed.z += rip(position.xy);"}));te.frustumCulled=!1,te.renderOrder=2,o.add(te);let ct={},Pt={},It=t.ink&&((y,I={})=>J(t.ink,{side:mn,...I,uniforms:{uW:{value:y},...I.uniforms},pars:"uniform float uW;"+(I.pars||""),clip:t.inkClip,nouv:I.nouv})),Ht=It&&It(t.holdInk||1,{nouv:1}),Ot=y=>J(t.hold,{nouv:1,uniforms:{uC:{value:y}},fpars:"uniform vec3 uC;"}),ue=y=>{let I=new On;return ct[y]||(ct[y]=Fv[y]()),I.add(new Te(ct[y],Pt[y]||(Pt[y]=Ot(Zf[y])))),Ht&&I.add(new Te(ct[y],Ht)),I},Qt=8,Jt=Array.from({length:Qt},()=>{let y=new On,I=new On;return o.add(y),g.add(I),{g:y,s:I,t:0,h:null,d:null}}),me=[],N=t.quiet.map(y=>Ot(new Xt().setStyle(y,ci)));for(let[y,I,V,O,G,nt]of[[2,0,-1.95,1.35,.3,1],[0,1,-1.8,2,0,1.1],[1,2,-1.96,2.75,-.25,.9],[2,1,-1.98,4.35,1.2,.95],[0,2,-1.84,5.15,0,1.15],[1,0,-1.96,5.9,.3,.9],[0,0,-1.86,6.9,0,1],[2,2,-1.98,7.6,.4,.9]]){let mt=new Te(ct[uo="q"+y]||(ct[uo]=Ov[y]()),N[I%N.length]),gt=new On;gt.add(mt),Ht&&gt.add(new Te(mt.geometry,Ht)),gt.position.set(V,O,es(V,O)),gt.rotation.set(Dt(O),0,G,"XYZ"),gt.scale.setScalar(nt),o.add(gt);let Ct=new Te(mt.geometry,A);g.add(Ct),gt.updateMatrixWorld(),Ct.matrixAutoUpdate=!1,Ct.matrix.copy(gt.matrixWorld),me.push({g:gt,s:Ct,p:[V,O,es(V,O)],r:.3*nt})}let E=Bv(),ut=[J(t.hold,{nouv:1,inst:1,uniforms:{uC:{value:new Xt().setStyle(t.chip,ci)}},fpars:"uniform vec3 uC;"}),It&&It(t.holdInk||1,{nouv:1,inst:1}),M("void main(){ gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }")].map((y,I)=>{if(!y)return null;let V=new fs(E,y,24);return V.frustumCulled=!1,V.count=0,(I>1?g:o).add(V),V}),W=()=>{let y=[...At.route.low,...At.route.high].filter(Boolean),I=new ce,V=new Wn;for(let O of ut)O&&(O.count=Math.min(24,y.length),y.slice(0,24).forEach((G,nt)=>O.setMatrixAt(nt,I.makeRotationFromEuler(V.set(At.tilt(G[1]),0,G[2]*ge)).setPosition(G[0],G[1],es(G[0],G[1])))),O.instanceMatrix.needsUpdate=!0)},H=110,q=new br;q.setAttribute("position",new kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),q.setAttribute("normal",new kt([0,0,1,0,0,1,0,0,1,0,0,1],3)),q.setAttribute("uv",new kt([-1,-1,1,-1,1,1,-1,1],2)),q.setIndex([0,1,2,0,2,3]);let it=new hi(new Float32Array(H*4),4),pt=new hi(new Float32Array(H*4),4);q.setAttribute("a",it),q.setAttribute("b",pt);let dt=new Te(q,J(t.marks,{attr:"attribute vec4 a, b;",pars:"float wz(float y){ float k=y-3.3; return k<-.4?0.:k>.4?k*.17:.17*(k+.4)*(k+.4)/1.6; }",vert:"float c=cos(b.x), s=sin(b.x); vec2 q=mat2(c,s,-s,c)*(position.xy*a.zw)+a.xy; transformed=vec3(q,wz(q.y)+.006+rip(q)); vA=b;",blend:jn,lift:1}));dt.frustumCulled=!1,dt.renderOrder=3,o.add(dt);let C=Array.from({length:34},()=>Yc()<.55?[si(-1.9,1.1),si(.1,7.5),si(.05,.16),si(.03,.05),si(-.9,.9),2,si(.25,.8),Yc()]:[si(-2,1.1),si(1,8),si(.18,.5),si(.14,.4),si(0,6),1,si(.15,.4),Yc()]),T=()=>{let y=0,I=(V,O,G,nt,mt,gt,Ct,zt)=>{y<H&&(it.setXYZW(y,V,O,G,nt),pt.setXYZW(y++,mt,gt,Ct,zt))};for(let V of C)I(...V);for(let V of me)V.g.visible&&I(V.p[0]-v.x*.06,V.p[1]-.05,V.r*1.5,V.r*1.4,0,0,.7,0);At.spots.forEach((V,O)=>{let G=At.tiers[O];if(!G){Jt[O].hid||I(V[0],V[1],.085,.085,0,3,1,0);return}let nt=[0,.5,.3,.5,.5,.38][G],mt=[0,.36,.5,.4,.26,.38][G];I(V[0]+.02,V[1]+mt*.5,nt*1.5,mt*1.6,O,1,.75,O*.37%1),I(V[0]-v.x*.1,V[1]-.07,nt*1.32,mt*1.36,0,0,1,0)});for(let V of[...At.route.low,...At.route.high])V&&I(V[0]-v.x*.04,V[1]-.03,.22,.17,0,0,.8,0);q.instanceCount=y,it.needsUpdate=pt.needsUpdate=!0},Q=R.groups.find(y=>y[0]==="hair");P.addGroup(0,Q[1],0),P.addGroup(Q[1],Q[2],1);let tt=(y,I,V)=>{let O=new Te(P,y);return O.frustumCulled=!1,O.renderOrder=V,I.add(O),O},k=M(`attribute vec4 bi, bw; uniform vec4 uB[${R.bones.length*2}]; ${Wc} void main(){ vec3 transformed=position, objectNormal=normal; ${Z} gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.); }`,{uniforms:{uB:Y}});if(tt([J(t.fig,{skin:1}),J(t.fig,{skin:1,side:An,defines:{HAIR:1}})],o,1),tt([k,k],g,0),It){let y=It(t.figInk||1,{skin:1});tt([y,y],o,1)}let et=null,Tt=120,ot=Array.from({length:Tt},()=>({p:[0,-99,0],v:[0,0,0],a:2,l:1,s:0,c:[1,1,1]})),rt=0,Mt=new oe,St=new xe(new Float32Array(Tt*3),3),L=new xe(new Float32Array(Tt*4),4),$=new xe(new Float32Array(Tt*3),3);Mt.setAttribute("position",St),Mt.setAttribute("b",L),Mt.setAttribute("c",$);let at={value:800},bt=new mr(Mt,new _n({transparent:!0,depthWrite:!1,uniforms:{uH:at,...b},vertexShader:"attribute vec4 b; attribute vec3 c; varying vec4 vb; varying vec3 vc; varying float px; uniform float uH; void main(){ vb=b; vc=c; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; px=gl_PointSize=min(uH*.2,b.x*uH*1.5/-m.z); if(b.y<.01) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:`precision highp float; varying vec4 vb; varying vec3 vc; varying float px; uniform float uT; uniform vec2 uRes; uniform sampler2D uWall;
`+t.chalk}));bt.frustumCulled=!1,bt.renderOrder=9,o.add(bt);let Et=(y,I,V,O,G=[1,1,1],nt=.4,mt=.9,gt=[0,0,.1],Ct=0)=>{for(let zt=0;zt<I*(t.puffs||1);zt++){let Zt=ot[rt++%Tt],fe=Math.random()*6.283,$t=Math.sqrt(Math.random())*V+Ct;Zt.p=Gt(y,[Math.cos(fe),Math.sin(fe),0],Ct),Zt.v=[Math.cos(fe)*$t+gt[0],Math.sin(fe)*$t+nt+gt[1],Math.random()*gt[2]*V],Zt.a=0,Zt.l=mt*(.6+Math.random()*.8)*(t.life||1),Zt.s=O*(.5+Math.random())*(t.puffSize||1),Zt.c=G}},ft=y=>1.38+.27*kv[y],Ft=new di(1,1,16,16),K=new Te(Ft,J(t.star,{attr:" ",pars:"uniform vec4 uStar; float wz(float y){ float k=y-3.3; return k<-.4?0.:k>.4?k*.17:.17*(k+.4)*(k+.4)/1.6; }",vert:"float c=cos(uStar.w), s=sin(uStar.w); vec2 q=mat2(c,s,-s,c)*(position.xy*uStar.z)+uStar.xy; transformed=vec3(q,wz(q.y)+.012+rip(q));",blend:t.starBlend||jn,lift:1,uniforms:{uStar:b.uStar={value:new Se(0,0,1,0)},uAge:b.uAge={value:0},uTier:{value:new Xt}},fpars:"uniform float uAge; uniform vec3 uTier;"}));K.frustumCulled=!1,K.renderOrder=4,o.add(K);let At=Sv(R.joints,es,{move:(y,I)=>n.move&&n.move(y,I),hit:(y,I,V,O)=>{let G=Gt(O,[0,0,.16]),nt=Zf[I];Et(G,9+V*9,1+V,.13+V*.05,[1,1,1],.2,1,[0,0,.5],.3),t.shards&&Et(G,6+V*8,1.7+V,.035,[nt.r,nt.g,nt.b],.4,.7,[0,0,.4],.5)},grab:(y,I,V,O)=>Et(Gt(O,[0,.02,.06]),6+V*6,.45,.12,[1,1,1],-.35,1),step:y=>Et(y,2,.3,.06,[1,1,1],.05,.6),miss:(y,I)=>Et(I,14,1,.1,[1,1,1],-.5,1.1),chalk:y=>{Et(y,6,.4,.14,[1,1,1],.4,1.3),n.chalk&&n.chalk()}});{let y=At.answer,I=At.step,V=null;At.answer=(...O)=>At.busy&&At.i<At.spots.length-1&&!At.fly?(V=O,!0):y(...O),At.step=O=>{if(I(V?Math.min(.05,O*2.6):O),V&&!At.busy){let G=V;V=null,y(...G)}}}let Rt=0,yt="home",ne=null,Me=0,Pe=0,Ze=4,Ms=[],Nt=0,Vt=new F;function Kt(y){let I=At,V=I.t;if(D.update(I.body()),I.hairRoot=D.hairRoot,Jt.forEach((nt,mt)=>{let gt=I.tiers[mt]||0,Ct=I.holds[mt];if(mt>=I.spots.length){nt.g.visible=nt.s.visible=!1;return}if(nt.t!==gt&&(nt.h&&(nt.g.remove(nt.h),nt.s.remove(nt.d)),nt.h=nt.d=null,gt&&(nt.h=ue(gt),nt.d=new Te(ct[gt],A),nt.g.add(nt.h),nt.s.add(nt.d)),nt.t=gt,T()),nt.h&&Ct){let zt=Ct.size.p[0];for(let Zt of[nt.h,nt.d])Zt.scale.set(zt*1.02,zt*1.02,2-zt),Zt.rotation.set(Math.sin(V*34+mt)*Ct.wob*.12,Math.cos(V*29+mt)*Ct.wob*.1,Ct.spin.p[0]+I.turnOf(mt)*ge)}}),I.fly){let nt=I.fly;Le!==nt.t&&(jt.clear(),jt.add(ue(nt.t)),Le=nt.t);let mt=ae((V-nt.t0)/nt.dur),gt=mt*mt*(2-mt)*.4+mt*.6;jt.visible=V>nt.t0;let Ct=hn(nt.from,nt.to,gt);Ct[1]+=Math.sin(mt*3.14)*1.1,jt.position.set(...Ct),jt.rotation.set((1-mt)*5,(1-mt)*3,(1-mt)*9)}else jt.visible=!1,Le=0;let O=I.lastHit,G=O?V-O.at:9;b.uHit.value.set(O?O.p[0]:0,O?O.p[1]:0,Math.min(G,9),O&&G<1.2?kv[O.t]:0),K.visible=G<(t.starFor||.5),K.visible&&(b.uStar.value.set(O.p[0],O.p[1],ft(O.t)*(t.starSize||1)*(G<.1?.55+G*4.5:1),t.starTurn===0?0:O.at),b.uAge.value=G,K.material.uniforms.uTier.value.copy(Zf[O.t])),et&&et.update(Rt,y,I,l)}let jt=new On;jt.visible=!1,o.add(jt);let Le=0;function Pn(y=s.clientWidth,I=s.clientHeight){y===Me&&I===Pe||!y||!I||(Me=y,Pe=I,i.setSize(y,I,!1),l.aspect=y/I,$c(a))}function Mi(){Pn();let y=At,I=y.t,V=Math.tan(l.fov*Math.PI/360),O=Me/Pe>1.1,G=t.view[yt]?t.view[yt](y,O):t.view.climb(y,O),nt=ne||{x:0,y:0,w:Me,h:Pe};Ze=Math.max(G.h*Pe/nt.h,G.w*Pe/nt.w)*(yt==="climb"?1-y.zoom*.06:1);let mt=Ze/(2*V),gt=y.shake*.045,Ct=(Math.sin(I*71)+Math.sin(I*113))*gt,zt=(Math.cos(I*83)+Math.sin(I*97))*gt,Zt=G.at[0]+Ct,fe=G.at[1]+zt,$t=t.drift||1;return l.position.set(Zt+G.dir[0]*mt+Math.sin(I*.19)*.42*$t,fe+G.dir[1]*mt+Math.sin(I*.27+1)*.16*$t,G.at[2]+(G.dir[2]??1)*mt),l.up.set(G.roll||0,1,0),l.lookAt(Zt,fe,G.at[2]),l.rotation.z+=y.kick.p[0]*.012,l.setViewOffset(Me,Pe,Me/2-nt.x-nt.w/2,Pe/2-nt.y-nt.h/2,Me,Pe),l.far=mt+60,l.updateProjectionMatrix(),l.updateMatrixWorld(),b.uCam.value.copy(l.position),G}function qs(){if(!At.cam)return;Mi();let y=(I,V)=>{let[O,G]=Ss(I),nt=V*1.2*Pe/Ze+5;return Ms.some(mt=>O+nt>mt.x&&O-nt<mt.x+mt.w&&G+nt>mt.y&&G-nt<mt.y+mt.h)};for(let I of me)I.g.visible=I.s.visible=!y(I.p,I.r);Jt.forEach((I,V)=>{I.hid=V<At.spots.length&&y(At.at(V),.08)}),T()}let Zc=new ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Ys(y){Mi();let I=At,V=[0,I.chest.p[1]+.25,.2];S.position.set(V[0]+v.x*8,V[1]+v.y*8,V[2]+v.z*8),S.lookAt(...V),S.updateMatrixWorld(),b.uSM.value.copy(Zc).multiply(S.projectionMatrix).multiply(S.matrixWorldInverse),b.uT.value=Rt,b.uDim.value=I.dim,b.uFlash.value=I.flash;for(let G of Jt)G.s.position.copy(G.g.position),G.s.rotation.copy(G.g.rotation);let O=0;ot.forEach((G,nt)=>{if(G.a>1){L.setXYZW(nt,0,0,0,0);return}O=1;let mt=y*I.slow;G.a+=mt/G.l;let gt=Math.exp(-mt*2.4);G.v[0]*=gt,G.v[1]=G.v[1]*gt-mt*.45,G.v[2]*=gt,G.p[0]+=G.v[0]*mt,G.p[1]+=G.v[1]*mt,G.p[2]+=G.v[2]*mt;let Ct=ae(G.a);St.setXYZ(nt,...G.p),L.setXYZW(nt,G.s*t.grow(Ct),1-Ct,Ct,nt),$.setXYZ(nt,...G.c)}),bt.visible=!!O,O&&(St.needsUpdate=L.needsUpdate=$.needsUpdate=!0),t.tick&&t.tick(Rt,I,X),i.info.reset(),i.setRenderTarget(m),i.clear(),i.render(g,S),i.setRenderTarget(null),i.render(o,l),Nt++}let Ss=y=>(Vt.set(...y==="climber"?Gt(At.chest.p,[0,-.35,0]):Array.isArray(y)?y:At.at(y)).project(l),[(Vt.x+1)/2*Me,(1-Vt.y)/2*Pe]);function $c(y){a=y,i.setViewport(0,0,Me*a,Pe*a),at.value=Pe*r*a,b.uRes.value.set(Me*r*a,Pe*r*a),b.uDot.value=(t.dot||5)*r*a;let I=s.style,V=(100-100*a).toFixed(2)+"%";I.transformOrigin="0 100%",I.transform=a<1?`scale(${1/a})`:"",I.clipPath=a<1?`inset(${V} ${V} 0 0)`:""}let Ln=[],Ur=1,ho=(async()=>{for(let[mt,gt,Ct,zt]of t.pics.filter(Zt=>!Zt[5])){let{t:Zt,steps:fe}=await d(gt,Ct,zt);Ln.push(...fe,()=>{c[mt].value.dispose(),c[mt].value=Zt,mt==="uWall"&&re()})}let y=mt=>{let gt,Ct=0;Ln.push(()=>{gt=mt();for(let zt of gt)zt.frustumCulled=!1,zt.visible=!1;i.compileAsync(o,l).then(()=>{Ct=1})},()=>{if(!Ct)return!1;for(let zt of gt)zt.visible=!0})},[I,V]=await Promise.all([e("hall.bin").then(Pv),d(...t.hallPic)]);Ln.push(...V.steps),c.uHall.value=V.t,y(()=>t.hall(X,I));let[O,G]=await Promise.all([e("folk.bin").then(Wf),d(...t.folkPic)]),nt;Ln.push(...G.steps),c.uFolk.value=G.t,Ln.push(()=>{nt=zv(X,t,O),i.compileAsync(o,l).then(()=>{et=nt})},()=>{if(!et)return!1;let mt=performance.now();do if(et.work.next().done)return i.initTexture(et.tx),et.show(),!0;while(performance.now()-mt<5);return!1}),Ur=0})();ho.catch(()=>{Ur=0});let $f=()=>{!Ln.length||At.busy||Ln[0]()!==!1&&Ln.shift()};return{sim:At,items:me,burst:ft,rig:D,where:Ss,more:ho,left:()=>Ur+Ln.length,finish:async()=>{for(await ho;Ln.length;)Ln[0]()!==!1?Ln.shift():await new Promise(y=>setTimeout(y))},ready:async()=>{At.load(7,[1,2,3,4,5],3),W(),Me=Pe=0,Pn(s.clientWidth||64,s.clientHeight||64),Kt(0),i.compileAsync&&await i.compileAsync(o,l);let y=[];o.traverse(I=>{I.visible||(y.push(I),I.visible=!0)}),ot[0].a=.5,Ys(0),y.forEach(I=>{I.visible=!1}),ot.forEach(I=>{I.a=2}),Ys(0),i.getContext().finish()},load(y,I,V){At.load(y,I,V),W(),Jt.forEach((O,G)=>{let nt=At.spots[G];O.g.visible=O.s.visible=!!nt,nt&&(O.g.position.set(nt[0],nt[1],es(nt[0],nt[1])),O.g.rotation.x=At.tilt(nt[1]),O.s.position.copy(O.g.position),O.s.rotation.copy(O.g.rotation))}),ot.forEach(O=>{O.a=2}),qs();for(let O=0;O<60;O++)At.step(1/60),O%6===0&&Kt(0)},look(y,I,V=[]){yt=y,ne=I,Ms=V,qs()},put(){},wear(){},turn(){},chalk:()=>At.chalk(),jug(){At.holds[0]&&(At.holds[0].spin.v[0]=60)},still(y=0){Kt(y),Ys(y)},tick(y){At.step(y),$f(),Rt+=y,Kt(y),Ys(y)},softer(){return a>.71?($c(a-.06),!0):!!et&&et.slower()},scale:()=>a,snap(){},info:()=>({...i.info.render,...i.info.memory}),dispose(){i.dispose(),i.forceContextLoss()},sc:o,cam:l,gl:i,kit:X,S:t}}var Im={key:"b",fov:30,back:"#8d93b8",light:[1.05,.62,.8],drift:1.3,pics:[["uWall","b_wall.webp",1,1,"s_wall.webp"],["uFig","b_fig.webp",0,2,"s_fig.webp"],["uRel","b_fig_n.webp",0,1]],hallPic:["b_hall.webp",0,2],folkPic:["b_folk.webp",0,1],chip:"#aebfcb",view:{home:(s,t)=>({at:[t?.55:.1,2.62,.2],h:t?4.6:4.4,w:2.7,dir:[-.02,.1]}),climb:(s,t)=>({at:[s.cam.p[0]+(t?.18:.02),s.cam.p[1]-.42,.2],h:4.2,w:2.6,dir:[-.03,.05]}),right:s=>({at:[s.cam.p[0],s.cam.p[1]-.42,.35],h:4.15,w:2.6,dir:[.94,.04,.34]}),left:s=>({at:[s.cam.p[0],s.cam.p[1]-.42,.35],h:4.15,w:2.6,dir:[-.94,.04,.34]})},quiet:["#86b3cc","#e8d3b4","#6d9dbd"],grow:s=>.55+s*2.3,life:1.8,puffs:1.1,puffSize:1.7,shards:1,starFor:1.3,starSize:1.45,ink:"void main(){ vec2 p=vW.xy*vec2(9.,7.); float n=texture2D(uWall,p*.13).r; if(n<.27) discard; gl_FragColor=vec4(.20,.11,.16,1.); }",holdInk:1.25,figInk:1.35,inkClip:"{ vec3 e=mat3(viewMatrix)*vN; vec2 d=normalize(e.xy+1e-5); float k=.35+1.1*vn(vW.xy*vec2(5.,4.)); gl_Position.xy+=d*uW*k*(uRes.y/uRes.x>1.2?uRes.x/460.:uRes.y/569.)*2./uRes*gl_Position.w; gl_Position.z+=.0006*gl_Position.w; }",glsl:`
const vec3 GOLD=vec3(1.,.80,.52), COOL=vec3(.47,.55,.80);
// paint: light and shade meet along a brushed edge, not a smooth fade
float brush(vec2 p){ return texture2D(uWall,p).r-.5; }
vec3 lay(vec3 c, float l, vec3 warm, vec3 cool){ vec3 sh=c*cool, li=c*warm; vec3 o=mix(sh,li,l); o+=vec3(.30,.05,-.02)*c*smoothstep(0.,.5,l)*smoothstep(1.,.5,l)*.9; return o; } // a warmer band where they meet
vec3 paper(vec3 c){ float g=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(g),c,1.10),0.,1.); }
vec3 air(vec3 c, float z){ float f=clamp((-z-2.)*.034,0.,.55); return mix(c,vec3(.93,.76,.66),f); }
`,bake:`
void main(){ vec2 s=vec2((p.x+2.3)/1.81, p.y/4.25), cell=floor(s), f=fract(s); vec3 t=texture2D(uWall,p*.30+cell*.31).rgb, u=texture2D(uWall,p.yx*.11+.2).rgb, w=texture2D(uWall,p*.8).rgb, c=mix(vec3(.46,.68,.82),vec3(.66,.84,.92),t.r*.75+u.r*.25);
  c=mix(c,vec3(.80,.80,.74),smoothstep(.45,1.,t.g)*.40); c=mix(c,vec3(.42,.56,.74),smoothstep(.55,.0,u.g)*.35); c*=.95+.09*h21(cell);
  vec2 e=min(f,1.-f)*vec2(1.81,4.25); float d=min(e.x,e.y); c=mix(c,vec3(.20,.18,.32),(1.-smoothstep(.010,.016,d+(w.r-.5)*.012))*.72);
  vec2 g=vec2(p.x+(mod(floor(p.y/.425),2.)>.5?.21:0.),p.y), h=(fract(g/.425)-.5)*.425; float r=length(h)+(w.r-.5)*.008; c=mix(c,vec3(.19,.17,.30),(1.-smoothstep(.013,.019,r))*.85); c=mix(c,c*1.18+.03,(1.-smoothstep(.0,.014,abs(length(h-vec2(.004,-.006))-.027)))*.5);
  gl_FragColor=vec4(c,t.r); }`,wall:`
void main(){
  float id=floor(vA.x*255.+.5), y=vUv.y; vec2 p=vUv; vec3 c;
  if(id>2.5){ gl_FragColor=vec4(.36,.26,.34,1.); return; }
  vec4 t=texture2D(uBake,id>1.5?vec2(.1,y*.2):vec2((p.x-PANEL.x)*PANEL.y,p.y*PANEL.z));
  if(id>1.5){ float k=fract(vUv.x*3.5); c=mix(vec3(.98,.78,.50),vec3(.86,.58,.34),smoothstep(.45,.55,k))*(.85+.3*t.a)*1.08; gl_FragColor=vec4(paper(c),1.); return; }
  // the evening sun comes in low from the right, broken up by the window bars
  float e_=(t.a-.5)*.34, pool=0.; if(id<.5){ vec2 q=vec2(p.x*.93-p.y*.30,p.y+p.x*.46-uCam.y*.86); pool=smoothstep(2.7,1.2,abs(q.y-.35)+e_); if(pool>.004){ float bars=smoothstep(.05,.16,abs(fract(q.y/1.25+.30)-.5)*1.25+e_*.10)*smoothstep(.02,.12,abs(fract(q.x/1.55+.12)-.5)*1.55+e_*.10); pool*=mix(.55,1.,bars)*smoothstep(.30,.62,shadow(7.)+e_*.8); } }
  vec3 o=lay(t.rgb,pool,vec3(1.20,1.04,.98),vec3(.60,.68,.88)); o=mix(o,vec3(1.,.90,.76)*(.86+.26*t.a),pool*.46*smoothstep(.35,.5,t.b)); o=mix(o,o*vec3(.86,.86,1.),smoothstep(.2,2.6,uCam.y-p.y+.5)*.5);
  o=mix(o,o*vec3(.62,.58,.76),uDim); gl_FragColor=vec4(paper(o),1.);
}`,marks:`
void main(){ float r=length(vUv), k=floor(vA.y+.5), a=0.; vec3 c=vec3(1.); vec2 q=vUv;
  if(k<.5){ a=exp(-r*r*3.2)*.55*vA.z; c=vec3(.22,.17,.36); }
  else if(k<1.5){ float n=texture2D(uWall,q*.16+vA.w).r*.6+vn(q*4.+vA.w*40.)*.4; a=smoothstep(1.,.15,r)*smoothstep(.36,.66,n)*vA.z*.85; c=vec3(.98,.95,.90); }
  else if(k<2.5){ float n=vn(vec2(q.x*2.+vA.w*30.,q.y*5.)); a=smoothstep(1.,.3,abs(q.x))*smoothstep(1.,.0,abs(q.y+.4*q.x*q.x))*smoothstep(.25,.7,n)*vA.z*.6; c=vec3(.24,.18,.30); }
  else { a=(1.-smoothstep(.34,.44,r))*.9; c=vec3(.17,.14,.27); }
  gl_FragColor=vec4(c,a); }`,hold:`
void main(){ vec3 V=normalize(uCam-vW), N=normalize(vN), L=normalize(uL), c=uC; float me=step(.5,vA.y*255.), ao=vA.x; vec2 gp=abs(N.y)>.62?vec2(vUv.x,vW.z):abs(N.x)>.62?vec2(vW.z+9.,vUv.y):vUv; if(me>.5) c=vec3(.55,.50,.55);
  vec3 t=texture2D(uWall,gp*.62).rgb; float b=(t.r-.5); N=normalize(N+vec3(b,b*.6,0.)*.34*(1.-me)); c*=1.+b*.30; c=mix(c,c*c*1.05,.18); float ch=vA.z*smoothstep(.25,.62,t.r*.5+t.g*.25+t.b*.4); c=mix(c,vec3(.98,.94,.87),ch*.75*(1.-me));
  float sh=smoothstep(.2,.7,shadow(3.)+b*.3), l=smoothstep(.02,.42,dot(N,L)+b*.12)*sh; vec3 o=lay(c,l,vec3(1.18,1.05,.88),mix(vec3(.52,.48,.72),vec3(.62,.64,.86),N.y*.5+.5)); o*=mix(.60,1.,ao); o+=GOLD*.55*smoothstep(.90,.985,dot(N,normalize(L+V)))*sh*(1.-me*.3); o+=vec3(.55,.62,.90)*.16*pow(1.-max(dot(N,V),0.),2.5)*(1.-l)*ao;
  gl_FragColor=vec4(paper(o),1.); }`,fig:`
void main(){ vec4 t=texture2D(uFig,vUv); float m=floor(vA.y*255.+.5);
#ifdef HAIR
  if(t.a<.42) discard;
#endif
  vec3 V=normalize(uCam-vW), N=normalize(vN), L=normalize(uL), c=t.rgb; if(!gl_FrontFacing) N=-N; float ao=vA.x, b=texture2D(uWall,vUv*3.1).r-.5;
  vec2 r=(texture2D(uRel,vUv).rg*2.-1.); vec3 dx=dFdx(vW), dy=dFdy(vW); vec2 ux=dFdx(vUv), uy=dFdy(vUv); vec3 a=cross(dy,N), b2=cross(N,dx), Tn=a*ux.x+b2*uy.x, Bn=a*ux.y+b2*uy.y; float iv=inversesqrt(max(max(dot(Tn,Tn),dot(Bn,Bn)),1e-12)); if(m<2.5) N=normalize(N+(Tn*r.x-Bn*r.y)*iv*(m<.5?.25:1.1)); N=normalize(N+vec3(b,-b,b)*.16);
  float sh=smoothstep(.15,.75,shadow(2.2)+b*.25), nl=dot(N,L), l=smoothstep(-.02,.50,nl+b*.10)*sh, fr=1.-max(dot(N,V),0.); vec3 o;
  if(m<.5){ c=c*1.34; o=lay(c,l,vec3(1.28,1.08,.86),vec3(.58,.50,.66)); o+=GOLD*.28*smoothstep(.80,.97,dot(N,normalize(L+V)))*sh; }
  else if(m<1.5){ c*=1.04; o=lay(c,l,vec3(1.18,1.05,.88),vec3(.56,.52,.76)); }
  else if(m<2.5){ o=lay(c,l,vec3(1.15,1.04,.9),vec3(.52,.50,.72)); o+=GOLD*.35*smoothstep(.88,.98,dot(N,normalize(L+V)))*sh; }
  else { o=lay(c*1.25,l,vec3(1.25,1.02,.86),vec3(.58,.56,.86)); vec3 D=normalize(vec3(.15,-1.,.25)); D=normalize(D-N*dot(D,N)); float th=dot(D,normalize(L+V)); o+=vec3(1.,.70,.45)*pow(sqrt(max(0.,1.-th*th)),18.)*.40*sh*(.4+t.g*1.6)*max(0.,nl+.3); }
  o*=mix(.50,1.,ao); float rim=smoothstep(.52,.86,fr+b*.12)*smoothstep(.05,.6,dot(N,normalize(vec3(.95,.18,.0)))); o+=vec3(1.,.70,.38)*rim*(m>2.5?.55:.72)*ao; float cool=smoothstep(.55,.95,fr)*smoothstep(.1,.7,dot(N,normalize(vec3(-.9,.35,.1)))); o+=vec3(.34,.44,.72)*cool*.42*ao;
  gl_FragColor=vec4(paper(o),1.); }`,folk:`
void main(){ vec4 t=texture2D(uFolk,vUv,-.2); if(t.a<.4) discard; vec3 N=normalize(vN), V=normalize(uCam-vW); if(!gl_FrontFacing) N=-N; vec3 c=t.rgb; float b=texture2D(uWall,vW.xy*.5).r-.5; float l=smoothstep(.0,.45,dot(N,normalize(vec3(.75,.45,-.35)))+b*.2); vec3 o=lay(c*1.05,l,vec3(1.30,1.04,.80),vec3(.60,.56,.74))*mix(.55,1.,vA.x); float fr=1.-max(dot(N,V),0.); o+=vec3(1.,.68,.38)*smoothstep(.45,.85,fr)*smoothstep(.0,.5,dot(N,normalize(vec3(.8,.3,-.5))))*.9; o=air(o,vW.z); o=mix(o,o*vec3(.62,.58,.76),uDim); gl_FragColor=vec4(paper(o),1.); }`,under:"void main(){ float r=length(vUv-.5)*2.; gl_FragColor=vec4(.14,.10,.26,smoothstep(1.,.1,r)*.6); }",star:`
void main(){ vec2 q=vUv*2.-1.; float r=length(q), a=atan(q.y,q.x), u=clamp(uAge/1.25,0.,1.), g=1.-pow(1.-min(1.,uAge*7.),3.); float s=texture2D(uWall,q*.21+.4).r-.5, k=a*1.9099, i=floor(k), f=abs(fract(k)-.5)*2.; float R=mix(.34,.56+.36*h21(vec2(i,5.)),pow(f,1.6))*mix(.45,1.,g); float e=r+s*.11; float body=1.-smoothstep(R-.02,R+.03,e); float dry=smoothstep(.0,.30,s+.62-r*.55-u*.55); float al=body*dry*(1.-smoothstep(.45,1.,u)); vec3 c=mix(vec3(1.,.985,.94),mix(vec3(1.,.90,.74),uTier,.40),smoothstep(R*.55,R*1.02,e)); c-=vec3(.10,.09,.02)*smoothstep(.1,-.3,dot(q,vec2(.7,.6))+s*.5)*.8; gl_FragColor=vec4(c,al*.97); }`,chalk:"void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(vb.x<.05){ if(r>.8) discard; gl_FragColor=vec4(vc*.95,min(1.,vb.y*2.)); return; } float n=texture2D(uWall,q*.17+vb.w*.37).r; float a=smoothstep(.95,.55,r+(.5-n)*1.0)*vb.y*vb.y*.50*min(1.,vb.z*9.); if(a<.004) discard; vec3 c=mix(vec3(.72,.70,.86),vec3(1.,.95,.86),smoothstep(-.5,.7,dot(q,vec2(.7,-.6))+(n-.5)*1.2)); gl_FragColor=vec4(c*vc,a); }",hall(s,{g:t,h:e}){let n=e.names.indexOf("window"),i=e.names.indexOf("lamp"),r=Sm(s,t,s.mat(`void main(){ float m=floor(vA.x*255.+.5); vec3 c=texture2D(uHall,vUv).rgb; if(m==${n}.) c=mix(vec3(1.,.93,.74),vec3(1.,.80,.58),smoothstep(5.,14.,vW.y)); if(m==${i}.) c=vec3(1.,.95,.8); c=mix(c,c*vec3(1.06,.98,.92),.6); c=air(c,vW.z); c=mix(c,c*vec3(.62,.58,.76),uDim); gl_FragColor=vec4(paper(c),1.); }`)),a=Lv(s,[[[7.5,14,-19],[9.6,14,-19],[3.4,0,-4],[-.6,0,-4]],[[3,14,-18],[4.6,14,-18],[-1.5,0,-5],[-4.6,0,-5]],[[11.5,14,-17],[13,14,-17],[7.6,0,-4.2],[4.8,0,-4.2]],[[-4.5,14,-18],[-3,14,-18],[-7.4,0,-4.5],[-10.4,0,-4.5]]],s.mat("void main(){ float s=sin(vUv.x*3.1416); s*=s; float n=texture2D(uWall,vec2(vUv.x*.35+uT*.004,vUv.y*.2-uT*.003)).r; float a=s*pow(1.-vUv.y,.8)*(.45+.9*n)*.34*(1.-uDim*.6); gl_FragColor=vec4(vec3(1.,.80,.50)*a,1.); }",{blend:Wa,side:An}));return[r,a,Dv(s,90,[[-3.5,5],[0,12],[-4,2.5]],"gl_FragColor=vec4(vec3(1.,.84,.58)*smoothstep(1.,.2,r)*a*.42,1.);",5)]}};function ST(s,t,e){let n=[],i={busy:!1,i:-1,step(){},top(){},answer(){},tiers:[]},r=null,a=c=>fetch((window.DRAFT_FILES||"/draft-files/")+c).then(h=>{if(!h.ok)throw Error(c);return h.arrayBuffer()}),o=c=>(...h)=>r?r[c](...h):(n.push([c,h]),c==="where"?[0,0]:c==="more"?0:void 0),l={get sim(){return r?r.sim:i}};for(let c of["load","look","put","wear","turn","chalk","jug","still","tick","scale","snap","info","dispose","where"])l[c]=o(c);return l.more=()=>0,l.softer=()=>r?r.softer():!1,l.assets=Cm(s,Im,a,e).then(async c=>{await c.ready(),await c.finish(),r=c,l.st=c;for(let[h,u]of n)h!=="tick"&&h!=="softer"&&c[h](...u);n.length=0}),l.assets.catch(c=>console.error("stage",c.message,c.stack)),l}return qv(bT);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.4
  *)
*/
