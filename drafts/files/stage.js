var STAGE=(()=>{var Kf=Object.defineProperty;var Hv=Object.getOwnPropertyDescriptor;var Wv=Object.getOwnPropertyNames;var Xv=Object.prototype.hasOwnProperty;var Nm=(s,t)=>{for(var e in t)Kf(s,e,{get:t[e],enumerable:!0})},qv=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Wv(t))!Xv.call(s,i)&&i!==e&&Kf(s,i,{get:()=>t[i],enumerable:!(n=Hv(t,i))||n.enumerable});return s};var Yv=s=>qv(Kf({},"__esModule",{value:!0}),s);var wT={};Nm(wT,{B:()=>Pm,MISS:()=>gm,NAMES:()=>Gf,find:()=>yv,makeScene:()=>bT,makeStage:()=>Im});var Ss={};Nm(Ss,{ACESFilmicToneMapping:()=>of,AddEquation:()=>Xs,AddOperation:()=>xp,AdditiveAnimationBlendMode:()=>vf,AdditiveBlending:()=>Xa,AgXToneMapping:()=>cf,AlphaFormat:()=>gf,AlwaysCompare:()=>yf,AlwaysDepth:()=>No,AlwaysStencilFunc:()=>wp,AmbientLight:()=>Ul,AnimationAction:()=>Xl,AnimationClip:()=>Vs,AnimationLoader:()=>uu,AnimationMixer:()=>wu,AnimationObjectGroup:()=>bu,AnimationUtils:()=>hu,ArcCurve:()=>el,ArrayCamera:()=>Gl,ArrowHelper:()=>qu,AttachedBindMode:()=>qh,Audio:()=>Hl,AudioAnalyser:()=>Su,AudioContext:()=>Va,AudioListener:()=>yu,AudioLoader:()=>vu,AxesHelper:()=>Yu,BackSide:()=>gn,BasicDepthPacking:()=>Sp,BasicShadowMap:()=>ig,BatchedMesh:()=>Zo,BezierInterpolant:()=>Cl,Bone:()=>ga,BooleanKeyframeTrack:()=>Ki,Box2:()=>ql,Box3:()=>rn,Box3Helper:()=>Wu,BoxGeometry:()=>zs,BoxHelper:()=>Hu,BufferAttribute:()=>xe,BufferGeometry:()=>re,BufferGeometryLoader:()=>kl,ByteType:()=>ff,Cache:()=>Pi,Camera:()=>wr,CameraHelper:()=>Vu,CanvasTexture:()=>ou,CapsuleGeometry:()=>Ko,CatmullRomCurve3:()=>nl,CineonToneMapping:()=>af,CircleGeometry:()=>jo,ClampToEdgeWrapping:()=>Fn,Clock:()=>Iu,Color:()=>Yt,ColorKeyframeTrack:()=>Oa,ColorManagement:()=>we,Compatibility:()=>Xg,CompressedArrayTexture:()=>ru,CompressedCubeTexture:()=>au,CompressedTexture:()=>vr,CompressedTextureLoader:()=>fu,ConeGeometry:()=>ba,ConstantAlphaFactor:()=>pp,ConstantColorFactor:()=>fp,Controls:()=>$u,CubeCamera:()=>Ar,CubeDepthTexture:()=>ya,CubeReflectionMapping:()=>_i,CubeRefractionMapping:()=>ts,CubeTexture:()=>Bs,CubeTextureLoader:()=>du,CubicBezierCurve:()=>wa,CubicBezierCurve3:()=>il,CubicInterpolant:()=>El,CullFaceBack:()=>ju,CullFaceFront:()=>Jd,CullFaceFrontBack:()=>ng,CullFaceNone:()=>$d,Curve:()=>Xn,CurvePath:()=>rl,CustomBlending:()=>jd,CustomToneMapping:()=>lf,CylinderGeometry:()=>Sa,Cylindrical:()=>Lu,Data3DTexture:()=>dr,DataArrayTexture:()=>fr,DataTexture:()=>an,DataTextureLoader:()=>pu,DataUtils:()=>Ha,DecrementStencilOp:()=>Sg,DecrementWrapStencilOp:()=>wg,DefaultLoadingManager:()=>Op,DepthFormat:()=>Li,DepthStencilFormat:()=>Bi,DepthTexture:()=>gi,DetachedBindMode:()=>vp,DirectionalLight:()=>Nl,DirectionalLightHelper:()=>Gu,DiscreteInterpolant:()=>Rl,DodecahedronGeometry:()=>Qo,DoubleSide:()=>En,DstAlphaFactor:()=>op,DstColorFactor:()=>cp,DynamicCopyUsage:()=>zg,DynamicDrawUsage:()=>Dg,DynamicReadUsage:()=>Fg,EdgesGeometry:()=>tl,EllipseCurve:()=>_r,EqualCompare:()=>Ep,EqualDepth:()=>Fo,EqualStencilFunc:()=>Rg,EquirectangularReflectionMapping:()=>Rr,EquirectangularRefractionMapping:()=>Cr,Euler:()=>Wn,EventDispatcher:()=>Hn,ExternalTexture:()=>Ma,ExtrudeGeometry:()=>cl,FileLoader:()=>vi,Float16BufferAttribute:()=>eu,Float32BufferAttribute:()=>kt,FloatType:()=>vn,Fog:()=>Ho,FogExp2:()=>Vo,FramebufferTexture:()=>_a,FrontSide:()=>Fi,Frustum:()=>mi,FrustumArray:()=>xa,GLBufferAttribute:()=>Ru,GLSL1:()=>Gg,GLSL3:()=>Mf,GreaterCompare:()=>Rp,GreaterDepth:()=>Bo,GreaterEqualCompare:()=>_f,GreaterEqualDepth:()=>Oo,GreaterEqualStencilFunc:()=>Lg,GreaterStencilFunc:()=>Ig,GridHelper:()=>zu,Group:()=>On,HTMLTexture:()=>lu,HalfFloatType:()=>qn,HemisphereLight:()=>Pl,HemisphereLightHelper:()=>Bu,IcosahedronGeometry:()=>hl,ImageBitmapLoader:()=>xu,ImageLoader:()=>Hs,ImageUtils:()=>Go,IncrementStencilOp:()=>Mg,IncrementWrapStencilOp:()=>bg,InstancedBufferAttribute:()=>pi,InstancedBufferGeometry:()=>Tr,InstancedInterleavedBuffer:()=>zl,InstancedMesh:()=>xs,Int16BufferAttribute:()=>Qh,Int32BufferAttribute:()=>tu,Int8BufferAttribute:()=>Kh,IntType:()=>$l,InterleavedBuffer:()=>gr,InterleavedBufferAttribute:()=>Os,Interpolant:()=>_s,InterpolateBezier:()=>Yh,InterpolateDiscrete:()=>oa,InterpolateLinear:()=>ko,InterpolateSmooth:()=>Ro,InterpolationSamplingMode:()=>Wg,InterpolationSamplingType:()=>Hg,InvertStencilOp:()=>Tg,KeepStencilOp:()=>Co,KeyframeTrack:()=>Bn,LOD:()=>Xo,LatheGeometry:()=>ul,Layers:()=>pr,LessCompare:()=>Ap,LessDepth:()=>Uo,LessEqualCompare:()=>eo,LessEqualDepth:()=>hr,LessEqualStencilFunc:()=>Cg,LessStencilFunc:()=>Eg,Light:()=>Ui,LightProbe:()=>Ol,LightShadow:()=>br,Line:()=>Ni,Line3:()=>Nu,LineBasicMaterial:()=>mn,LineCurve:()=>Ta,LineCurve3:()=>sl,LineDashedMaterial:()=>Al,LineLoop:()=>$o,LineSegments:()=>ti,LinearFilter:()=>Ue,LinearInterpolant:()=>Fa,LinearMipMapLinearFilter:()=>lg,LinearMipMapNearestFilter:()=>og,LinearMipmapLinearFilter:()=>ni,LinearMipmapNearestFilter:()=>uf,LinearSRGBColorSpace:()=>di,LinearToneMapping:()=>sf,LinearTransfer:()=>ca,Loader:()=>Mn,LoaderUtils:()=>Ga,LoadingManager:()=>za,LoopOnce:()=>_p,LoopPingPong:()=>Mp,LoopRepeat:()=>yp,MOUSE:()=>tg,Material:()=>en,MaterialBlending:()=>sg,MaterialLoader:()=>Bl,MathUtils:()=>tx,Matrix2:()=>Du,Matrix3:()=>me,Matrix4:()=>ce,MaxEquation:()=>np,Mesh:()=>Te,MeshBasicMaterial:()=>Ji,MeshDepthMaterial:()=>Na,MeshDistanceMaterial:()=>Ua,MeshLambertMaterial:()=>wl,MeshMatcapMaterial:()=>Tl,MeshNormalMaterial:()=>bl,MeshPhongMaterial:()=>Ml,MeshPhysicalMaterial:()=>yl,MeshStandardMaterial:()=>Da,MeshToonMaterial:()=>Sl,MinEquation:()=>ep,MirroredRepeatWrapping:()=>aa,MixOperation:()=>gp,MultiplyBlending:()=>tf,MultiplyOperation:()=>qa,NearestFilter:()=>ze,NearestMipMapLinearFilter:()=>ag,NearestMipMapNearestFilter:()=>rg,NearestMipmapLinearFilter:()=>Zl,NearestMipmapNearestFilter:()=>Ya,NeutralToneMapping:()=>hf,NeverCompare:()=>Tp,NeverDepth:()=>Do,NeverStencilFunc:()=>Ag,NoBlending:()=>Ws,NoColorSpace:()=>yi,NoNormalPacking:()=>gg,NoToneMapping:()=>Oi,NormalAnimationBlendMode:()=>Pc,NormalBlending:()=>ei,NormalGAPacking:()=>vg,NormalRGPacking:()=>xg,NotEqualCompare:()=>Cp,NotEqualDepth:()=>zo,NotEqualStencilFunc:()=>Pg,NumberKeyframeTrack:()=>Mr,Object3D:()=>De,ObjectLoader:()=>gu,ObjectSpaceNormalMap:()=>bp,OctahedronGeometry:()=>Ia,OneFactor:()=>sp,OneMinusConstantAlphaFactor:()=>mp,OneMinusConstantColorFactor:()=>dp,OneMinusDstAlphaFactor:()=>lp,OneMinusDstColorFactor:()=>hp,OneMinusSrcAlphaFactor:()=>nf,OneMinusSrcColorFactor:()=>ap,OrthographicCamera:()=>Qi,PCFShadowMap:()=>Wa,PCFSoftShadowMap:()=>Kd,PMREMGenerator:()=>Fc,Path:()=>ks,PerspectiveCamera:()=>Qe,Plane:()=>hi,PlaneGeometry:()=>xi,PlaneHelper:()=>Xu,PointLight:()=>Dl,PointLightHelper:()=>Ou,Points:()=>xr,PointsMaterial:()=>va,PolarGridHelper:()=>ku,PolyhedronGeometry:()=>vs,PositionalAudio:()=>Mu,PropertyBinding:()=>Le,PropertyMixer:()=>Wl,QuadraticBezierCurve:()=>Aa,QuadraticBezierCurve3:()=>Ea,Quaternion:()=>pn,QuaternionKeyframeTrack:()=>Sr,QuaternionLinearInterpolant:()=>Il,R11_EAC_Format:()=>lc,RED_GREEN_RGTC2_Format:()=>to,RED_RGTC1_Format:()=>Rc,REVISION:()=>Zd,RG11_EAC_Format:()=>Qa,RGBADepthPacking:()=>dg,RGBAFormat:()=>_n,RGBAIntegerFormat:()=>tc,RGBA_ASTC_10x10_Format:()=>Sc,RGBA_ASTC_10x5_Format:()=>_c,RGBA_ASTC_10x6_Format:()=>yc,RGBA_ASTC_10x8_Format:()=>Mc,RGBA_ASTC_12x10_Format:()=>bc,RGBA_ASTC_12x12_Format:()=>wc,RGBA_ASTC_4x4_Format:()=>uc,RGBA_ASTC_5x4_Format:()=>fc,RGBA_ASTC_5x5_Format:()=>dc,RGBA_ASTC_6x5_Format:()=>pc,RGBA_ASTC_6x6_Format:()=>mc,RGBA_ASTC_8x5_Format:()=>gc,RGBA_ASTC_8x6_Format:()=>xc,RGBA_ASTC_8x8_Format:()=>vc,RGBA_BPTC_Format:()=>Tc,RGBA_ETC2_EAC_Format:()=>oc,RGBA_PVRTC_2BPPV1_Format:()=>sc,RGBA_PVRTC_4BPPV1_Format:()=>ic,RGBA_S3TC_DXT1_Format:()=>Ja,RGBA_S3TC_DXT3_Format:()=>Ka,RGBA_S3TC_DXT5_Format:()=>ja,RGBDepthPacking:()=>pg,RGBFormat:()=>xf,RGBIntegerFormat:()=>cg,RGB_BPTC_SIGNED_Format:()=>Ac,RGB_BPTC_UNSIGNED_Format:()=>Ec,RGB_ETC1_Format:()=>rc,RGB_ETC2_Format:()=>ac,RGB_PVRTC_2BPPV1_Format:()=>nc,RGB_PVRTC_4BPPV1_Format:()=>ec,RGB_S3TC_DXT1_Format:()=>$a,RGDepthPacking:()=>mg,RGFormat:()=>Ms,RGIntegerFormat:()=>Ql,RawShaderMaterial:()=>La,Ray:()=>gs,Raycaster:()=>Cu,RectAreaLight:()=>Fl,RedFormat:()=>jl,RedIntegerFormat:()=>Za,ReinhardToneMapping:()=>rf,RenderObjectRefreshType:()=>qg,RenderTarget:()=>fa,RenderTarget3D:()=>Tu,RepeatWrapping:()=>fi,ReplaceStencilOp:()=>yg,ReverseSubtractEquation:()=>tp,RingGeometry:()=>fl,SIGNED_R11_EAC_Format:()=>cc,SIGNED_RED_GREEN_RGTC2_Format:()=>Ic,SIGNED_RED_RGTC1_Format:()=>Cc,SIGNED_RG11_EAC_Format:()=>hc,SRGBColorSpace:()=>Un,SRGBTransfer:()=>Ie,Scene:()=>ms,ShaderChunk:()=>Me,ShaderLib:()=>zi,ShaderMaterial:()=>yn,ShadowMaterial:()=>_l,Shape:()=>Gs,ShapeGeometry:()=>dl,ShapePath:()=>Zu,ShapeUtils:()=>ui,ShortType:()=>df,Skeleton:()=>Yo,SkeletonHelper:()=>Fu,SkinnedMesh:()=>qo,Source:()=>Zh,Sphere:()=>Ke,SphereGeometry:()=>Pa,Spherical:()=>Pu,SphericalHarmonics3:()=>ka,SplineCurve:()=>Ra,SpotLight:()=>Ll,SpotLightHelper:()=>Uu,Sprite:()=>Wo,SpriteMaterial:()=>ma,SrcAlphaFactor:()=>ef,SrcAlphaSaturateFactor:()=>up,SrcColorFactor:()=>rp,StaticCopyUsage:()=>Bg,StaticDrawUsage:()=>Lc,StaticReadUsage:()=>Ug,StereoCamera:()=>_u,StreamCopyUsage:()=>kg,StreamDrawUsage:()=>Ng,StreamReadUsage:()=>Og,StringKeyframeTrack:()=>ji,SubtractEquation:()=>Qd,SubtractiveBlending:()=>Qu,TOUCH:()=>eg,TangentSpaceNormalMap:()=>es,TetrahedronGeometry:()=>pl,Texture:()=>Ve,TextureLoader:()=>mu,TextureSource:()=>Qn,TextureUtils:()=>Ju,Timer:()=>Vl,TimestampQuery:()=>Vg,TorusGeometry:()=>ml,TorusKnotGeometry:()=>gl,Triangle:()=>Fs,TriangleFanDrawMode:()=>fg,TriangleStripDrawMode:()=>ug,TrianglesDrawMode:()=>hg,TubeGeometry:()=>xl,UVMapping:()=>Yl,Uint16BufferAttribute:()=>da,Uint32BufferAttribute:()=>pa,Uint8BufferAttribute:()=>Di,Uint8ClampedBufferAttribute:()=>jh,Uniform:()=>Au,UniformsGroup:()=>Eu,UniformsLib:()=>$t,UniformsUtils:()=>Fp,UnsignedByteType:()=>zn,UnsignedInt101111Type:()=>mf,UnsignedInt248Type:()=>qs,UnsignedInt5999Type:()=>pf,UnsignedIntType:()=>ii,UnsignedShort4444Type:()=>Jl,UnsignedShort5551Type:()=>Kl,UnsignedShortType:()=>ys,VSMShadowMap:()=>Er,Vector2:()=>Mt,Vector3:()=>U,Vector4:()=>Se,VectorKeyframeTrack:()=>Ba,VideoFrameTexture:()=>su,VideoTexture:()=>Jo,WebGL3DRenderTarget:()=>Jh,WebGLArrayRenderTarget:()=>$h,WebGLCoordinateSystem:()=>Vn,WebGLCubeRenderTarget:()=>io,WebGLRenderTarget:()=>on,WebGLRenderer:()=>Oc,WebGLUtils:()=>Vx,WebGPUCoordinateSystem:()=>Ns,WebXRController:()=>mr,WireframeGeometry:()=>vl,WrapAroundEnding:()=>la,ZeroCurvatureEnding:()=>Ls,ZeroFactor:()=>ip,ZeroSlopeEnding:()=>Ds,ZeroStencilOp:()=>_g,createCanvasElement:()=>Ip,error:()=>ee,getConsoleFunction:()=>Jg,log:()=>ua,setConsoleFunction:()=>$g,warn:()=>Xt,warnOnce:()=>xn});var Zd="188",tg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},eg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$d=0,ju=1,Jd=2,ng=3,ig=0,Wa=1,Kd=2,Er=3,Fi=0,gn=1,En=2,Ws=0,ei=1,Xa=2,Qu=3,tf=4,jd=5,sg=6,Xs=100,Qd=101,tp=102,ep=103,np=104,ip=200,sp=201,rp=202,ap=203,ef=204,nf=205,op=206,lp=207,cp=208,hp=209,up=210,fp=211,dp=212,pp=213,mp=214,Do=0,No=1,Uo=2,hr=3,Fo=4,Oo=5,Bo=6,zo=7,qa=0,gp=1,xp=2,Oi=0,sf=1,rf=2,af=3,of=4,lf=5,cf=6,hf=7,qh="attached",vp="detached",Yl=300,_i=301,ts=302,Rr=303,Cr=304,fi=1e3,Fn=1001,aa=1002,ze=1003,Ya=1004,rg=1004,Zl=1005,ag=1005,Ue=1006,uf=1007,og=1007,ni=1008,lg=1008,zn=1009,ff=1010,df=1011,ys=1012,$l=1013,ii=1014,vn=1015,qn=1016,Jl=1017,Kl=1018,qs=1020,pf=35902,mf=35899,gf=1021,xf=1022,_n=1023,Li=1026,Bi=1027,jl=1028,Za=1029,Ms=1030,Ql=1031,cg=1032,tc=1033,$a=33776,Ja=33777,Ka=33778,ja=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,lc=37488,cc=37489,Qa=37490,hc=37491,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,xc=37814,vc=37815,_c=37816,yc=37817,Mc=37818,Sc=37819,bc=37820,wc=37821,Tc=36492,Ac=36494,Ec=36495,Rc=36283,Cc=36284,to=36285,Ic=36286,_p=2200,yp=2201,Mp=2202,oa=2300,ko=2301,Ro=2302,Yh=2303,Ls=2400,Ds=2401,la=2402,Pc=2500,vf=2501,hg=0,ug=1,fg=2,Sp=3200,dg=3201,pg=3202,mg=3203,es=0,bp=1,yi="",Un="srgb",di="srgb-linear",ca="linear",Ie="srgb",gg="",xg="rg",vg="ga",_g=0,Co=7680,yg=7681,Mg=7682,Sg=7683,bg=34055,wg=34056,Tg=5386,Ag=512,Eg=513,Rg=514,Cg=515,Ig=516,Pg=517,Lg=518,wp=519,Tp=512,Ap=513,Ep=514,eo=515,Rp=516,Cp=517,_f=518,yf=519,Lc=35044,Dg=35048,Ng=35040,Ug=35045,Fg=35049,Og=35041,Bg=35046,zg=35050,kg=35042,Gg="100",Mf="300 es",Vn=2e3,Ns=2001,Vg={COMPUTE:"compute",RENDER:"render"},Hg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Wg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Xg={TEXTURE_COMPARE:"depthTextureCompare"},qg={NONE:0,SHARED:1,FULL:2};function Zv(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Um(s,t){let e=s.length;for(s.push(t);e>0;){let n=e-1>>1;if(s[n]<=t)break;s[e]=s[n],e=n}s[e]=t}function Fm(s){let t=s[0],e=s.pop(),n=s.length;if(n===0)return t;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=e));)s[i]=s[r],i=r;return s[i]=e,t}var Yg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yg.Float16Array=Float16Array);function ia(s,t){return new Yg[s](t)}function Zg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ha(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ip(){let s=ha("canvas");return s.style.display="block",s}var Om={},Us=null;function $g(s){Us=s}function Jg(){return Us}function ua(...s){let t="THREE."+s.shift();Us?Us("log",t,...s):console.log(t,...s)}function Kg(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=Kg(s);let t="THREE."+s.shift();if(Us)Us("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=Kg(s);let t="THREE."+s.shift();if(Us)Us("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function xn(...s){let t=s.join(" ");t in Om||(Om[t]=!0,Xt(...s))}function jg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qg={[Do]:Do,[Uo]:Bo,[Fo]:Fo,[hr]:Oo,[No]:No,[Bo]:Uo,[zo]:zo,[Oo]:hr},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bm=1234567,cr=Math.PI/180,ur=180/Math.PI;function Mi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function Pp(s,t){return(s%t+t)%t}function $v(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Jv(s,t,e){return s!==t?(e-s)/(t-s):0}function Io(s,t,e){return(1-e)*s+e*t}function Kv(s,t,e,n){return Io(s,t,1-Math.exp(-e*n))}function jv(s,t=1){return t-Math.abs(Pp(s,t*2)-t)}function Qv(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function t_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function e_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function n_(s,t){return s+Math.random()*(t-s)}function i_(s){return s*(.5-Math.random())}function s_(s){s!==void 0&&(Bm=s);let t=Bm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r_(s){return s*cr}function a_(s){return s*ur}function o_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function l_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Dc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function c_(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Sf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Dp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Sf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var tx={DEG2RAD:cr,RAD2DEG:ur,generateUUID:Mi,clamp:fe,euclideanModulo:Pp,mapLinear:$v,inverseLerp:Jv,lerp:Io,damp:Kv,pingpong:jv,smoothstep:Qv,smootherstep:t_,randInt:e_,randFloat:n_,randFloatSpread:i_,seededRandom:s_,degToRad:r_,radToDeg:a_,isPowerOfTwo:o_,ceilPowerOfTwo:l_,floorPowerOfTwo:Dc,setQuaternionFromProperEuler:c_,normalize:Dp,denormalize:Lp},kp=class kp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kp.prototype.isVector2=!0;var Mt=kp,pn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gp=class Gp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jf.copy(this).projectOnVector(t),this.sub(jf)}reflect(t){return this.sub(jf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gp.prototype.isVector3=!0;var U=Gp,jf=new U,zm=new pn,Vp=class Vp{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],b=i[4],M=i[7],E=i[2],S=i[5],_=i[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*b+l*S,r[6]=a*g+o*M+l*_,r[1]=c*x+h*v+u*E,r[4]=c*m+h*b+u*S,r[7]=c*g+h*M+u*_,r[2]=f*x+d*v+p*E,r[5]=f*m+d*b+p*S,r[8]=f*g+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qf.makeScale(t,e)),this}rotate(t){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qf.makeRotation(-t)),this}translate(t,e){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vp.prototype.isMatrix3=!0;var me=Vp,Qf=new me,km=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gm=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h_(){let s={enabled:!0,workingColorSpace:di,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(i.r=ra(i.r),i.g=ra(i.g),i.b=ra(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?ca:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[di]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:km,fromXYZ:Gm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:km,fromXYZ:Gm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),s}var we=h_();function ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ra(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Or,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=ha("canvas")),Or.width=t.width,Or.height=t.height;let i=Or.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u_=0,Qn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(td(i[a].image)):r.push(td(i[a]))}else r=td(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function td(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Go.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Zh=class extends Qn{constructor(t=null){xn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},f_=0,ed=new U,Ve=class s extends Hn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=Ue,a=ni,o=_n,l=zn,c=s.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Mi(),this.name="",this.source=new Qn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ed).x}get height(){return this.source.getSize(ed).y}get depth(){return this.source.getSize(ed).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Yl;Ve.DEFAULT_ANISOTROPY=1;var Hp=class Hp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(d+1)/2,E=(g+1)/2,S=(h+f)/4,_=(u+x)/4,A=(p+m)/4;return b>M&&b>E?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=_/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=A/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=A/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hp.prototype.isVector4=!0;var Se=Hp,fa=class extends Hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Qn(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$h=class extends on{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new fr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},dr=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Jh=class extends on{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new dr(null,t,e,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ku=class Ku{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ku().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Br.setFromMatrixColumn(t,0).length(),r=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d_,t,p_)}lookAt(t,e,n){let i=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Es.crossVectors(n,Kn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Es.crossVectors(n,Kn)),Es.normalize(),jc.crossVectors(Kn,Es),i[0]=Es.x,i[4]=jc.x,i[8]=Kn.x,i[1]=Es.y,i[5]=jc.y,i[9]=Kn.y,i[2]=Es.z,i[6]=jc.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],M=n[11],E=n[15],S=i[0],_=i[4],A=i[8],P=i[12],R=i[1],N=i[5],F=i[9],B=i[13],Y=i[2],H=i[6],z=i[10],V=i[14],j=i[3],Z=i[7],tt=i[11],xt=i[15];return r[0]=a*S+o*R+l*Y+c*j,r[4]=a*_+o*N+l*H+c*Z,r[8]=a*A+o*F+l*z+c*tt,r[12]=a*P+o*B+l*V+c*xt,r[1]=h*S+u*R+f*Y+d*j,r[5]=h*_+u*N+f*H+d*Z,r[9]=h*A+u*F+f*z+d*tt,r[13]=h*P+u*B+f*V+d*xt,r[2]=p*S+x*R+m*Y+g*j,r[6]=p*_+x*N+m*H+g*Z,r[10]=p*A+x*F+m*z+g*tt,r[14]=p*P+x*B+m*V+g*xt,r[3]=v*S+b*R+M*Y+E*j,r[7]=v*_+b*N+M*H+E*Z,r[11]=v*A+b*F+M*z+E*tt,r[15]=v*P+b*B+M*V+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*f,b=o*d-c*u,M=o*f-l*u,E=a*d-c*h,S=a*f-l*h,_=a*u-o*h;return e*(x*v-m*b+g*M)-n*(p*v-m*E+g*S)+i*(p*b-x*E+g*_)-r*(p*M-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,b=e*l-i*a,M=e*c-r*a,E=n*l-i*o,S=n*c-r*o,_=i*c-r*l,A=h*x-u*p,P=h*m-f*p,R=h*g-d*p,N=u*m-f*x,F=u*g-d*x,B=f*g-d*m,Y=v*B-b*F+M*N+E*R-S*P+_*A;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/Y;return t[0]=(o*B-l*F+c*N)*H,t[1]=(i*F-n*B-r*N)*H,t[2]=(x*_-m*S+g*E)*H,t[3]=(f*S-u*_-d*E)*H,t[4]=(l*R-a*B-c*P)*H,t[5]=(e*B-i*R+r*P)*H,t[6]=(m*M-p*_-g*b)*H,t[7]=(h*_-f*M+d*b)*H,t[8]=(a*F-o*R+c*A)*H,t[9]=(n*R-e*F-r*A)*H,t[10]=(p*S-x*M+g*v)*H,t[11]=(u*M-h*S-d*v)*H,t[12]=(o*P-a*N-l*A)*H,t[13]=(e*N-n*P+i*A)*H,t[14]=(x*b-p*E-m*v)*H,t[15]=(h*E-u*b+f*v)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,b=l*h,M=l*u,E=n.x,S=n.y,_=n.z;return i[0]=(1-(x+g))*E,i[1]=(d+M)*E,i[2]=(p-b)*E,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(f+g))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+b)*_,i[9]=(m-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Br.set(i[0],i[1],i[2]).length(),o=Br.set(i[4],i[5],i[6]).length(),l=Br.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/o,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,e.setFromRotationMatrix(Ai),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Vn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ns)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Vn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ns)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ku.prototype.isMatrix4=!0;var ce=Ku,Br=new U,Ai=new ce,d_=new U(0,0,0),p_=new U(1,1,1),Es=new U,jc=new U,Kn=new U,Vm=new ce,Hm=new pn,Wn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hm.setFromEuler(this),this.setFromQuaternion(Hm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m_=0,Wm=new U,zr=new pn,os=new ce,Qc=new U,mo=new U,g_=new U,x_=new pn,Xm=new U(1,0,0),qm=new U(0,1,0),Ym=new U(0,0,1),Zm={type:"added"},v_={type:"removed"},kr={type:"childadded",child:null},nd={type:"childremoved",child:null},id=!0,sd=!0,De=class s extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new Wn,n=new pn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new me}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=id,this.matrixWorldAutoUpdate=sd,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(Xm,t)}rotateY(t){return this.rotateOnAxis(qm,t)}rotateZ(t){return this.rotateOnAxis(Ym,t)}translateOnAxis(t,e){return Wm.copy(t).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xm,t)}translateY(t){return this.translateOnAxis(qm,t)}translateZ(t){return this.translateOnAxis(Ym,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qc.copy(t):Qc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(mo,Qc,this.up):os.lookAt(Qc,mo,this.up),this.quaternion.setFromRotationMatrix(os),i&&(os.extractRotation(i.matrixWorld),zr.setFromRotationMatrix(os),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zm),kr.child=t,this.dispatchEvent(kr),kr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v_),nd.child=t,this.dispatchEvent(nd),nd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zm),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,g_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,x_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd=t}};De.DEFAULT_UP=new U(0,1,0);var On=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(__)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ex={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},js={h:0,s:0,l:0};function rd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Pp(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rd(a,r,t+1/3),this.g=rd(a,r,t),this.b=rd(a,r,t-1/3)}return we.colorSpaceToWorking(this,i),this}setStyle(t,e=Un){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=ex[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return we.workingToColorSpace(Tn.copy(this),t),Math.round(fe(Tn.r*255,0,255))*65536+Math.round(fe(Tn.g*255,0,255))*256+Math.round(fe(Tn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,i=Tn.g,r=Tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Un){we.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,i=Tn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(js),Ei.s===0&&(Ei.h=js.h),js.s===0&&(js.h=Ei.h);let n=Io(Ei.h,js.h,e),i=Io(Ei.s,js.s,e),r=Io(Ei.l,js.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Yt;Yt.NAMES=ex;var Vo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ho=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ms=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new U,ls=new U,ad=new U,cs=new U,Gr=new U,Vr=new U,$m=new U,od=new U,ld=new U,cd=new U,hd=new Se,ud=new Se,fd=new Se,Fs=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ri.subVectors(t,e),i.cross(Ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ri.subVectors(i,e),ls.subVectors(n,e),ad.subVectors(t,e);let a=Ri.dot(Ri),o=Ri.dot(ls),l=Ri.dot(ad),c=ls.dot(ls),h=ls.dot(ad),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return hd.setScalar(0),ud.setScalar(0),fd.setScalar(0),hd.fromBufferAttribute(t,e),ud.fromBufferAttribute(t,n),fd.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(hd,r.x),a.addScaledVector(ud,r.y),a.addScaledVector(fd,r.z),a}static isFrontFacing(t,e,n,i){return Ri.subVectors(n,e),ls.subVectors(t,e),Ri.cross(ls).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ri.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Gr.subVectors(i,n),Vr.subVectors(r,n),od.subVectors(t,n);let l=Gr.dot(od),c=Vr.dot(od);if(l<=0&&c<=0)return e.copy(n);ld.subVectors(t,i);let h=Gr.dot(ld),u=Vr.dot(ld);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Gr,a);cd.subVectors(t,r);let d=Gr.dot(cd),p=Vr.dot(cd);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Vr,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return $m.subVectors(r,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector($m,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Gr,a).addScaledVector(Vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),th.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),th.copy(n.boundingBox)),th.applyMatrix4(t.matrixWorld),this.union(th)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(go),eh.subVectors(this.max,go),Hr.subVectors(t.a,go),Wr.subVectors(t.b,go),Xr.subVectors(t.c,go),!dd(y_,Hr,Wr,Xr,eh)))return!1;Rs.subVectors(Wr,Hr),Cs.subVectors(Xr,Wr),Qs.subVectors(Hr,Xr);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Qs.z,Qs.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Qs.z,0,-Qs.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Qs.y,Qs.x,0];return dd(e,Hr,Wr,Xr,eh)?(nh.crossVectors(Rs,Cs),e=[nh.x,nh.y,nh.z],dd(e,Hr,Wr,Xr,eh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new U,new U,new U,new U,new U,new U,new U,new U],Ci=new U,th=new rn,Hr=new U,Wr=new U,Xr=new U,Rs=new U,Cs=new U,Qs=new U,go=new U,eh=new U,nh=new U,tr=new U,y_=[1,0,0,0,1,0,0,0,1];function dd(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){tr.fromArray(s,r);let o=i.x*Math.abs(tr.x)+i.y*Math.abs(tr.y)+i.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tn=new U,ih=new Mt,M_=0,xe=class extends Hn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?Sf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ih.fromBufferAttribute(this,e),ih.applyMatrix3(t),this.setXY(e,ih.x,ih.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.array)}},Kh=class extends xe{constructor(t,e,n){super(new Int8Array(t),e,n)}},Di=class extends xe{constructor(t,e,n){super(new Uint8Array(t),e,n)}},jh=class extends xe{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Qh=class extends xe{constructor(t,e,n){super(new Int16Array(t),e,n)}},da=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},tu=class extends xe{constructor(t,e,n){super(new Int32Array(t),e,n)}},pa=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},eu=class extends xe{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(xn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},kt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},S_=new rn,xo=new U,pd=new U,Ke=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(pd)),this.expandByPoint(xo.copy(t.center).sub(pd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},b_=0,ci=new ce,md=new De,qr=new U,jn=new rn,vo=new rn,qi=new U,sh=new U,rh=new U,re=class s extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zv(t)?pa:da)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return md.lookAt(t),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(sh.addVectors(this.boundingBox.min,jn.min),rh.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(sh),this.boundingBox.expandByPoint(rh)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(sh.addVectors(jn.min,vo.min),rh.addVectors(jn.max,vo.max),jn.expandByPoint(sh),jn.expandByPoint(rh)):(jn.expandByPoint(vo.min),jn.expandByPoint(vo.max))}jn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)qi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qi.fromBufferAttribute(o,c),l&&(qr.fromBufferAttribute(t,c),qi.add(qr)),i=Math.max(i,n.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,u=new U,f=new U,d=new Mt,p=new Mt,x=new Mt,m=new U,g=new U;function v(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[P].add(m),o[R].add(m),o[N].add(m),l[P].add(g),l[R].add(g),l[N].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,R=b.length;P<R;++P){let N=b[P],F=N.start,B=N.count;for(let Y=F,H=Math.min(t.count,F+B);Y<H;Y+=3)v(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let M=new U,E=new U,S=new U,_=new U;function A(P){S.fromBufferAttribute(i,P),_.copy(S);let R=o[P];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),E.crossVectors(_,R);let F=E.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&A(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Mi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Nn=new U,Os=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Sf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.data.array)}},gd=new U,w_=new U,T_=new me,hi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=gd.subVectors(n,e).cross(w_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(gd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||T_.getNormalMatrix(t),i=this.coplanarPoint(gd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},A_=0,en=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=ei,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=nf,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ma=class extends en{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yr,_o=new U,Zr=new U,$r=new U,Jr=new Mt,yo=new Mt,nx=new ce,ah=new U,Mo=new U,oh=new U,Km=new Mt,xd=new Mt,jm=new Mt,Wo=class extends De{constructor(t=new ma){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gr(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new Os(n,3,0,!1)),Yr.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new Mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),nx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-$r.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;lh(ah.set(-.5,-.5,0),$r,a,Zr,i,r),lh(Mo.set(.5,-.5,0),$r,a,Zr,i,r),lh(oh.set(.5,.5,0),$r,a,Zr,i,r),Km.set(0,0),xd.set(1,0),jm.set(1,1);let o=t.ray.intersectTriangle(ah,Mo,oh,!1,_o);if(o===null&&(lh(Mo.set(-.5,.5,0),$r,a,Zr,i,r),xd.set(0,1),o=t.ray.intersectTriangle(ah,oh,Mo,!1,_o),o===null))return;let l=t.ray.origin.distanceTo(_o);l<t.near||l>t.far||e.push({distance:l,point:_o.clone(),uv:Fs.getInterpolation(_o,ah,Mo,oh,Km,xd,jm,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function lh(s,t,e,n,i,r){Jr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(yo.x=r*Jr.x-i*Jr.y,yo.y=i*Jr.x+r*Jr.y):yo.copy(Jr),s.copy(t),s.x+=yo.x,s.y+=yo.y,s.applyMatrix4(nx)}var ch=new U,Qm=new U,Xo=class extends De{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){ch.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(ch);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ch.setFromMatrixPosition(t.matrixWorld),Qm.setFromMatrixPosition(this.matrixWorld);let n=ch.distanceTo(Qm)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&e[i].hysteresis>0){let a=e[i].distance,o=a*(1-Math.min(e[i].hysteresis,1));n>o&&(e[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},us=new U,vd=new U,hh=new U,uh=new U,gs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){vd.copy(t).add(e).multiplyScalar(.5),hh.copy(e).sub(t).normalize(),uh.copy(this.origin).sub(vd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hh),o=uh.dot(this.direction),l=-uh.dot(hh),c=uh.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vd).addScaledVector(hh,f),d}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),i=us.dot(us)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),_,A,P,R,N,F,B,Y,H,z,V,j;if(M>=E&&M>=S?(P=l,F=u,H=p,j=g,l>=0?(_=c,A=h,R=f,N=d,B=x,Y=m,z=v,V=b):(_=h,A=c,R=d,N=f,B=m,Y=x,z=b,V=v)):E>=S?(P=c,F=f,H=x,j=v,c>=0?(_=h,A=l,R=d,N=u,B=m,Y=p,z=b,V=g):(_=l,A=h,R=u,N=d,B=p,Y=m,z=g,V=b)):(P=h,F=d,H=m,j=b,h>=0?(_=l,A=c,R=u,N=f,B=p,Y=x,z=g,V=v):(_=c,A=l,R=f,N=u,B=x,Y=p,z=v,V=g)),P===0)return null;let Z=_/P,tt=A/P,xt=1/P,St=R-Z*F,It=N-tt*F,rt=B-Z*H,vt=Y-tt*H,Ut=z-Z*j,Jt=V-tt*j,Lt=Ut*vt-Jt*rt,bt=St*Jt-It*Ut,Wt=rt*It-vt*St;if(i){if(Lt<0||bt<0||Wt<0)return null}else if((Lt<0||bt<0||Wt<0)&&(Lt>0||bt>0||Wt>0))return null;let Bt=Lt+bt+Wt;if(Bt===0)return null;let ne=xt*(Lt*F+bt*H+Wt*j);return(Bt>0?ne<0:ne>0)?null:this.at(ne/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends en{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},t0=new ce,er=new gs,fh=new Ke,e0=new U,dh=new U,ph=new U,mh=new U,n0=new U,i0=new U,s0=new U,gh=new Mt,xh=new Mt,vh=new Mt,_d=new Se,_h=new Se,r0=new U,yh=new U,Te=class extends De{constructor(t=new re,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){_h.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_d.fromBufferAttribute(a[c],e),o?_h.addScaledVector(_d,u):_h.addScaledVector(_d.sub(n),u))}n.add(_h)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fh.copy(n.boundingSphere),fh.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(fh.containsPoint(er.origin)===!1&&(er.intersectSphere(fh,e0)===null||er.origin.distanceToSquared(e0)>(t.far-t.near)**2))&&(t0.copy(r).invert(),er.copy(t.ray).applyMatrix4(t0),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,E=b;M<E;M+=3){let S=o.getX(M),_=o.getX(M+1),A=o.getX(M+2);i=Mh(this,g,t,n,c,h,u,S,_,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);i=Mh(this,a,t,n,c,h,u,v,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,E=b;M<E;M+=3){let S=M,_=M+1,A=M+2;i=Mh(this,g,t,n,c,h,u,S,_,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,M=m+2;i=Mh(this,a,t,n,c,h,u,v,b,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function E_(s,t,e,n,i,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Fi,o),l===null)return null;yh.copy(o),yh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(yh);return c<e.near||c>e.far?null:{distance:c,point:yh.clone(),object:s}}function Mh(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,dh),s.getVertexAttribute("position",l,ph),s.getVertexAttribute("position",c,mh);let h=E_(s,t,e,n,dh,ph,mh,r0);if(h){let u=new U;Fs.getBarycoord(r0,dh,ph,mh,u),i&&(s.getVertexAttribute("uv",o,gh),s.getVertexAttribute("uv",l,xh),s.getVertexAttribute("uv",c,vh),h.uv=new Mt().addScaledVector(gh,u.x).addScaledVector(xh,u.y).addScaledVector(vh,u.z)),r&&(s.getVertexAttribute("uv1",o,gh),s.getVertexAttribute("uv1",l,xh),s.getVertexAttribute("uv1",c,vh),h.uv1=new Mt().addScaledVector(gh,u.x).addScaledVector(xh,u.y).addScaledVector(vh,u.z)),a&&(s.getVertexAttribute("normal",o,n0),s.getVertexAttribute("normal",l,i0),s.getVertexAttribute("normal",c,s0),h.normal=new U().addScaledVector(n0,u.x).addScaledVector(i0,u.y).addScaledVector(s0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Fs.getNormal(dh,ph,mh,f.normal),h.face=f,h.barycoord=u}return h}var So=new Se,a0=new Se,o0=new Se,l0=new Se,bo=new Se,Sh=new U,yd=new Ke,c0=new ce,Md=new gs,qo=class extends Te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Sh),this.boundingBox.expandByPoint(Sh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ke),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Sh),this.boundingSphere.expandByPoint(Sh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yd.copy(this.boundingSphere),yd.applyMatrix4(i),t.ray.intersectsSphere(yd)!==!1&&(c0.copy(i).invert(),Md.copy(t.ray).applyMatrix4(c0),!(this.boundingBox!==null&&Md.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Md)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(bo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,bo),n.x=bo.x,n.y=bo.y,n.z=bo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;a0.fromBufferAttribute(i.attributes.skinIndex,t),o0.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(So.copy(e),e.set(0,0,0,0)):(So.set(e.x,e.y,e.z,1),e.set(0,0,0)),So.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=o0.getComponent(r);if(a!==0){let o=a0.getComponent(r);l0.copy(So).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(l0,a)}}return e.isVector4&&(e.w=So.w),e.applyMatrix4(this.bindMatrixInverse)}},ga=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},an=class extends Ve{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ze,h=ze,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},h0=new ce,R_=new ce,Yo=class s{constructor(t=[],e=[]){this.uuid=Mi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ce;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:R_;h0.multiplyMatrices(o,e[r]),h0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new an(e,t,t,_n,vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Xt("Skeleton: No bone found with UUID:",r),a=new ga),this.bones.push(a),this.boneInverses.push(new ce().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},pi=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kr=new ce,u0=new ce,bh=[],f0=new rn,C_=new ce,wo=new Te,To=new Ke,xs=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,C_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),f0.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(f0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ke),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),To.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Kr),u0.multiplyMatrices(n,Kr),wo.matrixWorld=u0,wo.raycast(t,bh);for(let a=0,o=bh.length;a<o;a++){let l=bh[a];l.instanceId=r,l.object=this,e.push(l)}bh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(i*this.count),i,this.count,jl,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new Ke,I_=new Mt(.5,.5),wh=new U,mi=class{constructor(t=new hi,e=new hi,n=new hi,i=new hi,r=new hi,a=new hi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-a,d-h,g-p,E-v).normalize(),i[1].setComponents(c+a,d+h,g+p,E+v).normalize(),i[2].setComponents(c+o,d+u,g+x,E+b).normalize(),i[3].setComponents(c-o,d-u,g-x,E-b).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,d-f,g-m,E-M).normalize();else if(i[4].setComponents(c-l,d-f,g-m,E-M).normalize(),e===Vn)i[5].setComponents(c+l,d+f,g+m,E+M).normalize();else if(e===Ns)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=I_.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(wh.x=i.normal.x>0?t.max.x:t.min.x,wh.y=i.normal.y>0?t.max.y:t.min.y,wh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},d0=new ce,xa=class s{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];d0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new mi),n[i].setFromProjectionMatrix(d0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new mi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};function P_(s,t){return s-t}function L_(s,t){return s.z-t.z}function D_(s,t){return t.z-s.z}var Fd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Gn=new ce,N_=new Yt(1,1,1),U_=new mi,F_=new xa,Th=new rn,Yi=new Ke,Sd=new U,p0=new U,m0=new U,O_=new U,bd=new Fd,An=new Te,Ah=[];function B_(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Zi(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Zo=class extends Te{constructor(t,e,n=e*2,i){super(new re,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new an(e,t,t,Za,ii)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new an(e,t,t,_n,vn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new an(e,t,t,_n,vn);n.colorSpace=we.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new xe(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new xe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Gn),this.getBoundingBoxAt(r,Th).applyMatrix4(Gn),t.union(Th)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Gn),this.getBoundingSphereAt(r,Yi).applyMatrix4(Gn),t.union(Yi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(i=Fm(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Gn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(N_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Fm(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);B_(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,Um(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Um(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=t-u;for(let m=h;m<h+f;m++)p[m]=p[m]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+u)*m),p.addUpdateRange(t*m,u*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new rn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Sd.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new Ke;this.getBoundingBoxAt(t,Th),Th.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Sd.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Sd))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(P_);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Zi(this._multiDrawCounts,i),Zi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Zi(this._mergedDrawCounts,a),Zi(this._mergedDrawStarts,o),Zi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Zi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Zi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Zi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new re,this._initializeGeometry(r));let a=this.geometry;r.index&&Zi(r.index.array,a.index.array);for(let o in r.attributes)Zi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(r),t.ray.intersectsSphere(Yi)!==!1){An.material=this.material,An.geometry.index=a.index,An.geometry.attributes=a.attributes,An.geometry.boundingBox===null&&(An.geometry.boundingBox=new rn),An.geometry.boundingSphere===null&&(An.geometry.boundingSphere=new Ke);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];An.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,An.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,An.geometry.boundingBox),this.getBoundingSphereAt(c,An.geometry.boundingSphere),An.raycast(t,Ah);for(let u=0,f=Ah.length;u<f;u++){let d=Ah[u];d.object=this,d.batchId=o,e.push(d)}Ah.length=0}An.material=null,An.geometry.index=null,An.geometry.attributes={},An.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,x=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,v=t.isArrayCamera?F_:U_;m&&(t.isArrayCamera?v.setFromArrayCamera(t):(Gn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(Gn,t.coordinateSystem,t.reversedDepth)));let b=0,M=0;if(this.sortObjects){Gn.copy(this.matrixWorld).invert(),p0.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Gn),m0.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Gn);for(let _=0,A=c.length;_<A;_++)if(c[_].visible&&c[_].active){let P=c[_].geometryIndex;this.getMatrixAt(_,Gn),this.getBoundingSphereAt(P,Yi).applyMatrix4(Gn);let R=!1;if(m&&(R=!v.intersectsSphere(Yi)),!R){let N=x[P],F=O_.subVectors(Yi.center,p0).dot(m0);bd.push(N.start,N.count,F,_)}}let E=bd.list,S=this.customSort;S===null?E.sort(n.transparent?D_:L_):S.call(this,E,t);for(let _=0,A=E.length;_<A;_++){let P=E[_],R=P.start*o*l,N=P.count*l;i==="merged"?M>0&&f[M-1]===R&&d[M-1]===N?p[M-1]++:(f[M]=R,d[M]=N,p[M]=1,M++):(h[b]=R,u[b]=N),g[b]=P.index,b++}bd.reset()}else for(let E=0,S=c.length;E<S;E++)if(c[E].visible&&c[E].active){let _=c[E].geometryIndex,A=!1;if(m&&(this.getMatrixAt(E,Gn),this.getBoundingSphereAt(_,Yi).applyMatrix4(Gn),A=!v.intersectsSphere(Yi)),!A){let P=x[_],R=P.start*o*l,N=P.count*l;i==="merged"?M>0&&f[M-1]===R&&d[M-1]===N?p[M-1]++:(f[M]=R,d[M]=N,p[M]=1,M++):(h[b]=R,u[b]=N),g[b]=E,b++}}r.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,i,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(t,e,n,i,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},mn=class extends en{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nu=new U,iu=new U,g0=new ce,Ao=new gs,Eh=new Ke,wd=new U,x0=new U,Ni=class extends De{constructor(t=new re,e=new mn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)nu.fromBufferAttribute(e,i-1),iu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=nu.distanceTo(iu);t.setAttribute("lineDistance",new kt(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eh.copy(n.boundingSphere),Eh.applyMatrix4(i),Eh.radius+=r,t.ray.intersectsSphere(Eh)===!1)return;g0.copy(i).invert(),Ao.copy(t.ray).applyMatrix4(g0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),b=Rh(this,t,Ao,l,g,v,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Rh(this,t,Ao,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=Rh(this,t,Ao,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Rh(this,t,Ao,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rh(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(nu.fromBufferAttribute(o,i),iu.fromBufferAttribute(o,r),e.distanceSqToSegment(nu,iu,wd,x0)>n)return;wd.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wd);if(!(c<t.near||c>t.far))return{distance:c,point:x0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var v0=new U,_0=new U,ti=class extends Ni{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)v0.fromBufferAttribute(e,i),_0.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+v0.distanceTo(_0);t.setAttribute("lineDistance",new kt(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$o=class extends Ni{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},va=class extends en{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},y0=new ce,Od=new gs,Ch=new Ke,Ih=new U,xr=class extends De{constructor(t=new re,e=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ch.copy(n.boundingSphere),Ch.applyMatrix4(i),Ch.radius+=r,t.ray.intersectsSphere(Ch)===!1)return;y0.copy(i).invert(),Od.copy(t.ray).applyMatrix4(y0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Ih.fromBufferAttribute(u,m),M0(Ih,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Ih.fromBufferAttribute(u,p),M0(Ih,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function M0(s,t,e,n,i,r,a){let o=Od.distanceSqToPoint(s);if(o<e){let l=new U;Od.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Jo=class extends Ve{constructor(t,e,n,i,r=Ue,a=Ue,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},su=class extends Jo{constructor(t,e,n,i,r,a,o,l){super({},t,e,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},_a=class extends Ve{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=ze,this.minFilter=ze,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Qn(Object.assign({},t.image)),this}},vr=class extends Ve{constructor(t=[],e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ru=class extends vr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Fn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},au=class extends vr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,_i),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Bs=class extends Ve{constructor(t=[],e=_i,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ou=class extends Ve{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lu=class extends Ve{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},gi=class extends Ve{constructor(t,e,n=ii,i,r,a,o=ze,l=ze,c,h=Li,u=1){if(h!==Li&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends gi{constructor(t,e=ii,n=_i,i,r,a=ze,o=ze,l,c=Li){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zs=class s extends re{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function p(x,m,g,v,b,M,E,S,_,A,P){let R=M/_,N=E/A,F=M/2,B=E/2,Y=S/2,H=_+1,z=A+1,V=0,j=0,Z=new U;for(let tt=0;tt<z;tt++){let xt=tt*N-B;for(let St=0;St<H;St++){let It=St*R-F;Z[x]=It*v,Z[m]=xt*b,Z[g]=Y,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[g]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(St/_),u.push(1-tt/A),V+=1}}for(let tt=0;tt<A;tt++)for(let xt=0;xt<_;xt++){let St=f+xt+H*tt,It=f+xt+H*(tt+1),rt=f+(xt+1)+H*(tt+1),vt=f+(xt+1)+H*tt;l.push(St,It,vt),l.push(It,rt,vt),j+=6}o.addGroup(d,j,P),d+=j,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ko=class s extends re{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=i+1,m=new U,g=new U;for(let v=0;v<=p;v++){let b=0,M=0,E=0,S=0;if(v<=n){let P=v/n,R=P*Math.PI/2;M=-h-t*Math.cos(R),E=t*Math.sin(R),S=-t*Math.cos(R),b=P*u}else if(v<=n+r){let P=(v-n)/r;M=-h+P*e,E=t,S=0,b=u+P*f}else{let P=(v-n-r)/n,R=P*Math.PI/2;M=h+t*Math.sin(R),E=t*Math.cos(R),S=t*Math.sin(R),b=u+f+P*u}let _=Math.max(0,Math.min(1,b/d)),A=0;v===0?A=-.5/i:v===p&&(A=.5/i);for(let P=0;P<=i;P++){let R=P/i,N=R*Math.PI*2,F=Math.sin(N),B=Math.cos(N);g.x=-E*B,g.y=M,g.z=E*F,o.push(g.x,g.y,g.z),m.set(-E*B,S,E*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+A,_)}if(v>0){let P=(v-1)*x;for(let R=0;R<i;R++){let N=P+R,F=P+R+1,B=v*x+R,Y=v*x+R+1;a.push(N,F,B),a.push(F,Y,B)}}}this.setIndex(a),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},jo=class s extends re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sa=class s extends re{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function v(){let M=new U,E=new U,S=0,_=(e-t)/n;for(let A=0;A<=r;A++){let P=[],R=A/r,N=R*(e-t)+t;for(let F=0;F<=i;F++){let B=F/i,Y=B*l+o,H=Math.sin(Y),z=Math.cos(Y);E.x=N*H,E.y=-R*n+m,E.z=N*z,u.push(E.x,E.y,E.z),M.set(H,_,z).normalize(),f.push(M.x,M.y,M.z),d.push(B,1-R),P.push(p++)}x.push(P)}for(let A=0;A<i;A++)for(let P=0;P<r;P++){let R=x[P][A],N=x[P+1][A],F=x[P+1][A+1],B=x[P][A+1];(t>0||P!==0)&&(h.push(R,N,B),S+=3),(e>0||P!==r-1)&&(h.push(N,F,B),S+=3)}c.addGroup(g,S,0),g+=S}function b(M){let E=p,S=new Mt,_=new U,A=0,P=M===!0?t:e,R=M===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let N=p;for(let F=0;F<=i;F++){let Y=F/i*l+o,H=Math.cos(Y),z=Math.sin(Y);_.x=P*z,_.y=m*R,_.z=P*H,u.push(_.x,_.y,_.z),f.push(0,R,0),S.x=H*.5+.5,S.y=z*.5*R+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){let B=E+F,Y=N+F;M===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),A+=3}c.addGroup(g,A,M===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class s extends Sa{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class s extends re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new U,M=new U,E=new U;for(let S=0;S<e.length;S+=3)d(e[S+0],b),d(e[S+1],M),d(e[S+2],E),l(b,M,E,v)}function l(v,b,M,E){let S=E+1,_=[];for(let A=0;A<=S;A++){_[A]=[];let P=v.clone().lerp(M,A/S),R=b.clone().lerp(M,A/S),N=S-A;for(let F=0;F<=N;F++)F===0&&A===S?_[A][F]=P:_[A][F]=P.clone().lerp(R,F/N)}for(let A=0;A<S;A++)for(let P=0;P<2*(S-A)-1;P++){let R=Math.floor(P/2);P%2===0?(f(_[A][R+1]),f(_[A+1][R]),f(_[A][R])):(f(_[A][R+1]),f(_[A+1][R+1]),f(_[A+1][R]))}}function c(v){let b=new U;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let v=new U;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(M,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],E=a[v+4],S=Math.max(b,M,E),_=Math.min(b,M,E);S>.9&&_<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,b){let M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let v=new U,b=new U,M=new U,E=new U,S=new Mt,_=new Mt,A=new Mt;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),S.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),A.set(a[R+4],a[R+5]),E.copy(v).add(b).add(M).divideScalar(3);let N=m(E);x(S,R+0,v,N),x(_,R+2,b,N),x(A,R+4,M,N)}}function x(v,b,M,E){E<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Qo=class s extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ph=new U,Lh=new U,Td=new U,Dh=new Fs,tl=class extends re{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(cr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=Dh;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Dh.getNormal(Td),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let b=(v+1)%3,M=u[v],E=u[b],S=Dh[h[v]],_=Dh[h[b]],A=`${M}_${E}`,P=`${E}_${M}`,R=f.get(P);R?(Td.dot(R.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(_.x,_.y,_.z)),f.set(P,null)):f.has(A)||f.set(A,{index0:c[v],index1:c[b],normal:Td.clone()})}}for(let p of f.values())if(p){let{index0:x,index1:m}=p;Ph.fromBufferAttribute(o,x),Lh.fromBufferAttribute(o,m),d.push(Ph.x,Ph.y,Ph.z),d.push(Lh.x,Lh.y,Lh.z)}this.setAttribute("position",new kt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new ce;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(fe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Xn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends _r{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Np(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var S0=new U,b0=new U,Ad=new Np,Ed=new Np,Rd=new Np,nl=class extends Xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(b0.subVectors(i[0],i[1]).add(i[0]),c=b0);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(S0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=S0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ad.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Ed.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Rd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ad.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ed.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Rd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ad.calc(l),Ed.calc(l),Rd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function w0(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function z_(s,t){let e=1-s;return e*e*t}function k_(s,t){return 2*(1-s)*s*t}function G_(s,t){return s*s*t}function Po(s,t,e,n){return z_(s,t)+k_(s,e)+G_(s,n)}function V_(s,t){let e=1-s;return e*e*e*t}function H_(s,t){let e=1-s;return 3*e*e*s*t}function W_(s,t){return 3*(1-s)*s*s*t}function X_(s,t){return s*s*s*t}function Lo(s,t,e,n,i){return V_(s,t)+H_(s,e)+W_(s,n)+X_(s,i)}var wa=class extends Xn{constructor(t=new Mt,e=new Mt,n=new Mt,i=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Mt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Xn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(t,i.x,r.x,a.x,o.x),Lo(t,i.y,r.y,a.y,o.y),Lo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends Xn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Xn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Xn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Po(t,i.x,r.x,a.x),Po(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Xn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Po(t,i.x,r.x,a.x),Po(t,i.y,r.y,a.y),Po(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(w0(o,l.x,c.x,h.x,u.x),w0(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Mt().fromArray(i))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:nl,CubicBezierCurve:wa,CubicBezierCurve3:il,EllipseCurve:_r,LineCurve:Ta,LineCurve3:sl,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ea,SplineCurve:Ra}),rl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new cu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ks=class extends rl{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ta(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Aa(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new wa(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new _r(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gs=class extends ks{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ks().fromJSON(i))}return this}};function q_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ix(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=K_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return al(r,a,e,o,l,c,0),a}function ix(s,t,e,n,i){let r;if(i===l1(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=T0(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=T0(a/n|0,s[a],s[a+1],r);return r&&Ca(r,r.next)&&(ll(r),r=r.next),r}function yr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ca(e,e.next)||Ye(e.prev,e,e.next)===0)){if(ll(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function al(s,t,e,n,i,r,a){if(!s)return;!a&&r&&n1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Z_(s,n,i,r):Y_(s)){t.push(l.i,s.i,c.i),ll(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=$_(yr(s),t),al(s,t,e,n,i,r,2)):a===2&&J_(s,t,e,n,i,r):al(yr(s),t,e,n,i,r,1);break}}}function Y_(s){let t=s.prev,e=s,n=s.next;if(Ye(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Eo(i,o,r,l,a,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Z_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ye(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=Bd(d,p,t,e,n),v=Bd(x,m,t,e,n),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Eo(o,h,l,u,c,f,b.x,b.y)&&Ye(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Eo(o,h,l,u,c,f,M.x,M.y)&&Ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Eo(o,h,l,u,c,f,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Eo(o,h,l,u,c,f,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ca(n,i)&&rx(n,e,e.next,i)&&ol(n,i)&&ol(i,n)&&(t.push(n.i,e.i,i.i),ll(e),ll(e.next),e=s=i),e=e.next}while(e!==s);return yr(e)}function J_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r1(a,o)){let l=ax(a,o);a=yr(a,a.next),l=yr(l,l.next),al(a,t,e,n,i,r,0),al(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function K_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=ix(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(s1(c))}i.sort(j_);for(let r=0;r<i.length;r++)e=Q_(i[r],e);return e}function j_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Q_(s,t){let e=t1(s,t);if(!e)return t;let n=ax(e,s);return yr(n,n.next),yr(e,e.next)}function t1(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ca(s,e))return e;do{if(Ca(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sx(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ol(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&e1(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function e1(s,t){return Ye(s.prev,s,t.prev)<0&&Ye(t.next,s,s.next)<0}function n1(s,t,e,n){let i=s;do i.z===0&&(i.z=Bd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,i1(i)}function i1(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Bd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function s1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function sx(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Eo(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&sx(s,t,e,n,i,r,a,o)}function r1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!a1(s,t)&&(ol(s,t)&&ol(t,s)&&o1(s,t)&&(Ye(s.prev,s,t.prev)||Ye(s,t.prev,t))||Ca(s,t)&&Ye(s.prev,s,s.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ca(s,t){return s.x===t.x&&s.y===t.y}function rx(s,t,e,n){let i=Uh(Ye(s,t,e)),r=Uh(Ye(s,t,n)),a=Uh(Ye(e,n,s)),o=Uh(Ye(e,n,t));return!!(i!==r&&a!==o||i===0&&Nh(s,e,t)||r===0&&Nh(s,n,t)||a===0&&Nh(e,s,n)||o===0&&Nh(e,t,n))}function Nh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Uh(s){return s>0?1:s<0?-1:0}function a1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&rx(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ol(s,t){return Ye(s.prev,s,s.next)<0?Ye(s,t,s.next)>=0&&Ye(s,s.prev,t)>=0:Ye(s,t,s.prev)<0||Ye(s,s.next,t)<0}function o1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ax(s,t){let e=zd(s.i,s.x,s.y),n=zd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function T0(s,t,e,n){let i=zd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ll(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function zd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l1(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var kd=class{static triangulate(t,e,n=2){return q_(t,e,n)}},ui=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];A0(t),E0(n,t);let a=t.length;e.forEach(A0);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,E0(n,e[l]);let o=kd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function A0(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function E0(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var cl=class s extends re{constructor(t=new Gs([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new kt(i,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:c1,b,M=!1,E,S,_,A;if(g){b=g.getSpacedPoints(h),M=!0,f=!1;let ut=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ut),S=new U,_=new U,A=new U}f||(m=0,d=0,p=0,x=0);let P=o.extractPoints(c),R=P.shape,N=P.holes;!ui.isClockWise(R)&&(R=R.reverse());for(let ut=0,Tt=N.length;ut<Tt;ut++){let Rt=N[ut];ui.isClockWise(Rt)&&(N[ut]=Rt.reverse())}function B(ut){let Rt=10000000000000001e-36,qt=ut[0];for(let Ft=1;Ft<=ut.length;Ft++){let le=Ft%ut.length,Gt=ut[le],de=Gt.x-qt.x,pe=Gt.y-qt.y,ve=de*de+pe*pe,w=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(qt.x),Math.abs(qt.y)),W=Rt*w*w;if(ve<=W){ut.splice(le,1),Ft--;continue}qt=Gt}}B(R),N.forEach(B);let Y=N.length,H=R;for(let ut=0;ut<Y;ut++){let Tt=N[ut];R=R.concat(Tt)}function z(ut,Tt,Rt){return Tt||ee("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(Tt,Rt)}let V=R.length;function j(ut,Tt,Rt){let qt,Ft,le,Gt=ut.x-Tt.x,de=ut.y-Tt.y,pe=Rt.x-ut.x,ve=Rt.y-ut.y,w=Gt*Gt+de*de,W=Gt*ve-de*pe;if(Math.abs(W)>Number.EPSILON){let lt=Math.sqrt(w),q=Math.sqrt(pe*pe+ve*ve),L=Tt.x-de/lt,ot=Tt.y+Gt/lt,$=Rt.x-ve/q,dt=Rt.y+pe/q,C=(($-L)*ve-(dt-ot)*pe)/(Gt*ve-de*pe);qt=L+Gt*C-ut.x,Ft=ot+de*C-ut.y;let T=qt*qt+Ft*Ft;if(T<=2)return new Mt(qt,Ft);le=Math.sqrt(T/2)}else{let lt=!1;Gt>Number.EPSILON?pe>Number.EPSILON&&(lt=!0):Gt<-Number.EPSILON?pe<-Number.EPSILON&&(lt=!0):Math.sign(de)===Math.sign(ve)&&(lt=!0),lt?(qt=-de,Ft=Gt,le=Math.sqrt(w)):(qt=Gt,Ft=de,le=Math.sqrt(w/2))}return new Mt(qt/le,Ft/le)}let Z=[];for(let ut=0,Tt=H.length,Rt=Tt-1,qt=ut+1;ut<Tt;ut++,Rt++,qt++)Rt===Tt&&(Rt=0),qt===Tt&&(qt=0),Z[ut]=j(H[ut],H[Rt],H[qt]);let tt=[],xt,St=Z.concat();for(let ut=0,Tt=Y;ut<Tt;ut++){let Rt=N[ut];xt=[];for(let qt=0,Ft=Rt.length,le=Ft-1,Gt=qt+1;qt<Ft;qt++,le++,Gt++)le===Ft&&(le=0),Gt===Ft&&(Gt=0),xt[qt]=j(Rt[qt],Rt[le],Rt[Gt]);tt.push(xt),St=St.concat(xt)}let It;if(m===0)It=ui.triangulateShape(H,N);else{let ut=[],Tt=[];for(let Rt=0;Rt<m;Rt++){let qt=Rt/m,Ft=d*Math.cos(qt*Math.PI/2),le=p*Math.sin(qt*Math.PI/2)+x;for(let Gt=0,de=H.length;Gt<de;Gt++){let pe=z(H[Gt],Z[Gt],le);bt(pe.x,pe.y,-Ft),qt===0&&ut.push(pe)}for(let Gt=0,de=Y;Gt<de;Gt++){let pe=N[Gt];xt=tt[Gt];let ve=[];for(let w=0,W=pe.length;w<W;w++){let lt=z(pe[w],xt[w],le);bt(lt.x,lt.y,-Ft),qt===0&&ve.push(lt)}qt===0&&Tt.push(ve)}}It=ui.triangulateShape(ut,Tt)}let rt=It.length,vt=p+x;for(let ut=0;ut<V;ut++){let Tt=f?z(R[ut],St[ut],vt):R[ut];M?(_.copy(E.normals[0]).multiplyScalar(Tt.x),S.copy(E.binormals[0]).multiplyScalar(Tt.y),A.copy(b[0]).add(_).add(S),bt(A.x,A.y,A.z)):bt(Tt.x,Tt.y,0)}for(let ut=1;ut<=h;ut++)for(let Tt=0;Tt<V;Tt++){let Rt=f?z(R[Tt],St[Tt],vt):R[Tt];M?(_.copy(E.normals[ut]).multiplyScalar(Rt.x),S.copy(E.binormals[ut]).multiplyScalar(Rt.y),A.copy(b[ut]).add(_).add(S),bt(A.x,A.y,A.z)):bt(Rt.x,Rt.y,u/h*ut)}for(let ut=m-1;ut>=0;ut--){let Tt=ut/m,Rt=d*Math.cos(Tt*Math.PI/2),qt=p*Math.sin(Tt*Math.PI/2)+x;for(let Ft=0,le=H.length;Ft<le;Ft++){let Gt=z(H[Ft],Z[Ft],qt);bt(Gt.x,Gt.y,u+Rt)}for(let Ft=0,le=N.length;Ft<le;Ft++){let Gt=N[Ft];xt=tt[Ft];for(let de=0,pe=Gt.length;de<pe;de++){let ve=z(Gt[de],xt[de],qt);M?bt(ve.x,ve.y+b[h-1].y,b[h-1].x+Rt):bt(ve.x,ve.y,u+Rt)}}}Ut(),Jt();function Ut(){let ut=i.length/3;if(f){let Tt=0,Rt=V*Tt;for(let qt=0;qt<rt;qt++){let Ft=It[qt];Wt(Ft[2]+Rt,Ft[1]+Rt,Ft[0]+Rt)}Tt=h+m*2,Rt=V*Tt;for(let qt=0;qt<rt;qt++){let Ft=It[qt];Wt(Ft[0]+Rt,Ft[1]+Rt,Ft[2]+Rt)}}else{for(let Tt=0;Tt<rt;Tt++){let Rt=It[Tt];Wt(Rt[2],Rt[1],Rt[0])}for(let Tt=0;Tt<rt;Tt++){let Rt=It[Tt];Wt(Rt[0]+V*h,Rt[1]+V*h,Rt[2]+V*h)}}n.addGroup(ut,i.length/3-ut,0)}function Jt(){let ut=i.length/3,Tt=0;Lt(H,Tt),Tt+=H.length;for(let Rt=0,qt=N.length;Rt<qt;Rt++){let Ft=N[Rt];Lt(Ft,Tt),Tt+=Ft.length}n.addGroup(ut,i.length/3-ut,1)}function Lt(ut,Tt){let Rt=ut.length;for(;--Rt>=0;){let qt=Rt,Ft=Rt-1;Ft<0&&(Ft=ut.length-1);for(let le=0,Gt=h+m*2;le<Gt;le++){let de=V*le,pe=V*(le+1),ve=Tt+qt+de,w=Tt+Ft+de,W=Tt+Ft+pe,lt=Tt+qt+pe;Bt(ve,w,W,lt)}}}function bt(ut,Tt,Rt){l.push(ut),l.push(Tt),l.push(Rt)}function Wt(ut,Tt,Rt){ne(ut),ne(Tt),ne(Rt);let qt=i.length/3,Ft=v.generateTopUV(n,i,qt-3,qt-2,qt-1);se(Ft[0]),se(Ft[1]),se(Ft[2])}function Bt(ut,Tt,Rt,qt){ne(ut),ne(Tt),ne(qt),ne(Tt),ne(Rt),ne(qt);let Ft=i.length/3,le=v.generateSideWallUV(n,i,Ft-6,Ft-3,Ft-2,Ft-1);se(le[0]),se(le[1]),se(le[3]),se(le[1]),se(le[2]),se(le[3])}function ne(ut){i.push(l[ut*3+0]),i.push(l[ut*3+1]),i.push(l[ut*3+2])}function se(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return h1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cu[i.type]().fromJSON(i)),new s(n,t.options)}},c1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Mt(r,a),new Mt(o,l),new Mt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Mt(a,1-l),new Mt(c,1-u),new Mt(f,1-p),new Mt(x,1-g)]:[new Mt(o,1-l),new Mt(h,1-u),new Mt(d,1-p),new Mt(m,1-g)]}};function h1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hl=class s extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ul=class s extends re{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=fe(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new U,f=new Mt,d=new U,p=new U,x=new U,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let b=n+v*h*i,M=Math.sin(b),E=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*E,a.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);let _=l[3*S+0]*M,A=l[3*S+1],P=l[3*S+0]*E;c.push(_,A,P)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let M=b+v*t.length,E=M,S=M+t.length,_=M+t.length+1,A=M+1;r.push(E,S,A),r.push(_,A,S)}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ia=class s extends vs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},xi=class s extends re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;d.push(b,M,S),d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},fl=class s extends re{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new U,p=new Mt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,b=v,M=v+n+1,E=v+n+2,S=v+1;o.push(b,M,S),o.push(M,E,S)}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dl=class s extends re{constructor(t=new Gs([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new kt(i,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ui.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];ui.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=ui.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],b=v[0]+u,M=v[1]+u,E=v[2]+u;n.push(b,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function u1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Pa=class s extends re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,M=a+b*o,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let P=A/e,R=i+P*r;u.x=-S*Math.cos(R),u.y=E,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+_,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],M=h[g][v],E=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&d.push(b,M,S),(g!==n-1||l<Math.PI)&&d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pl=class s extends vs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ml=class s extends re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,b=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gl=class s extends re{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new U,f=new U,d=new U,p=new U,x=new U,m=new U,g=new U;for(let b=0;b<=n;++b){let M=b/n*r*Math.PI*2;v(M,r,a,t,d),v(M+.01,r,a,t,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let E=0;E<=i;++E){let S=E/i*Math.PI*2,_=-e*Math.cos(S),A=e*Math.sin(S);u.x=d.x+(_*g.x+A*x.x),u.y=d.y+(_*g.y+A*x.y),u.z=d.z+(_*g.z+A*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(b/n),h.push(E/i)}}for(let b=1;b<=n;b++)for(let M=1;M<=i;M++){let E=(i+1)*(b-1)+(M-1),S=(i+1)*b+(M-1),_=(i+1)*b+M,A=(i+1)*(b-1)+M;o.push(E,S,A),o.push(S,_,A)}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2));function v(b,M,E,S,_){let A=Math.cos(b),P=Math.sin(b),R=E/M*b,N=Math.cos(R);_.x=S*(2+N)*.5*A,_.y=S*(2+N)*P*.5,_.z=S*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},xl=class s extends re{constructor(t=new Ea(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Mt,h=new U,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),g()}function m(b){h=t.getPointAt(b/e,h);let M=a.normals[b],E=a.binormals[b];for(let S=0;S<=i;S++){let _=S/i*Math.PI*2,A=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+A*E.x,l.y=P*M.y+A*E.y,l.z=P*M.z+A*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=i;M++){let E=(i+1)*(b-1)+(M-1),S=(i+1)*b+(M-1),_=(i+1)*b+M,A=(i+1)*(b-1)+M;p.push(E,S,A),p.push(S,_,A)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=i;M++)c.x=b/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new cu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},vl=class extends re{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new U,r=new U;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,x=Math.min(o.count,f+d);p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),v=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),R0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),R0(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new kt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function R0(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var C0=Object.freeze({__proto__:null,BoxGeometry:zs,CapsuleGeometry:Ko,CircleGeometry:jo,ConeGeometry:ba,CylinderGeometry:Sa,DodecahedronGeometry:Qo,EdgesGeometry:tl,ExtrudeGeometry:cl,IcosahedronGeometry:hl,LatheGeometry:ul,OctahedronGeometry:Ia,PlaneGeometry:xi,PolyhedronGeometry:vs,RingGeometry:fl,ShapeGeometry:dl,SphereGeometry:Pa,TetrahedronGeometry:pl,TorusGeometry:ml,TorusKnotGeometry:gl,TubeGeometry:xl,WireframeGeometry:vl}),_l=class extends en{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Yt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ir(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(I0(i))i.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(I0(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Rn(s){let t={};for(let e=0;e<s.length;e++){let n=Ir(s[e]);for(let i in n)t[i]=n[i]}return t}function I0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function f1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Up(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Fp={clone:Ir,merge:Rn},d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends en{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=f1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(i.value);break;case"m3":this.uniforms[n].value=new me().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Da=class extends en{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=es,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends Da{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ml=class extends en{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=es,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends en{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Yt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=es,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bl=class extends en{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=es,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},wl=class extends en{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=es,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Na=class extends en{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends en{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Tl=class extends en{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Yt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=es,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Al=class extends mn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Ii(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function sa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ox(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Gd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function lx(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function m1(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<e||p>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=Ii(u,c.times.constructor),c.values=Ii(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function g1(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=o.times.length-1,x;if(r<=o.times[0]){let g=h,v=u-h;x=o.values.slice(g,v)}else if(r>=o.times[p]){let g=p*u+h,v=g+u-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant();g.evaluate(r),x=g.resultBuffer.slice()}l==="quaternion"&&new pn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let v=0;v<d;v+=4){let b=g*d+v;pn.multiplyQuaternionsFlat(c.values,b,x,0,c.values,b)}else{let v=g*d+f,b=d-f*2;for(let M=0;M<b;++M)c.values[v+M]-=x[M]}}return s.blendMode=vf,s}var hu=class{static convertArray(t,e){return Ii(t,e)}static isTypedArray(t){return Zg(t)}static hasTangents(t){return sa(t)}static getKeyframeOrder(t){return ox(t)}static sortedArray(t,e,n){return Gd(t,e,n)}static flattenJSON(t,e,n,i){lx(t,e,n,i)}static subclip(t,e,n,i,r=30){return m1(t,e,n,i,r)}static makeClipAdditive(t,e=0,n=t,i=30){return g1(t,e,n,i)}},_s=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends _s{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ls,endingEnd:Ls}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ds:r=t,o=2*e-n;break;case la:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ds:a=t,l=2*n-e;break;case la:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+b*a[l+E]+M*a[u+E];return r}},Fa=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Rl=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends _s{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,v=u[g],b=u[g+1],M=t*f+p*2,E=h[M],S=h[M+1],_=v1(n,e,v,E,i);r[p]=cx(_,x,b,S,m)}return r}};function cx(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function x1(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function v1(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=cx(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=x1(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ii(e,this.TimeBufferType),this.values=Ii(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ii(t.times,Array),values:Ii(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),sa(t.settings)&&(n.settings={inTangents:Ii(t.settings.inTangents,Array),outTangents:Ii(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;sa(this.settings)&&(P0(this.settings.inTangents,t),P0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;sa(this.settings)&&(L0(this.settings.inTangents,t),L0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Zg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,sa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function P0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function L0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ko;var Ki=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=oa;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Oa.prototype.ValueTypeName="color";var Mr=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Mr.prototype.ValueTypeName="number";var Il=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sr=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Bn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=oa;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Ba.prototype.ValueTypeName="vector";var Vs=class{constructor(t="",e=-1,n=[],i=Pc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(y1(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=ox(l);l=Gd(l,1,h),c=Gd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Mr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function _1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mr;case"vector":case"vector2":case"vector3":case"vector4":return Ba;case"color":return Oa;case"quaternion":return Sr;case"bool":case"boolean":return Ki;case"string":return ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function y1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=_1(s.type);if(s.times===void 0){let n=[],i=[];lx(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),sa(s.settings)&&(e.settings={inTangents:Ii(s.settings.inTangents,Float32Array),outTangents:Ii(s.settings.outTangents,Float32Array)}),e}var Pi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(D0(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!D0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function D0(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var za=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new za,Mn=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mn.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs={},Vd=class extends Error{constructor(t,e){super(t),this.response=e}},vi=class extends Mn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Pi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(fs[t]!==void 0){fs[t].push({onLoad:e,onProgress:n,onError:i});return}fs[t]=[],fs[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=fs[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:b,value:M})=>{if(b)g.close();else{x+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,_=h.length;S<_;S++){let A=h[S];A.onProgress&&A.onProgress(E)}g.enqueue(M),v()}},b=>{g.error(b)})}}});return new Response(m)}else throw new Vd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Pi.add(`file:${t}`,c);let h=fs[t];delete fs[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=fs[t];if(h===void 0)throw this.manager.itemError(t),c;delete fs[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},uu=class extends Mn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new vi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ee(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Vs.parse(t[n]);e.push(i)}return e}},fu=class extends Mn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new vr,l=new vi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Ue),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),a[p].format=f.format,a[p].width=f.width,a[p].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=Ue),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},jr=new WeakMap,Hs=class extends Mn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Pi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=jr.get(a);u===void 0&&(u=[],jr.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=ha("img");function l(){h(),e&&e(this);let u=jr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}jr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Pi.remove(`image:${t}`);let f=jr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}jr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},du=class extends Mn{constructor(t){super(t)}load(t,e,n,i){let r=new Bs;r.colorSpace=Un;let a=new Hs(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},pu=class extends Mn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new an,o=new vi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ee(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new an;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Fn,t.wrapT=e.wrapT!==void 0?e.wrapT:Fn,t.magFilter=e.magFilter!==void 0?e.magFilter:Ue,t.minFilter=e.minFilter!==void 0?e.minFilter:Ue,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=ni),e.mipmapCount===1&&(t.minFilter=Ue),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},mu=class extends Mn{constructor(t){super(t)}load(t,e,n,i){let r=new Ve,a=new Hs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ui=class extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pl=class extends Ui{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cd=new ce,N0=new U,U0=new U,br=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;N0.setFromMatrixPosition(t.matrixWorld),e.position.copy(N0),U0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(U0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Cd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Cd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fh=new U,Oh=new pn,$i=new U,wr=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fh,Oh,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fh,Oh,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fh,Oh,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fh,Oh,$i.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Is=new U,F0=new Mt,O0=new Mt,Qe=class extends wr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,F0,O0),e.subVectors(O0,F0)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hd=class extends br{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ur*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ll=class extends Ui{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Wd=class extends br{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},Dl=class extends Ui{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qi=class extends wr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xd=class extends br{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nl=class extends Ui{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ul=class extends Ui{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Fl=class extends Ui{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},ka=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new U)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Ol=class extends Ui{constructor(t=new ka,e=1){super(void 0,e),xn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},B0={},Bl=class s extends Mn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new vi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ee(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:_l,SpriteMaterial:ma,RawShaderMaterial:La,ShaderMaterial:yn,PointsMaterial:va,MeshPhysicalMaterial:yl,MeshStandardMaterial:Da,MeshPhongMaterial:Ml,MeshToonMaterial:Sl,MeshNormalMaterial:bl,MeshLambertMaterial:wl,MeshDepthMaterial:Na,MeshDistanceMaterial:Ua,MeshBasicMaterial:Ji,MeshMatcapMaterial:Tl,LineDashedMaterial:Al,LineBasicMaterial:mn,Material:en,...B0}[t],i;return n===void 0?(xn(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),i=new en):i=new n,i}static registerMaterial(t,e){B0[t]=e}},Ga=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Tr=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},zl=class extends gr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},kl=class extends Mn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new vi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):ee(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,p){if(e[p]!==void 0)return e[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),v=ia(m.type,g),b;return m.isInstancedInterleavedBuffer?b=new zl(v,m.stride,m.meshPerAttribute):b=new gr(v,m.stride),b.uuid=m.uuid,m.usage!==void 0&&b.setUsage(m.usage),e[p]=b,b}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new Tr:new re;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(a.instanceCount=t.instanceCount);let o=t.data.index;if(o!==void 0){let d=ia(o.type,o.array);a.setIndex(new xe(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let m=i(t.data,p.data);x=new Os(m,p.itemSize,p.offset,p.normalized)}else{let m=ia(p.type,p.array);p.isInstancedBufferAttribute?x=new pi(m,p.itemSize,p.normalized,p.meshPerAttribute):x=new xe(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let m=0,g=p.length;m<g;m++){let v=p[m],b;if(v.isInterleavedBufferAttribute){let M=i(t.data,v.data);b=new Os(M,v.itemSize,v.offset,v.normalized)}else{let M=ia(v.type,v.array);b=new xe(M,v.itemSize,v.normalized)}v.name!==void 0&&(b.name=v.name),v.usage!==void 0&&b.setUsage(v.usage),v.gpuType!==void 0&&(b.gpuType=v.gpuType),x.push(b)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let x=u[d],m=x.count===null?1/0:x.count;a.addGroup(x.start,m,x.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new Ke().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},Id={},gu=class extends Mn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?Ga.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new vi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),ee("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),ee("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Ga.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new vi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){Id[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Gs().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Yo().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new kl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in C0?o=C0[l.type].fromJSON(l,e):l.type in Id?o=Id[l.type].fromJSON(l,e):Xt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Bl;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Vs.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:ia(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new za(e);r=new Hs(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new an(g.data,g.width,g.height)))}i[u.uuid]=new Qn(d)}else{let d=o(u.url);i[u.uuid]=new Qn(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:ia(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Hs(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new an(p.data,p.width,p.height)))}n[l.uuid]=new Qn(h)}else{let h=await r(l.url);n[l.uuid]=new Qn(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Xt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Xt('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Xt("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Bs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new an:h=new Ve,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,M1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],z0),h.wrapT=n(o.wrap[1],z0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,k0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,k0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&Xt("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let m=f[p];n[m]===void 0&&Xt("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[f]===void 0&&Xt("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&Xt("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new ms,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Yt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Ho(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Vo(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Qe(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Qi(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Ul(t.color,t.intensity);break;case"DirectionalLight":a=new Nl(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Dl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Fl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Ll(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new Pl(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new ka().fromArray(t.sh);a=new Ol(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new qo(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Te(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let d=t.count,p=t.instanceMatrix,x=t.instanceColor;a=new xs(h,u,d),a.instanceMatrix=new pi(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new pi(new Float32Array(x.array),x.itemSize)),t.morphTexture!==void 0&&(a.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Zo(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,v=null;return m.boundingBox!==void 0&&(g=new rn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new Ke().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:v}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new Ke().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new rn().fromJSON(t.boundingBox));break;case"LOD":a=new Xo;break;case"Line":a=new Ni(o(t.geometry),l(t.material));break;case"LineLoop":a=new $o(o(t.geometry),l(t.material));break;case"LineSegments":a=new ti(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new xr(o(t.geometry),l(t.material));break;case"Sprite":a=new Wo(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new On;break;case"Bone":a=new ga;break;default:a=new De}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new U().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.count!==void 0&&(a.count=t.count),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let p=f[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate),t.transition!==void 0&&(a.transition=t.transition);let f=t.levels;for(let d=0;d<f.length;d++){let p=f[d],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?Xt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new De}})}},M1={UVMapping:Yl,CubeReflectionMapping:_i,CubeRefractionMapping:ts,EquirectangularReflectionMapping:Rr,EquirectangularRefractionMapping:Cr},z0={RepeatWrapping:fi,ClampToEdgeWrapping:Fn,MirroredRepeatWrapping:aa},k0={NearestFilter:ze,NearestMipmapNearestFilter:Ya,NearestMipmapLinearFilter:Zl,LinearFilter:Ue,LinearMipmapNearestFilter:uf,LinearMipmapLinearFilter:ni},Pd=new WeakMap,xu=class extends Mn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Pi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Pd.has(a)===!0?(i&&i(Pd.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Pd.set(l,c),Pi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Pi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Bh,Va=class{static getContext(){return Bh===void 0&&(Bh=new(window.AudioContext||window.webkitAudioContext)),Bh}static setContext(t){Bh=t}},vu=class extends Mn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new vi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=Va.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):ee(l),r.manager.itemError(t)}}},G0=new ce,V0=new ce,ir=new ce,_u=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Qe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Qe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,ir.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(cr*e.fov*.5)/e.zoom,o,l;V0.elements[12]=-i,G0.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,ir.elements[0]=2*e.near/(l-o),ir.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(ir),o=-a*e.aspect-r,l=a*e.aspect-r,ir.elements[0]=2*e.near/(l-o),ir.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(ir)}this.cameraL.matrix.copy(t.matrixWorld).multiply(V0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(G0),this.cameraR.matrixWorldNeedsUpdate=!0}},Qr=-90,ta=1,Ar=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(Qr,ta,t,e);i.layers=this.layers,this.add(i);let r=new Qe(Qr,ta,t,e);r.layers=this.layers,this.add(r);let a=new Qe(Qr,ta,t,e);a.layers=this.layers,this.add(a);let o=new Qe(Qr,ta,t,e);o.layers=this.layers,this.add(o);let l=new Qe(Qr,ta,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Qr,ta,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Gl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Vl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=S1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function S1(){this._document.hidden===!1&&this.reset()}var sr=new U,Ld=new pn,b1=new U,rr=new U,ar=new U,yu=class extends De{constructor(){super(),this.type="AudioListener",this.context=Va.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Vl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(sr,Ld,b1),rr.set(0,0,-1).applyQuaternion(Ld),ar.set(0,1,0).applyQuaternion(Ld),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(sr.x,n),e.positionY.linearRampToValueAtTime(sr.y,n),e.positionZ.linearRampToValueAtTime(sr.z,n),e.forwardX.linearRampToValueAtTime(rr.x,n),e.forwardY.linearRampToValueAtTime(rr.y,n),e.forwardZ.linearRampToValueAtTime(rr.z,n),e.upX.linearRampToValueAtTime(ar.x,n),e.upY.linearRampToValueAtTime(ar.y,n),e.upZ.linearRampToValueAtTime(ar.z,n)}else e.setPosition(sr.x,sr.y,sr.z),e.setOrientation(rr.x,rr.y,rr.z,ar.x,ar.y,ar.z)}},Hl=class extends De{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Xt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Xt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Xt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Xt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Xt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Xt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Xt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Xt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},or=new U,H0=new pn,w1=new U,lr=new U,Mu=class extends Hl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(or,H0,w1),lr.set(0,0,1).applyQuaternion(H0);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(or.x,n),e.positionY.linearRampToValueAtTime(or.y,n),e.positionZ.linearRampToValueAtTime(or.z,n),e.orientationX.linearRampToValueAtTime(lr.x,n),e.orientationY.linearRampToValueAtTime(lr.y,n),e.orientationZ.linearRampToValueAtTime(lr.z,n)}else e.setPosition(or.x,or.y,or.z),e.setOrientation(lr.x,lr.y,lr.z)}},Su=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},Wl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){pn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;pn.multiplyQuaternionsFlat(t,a,t,e,t,n),pn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},Bp="\\[\\]\\.:\\/",T1=new RegExp("["+Bp+"]","g"),zp="[^"+Bp+"]",A1="[^"+Bp.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",zp),R1=/(WCOD+)?/.source.replace("WCOD",A1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zp),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zp),P1=new RegExp("^"+E1+R1+C1+I1+"$"),L1=["material","materials","bones","map"],zh=["__proto__","constructor","prototype"],qd=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(t){let e=P1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);L1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zh.includes(n)||zh.includes(e.objectIndex)||zh.includes(i)||zh.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=qd;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Mi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(f);for(let x=0,m=a;x!==m;++x)r[x].push(new Le(f,n[x],i[x]))}else if(p<c){o=t[p];let x=--c,m=t[x];e[m.uuid]=p,t[p]=m,e[d]=x,t[x]=f;for(let g=0,v=a;g!==v;++g){let b=r[g],M=b[x],E=b[p];b[p]=M,E===void 0&&(E=new Le(f,n[g],i[g])),b[x]=E}}else t[p]!==o&&ee("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],p=--a,x=t[p];u!==f&&(e[d.uuid]=u),t[u]=d,f!==p&&(e[x.uuid]=f),t[f]=x,t.pop();for(let m=0,g=i;m!==g;++m){let v=n[m],b=v[f],M=v[p];v[u]=b,v[f]=M,v.pop()}}else{let f=--a,d=t[f];u!==f&&(e[d.uuid]=u),t[u]=d,t.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new Le(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Xl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Ls,endingEnd:Ls};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=yp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case vf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Pc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Mp;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===_p){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Ds,i.endingEnd=Ds):(t?i.endingStart=this.zeroSlopeAtStart?Ds:Ls:i.endingStart=la,e?i.endingEnd=this.zeroSlopeAtEnd?Ds:Ls:i.endingEnd=la),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},D1=new Float32Array(1),wu=class extends Hn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;p=new Wl(Le.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r.get(e);if(a===void 0)a={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,a);else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(e);a===void 0&&(a=new Map,i.set(e,a)),a.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Fa(new Float32Array(2),new Float32Array(2),1,D1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?Vs.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Pc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Xl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Vs.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(e);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(e);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Tu=class extends fa{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new dr(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Au=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},N1=0,Eu=class extends Hn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:N1++}),this.name="",this.usage=Lc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Ru=class{constructor(t,e,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},W0=new ce,Cu=class{constructor(t,e,n=0,i=1/0){this.ray=new gs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return W0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(W0),this}intersectObject(t,e=!0,n=[]){return Yd(t,this,n,e),n.sort(X0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Yd(t[i],this,n,e);return n.sort(X0),n}};function X0(s,t){return s.distance-t.distance}function Yd(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Yd(r[a],t,e,!0)}}var Iu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Xt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Pu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Lu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Wp=class Wp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Wp.prototype.isMatrix2=!0;var Du=Wp,q0=new Mt,ql=class{constructor(t=new Mt(1/0,1/0),e=new Mt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=q0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,q0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Y0=new U,kh=new U,ea=new U,na=new U,Dd=new U,U1=new U,F1=new U,Nu=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Y0.subVectors(t,this.start),kh.subVectors(this.end,this.start);let n=kh.dot(kh);if(n===0)return 0;let r=kh.dot(Y0)/n;return e&&(r=fe(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=U1,n=F1){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ea.subVectors(c,o),na.subVectors(h,l),Dd.subVectors(o,l);let u=ea.dot(ea),f=na.dot(na),d=na.dot(Dd);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=d/f,a=fe(a,0,1);else{let p=ea.dot(Dd);if(f<=i)a=0,r=fe(-p/u,0,1);else{let x=ea.dot(na),m=u*f-x*x;m!==0?r=fe((x*d-p*f)/m,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=fe(-p/u,0,1)):a>1&&(a=1,r=fe((x-p)/u,0,1))}}return e.copy(o).addScaledVector(ea,r),n.copy(l).addScaledVector(na,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Z0=new U,Uu=class extends De{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new re,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new kt(i,3));let r=new mn({fog:!1,toneMapped:!1});this.cone=new ti(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Z0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Z0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ps=new U,Gh=new ce,Nd=new ce,Fu=class extends ti{constructor(t){let e=hx(t),n=new re,i=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new kt(i,3)),n.setAttribute("color",new kt(r,3));let a=new mn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new Yt(255),l=new Yt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Nd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Gh.multiplyMatrices(Nd,o.matrixWorld),Ps.setFromMatrixPosition(Gh),i.setXYZ(a,Ps.x,Ps.y,Ps.z),Gh.multiplyMatrices(Nd,o.parent.matrixWorld),Ps.setFromMatrixPosition(Gh),i.setXYZ(a+1,Ps.x,Ps.y,Ps.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,t.r,t.g,t.b),i.setXYZ(r+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function hx(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...hx(s.children[e]));return t}var Ou=class extends Te{constructor(t,e,n){let i=new Pa(e,4,2),r=new Ji({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},O1=new U,$0=new Yt,J0=new Yt,Bu=class extends De{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ia(e);i.rotateY(Math.PI*.5),this.material=new Ji({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new xe(a,3)),this.add(new Te(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");$0.copy(this.light.color),J0.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?$0:J0;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(O1.setFromMatrixPosition(this.light.matrixWorld).negate())}},zu=class extends ti{constructor(t=10,e=10,n=4473924,i=8947848){n=new Yt(n),i=new Yt(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,p=-o;f<=e;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new re;h.setAttribute("position",new kt(l,3)),h.setAttribute("color",new kt(c,3));let u=new mn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ku=class extends ti{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Yt(r),a=new Yt(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,p=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,p);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,d=t-t/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;o.push(m,0,g),l.push(f.r,f.g,f.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new re;c.setAttribute("position",new kt(o,3)),c.setAttribute("color",new kt(l,3));let h=new mn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},K0=new U,Vh=new U,j0=new U,Gu=class extends De{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new re;i.setAttribute("position",new kt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new mn({fog:!1,toneMapped:!1});this.lightPlane=new Ni(i,r),this.add(this.lightPlane),i=new re,i.setAttribute("position",new kt([0,0,0,0,0,1],3)),this.targetLine=new Ni(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),K0.setFromMatrixPosition(this.light.matrixWorld),Vh.setFromMatrixPosition(this.light.target.matrixWorld),j0.subVectors(Vh,K0),this.lightPlane.lookAt(Vh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Vh),this.targetLine.scale.z=j0.length()}},Hh=new U,Je=new wr,Vu=class extends ti{constructor(t){let e=new re,n=new mn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}e.setAttribute("position",new kt(i,3)),e.setAttribute("color",new kt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Yt(16755200),h=new Yt(16711680),u=new Yt(43775),f=new Yt(16777215),d=new Yt(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,i=1,r,a;if(Je.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Vn)r=-1,a=1;else if(this.camera.coordinateSystem===Ns)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);je("c",e,t,Je,0,0,r),je("t",e,t,Je,0,0,a),je("n1",e,t,Je,-n,-i,r),je("n2",e,t,Je,n,-i,r),je("n3",e,t,Je,-n,i,r),je("n4",e,t,Je,n,i,r),je("f1",e,t,Je,-n,-i,a),je("f2",e,t,Je,n,-i,a),je("f3",e,t,Je,-n,i,a),je("f4",e,t,Je,n,i,a),je("u1",e,t,Je,n*.7,i*1.1,r),je("u2",e,t,Je,-n*.7,i*1.1,r),je("u3",e,t,Je,0,i*2,r),je("cf1",e,t,Je,-n,0,a),je("cf2",e,t,Je,n,0,a),je("cf3",e,t,Je,0,-i,a),je("cf4",e,t,Je,0,i,a),je("cn1",e,t,Je,-n,0,r),je("cn2",e,t,Je,n,0,r),je("cn3",e,t,Je,0,-i,r),je("cn4",e,t,Je,0,i,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function je(s,t,e,n,i,r,a){Hh.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Hh.x,Hh.y,Hh.z)}}var Wh=new rn,Hu=class extends ti{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new re;r.setIndex(new xe(n,1)),r.setAttribute("position",new xe(i,3)),super(r,new mn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Wh.setFromObject(this.object),Wh.isEmpty())return;let t=Wh.min,e=Wh.max,n=this.geometry.attributes.position,i=n.array;i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=t.x,i[4]=e.y,i[5]=e.z,i[6]=t.x,i[7]=t.y,i[8]=e.z,i[9]=e.x,i[10]=t.y,i[11]=e.z,i[12]=e.x,i[13]=e.y,i[14]=t.z,i[15]=t.x,i[16]=e.y,i[17]=t.z,i[18]=t.x,i[19]=t.y,i[20]=t.z,i[21]=e.x,i[22]=t.y,i[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Wu=class extends ti{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new re;r.setIndex(new xe(n,1)),r.setAttribute("position",new kt(i,3)),super(r,new mn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Xu=class extends Ni{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new re;a.setAttribute("position",new kt(r,3)),a.computeBoundingSphere(),super(a,new mn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new re;l.setAttribute("position",new kt(o,3)),l.computeBoundingSphere(),this.add(new Te(l,new Ji({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Q0=new U,Xh,Ud,qu=class extends De{constructor(t=new U(0,0,1),e=new U(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Xh===void 0&&(Xh=new re,Xh.setAttribute("position",new kt([0,0,0,0,1,0],3)),Ud=new ba(.5,1,5,1),Ud.translate(0,-.5,0)),this.position.copy(e),this.line=new Ni(Xh,new mn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Te(Ud,new Ji({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Q0.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Q0,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Yu=class extends ti{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new re;i.setAttribute("position",new kt(e,3)),i.setAttribute("color",new kt(n,3));let r=new mn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Yt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Zu=class{constructor(){this.type="ShapePath",this.color=new Yt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new ks,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Mt);if(t(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],m=l[(p+1)%d];if(x.y>u!=m.y>u){let g=x.x+(u-x.y)*(m.x-x.x)/(m.y-x.y);f.push(g)}}return f.length>1&&(f.sort((p,x)=>p-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Xt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ui.area(c);if(h===0)continue;let u=new ql;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Gs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new ks;h.curves=l.subPath.curves,c.holes.push(h)}return a}},$u=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},ds=B1();function B1(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function z1(s){Math.abs(s)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),s=fe(s,-65504,65504),ds.floatView[0]=s;let t=ds.uint32View[0],e=t>>23&511;return ds.baseTable[e]+((t&8388607)>>ds.shiftTable[e])}function k1(s){let t=s>>10;return ds.uint32View[0]=ds.mantissaTable[ds.offsetTable[t]+(s&1023)]+ds.exponentTable[t],ds.floatView[0]}var Ha=class{static toHalfFloat(t){return z1(t)}static fromHalfFloat(t){return k1(t)}};function G1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function V1(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function H1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function bf(s,t,e,n){let i=W1(n);switch(e){case gf:return s*t;case jl:return s*t/i.components*i.byteLength;case Za:return s*t/i.components*i.byteLength;case Ms:return s*t*2/i.components*i.byteLength;case Ql:return s*t*2/i.components*i.byteLength;case xf:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case tc:return s*t*4/i.components*i.byteLength;case $a:case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(s,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(s,8)*Math.max(t,8)/2;case rc:case ac:case lc:case cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oc:case Qa:case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Tc:case Ac:case Ec:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Rc:case Cc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case to:case Ic:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W1(s){switch(s){case zn:case ff:return{byteLength:1,components:1};case ys:case df:case qn:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case ii:case $l:case vn:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Ju=class{static contain(t,e){return G1(t,e)}static cover(t,e){return V1(t,e)}static fill(t){return H1(t)}static getByteLength(t,e,n,i){return bf(t,e,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lx(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function X1(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y1=`#ifdef USE_ALPHAHASH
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
#endif`,Z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j1=`#ifdef USE_AOMAP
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
#endif`,Q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ty=`#ifdef USE_BATCHING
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
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ny=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ry=`#ifdef USE_IRIDESCENCE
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
#endif`,ay=`#ifdef USE_BUMPMAP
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,my=`#define PI 3.141592653589793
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
} // validated`,gy=`vec3 transformedNormal = objectNormal;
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
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,My="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,by=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ly=`#ifdef USE_GRADIENTMAP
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
}`,Dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Oy=`#ifdef USE_ANISOTROPY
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
#endif`,By=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vy=`PhysicalMaterial material;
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
#endif`,Hy=`uniform sampler2D dfgLUT;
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
}`,Wy=`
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
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,qy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eM=`#if defined( USE_POINTS_UV )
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
#endif`,nM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rM=`#if defined( USE_MORPHCOLORS )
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
#endif`,aM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oM=`#ifdef USE_MORPHTARGETS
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
#endif`,lM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pM=`#ifdef USE_NORMALMAP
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
#endif`,mM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_M=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,EM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,IM=`float getShadowMask() {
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
}`,PM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LM=`#ifdef USE_SKINNING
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
#endif`,DM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NM=`#ifdef USE_SKINNING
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
#endif`,UM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zM=`#ifdef USE_TRANSMISSION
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
#endif`,kM=`#ifdef USE_TRANSMISSION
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
#endif`,GM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qM=`uniform sampler2D t2D;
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
}`,YM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZM=`uniform float backgroundBlurriness;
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
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KM=`#include <common>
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
}`,jM=`#if DEPTH_PACKING == 3200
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
}`,QM=`#define DISTANCE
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
}`,tS=`#define DISTANCE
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
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iS=`uniform float scale;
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
}`,sS=`uniform vec3 diffuse;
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
}`,rS=`#include <common>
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
}`,aS=`uniform vec3 diffuse;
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
}`,oS=`#define LAMBERT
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
}`,lS=`#define LAMBERT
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
}`,cS=`#define MATCAP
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
}`,hS=`#define MATCAP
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
}`,uS=`#define NORMAL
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
}`,fS=`#define NORMAL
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
}`,dS=`#define PHONG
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
}`,pS=`#define PHONG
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
}`,mS=`#define STANDARD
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
}`,gS=`#define STANDARD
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
}`,xS=`#define TOON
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
}`,vS=`#define TOON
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
}`,_S=`uniform float size;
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
}`,yS=`uniform vec3 diffuse;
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
}`,MS=`#include <common>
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
}`,SS=`uniform vec3 color;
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
}`,bS=`uniform float rotation;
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
}`,wS=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:q1,alphahash_pars_fragment:Y1,alphamap_fragment:Z1,alphamap_pars_fragment:$1,alphatest_fragment:J1,alphatest_pars_fragment:K1,aomap_fragment:j1,aomap_pars_fragment:Q1,batching_pars_vertex:ty,batching_vertex:ey,begin_vertex:ny,beginnormal_vertex:iy,bsdfs:sy,iridescence_fragment:ry,bumpmap_pars_fragment:ay,clipping_planes_fragment:oy,clipping_planes_pars_fragment:ly,clipping_planes_pars_vertex:cy,clipping_planes_vertex:hy,color_fragment:uy,color_pars_fragment:fy,color_pars_vertex:dy,color_vertex:py,common:my,defaultnormal_vertex:gy,displacementmap_pars_vertex:xy,displacementmap_vertex:vy,emissivemap_fragment:_y,emissivemap_pars_fragment:yy,colorspace_fragment:My,colorspace_pars_fragment:Sy,envmap_fragment:by,envmap_common_pars_fragment:wy,envmap_pars_fragment:Ty,envmap_pars_vertex:Ay,envmap_physical_pars_fragment:Oy,envmap_vertex:Ey,fog_vertex:Ry,fog_pars_vertex:Cy,fog_fragment:Iy,fog_pars_fragment:Py,gradientmap_pars_fragment:Ly,lightmap_pars_fragment:Dy,lights_lambert_fragment:Ny,lights_lambert_pars_fragment:Uy,lights_pars_begin:Fy,lights_toon_fragment:By,lights_toon_pars_fragment:zy,lights_phong_fragment:ky,lights_phong_pars_fragment:Gy,lights_physical_fragment:Vy,lights_physical_pars_fragment:Hy,lights_fragment_begin:Wy,lights_fragment_maps:Xy,lights_fragment_end:qy,lightprobes_pars_fragment:Yy,logdepthbuf_fragment:Zy,logdepthbuf_pars_fragment:$y,logdepthbuf_pars_vertex:Jy,logdepthbuf_vertex:Ky,map_fragment:jy,map_pars_fragment:Qy,map_particle_fragment:tM,map_particle_pars_fragment:eM,metalnessmap_fragment:nM,metalnessmap_pars_fragment:iM,morphinstance_vertex:sM,morphcolor_vertex:rM,morphnormal_vertex:aM,morphtarget_pars_vertex:oM,morphtarget_vertex:lM,normal_fragment_begin:cM,normal_fragment_maps:hM,normal_pars_fragment:uM,normal_pars_vertex:fM,normal_vertex:dM,normalmap_pars_fragment:pM,clearcoat_normal_fragment_begin:mM,clearcoat_normal_fragment_maps:gM,clearcoat_pars_fragment:xM,iridescence_pars_fragment:vM,opaque_fragment:_M,packing:yM,premultiplied_alpha_fragment:MM,project_vertex:SM,dithering_fragment:bM,dithering_pars_fragment:wM,roughnessmap_fragment:TM,roughnessmap_pars_fragment:AM,shadowmap_pars_fragment:EM,shadowmap_pars_vertex:RM,shadowmap_vertex:CM,shadowmask_pars_fragment:IM,skinbase_vertex:PM,skinning_pars_vertex:LM,skinning_vertex:DM,skinnormal_vertex:NM,specularmap_fragment:UM,specularmap_pars_fragment:FM,tonemapping_fragment:OM,tonemapping_pars_fragment:BM,transmission_fragment:zM,transmission_pars_fragment:kM,uv_pars_fragment:GM,uv_pars_vertex:VM,uv_vertex:HM,worldpos_vertex:WM,background_vert:XM,background_frag:qM,backgroundCube_vert:YM,backgroundCube_frag:ZM,cube_vert:$M,cube_frag:JM,depth_vert:KM,depth_frag:jM,distance_vert:QM,distance_frag:tS,equirect_vert:eS,equirect_frag:nS,linedashed_vert:iS,linedashed_frag:sS,meshbasic_vert:rS,meshbasic_frag:aS,meshlambert_vert:oS,meshlambert_frag:lS,meshmatcap_vert:cS,meshmatcap_frag:hS,meshnormal_vert:uS,meshnormal_frag:fS,meshphong_vert:dS,meshphong_frag:pS,meshphysical_vert:mS,meshphysical_frag:gS,meshtoon_vert:xS,meshtoon_frag:vS,points_vert:_S,points_frag:yS,shadow_vert:MS,shadow_frag:SS,sprite_vert:bS,sprite_frag:wS},io=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zs(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ws});r.uniforms.tEquirect.value=e;let a=new Te(i,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=Ue),new Ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Af=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new Te(new zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_i||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=fx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ux(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ux(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ef(s,t,e){return new io(s,{minFilter:ni,generateMipmaps:t,type:qn,colorSpace:di,depthBuffer:e})}function so(s,t,e){return new yn({name:s,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:gn,blending:Ws,depthTest:!1,depthWrite:!1})}function ux(s){return so(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fx(s){return so(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var TS=256,dx=256,AS=512,Yp=class{constructor(t){this._cubeMapGenerator=new Af(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Dc(6/r),16),TS),o=Math.min(2*a,dx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ef(a,!1,!1),n.texture.minFilter=Ue);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ES());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===_i||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dc(i),dx),AS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ef(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ES(){return so("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $t={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},zi={basic:{uniforms:Rn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Rn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Rn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Rn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Rn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Rn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Rn([$t.points,$t.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Rn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Rn([$t.common,$t.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Rn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Rn([$t.sprite,$t.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Rn([$t.common,$t.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Rn([$t.lights,$t.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};zi.physical={uniforms:Rn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var wf={r:0,b:0,g:0},RS=new ce,Dx=new me;Dx.set(-1,0,0,0,1,0,0,0,1);function CS(s,t,e,n,i,r){let a=new Yt(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let _=S.mapping;(_===_i||_===ts||_===Rr||_===Cr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=t.get(S)}return S}function m(E){let S=E.background,_=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));let A=E.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==A){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Yp(s)),_.renderTarget=p.fromTexture(S,A,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function g(E){let S=!1,_=x(E);_===null?b(a,o):_&&_.isColor&&(b(_,1),S=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new Te(new zs(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ir(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RS.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dx),c.material.toneMapped=we.getTransfer(_.colorSpace)!==Ie,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Te(new xi(2,2),new yn({name:"BackgroundMaterial",uniforms:Ir(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=we.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,S){E.getRGB(wf,Up(s)),e.buffers.color.setClear(wf.r,wf.g,wf.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:g,addToRenderList:v,dispose:M}}function IS(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(N,F,B,Y,H){let z=!1,V=u(N,Y,B,F);r!==V&&(r=V,c(r.object)),z=d(N,Y,B,H),z&&p(N,Y,B,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(N,F,B,Y),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,F,B,Y){let H=Y.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let V=N.isInstancedMesh===!0?N.id:0,j=z[V];j===void 0&&(j={},z[V]=j);let Z=j[B.id];Z===void 0&&(Z={},j[B.id]=Z);let tt=Z[H];return tt===void 0&&(tt=f(l()),Z[H]=tt),tt}function f(N){let F=[],B=[],Y=[];for(let H=0;H<e;H++)F[H]=0,B[H]=0,Y[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:Y,object:N,attributes:{},index:null}}function d(N,F,B,Y){let H=r.attributes,z=F.attributes,V=0,j=B.getAttributes();for(let Z in j)if(j[Z].location>=0){let xt=H[Z],St=z[Z];if(St===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),xt===void 0||xt.attribute!==St||St&&xt.data!==St.data)return!0;V++}return r.attributesNum!==V||r.index!==Y}function p(N,F,B,Y){let H={},z=F.attributes,V=0,j=B.getAttributes();for(let Z in j)if(j[Z].location>=0){let xt=z[Z];xt===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(xt=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(xt=N.instanceColor));let St={};St.attribute=xt,xt&&xt.data&&(St.data=xt.data),H[Z]=St,V++}r.attributes=H,r.attributesNum=V,r.index=Y}function x(){let N=r.newAttributes;for(let F=0,B=N.length;F<B;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){let B=r.newAttributes,Y=r.enabledAttributes,H=r.attributeDivisors;B[N]=1,Y[N]===0&&(s.enableVertexAttribArray(N),Y[N]=1),H[N]!==F&&(s.vertexAttribDivisor(N,F),H[N]=F)}function v(){let N=r.newAttributes,F=r.enabledAttributes;for(let B=0,Y=F.length;B<Y;B++)F[B]!==N[B]&&(s.disableVertexAttribArray(B),F[B]=0)}function b(N,F,B,Y,H,z,V){V===!0?s.vertexAttribIPointer(N,F,B,H,z):s.vertexAttribPointer(N,F,B,Y,H,z)}function M(N,F,B,Y){x();let H=Y.attributes,z=B.getAttributes(),V=F.defaultAttributeValues;for(let j in z){let Z=z[j];if(Z.location>=0){let tt=H[j];if(tt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let xt=tt.normalized,St=tt.itemSize,It=t.get(tt);if(It===void 0)continue;let rt=It.buffer,vt=It.type,Ut=It.bytesPerElement,Jt=vt===s.INT||vt===s.UNSIGNED_INT||tt.gpuType===$l;if(tt.isInterleavedBufferAttribute){let Lt=tt.data,bt=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,Wt=tt.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let Bt=0;Bt<Z.locationSize;Bt++)g(Z.location+Bt,Lt.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let Bt=0;Bt<Z.locationSize;Bt++)m(Z.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let Bt=0;Bt<Z.locationSize;Bt++)b(Z.location+Bt,St/Z.locationSize,vt,xt,bt*Ut,(Wt+St/Z.locationSize*Bt)*Ut,Jt)}else{if(tt.isInstancedBufferAttribute){for(let Lt=0;Lt<Z.locationSize;Lt++)g(Z.location+Lt,tt.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Lt=0;Lt<Z.locationSize;Lt++)m(Z.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let Lt=0;Lt<Z.locationSize;Lt++)b(Z.location+Lt,St/Z.locationSize,vt,xt,St*Ut,St/Z.locationSize*Lt*Ut,Jt)}}else if(V!==void 0){let xt=V[j];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(Z.location,xt);break;case 3:s.vertexAttrib3fv(Z.location,xt);break;case 4:s.vertexAttrib4fv(Z.location,xt);break;default:s.vertexAttrib1fv(Z.location,xt)}}}}v()}function E(){P();for(let N in n){let F=n[N];for(let B in F){let Y=F[B];for(let H in Y){let z=Y[H];for(let V in z)h(z[V].object),delete z[V];delete Y[H]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let B in F){let Y=F[B];for(let H in Y){let z=Y[H];for(let V in z)h(z[V].object),delete z[V];delete Y[H]}}delete n[N.id]}function _(N){for(let F in n){let B=n[F];for(let Y in B){let H=B[Y];if(H[N.id]===void 0)continue;let z=H[N.id];for(let V in z)h(z[V].object),delete z[V];delete H[N.id]}}}function A(N){for(let F in n){let B=n[F],Y=N.isInstancedMesh===!0?N.id:0,H=B[Y];if(H!==void 0){for(let z in H){let V=H[z];for(let j in V)h(V[j].object),delete V[j];delete H[z]}delete B[Y],Object.keys(B).length===0&&delete n[F]}}}function P(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function PS(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function LS(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==_n&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let A=_===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==zn&&_!==vn&&!A&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:S}}function DS(s){let t=this,e=null,n=0,i=!1,r=!1,a=new hi,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,M=g.clippingState||null;l.value=M,M=h(p,f,b,d);for(let E=0;E!==b;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==x;++b,M+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var px=256,NS=3,US=20,Nx=256,Ux=16,FS=3,OS=new U,BS=new Yt,Fc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Af(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=OS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(BS));let m=new Ar(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(px,Dc(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===ts?this._setSize(t.image.length===0?px:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ef(t,!1,!1),n=Math.log2(t)-NS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ef(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zS(),this._integrationMaterial=kS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ux);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-FS)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=GS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zS(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nx}u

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
	`)}function kS(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ux}},`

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
	`)}function GS(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${US}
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
	`)}function VS(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Rr||d===Cr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new io(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Rr||d===Cr,x=d===_i||d===ts;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Fc(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Fc(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Rr?f.mapping=_i:d===Cr&&(f.mapping=ts),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function HS(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&xn("WebGLRenderer: "+n+" extension not supported."),i}}}function WS(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,b=m.count>=65535?pa:da,M=new b(Math.ceil(v/3)*6,1),E=M.array;if(x!==null){let _=x.array;g=x.version;for(let A=0,P=0;A<v;A+=3){let R=_[A+0],N=_[A+1],F=_[A+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=F,E[P++]=F,E[P++]=R}}else{g=m.version;for(let _=0,A=0;_<v;_+=3){let P=_+0,R=_+1,N=_+2;E[A++]=P,E[A++]=R,E[A++]=R,E[A++]=N,E[A++]=N,E[A++]=P}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function XS(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qS(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function YS(s,t,e){let n=new WeakMap,i=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*u),_=new fr(S,M,E,u);_.type=vn,_.needsUpdate=!0;let A=b*4;for(let R=0;R<u;R++){let N=m[R],F=g[R],B=v[R],Y=M*E*4*R;for(let H=0;H<N.count;H++){let z=H*A;d===!0&&(i.fromBufferAttribute(N,H),S[Y+z+0]=i.x,S[Y+z+1]=i.y,S[Y+z+2]=i.z,S[Y+z+3]=0),p===!0&&(i.fromBufferAttribute(F,H),S[Y+z+4]=i.x,S[Y+z+5]=i.y,S[Y+z+6]=i.z,S[Y+z+7]=0),x===!0&&(i.fromBufferAttribute(B,H),S[Y+z+8]=i.x,S[Y+z+9]=i.y,S[Y+z+10]=i.z,S[Y+z+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Mt(M,E)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ZS(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var $S={[sf]:"LINEAR_TONE_MAPPING",[rf]:"REINHARD_TONE_MAPPING",[af]:"CINEON_TONE_MAPPING",[of]:"ACES_FILMIC_TONE_MAPPING",[cf]:"AGX_TONE_MAPPING",[hf]:"NEUTRAL_TONE_MAPPING",[lf]:"CUSTOM_TONE_MAPPING"};function JS(s,t,e,n,i,r){let a=new on(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new re;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,u),d=new Qi(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,b=[],M=!1,E=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let A=0;A<b.length;A++){let P=b[A];P.setSize&&P.setSize(S,_)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let _=a.width,A=a.height;b.length>0&&o===null&&(o=new on(_,A,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new on(_,A,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&b.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new gi(_,A),r===!0&&(c.format=Bi,c.type=qs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<b.length;R++){let N=b[R];N.setSize&&N.setSize(_,A),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===Oi&&b.length===0)return!1;if(v=_,_!==null){let A=_.width,P=_.height;(a.width!==A||a.height!==P)&&this.setSize(A,P)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Oi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),A=(_-E)/1e3;E=_;let P=a,R=o;for(let N=0;N<b.length;N++){let F=b[N];F.enabled!==!1&&(F.render(S,R,P,A),F.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},we.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let N=$S[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(v),S.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Fx=new Ve,Ox=new gi(1,1),Bx=new ya(1),zx=new fr,kx=new dr,Gx=new Bs,mx=[],gx=[],xx=new Float32Array(16),vx=new Float32Array(9),_x=new Float32Array(4);function ro(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=mx[i];if(r===void 0&&(r=new Float32Array(i),mx[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ln(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function cn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Rf(s,t){let e=gx[t];e===void 0&&(e=new Int32Array(t),gx[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function KS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2fv(this.addr,t),cn(e,t)}}function QS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;s.uniform3fv(this.addr,t),cn(e,t)}}function tb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4fv(this.addr,t),cn(e,t)}}function eb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;_x.set(n),s.uniformMatrix2fv(this.addr,!1,_x),cn(e,n)}}function nb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;vx.set(n),s.uniformMatrix3fv(this.addr,!1,vx),cn(e,n)}}function ib(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;xx.set(n),s.uniformMatrix4fv(this.addr,!1,xx),cn(e,n)}}function sb(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function rb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2iv(this.addr,t),cn(e,t)}}function ab(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;s.uniform3iv(this.addr,t),cn(e,t)}}function ob(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4iv(this.addr,t),cn(e,t)}}function lb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;s.uniform2uiv(this.addr,t),cn(e,t)}}function hb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;s.uniform3uiv(this.addr,t),cn(e,t)}}function ub(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;s.uniform4uiv(this.addr,t),cn(e,t)}}function Cf(s){return s.version===0&&(s.compareFunction=yf,s.needsUpdate=!0),s}function fb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Cf(Ox):r=Fx,e.setTexture2D(t||r,i)}function db(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||kx,i)}function pb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Cf(Bx):r=Gx,e.setTextureCube(t||r,i)}function mb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||zx,i)}function gb(s){switch(s){case 5126:return KS;case 35664:return jS;case 35665:return QS;case 35666:return tb;case 35674:return eb;case 35675:return nb;case 35676:return ib;case 5124:case 35670:return sb;case 35667:case 35671:return rb;case 35668:case 35672:return ab;case 35669:case 35673:return ob;case 5125:return lb;case 36294:return cb;case 36295:return hb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}function xb(s,t){s.uniform1fv(this.addr,t)}function vb(s,t){let e=ro(t,this.size,2);s.uniform2fv(this.addr,e)}function _b(s,t){let e=ro(t,this.size,3);s.uniform3fv(this.addr,e)}function yb(s,t){let e=ro(t,this.size,4);s.uniform4fv(this.addr,e)}function Mb(s,t){let e=ro(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sb(s,t){let e=ro(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function bb(s,t){let e=ro(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function wb(s,t){s.uniform1iv(this.addr,t)}function Tb(s,t){s.uniform2iv(this.addr,t)}function Ab(s,t){s.uniform3iv(this.addr,t)}function Eb(s,t){s.uniform4iv(this.addr,t)}function Rb(s,t){s.uniform1uiv(this.addr,t)}function Cb(s,t){s.uniform2uiv(this.addr,t)}function Ib(s,t){s.uniform3uiv(this.addr,t)}function Pb(s,t){s.uniform4uiv(this.addr,t)}function Lb(s,t,e){let n=this.cache,i=t.length,r=Rf(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Cf(Ox):a=Fx;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Db(s,t,e){let n=this.cache,i=t.length,r=Rf(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||kx,r[a])}function Nb(s,t,e){let n=this.cache,i=t.length,r=Rf(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Cf(Bx):a=Gx;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Ub(s,t,e){let n=this.cache,i=t.length,r=Rf(e,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||zx,r[a])}function Fb(s){switch(s){case 5126:return xb;case 35664:return vb;case 35665:return _b;case 35666:return yb;case 35674:return Mb;case 35675:return Sb;case 35676:return bb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return Ab;case 35669:case 35673:return Eb;case 5125:return Rb;case 36294:return Cb;case 36295:return Ib;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Ub}}var Zp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gb(e.type)}},$p=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fb(e.type)}},Jp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Xp=/(\w+)(\])?(\[|\.)?/g;function yx(s,t){s.seq.push(t),s.map[t.id]=t}function Ob(s,t,e){let n=s.name,i=n.length;for(Xp.lastIndex=0;;){let r=Xp.exec(n),a=Xp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){yx(e,c===void 0?new Zp(o,s,t):new $p(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Jp(o),yx(e,u)),e=u}}}var no=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ob(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Mx(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Bb=37297,zb=0;function kb(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Sx=new me;function Gb(s){we._getMatrix(Sx,we.workingColorSpace,s);let t=`mat3( ${Sx.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(s)){case ca:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bx(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+kb(s.getShaderSource(t),o)}else return r}function Vb(s,t){let e=Gb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hb={[sf]:"Linear",[rf]:"Reinhard",[af]:"Cineon",[of]:"ACESFilmic",[cf]:"AgX",[hf]:"Neutral",[lf]:"Custom"};function Wb(s,t){let e=Hb[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tf=new U;function Xb(){we.getLuminanceCoefficients(Tf);let s=Tf.x.toFixed(4),t=Tf.y.toFixed(4),e=Tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uc).join(`
`)}function Yb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zb(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Uc(s){return s!==""}function wx(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $b=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kp(s){return s.replace($b,Jb)}function Jb(s,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kp(e)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ax(s){return s.replace(Kb,jb)}function jb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ex(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Qb={[Wa]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function tw(s){return Qb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ew={[ts]:"ENVMAP_MODE_REFRACTION"};function nw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ew[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iw={[qa]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[xp]:"ENVMAP_BLENDING_ADD"};function sw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":iw[s.combine]||"ENVMAP_BLENDING_NONE"}function rw(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nw(e),u=sw(e),f=qb(e),d=Yb(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Uc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Uc).join(`
`),m.length>0&&(m+=`
`)):(x=[Ex(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uc).join(`
`),m=[Ex(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Me.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Wb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,Vb("linearToOutputTexel",e.outputColorSpace),Xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uc).join(`
`)),a=Kp(a),a=wx(a,e),a=Tx(a,e),o=Kp(o),o=wx(o,e),o=Tx(o,e),a=Ax(a),o=Ax(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,b=g+m+o,M=Mx(i,i.VERTEX_SHADER,v),E=Mx(i,i.FRAGMENT_SHADER,b);i.attachShader(p,M),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(M)||"",B=i.getShaderInfoLog(E)||"",Y=N.trim(),H=F.trim(),z=B.trim(),V=!0,j=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,E);else{let Z=bx(i,M,"vertex"),tt=bx(i,E,"fragment");ee("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+Z+`
`+tt)}else Y!==""?Xt("WebGLProgram: Program Info Log:",Y):(H===""||z==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:Y,vertexShader:{log:H,prefix:x},fragmentShader:{log:z,prefix:m}})}i.deleteShader(M),i.deleteShader(E),_=new no(i,p),A=Zb(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,Bb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var aw=0,jp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qp(t),e.set(t,n)),n}},Qp=class{constructor(t){this.id=aw++,this.code=t,this.usedTimes=0}};function ow(s){return s===Ms||s===Qa||s===to}function lw(s,t,e,n,i,r){let a=new pr,o=new jp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,A,P,R,N,F){let B=R.fog,Y=N.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||H,z),j=f[_.type],Z=n.precision;_.precision!==null&&(Z=n.getMaxPrecision(_.precision),Z!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xt=tt!==void 0?tt.length:0,St=0;Y.morphAttributes.position!==void 0&&(St=1),Y.morphAttributes.normal!==void 0&&(St=2),Y.morphAttributes.color!==void 0&&(St=3);let It,rt,vt,Ut;if(j){let _t=zi[j];It=_t.vertexShader,rt=_t.fragmentShader}else{It=_.vertexShader,rt=_.fragmentShader;let _t=o.getVertexShaderStage(_),Ot=o.getFragmentShaderStage(_);o.update(_,_t,Ot),vt=_t.id,Ut=Ot.id}let Jt=s.getRenderTarget(),Lt=s.state.buffers.depth.getReversed(),bt=N.isInstancedMesh===!0,Wt=N.isBatchedMesh===!0,Bt=!!_.map,ne=!!_.matcap,se=!!V,ut=se&&V.isPMREMTexture===!0,Tt=!!_.aoMap,Rt=!!_.lightMap,qt=!!_.bumpMap&&_.wireframe===!1,Ft=!!_.normalMap,le=!!_.displacementMap,Gt=!!_.emissiveMap,de=!!_.metalnessMap,pe=!!_.roughnessMap,ve=_.anisotropy>0,w=_.clearcoat>0,W=_.diffuseRoughness>0,lt=_.dispersion>0,q=_.retroreflectivity>0,L=_.iridescence>0,ot=_.sheen>0,$=_.transmission>0,dt=ve&&!!_.anisotropyMap,C=w&&!!_.clearcoatMap,T=w&&!!_.clearcoatNormalMap,X=w&&!!_.clearcoatRoughnessMap,pt=W&&!!_.diffuseRoughnessMap,K=L&&!!_.iridescenceMap,ht=L&&!!_.iridescenceThicknessMap,J=ot&&!!_.sheenColorMap,it=ot&&!!_.sheenRoughnessMap,at=!!_.specularMap,yt=!!_.specularColorMap,Ct=!!_.specularIntensityMap,D=$&&!!_.transmissionMap,Q=$&&!!_.thicknessMap,et=!!_.gradientMap,ct=!!_.alphaMap,wt=_.alphaTest>0,Pt=!!_.alphaHash,Et=!!_.extensions,ft=Oi;_.toneMapped&&(Jt===null||Jt.isXRRenderTarget===!0)&&(ft=s.toneMapping);let nt=ut?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Dt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:rt,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:Wt,batchingColor:Wt&&N._colorsTexture!==null,instancing:bt,instancingColor:bt&&N.instanceColor!==null,instancingMorph:bt&&N.morphTexture!==null,outputColorSpace:Jt===null?s.outputColorSpace:Jt.isXRRenderTarget===!0?Jt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:ne,envMap:se,envMapMode:se&&V.mapping,envMapPMREM:ut,envMapMaxLod:ut?nt.length-1:null,envMapSize:ut?nt[0].width:null,aoMap:Tt,lightMap:Rt,bumpMap:qt,normalMap:Ft,displacementMap:le,emissiveMap:Gt,normalMapObjectSpace:Ft&&_.normalMapType===bp,normalMapTangentSpace:Ft&&_.normalMapType===es,packedNormalMap:Ft&&_.normalMapType===es&&ow(_.normalMap.format),metalnessMap:de,roughnessMap:pe,anisotropy:ve,anisotropyMap:dt,clearcoat:w,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:W,diffuseRoughnessMap:pt,dispersion:lt,retroreflection:q,iridescence:L,iridescenceMap:K,iridescenceThicknessMap:ht,sheen:ot,sheenColorMap:J,sheenRoughnessMap:it,specularMap:at,specularColorMap:yt,specularIntensityMap:Ct,transmission:$,transmissionMap:D,thicknessMap:Q,gradientMap:et,opaque:_.transparent===!1&&_.blending===ei&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:wt,alphaHash:Pt,combine:_.combine,mapUv:Bt&&d(_.map.channel),aoMapUv:Tt&&d(_.aoMap.channel),lightMapUv:Rt&&d(_.lightMap.channel),bumpMapUv:qt&&d(_.bumpMap.channel),normalMapUv:Ft&&d(_.normalMap.channel),displacementMapUv:le&&d(_.displacementMap.channel),emissiveMapUv:Gt&&d(_.emissiveMap.channel),metalnessMapUv:de&&d(_.metalnessMap.channel),roughnessMapUv:pe&&d(_.roughnessMap.channel),anisotropyMapUv:dt&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:J&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(_.sheenRoughnessMap.channel),specularMapUv:at&&d(_.specularMap.channel),specularColorMapUv:yt&&d(_.specularColorMap.channel),specularIntensityMapUv:Ct&&d(_.specularIntensityMap.channel),transmissionMapUv:D&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:ct&&d(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ft||ve),vertexNormals:!!Y.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(Bt||ct),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Y.attributes.normal===void 0&&Ft===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Lt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:St,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&we.getTransfer(_.map.colorSpace)===Ie,decodeVideoTextureEmissive:Gt&&_.emissiveMap.isVideoTexture===!0&&we.getTransfer(_.emissiveMap.colorSpace)===Ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===En,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Et&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&_.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function x(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)A.push(P),A.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(A,_),g(A,_)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function g(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let A=f[_.type],P;if(A){let R=zi[A];P=Fp.clone(R.uniforms)}else P=_.uniforms;return P}function b(_,A){let P=h.get(A);return P!==void 0?++P.usedTimes:(P=new rw(s,A,_,i),c.push(P),h.set(A,P)),P}function M(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function cw(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function hw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Rx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cx(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=o(f,d,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(f,d,p,x,m,g){let v=o(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||hw),n.length>1&&n.sort(d||Rx),i.length>1&&i.sort(d||Rx)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function uw(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Cx,s.set(n,[a])):i>=r.length?(a=new Cx,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function fw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function dw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var pw=0;function mw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gw(s){let t=new fw,e=dw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new ce,a=new ce;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,b=0,M=0,E=0,S=0,_=0,A=0,P=0;c.sort(mw);for(let N=0,F=c.length;N<F;N++){let B=c[N],Y=B.color,H=B.intensity,z=B.distance,V=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Ms?V=B.shadow.map.texture:V=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=Y.r*H,u+=Y.g*H,f+=Y.b*H;else if(B.isSunLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,tt=e.get(B);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=V;let xt=Z.getViewportCount();for(let St=0;St<xt;St++)n.sunShadowMatrix[x+St]=Z.getMatrix(St),n.sunShadowCascade[x+St]=Z._cascadeData[St];x+=xt,p++}n.sun[d]=j,d++}else if(B.isDirectionalLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,tt=e.get(B);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=B.shadow.matrix,E++}n.directional[m]=j,m++}else if(B.isSpotLight){let j=t.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(Y).multiplyScalar(H),j.distance=z,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,n.spot[v]=j;let Z=B.shadow;if(B.map&&(n.spotLightMap[A]=B.map,A++,Z.updateMatrices(B),B.castShadow&&P++),n.spotLightMatrix[v]=Z.matrix,B.castShadow){let tt=e.get(B);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=V,_++}v++}else if(B.isRectAreaLight){let j=t.get(B);j.color.copy(Y).multiplyScalar(H),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),n.rectArea[b]=j,b++}else if(B.isPointLight){let j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){let Z=B.shadow,tt=e.get(B);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,tt.shadowCameraNear=Z.camera.near,tt.shadowCameraFar=Z.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=B.shadow.matrix,S++}n.point[g]=j,g++}else if(B.isHemisphereLight){let j=t.get(B);j.skyColor.copy(B.color).multiplyScalar(H),j.groundColor.copy(B.groundColor).multiplyScalar(H),n.hemi[M]=j,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=A,n.version=pw++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),f++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ix(s){let t=new gw(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Ix(s),t.set(i,[o])):r>=a.length?(o=new Ix(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_w=`uniform sampler2D shadow_pass;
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
}`,yw=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Mw=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Px=new ce,Nc=new U,qp=new U;function Sw(s,t,e){let n=new mi,i=new Mt,r=new Mt,a=new Se,o=new Na,l=new Ua,c={},h=e.maxTextureSize,u={[Fi]:gn,[gn]:Fi,[En]:En},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:vw,fragmentShader:_w}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new re;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let g=this.type;this.render=function(S,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Kd&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ws),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=g!==this.type;B&&_.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(H=>H.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,H=S.length;Y<H;Y++){let z=S[Y],V=z.shadow;if(V===void 0){Xt("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let j=V.getFrameExtents();i.multiply(j),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,V.mapSize.y=r.y));let Z=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Er){if(z.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new on(i.x,i.y,{format:Ms,type:qn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new gi(i.x,i.y,vn),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=Li,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ze,V.map.depthTexture.magFilter=ze}else z.isPointLight?(V.map=new io(i.x),V.map.depthTexture=new ya(i.x,ii)):(V.map=new on(i.x,i.y),V.map.depthTexture=new gi(i.x,i.y,ii)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=Li,this.type===Wa?(V.map.depthTexture.compareFunction=Z?_f:eo,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ze,V.map.depthTexture.magFilter=ze);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();z.isPointLight!==!0&&V.updateMatrices(z,A);let xt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:A.layers;for(let St=0;St<tt;St++){let It=V.getCamera(St);if(z.isPointLight){let rt=V.camera,vt=V.matrix,Ut=z.distance||rt.far;Ut!==rt.far&&(rt.far=Ut,rt.updateProjectionMatrix()),Nc.setFromMatrixPosition(z.matrixWorld),rt.position.copy(Nc),qp.copy(rt.position),qp.add(yw[St]),rt.up.copy(Mw[St]),rt.lookAt(qp),rt.updateMatrixWorld(),vt.makeTranslation(-Nc.x,-Nc.y,-Nc.z),Px.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Px,rt.coordinateSystem,rt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,St),s.clear();else{St===0&&(s.setRenderTarget(V.map),s.clear());let rt=V.getViewport(St);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),F.viewport(a)}n=V.getFrustum(St),M(_,A,It,z,xt,this.type)}V.isPointLightShadow!==!0&&this.type===Er&&v(V,A),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,N)};function v(S,_){let A=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new on(i.x,i.y,{format:Ms,type:qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,A,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,A,d,x,null)}function b(S,_,A,P){let R=null,N=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=A.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=R.uuid,B=_.uuid,Y=c[F];Y===void 0&&(Y={},c[F]=Y);let H=Y[B];H===void 0&&(H=R.clone(),Y[B]=H,_.addEventListener("dispose",E)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Er?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,A.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=A}return R}function M(S,_,A,P,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Er)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let Y=t.update(S),H=S.material;if(Array.isArray(H)){let z=Y.groups;for(let V=0,j=z.length;V<j;V++){let Z=z[V],tt=H[Z.materialIndex];if(tt&&tt.visible){let xt=b(S,tt,P,N);S.onBeforeShadow(s,S,_,A,Y,xt,Z),s.renderBufferDirect(A,null,Y,xt,S,Z),S.onAfterShadow(s,S,_,A,Y,xt,Z)}}}else if(H.visible){let z=b(S,H,P,N);S.onBeforeShadow(s,S,_,A,Y,z,null),s.renderBufferDirect(A,null,Y,z,S,null),S.onAfterShadow(s,S,_,A,Y,z,null)}}let B=S.children;for(let Y=0,H=B.length;Y<H;Y++)M(B[Y],_,A,P,R,N)}function E(S){S.target.removeEventListener("dispose",E);for(let A in c){let P=c[A],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function bw(s,t){function e(){let D=!1,Q=new Se,et=null,ct=new Se(0,0,0,0);return{setMask:function(wt){et!==wt&&!D&&(s.colorMask(wt,wt,wt,wt),et=wt)},setLocked:function(wt){D=wt},setClear:function(wt,Pt,Et,ft,nt){nt===!0&&(wt*=ft,Pt*=ft,Et*=ft),Q.set(wt,Pt,Et,ft),ct.equals(Q)===!1&&(s.clearColor(wt,Pt,Et,ft),ct.copy(Q))},reset:function(){D=!1,et=null,ct.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,et=null,ct=null,wt=null;return{setReversed:function(Pt){if(Q!==Pt){let Et=t.get("EXT_clip_control");Pt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),Q=Pt;let ft=wt;wt=null,this.setClear(ft)}},getReversed:function(){return Q},setTest:function(Pt){Pt?Lt(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(Pt){et!==Pt&&!D&&(s.depthMask(Pt),et=Pt)},setFunc:function(Pt){if(Q&&(Pt=Qg[Pt]),ct!==Pt){switch(Pt){case Do:s.depthFunc(s.NEVER);break;case No:s.depthFunc(s.ALWAYS);break;case Uo:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Fo:s.depthFunc(s.EQUAL);break;case Oo:s.depthFunc(s.GEQUAL);break;case Bo:s.depthFunc(s.GREATER);break;case zo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=Pt}},setLocked:function(Pt){D=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,Q&&(Pt=1-Pt),s.clearDepth(Pt))},reset:function(){D=!1,et=null,ct=null,wt=null,Q=!1}}}function i(){let D=!1,Q=null,et=null,ct=null,wt=null,Pt=null,Et=null,ft=null,nt=null;return{setTest:function(Dt){D||(Dt?Lt(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(Dt){Q!==Dt&&!D&&(s.stencilMask(Dt),Q=Dt)},setFunc:function(Dt,_t,Ot){(et!==Dt||ct!==_t||wt!==Ot)&&(s.stencilFunc(Dt,_t,Ot),et=Dt,ct=_t,wt=Ot)},setOp:function(Dt,_t,Ot){(Pt!==Dt||Et!==_t||ft!==Ot)&&(s.stencilOp(Dt,_t,Ot),Pt=Dt,Et=_t,ft=Ot)},setLocked:function(Dt){D=Dt},setClear:function(Dt){nt!==Dt&&(s.clearStencil(Dt),nt=Dt)},reset:function(){D=!1,Q=null,et=null,ct=null,wt=null,Pt=null,Et=null,ft=null,nt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,M=null,E=null,S=null,_=null,A=new Yt(0,0,0),P=0,R=!1,N=null,F=null,B=null,Y=null,H=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=j>=1):Z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=j>=2);let tt=null,xt={},St=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),rt=new Se().fromArray(St),vt=new Se().fromArray(It);function Ut(D,Q,et,ct){let wt=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(D,Pt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Et=0;Et<et;Et++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(Q+Et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return Pt}let Jt={};Jt[s.TEXTURE_2D]=Ut(s.TEXTURE_2D,s.TEXTURE_2D,1),Jt[s.TEXTURE_CUBE_MAP]=Ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Jt[s.TEXTURE_2D_ARRAY]=Ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Jt[s.TEXTURE_3D]=Ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Lt(s.DEPTH_TEST),a.setFunc(hr),Ft(!1),le(ju),Lt(s.CULL_FACE),Rt(Ws);function Lt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function bt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Wt(D,Q){return D===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===Q&&f[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),f[s.DRAW_FRAMEBUFFER]=Q,f[s.READ_FRAMEBUFFER]=Q,!0):f[D]===Q?!1:(s.bindFramebuffer(D,Q),f[D]=Q,!0)}function Bt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),f[D]||null}function ne(D,Q){let et=p,ct=!1;if(D){et=d.get(Q),et===void 0&&(et=[],d.set(Q,et));let wt=D.textures;if(et.length!==wt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let Pt=0,Et=wt.length;Pt<Et;Pt++)et[Pt]=s.COLOR_ATTACHMENT0+Pt;et.length=wt.length,ct=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,ct=!0);ct&&s.drawBuffers(et)}function se(D){return x!==D?(s.useProgram(D),x=D,!0):!1}let ut={[Xs]:s.FUNC_ADD,[Qd]:s.FUNC_SUBTRACT,[tp]:s.FUNC_REVERSE_SUBTRACT};ut[ep]=s.MIN,ut[np]=s.MAX;let Tt={[ip]:s.ZERO,[sp]:s.ONE,[rp]:s.SRC_COLOR,[ef]:s.SRC_ALPHA,[up]:s.SRC_ALPHA_SATURATE,[cp]:s.DST_COLOR,[op]:s.DST_ALPHA,[ap]:s.ONE_MINUS_SRC_COLOR,[nf]:s.ONE_MINUS_SRC_ALPHA,[hp]:s.ONE_MINUS_DST_COLOR,[lp]:s.ONE_MINUS_DST_ALPHA,[fp]:s.CONSTANT_COLOR,[dp]:s.ONE_MINUS_CONSTANT_COLOR,[pp]:s.CONSTANT_ALPHA,[mp]:s.ONE_MINUS_CONSTANT_ALPHA};function Rt(D,Q,et,ct,wt,Pt,Et,ft,nt,Dt){if(D===Ws){m===!0&&(bt(s.BLEND),m=!1);return}if(m===!1&&(Lt(s.BLEND),m=!0),D!==jd){if(D!==g||Dt!==R){if((v!==Xs||E!==Xs)&&(s.blendEquation(s.FUNC_ADD),v=Xs,E=Xs),Dt)switch(D){case ei:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xa:s.blendFunc(s.ONE,s.ONE);break;case Qu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",D);break}else switch(D){case ei:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",D);break}b=null,M=null,S=null,_=null,A.set(0,0,0),P=0,g=D,R=Dt}return}wt=wt||Q,Pt=Pt||et,Et=Et||ct,(Q!==v||wt!==E)&&(s.blendEquationSeparate(ut[Q],ut[wt]),v=Q,E=wt),(et!==b||ct!==M||Pt!==S||Et!==_)&&(s.blendFuncSeparate(Tt[et],Tt[ct],Tt[Pt],Tt[Et]),b=et,M=ct,S=Pt,_=Et),(ft.equals(A)===!1||nt!==P)&&(s.blendColor(ft.r,ft.g,ft.b,nt),A.copy(ft),P=nt),g=D,R=!1}function qt(D,Q){D.side===En?bt(s.CULL_FACE):Lt(s.CULL_FACE);let et=D.side===gn;Q&&(et=!et),Ft(et),D.blending===ei&&D.transparent===!1?Rt(Ws):Rt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ct=D.stencilWrite;o.setTest(ct),ct&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Lt(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(D){N!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),N=D)}function le(D){D!==$d?(Lt(s.CULL_FACE),D!==F&&(D===ju?s.cullFace(s.BACK):D===Jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),F=D}function Gt(D){D!==B&&(V&&s.lineWidth(D),B=D)}function de(D,Q,et){D?(Lt(s.POLYGON_OFFSET_FILL),(Y!==Q||H!==et)&&(Y=Q,H=et,a.getReversed()&&(Q=-Q,et=-et),s.polygonOffset(Q,et))):bt(s.POLYGON_OFFSET_FILL)}function pe(D){D?Lt(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function ve(D){D===void 0&&(D=s.TEXTURE0+z-1),tt!==D&&(s.activeTexture(D),tt=D)}function w(D,Q,et){et===void 0&&(tt===null?et=s.TEXTURE0+z-1:et=tt);let ct=xt[et];ct===void 0&&(ct={type:void 0,texture:void 0},xt[et]=ct),(ct.type!==D||ct.texture!==Q)&&(tt!==et&&(s.activeTexture(et),tt=et),s.bindTexture(D,Q||Jt[D]),ct.type=D,ct.texture=Q)}function W(){let D=xt[tt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function lt(){try{s.compressedTexImage2D(...arguments)}catch(D){ee("WebGLState:",D)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(D){ee("WebGLState:",D)}}function L(){try{s.texSubImage2D(...arguments)}catch(D){ee("WebGLState:",D)}}function ot(){try{s.texSubImage3D(...arguments)}catch(D){ee("WebGLState:",D)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(D){ee("WebGLState:",D)}}function dt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){ee("WebGLState:",D)}}function C(){try{s.texStorage2D(...arguments)}catch(D){ee("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){ee("WebGLState:",D)}}function X(){try{s.texImage2D(...arguments)}catch(D){ee("WebGLState:",D)}}function pt(){try{s.texImage3D(...arguments)}catch(D){ee("WebGLState:",D)}}function K(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function ht(D,Q){u[D]!==Q&&(s.pixelStorei(D,Q),u[D]=Q)}function J(D){rt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),rt.copy(D))}function it(D){vt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),vt.copy(D))}function at(D,Q){let et=c.get(Q);et===void 0&&(et=new WeakMap,c.set(Q,et));let ct=et.get(D);ct===void 0&&(ct=s.getUniformBlockIndex(Q,D.name),s.uniformBlockBinding(Q,ct,ct),et.set(D,ct))}function yt(D,Q,et){let wt=c.get(Q).get(D);l[wt]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,wt,et),l[wt]=et)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,xt={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,M=null,E=null,S=null,_=null,A=new Yt(0,0,0),P=0,R=!1,N=null,F=null,B=null,Y=null,H=null,rt.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Lt,disable:bt,bindFramebuffer:Wt,getBoundFramebuffer:Bt,drawBuffers:ne,useProgram:se,setBlending:Rt,setMaterial:qt,setFlipSided:Ft,setCullFace:le,setLineWidth:Gt,setPolygonOffset:de,setScissorTest:pe,activeTexture:ve,bindTexture:w,unbindTexture:W,compressedTexImage2D:lt,compressedTexImage3D:q,texImage2D:X,texImage3D:pt,pixelStorei:ht,getParameter:K,updateUBOMapping:at,uniformBlockBinding:yt,texStorage2D:C,texStorage3D:T,texSubImage2D:L,texSubImage3D:ot,compressedTexSubImage2D:$,compressedTexSubImage3D:dt,scissor:J,viewport:it,reset:Ct}}function ww(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):ha("canvas")}function v(C,T,X){let pt=1,K=dt(C);if((K.width>X||K.height>X)&&(pt=X/Math.max(K.width,K.height)),pt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(pt*K.width),J=Math.floor(pt*K.height);f===void 0&&(f=g(ht,J));let it=T?g(ht,J):f;return it.width=ht,it.height=J,it.getContext("2d").drawImage(C,0,0,ht,J),Xt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ht+"x"+J+")."),it}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function b(C){return C.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,T,X,pt,K,ht=!1){if(C!==null){if(s[C]!==void 0)return s[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J;pt&&(J=t.get("EXT_texture_norm16"),J||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===s.RED&&(X===s.FLOAT&&(it=s.R32F),X===s.HALF_FLOAT&&(it=s.R16F),X===s.UNSIGNED_BYTE&&(it=s.R8),X===s.UNSIGNED_SHORT&&J&&(it=J.R16_EXT),X===s.SHORT&&J&&(it=J.R16_SNORM_EXT)),T===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.R8UI),X===s.UNSIGNED_SHORT&&(it=s.R16UI),X===s.UNSIGNED_INT&&(it=s.R32UI),X===s.BYTE&&(it=s.R8I),X===s.SHORT&&(it=s.R16I),X===s.INT&&(it=s.R32I)),T===s.RG&&(X===s.FLOAT&&(it=s.RG32F),X===s.HALF_FLOAT&&(it=s.RG16F),X===s.UNSIGNED_BYTE&&(it=s.RG8),X===s.UNSIGNED_SHORT&&J&&(it=J.RG16_EXT),X===s.SHORT&&J&&(it=J.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RG8UI),X===s.UNSIGNED_SHORT&&(it=s.RG16UI),X===s.UNSIGNED_INT&&(it=s.RG32UI),X===s.BYTE&&(it=s.RG8I),X===s.SHORT&&(it=s.RG16I),X===s.INT&&(it=s.RG32I)),T===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RGB8UI),X===s.UNSIGNED_SHORT&&(it=s.RGB16UI),X===s.UNSIGNED_INT&&(it=s.RGB32UI),X===s.BYTE&&(it=s.RGB8I),X===s.SHORT&&(it=s.RGB16I),X===s.INT&&(it=s.RGB32I)),T===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),X===s.UNSIGNED_INT&&(it=s.RGBA32UI),X===s.BYTE&&(it=s.RGBA8I),X===s.SHORT&&(it=s.RGBA16I),X===s.INT&&(it=s.RGBA32I)),T===s.RGB&&(X===s.UNSIGNED_SHORT&&J&&(it=J.RGB16_EXT),X===s.SHORT&&J&&(it=J.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),T===s.RGBA){let at=ht?ca:we.getTransfer(K);X===s.FLOAT&&(it=s.RGBA32F),X===s.HALF_FLOAT&&(it=s.RGBA16F),X===s.UNSIGNED_BYTE&&(it=at===Ie?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&J&&(it=J.RGBA16_EXT),X===s.SHORT&&J&&(it=J.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(C,T){let X;return C?T===null||T===ii||T===qs?X=s.DEPTH24_STENCIL8:T===vn?X=s.DEPTH32F_STENCIL8:T===ys&&(X=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ii||T===qs?X=s.DEPTH_COMPONENT24:T===vn?X=s.DEPTH_COMPONENT32F:T===ys&&(X=s.DEPTH_COMPONENT16),X}function A(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==ze&&C.minFilter!==Ue?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),x.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(C){B(C.target)}function F(C){Y(C.target)}function B(C){C.removeEventListener("dispose",N),R(C),z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function Y(C){C.removeEventListener("dispose",F),R(C),j(C)}function H(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?Y(T):B(T))}p.clear(),u.clear()}function z(C){let T=n.get(C);if(T.__webglInit===void 0)return;let X=C.source,pt=d.get(X);if(pt){let K=pt[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(C),Object.keys(pt).length===0&&d.delete(X)}n.remove(C)}function V(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let X=C.source,pt=d.get(X);delete pt[T.__cacheKey],a.memory.textures--}function j(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&B(X),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let ht=0;ht<T.__webglFramebuffer[K].length;ht++)s.deleteFramebuffer(T.__webglFramebuffer[K][ht]);else s.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)s.deleteFramebuffer(T.__webglFramebuffer[K]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pt=C.textures;for(let K=0,ht=pt.length;K<ht;K++){let J=n.get(pt[K]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(pt[K])}n.remove(C)}let Z=0;function tt(){Z=0}function xt(){return Z}function St(C){Z=C}function It(){let C=Z;return C>=i.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),Z+=1,C}function rt(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function vt(C,T){let X=n.get(C);if(C.isVideoTexture&&ot(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let pt=C.image;if(pt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+T)}function Ut(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Rt(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+T)}function Jt(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Rt(X,C,T);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+T)}function Lt(C,T){let X=n.get(C);if(C.version>0&&X.__version!==C.version){qt(X,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+T)}let bt={[fi]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[aa]:s.MIRRORED_REPEAT},Wt={[ze]:s.NEAREST,[Ya]:s.NEAREST_MIPMAP_NEAREST,[Zl]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[uf]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},Bt={[Tp]:s.NEVER,[yf]:s.ALWAYS,[Ap]:s.LESS,[eo]:s.LEQUAL,[Ep]:s.EQUAL,[_f]:s.GEQUAL,[Rp]:s.GREATER,[Cp]:s.NOTEQUAL};function ne(C,T){let X=T.magFilter,pt=T.minFilter;if(T.type===vn&&T.format!==Li&&T.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((X!==ze||pt!==ze&&pt!==Ya)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=ze,pt=pt!==ze&&pt!==Ue&&T.mipmaps.length>0?Ya:ze),s.texParameteri(C,s.TEXTURE_WRAP_S,bt[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,bt[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,bt[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Wt[X]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Wt[pt]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==Zl&&T.minFilter!==ni||T.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function se(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),P(T));let pt=T.source,K=d.get(pt);K===void 0&&(K={},d.set(pt,K));let ht=rt(T);if(ht!==C.__cacheKey){K[ht]===void 0&&(K[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),K[ht].usedTimes++;let J=K[C.__cacheKey];J!==void 0&&(K[C.__cacheKey].usedTimes--,J.usedTimes===0&&V(T)),C.__cacheKey=ht,C.__webglTexture=K[ht].texture}return X}function ut(C,T,X){return Math.floor(Math.floor(C/X)/T)}function Tt(C,T,X,pt){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,X,pt,T.data);else{ht.sort((Ct,D)=>Ct.start-D.start);let J=0;for(let Ct=1;Ct<ht.length;Ct++){let D=ht[J],Q=ht[Ct],et=D.start+D.count,ct=ut(Q.start,T.width,4),wt=ut(D.start,T.width,4);Q.start<=et+1&&ct===wt&&ut(Q.start+Q.count-1,T.width,4)===ct?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++J,ht[J]=Q)}ht.length=J+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,D=ht.length;Ct<D;Ct++){let Q=ht[Ct],et=Math.floor(Q.start/4),ct=Math.ceil(Q.count/4),wt=et%T.width,Pt=Math.floor(et/T.width),Et=ct,ft=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(s.TEXTURE_2D,0,wt,Pt,Et,ft,X,pt,T.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function Rt(C,T,X){let pt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=s.TEXTURE_3D);let K=se(C,T),ht=T.source;e.bindTexture(pt,C.__webglTexture,s.TEXTURE0+X);let J=n.get(ht);if(ht.version!==J.__version||K===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ft=we.getPrimaries(we.workingColorSpace),nt=T.colorSpace===yi?null:we.getPrimaries(T.colorSpace),Dt=T.colorSpace===yi||ft===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let at=v(T.image,!1,i.maxTextureSize);at=$(T,at);let yt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),D=S(T.internalFormat,yt,Ct,T.normalized,T.colorSpace,T.isVideoTexture);ne(pt,T);let Q,et=T.mipmaps,ct=T.isVideoTexture!==!0,wt=J.__version===void 0||K===!0,Pt=ht.dataReady,Et=A(T,at);if(T.isDepthTexture)D=_(T.format===Bi,T.type),wt&&(ct?e.texStorage2D(s.TEXTURE_2D,1,D,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,D,at.width,at.height,0,yt,Ct,null));else if(T.isDataTexture)if(et.length>0){ct&&wt&&e.texStorage2D(s.TEXTURE_2D,Et,D,et[0].width,et[0].height);for(let ft=0,nt=et.length;ft<nt;ft++)Q=et[ft],ct?Pt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,Q.width,Q.height,yt,Ct,Q.data):e.texImage2D(s.TEXTURE_2D,ft,D,Q.width,Q.height,0,yt,Ct,Q.data);T.generateMipmaps=!1}else ct?(wt&&e.texStorage2D(s.TEXTURE_2D,Et,D,at.width,at.height),Pt&&Tt(T,at,yt,Ct)):e.texImage2D(s.TEXTURE_2D,0,D,at.width,at.height,0,yt,Ct,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,D,et[0].width,et[0].height,at.depth);for(let ft=0,nt=et.length;ft<nt;ft++)if(Q=et[ft],T.format!==_n)if(yt!==null)if(ct){if(Pt)if(T.layerUpdates.size>0){let Dt=bf(Q.width,Q.height,T.format,T.type);for(let _t of T.layerUpdates){let Ot=Q.data.subarray(_t*Dt/Q.data.BYTES_PER_ELEMENT,(_t+1)*Dt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,_t,Q.width,Q.height,1,yt,Ot)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,at.depth,yt,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,D,Q.width,Q.height,at.depth,0,Q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,at.depth,yt,Ct,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,D,Q.width,Q.height,at.depth,0,yt,Ct,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&wt&&e.texStorage2D(s.TEXTURE_2D,Et,D,et[0].width,et[0].height);for(let ft=0,nt=et.length;ft<nt;ft++)Q=et[ft],T.format!==_n?yt!==null?ct?Pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,Q.width,Q.height,yt,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,D,Q.width,Q.height,0,Q.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Pt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,Q.width,Q.height,yt,Ct,Q.data):e.texImage2D(s.TEXTURE_2D,ft,D,Q.width,Q.height,0,yt,Ct,Q.data)}else if(T.isDataArrayTexture)if(ct){if(wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,D,at.width,at.height,at.depth),Pt)if(T.layerUpdates.size>0){let ft=bf(at.width,at.height,T.format,T.type);for(let nt of T.layerUpdates){let Dt=at.data.subarray(nt*ft/at.data.BYTES_PER_ELEMENT,(nt+1)*ft/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,yt,Ct,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,yt,Ct,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,at.width,at.height,at.depth,0,yt,Ct,at.data);else if(T.isData3DTexture)ct?(wt&&e.texStorage3D(s.TEXTURE_3D,Et,D,at.width,at.height,at.depth),Pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,yt,Ct,at.data)):e.texImage3D(s.TEXTURE_3D,0,D,at.width,at.height,at.depth,0,yt,Ct,at.data);else if(T.isFramebufferTexture){if(wt)if(ct)e.texStorage2D(s.TEXTURE_2D,Et,D,at.width,at.height);else{let ft=at.width,nt=at.height;for(let Dt=0;Dt<Et;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,D,ft,nt,0,yt,Ct,null),ft>>=1,nt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ft=s.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==ft){ft.appendChild(at),u.add(T),ft.onpaint=Ot=>{let oe=Ot.changedElements;for(let Ee of u)oe.includes(Ee.image)&&(Ee.needsUpdate=!0)},ft.requestPaint();return}let nt;try{nt=ft.getElementImageDefaultSize(at)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;ft.requestPaint();return}let Dt=Math.ceil(nt.width),_t=Math.ceil(nt.height);if(Dt===0||_t===0)return;(wt||C.__width!==Dt||C.__height!==_t)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,_t,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Dt,C.__height=_t),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,at,{width:Dt,height:_t}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(ct&&wt){let ft=dt(et[0]);e.texStorage2D(s.TEXTURE_2D,Et,D,ft.width,ft.height)}for(let ft=0,nt=et.length;ft<nt;ft++)Q=et[ft],ct?Pt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,yt,Ct,Q):e.texImage2D(s.TEXTURE_2D,ft,D,yt,Ct,Q);T.generateMipmaps=!1}else if(ct){if(wt){let ft=dt(at);e.texStorage2D(s.TEXTURE_2D,Et,D,ft.width,ft.height)}Pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Ct,at)}else e.texImage2D(s.TEXTURE_2D,0,D,yt,Ct,at);b(T)&&T.mipmapsAutoUpdate===!0&&M(pt),J.__version=ht.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function qt(C,T,X){if(T.image.length!==6)return;let pt=se(C,T),K=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);let ht=n.get(K);if(K.version!==ht.__version||pt===!0){e.activeTexture(s.TEXTURE0+X);let J=we.getPrimaries(we.workingColorSpace),it=T.colorSpace===yi?null:we.getPrimaries(T.colorSpace),at=T.colorSpace===yi||J===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,D=[];for(let _t=0;_t<6;_t++)!yt&&!Ct?D[_t]=v(T.image[_t],!0,i.maxCubemapSize):D[_t]=Ct?T.image[_t].image:T.image[_t],D[_t]=$(T,D[_t]);let Q=D[0],et=r.convert(T.format,T.colorSpace),ct=r.convert(T.type),wt=S(T.internalFormat,et,ct,T.normalized,T.colorSpace),Pt=T.isVideoTexture!==!0,Et=ht.__version===void 0||pt===!0,ft=K.dataReady,nt=A(T,Q);ne(s.TEXTURE_CUBE_MAP,T);let Dt;if(T.isDepthTexture){if(wt=_(T.format===Bi,T.type),Et)if(Pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let _t=0;_t<6;_t++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,wt,Q.width,Q.height,0,et,ct,null)}else if(yt){Pt&&Et&&e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,wt,Q.width,Q.height);for(let _t=0;_t<6;_t++){Dt=D[_t].mipmaps;for(let Ot=0;Ot<Dt.length;Ot++){let oe=Dt[Ot];T.format!==_n?et!==null?Pt?ft&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,oe.width,oe.height,et,oe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,wt,oe.width,oe.height,0,oe.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,oe.width,oe.height,et,ct,oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,wt,oe.width,oe.height,0,et,ct,oe.data)}}}else{if(Dt=T.mipmaps,Pt&&Et){Dt.length>0&&nt++;let _t=dt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,wt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Ct){Pt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,D[_t].width,D[_t].height,et,ct,D[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,wt,D[_t].width,D[_t].height,0,et,ct,D[_t].data);for(let Ot=0;Ot<Dt.length;Ot++){let Ee=Dt[Ot].image[_t].image;Pt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,Ee.width,Ee.height,et,ct,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,wt,Ee.width,Ee.height,0,et,ct,Ee.data)}}else{Pt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,et,ct,D[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,wt,et,ct,D[_t]);for(let Ot=0;Ot<Dt.length;Ot++){let oe=Dt[Ot];Pt?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,et,ct,oe.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,wt,et,ct,oe.image[_t])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ht.__version=K.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ft(C,T,X,pt,K,ht){let J=r.convert(X.format,X.colorSpace),it=r.convert(X.type),at=S(X.internalFormat,J,it,X.normalized,X.colorSpace),yt=n.get(T),Ct=n.get(X);if(Ct.__renderTarget=T,!yt.__hasExternalTextures){let D=Math.max(1,T.width>>ht),Q=Math.max(1,T.height>>ht);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,ht,at,D,Q,T.depth,0,J,it,null):e.texImage2D(K,ht,at,D,Q,0,J,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),L(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,K,Ct.__webglTexture,0,q(T)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,K,Ct.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function le(C,T,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let pt=T.depthTexture,K=pt&&pt.isDepthTexture?pt.type:null,ht=_(T.stencilBuffer,K),J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;L(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,q(T),ht,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,q(T),ht,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ht,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,C)}else{let pt=T.textures;for(let K=0;K<pt.length;K++){let ht=pt[K],J=r.convert(ht.format,ht.colorSpace),it=r.convert(ht.type),at=S(ht.internalFormat,J,it,ht.normalized,ht.colorSpace);L(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,q(T),at,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,q(T),at,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,at,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Gt(C,T,X){let pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(T.depthTexture);K.__renderTarget=T;let ht=pt?T.depthTexture.image[0]:T.depthTexture.image;(!K.__webglTexture||ht.width!==T.width||ht.height!==T.height)&&(ht.width=T.width,ht.height=T.height,T.depthTexture.needsUpdate=!0),pt?Lt(T.depthTexture,0):vt(T.depthTexture,0);let J=K.__webglTexture,it=q(T),at=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,yt=T.depthTexture.format===Bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Li)L(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,at,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,yt,at,J,0);else if(T.depthTexture.format===Bi)L(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,at,J,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,yt,at,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(C){let T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let pt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){let K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",K)};pt.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=pt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let pt=0;pt<6;pt++)Gt(T.__webglFramebuffer[pt],C,pt);else C.texture.mipmaps.length>0?Gt(T.__webglFramebuffer[0],C,0):Gt(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=s.createRenderbuffer(),le(T.__webglDepthbuffer[pt],C,!1);else{let K=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),le(T.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(C,T,X){let pt=n.get(C);T!==void 0&&Ft(pt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&de(C)}function ve(C){let T=C.texture,X=n.get(C),pt=n.get(T);C.addEventListener("dispose",F),P(C);let K=C.textures,ht=C.isWebGLCubeRenderTarget===!0,J=K.length>1;if(J||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=T.version,a.memory.textures++),ht){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let at=0;at<T.mipmaps.length;at++)X.__webglFramebuffer[it][at]=s.createFramebuffer()}else X.__webglFramebuffer[it]=s.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)X.__webglFramebuffer[it]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(J)for(let it=0,at=K.length;it<at;it++){let yt=n.get(K[it]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&L(C)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){let at=K[it];X.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let yt=r.convert(at.format,at.colorSpace),Ct=r.convert(at.type),D=S(at.internalFormat,yt,Ct,at.normalized,at.colorSpace,C.isXRRenderTarget===!0),Q=q(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,D,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,X.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),le(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),ne(s.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)Ft(X.__webglFramebuffer[it][at],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,at);else Ft(X.__webglFramebuffer[it],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(J){for(let it=0,at=K.length;it<at;it++){let yt=K[it],Ct=n.get(yt),D=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Ct.__webglTexture),ne(D,yt),Ft(X.__webglFramebuffer,C,yt,s.COLOR_ATTACHMENT0+it,D,0),b(yt)&&M(D)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,pt.__webglTexture),ne(it,T),T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)Ft(X.__webglFramebuffer[at],C,T,s.COLOR_ATTACHMENT0,it,at);else Ft(X.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,it,0);b(T)?M(it):T.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&de(C)}function w(C){let T=C.textures;for(let X=0,pt=T.length;X<pt;X++){let K=T[X];if(b(K)&&K.mipmapsAutoUpdate===!0){let ht=E(C),J=n.get(K).__webglTexture;e.bindTexture(ht,J),M(ht),e.unbindTexture()}}}let W=[];function lt(C){if(C.samples>0){if(L(C)===!1){let T=C.textures,X=C.width,pt=C.height,K=s.COLOR_BUFFER_BIT,ht=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=n.get(C),it=T.length>1;if(it)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,J.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,J.__webglColorRenderbuffer[yt]);let Ct=n.get(T[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,X,pt,0,0,X,pt,K,s.NEAREST),l===!0&&(W.length=0,W.push(s.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&W.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,J.__webglColorRenderbuffer[yt]);let Ct=n.get(T[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,J.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function q(C){return Math.min(i.maxSamples,C.samples)}function L(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ot(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function $(C,T){let X=C.colorSpace,pt=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==di&&X!==yi&&(we.getTransfer(X)===Ie?(pt!==_n||K!==zn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",X)),T}function dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=tt,this.getTextureUnits=xt,this.setTextureUnits=St,this.setTexture2D=vt,this.setTexture2DArray=Ut,this.setTexture3D=Jt,this.setTextureCube=Lt,this.rebindTextures=pe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=L,this.dispose=H}function Vx(s,t){function e(n,i=yi){let r,a=we.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Jl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return s.BYTE;if(n===df)return s.SHORT;if(n===ys)return s.UNSIGNED_SHORT;if(n===$l)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===qn)return s.HALF_FLOAT;if(n===gf)return s.ALPHA;if(n===xf)return s.RGB;if(n===_n)return s.RGBA;if(n===Li)return s.DEPTH_COMPONENT;if(n===Bi)return s.DEPTH_STENCIL;if(n===jl)return s.RED;if(n===Za)return s.RED_INTEGER;if(n===Ms)return s.RG;if(n===Ql)return s.RG_INTEGER;if(n===tc)return s.RGBA_INTEGER;if(n===$a||n===Ja||n===Ka||n===ja)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===Qa||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===bc||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===Ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===to||n===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Aw=`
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

}`,tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:Tw,fragmentShader:Aw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},em=class extends Hn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new tm,g={},v=e.getContextAttributes(),b=null,M=null,E=[],S=[],_=new Mt,A=null,P=null,R=new Qe;R.viewport=new Se;let N=new Qe;N.viewport=new Se;let F=[R,N],B=new Gl,Y=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let vt=E[rt];return vt===void 0&&(vt=new mr,E[rt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(rt){let vt=E[rt];return vt===void 0&&(vt=new mr,E[rt]=vt),vt.getGripSpace()},this.getHand=function(rt){let vt=E[rt];return vt===void 0&&(vt=new mr,E[rt]=vt),vt.getHandSpace()};function z(rt){let vt=S.indexOf(rt.inputSource);if(vt===-1)return;let Ut=E[vt];Ut!==void 0&&(Ut.update(rt.inputSource,rt.frame,c||a),Ut.dispatchEvent({type:rt.type,data:rt.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",j);for(let rt=0;rt<E.length;rt++){let vt=S[rt];vt!==null&&(S[rt]=null,E[rt].disconnect(vt))}Y=null,H=null,m.reset();for(let rt in g)delete g[rt];if(t.setRenderTarget(b),d=null,f=null,u=null,i=null,M=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),P!==null){let rt=P.camera;rt.fov=P.fov,rt.zoom=P.zoom,rt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(rt){if(i=rt,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,Jt=null,Lt=null;v.depth&&(Lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=v.stencil?Bi:Li,Jt=v.stencil?qs:ii);let bt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(bt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new on(f.textureWidth,f.textureHeight,{format:_n,type:zn,depthTexture:new gi(f.textureWidth,f.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Ut),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new on(d.framebufferWidth,d.framebufferHeight,{format:_n,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),It.setContext(i),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(rt){for(let vt=0;vt<rt.removed.length;vt++){let Ut=rt.removed[vt],Jt=S.indexOf(Ut);Jt>=0&&(S[Jt]=null,E[Jt].disconnect(Ut))}for(let vt=0;vt<rt.added.length;vt++){let Ut=rt.added[vt],Jt=S.indexOf(Ut);if(Jt===-1){for(let bt=0;bt<E.length;bt++)if(bt>=S.length){S.push(Ut),Jt=bt;break}else if(S[bt]===null){S[bt]=Ut,Jt=bt;break}if(Jt===-1)break}let Lt=E[Jt];Lt&&Lt.connect(Ut)}}function Z(rt,vt){vt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(vt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(i===null)return;let vt=rt.near,Ut=rt.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Ut=m.depthFar)),B.near=N.near=R.near=vt,B.far=N.far=R.far=Ut,(Y!==B.near||H!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),Y=B.near,H=B.far),B.layers.mask=rt.layers.mask|6,R.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;let Jt=rt.parent,Lt=B.cameras;Z(B,Jt);for(let bt=0;bt<Lt.length;bt++)Z(Lt[bt],Jt);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&rt.isPerspectiveCamera&&(P={camera:rt,fov:rt.fov,zoom:rt.zoom}),tt(rt,B,Jt)};function tt(rt,vt,Ut){Ut===null?rt.matrix.copy(vt.matrixWorld):(rt.matrix.copy(Ut.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(vt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(vt.projectionMatrix),rt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=ur*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(rt){return g[rt]};let xt=null;function St(rt,vt){if(h=vt.getViewerPose(c||a),p=vt,h!==null){let Ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Jt=!1;Ut.length!==B.cameras.length&&(B.cameras.length=0,Jt=!0);for(let Bt=0;Bt<Ut.length;Bt++){let ne=Ut[Bt],se=null;if(d!==null)se=d.getViewport(ne);else{let Tt=u.getViewSubImage(f,ne);se=Tt.viewport,Bt===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let ut=F[Bt];ut===void 0&&(ut=new Qe,ut.layers.enable(Bt),ut.viewport=new Se,F[Bt]=ut),ut.matrix.fromArray(ne.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ne.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(se.x,se.y,se.width,se.height),Bt===0&&(B.matrix.copy(ut.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Jt===!0&&B.cameras.push(ut)}let Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Bt=u.getDepthInformation(Ut[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,i.renderState)}if(Lt&&Lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<Ut.length;Bt++){let ne=Ut[Bt].camera;if(ne){let se=g[ne];se||(se=new Ma,g[ne]=se);let ut=u.getCameraImage(ne);se.sourceTexture=ut}}}}for(let Ut=0;Ut<E.length;Ut++){let Jt=S[Ut],Lt=E[Ut];Jt!==null&&Lt!==void 0&&Lt.update(Jt,vt,c||a)}xt&&xt(rt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),p=null}let It=new Lx;It.setAnimationLoop(St),this.setAnimationLoop=function(rt){xt=rt},this.dispose=function(){}}},Ew=new ce,Hx=new me;Hx.set(-1,0,0,0,1,0,0,0,1);function Rw(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Up(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ew.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cw(s,t,e,n){let i={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,b){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=s.createBuffer(),M=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],M=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,_=M.length;S<_;S++){let A=M[S];if(Array.isArray(A))for(let P=0,R=A.length;P<R;P++)h(A[P],S,P,E);else h(A,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,M,E){if(f(v,b,M,E)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let P=0;P<_.length;P++){let R=_[P],N=x(R,!0);u(R,v.__data,A),A+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function f(v,b,M,E){let S=v.value,_=b+"_"+M;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);let A=E[_],P=!1;for(let R=0;R<S.length;R++)d(S[R],A,R)===!0&&(P=!0);return P}return d(S,E,_)}function d(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let E=b[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let b=v.uniforms,M=0,E=16;for(let _=0,A=b.length;_<A;_++){let P=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,N=P.length;R<N;R++){let F=P[R],B=Array.isArray(F.value)?F.value:[F.value],Y=Array.isArray(b[_])||Array.isArray(F.value),H=M;for(let V=0,j=B.length;V<j;V++){let Z=B[V],tt=x(Z,Y),xt=M%E,St=xt%tt.boundary,It=xt+St;M+=St,It!==0&&E-It<tt.storage&&(M+=E-It),V===0&&(H=M),M+=tt.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let S=M%E;return S>0&&(M+=E-S),v.__size=M,v.__cache={},this}function x(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let b=v.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var Iw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function Pw(){return ns===null&&(ns=new an(Iw,16,16,Ms,qn),ns.name="DFG_LUT",ns.minFilter=Ue,ns.magFilter=Ue,ns.wrapS=Fn,ns.wrapT=Fn,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var Oc=class{constructor(t={}){let{canvas:e=Ip(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([tc,Ql,Za]),g=new Set([zn,ii,ys,qs,Jl,Kl]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,_=[],A=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,B=null,Y=null,H=null;this._outputColorSpace=Un;let z=0,V=0,j=null,Z=-1,tt=null,xt=new Se,St=new Se,It=null,rt=new Yt(0),vt=0,Ut=e.width,Jt=e.height,Lt=1,bt=null,Wt=null,Bt=new Se(0,0,Ut,Jt),ne=new Se(0,0,Ut,Jt),se=!1,ut=new mi,Tt=new xa,Rt=!1,qt=!1,Ft=new ce,le=new U,Gt=new Se,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ve(){return j===null?Lt:1}let w=n;function W(y,I){return e.getContext(y,I)}let lt,q,L,ot,$,dt,C,T,X,pt,K,ht,J,it,at,yt,Ct,D,Q,et,ct,wt,Pt;try{let y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),w===null){let I="webgl2";if(w=W(I,y),w===null)throw W(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(y){throw e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),ee("WebGLRenderer: "+y.message),y}function Et(){lt=new HS(w),lt.init(),ct=new Vx(w,lt),q=new LS(w,lt,t,ct),L=new bw(w,lt),q.reversedDepthBuffer&&f&&L.buffers.depth.setReversed(!0),B=w.createFramebuffer(),Y=w.createFramebuffer(),H=w.createFramebuffer(),ot=new qS(w),$=new cw,dt=new ww(w,lt,L,$,q,ct,ot),C=new VS(R),T=new X1(w),wt=new IS(w,T),X=new WS(w,T,ot,wt),pt=new ZS(w,X,T,wt,ot),D=new YS(w,q,dt),at=new DS($),K=new lw(R,C,lt,q,wt,at),ht=new Rw(R,$),J=new uw,it=new xw(lt),Ct=new CS(R,C,L,pt,p,l),yt=new Sw(R,pt,q),Pt=new Cw(w,ot,q,L),Q=new PS(w,lt,ot),et=new XS(w,lt,ot),ot.programs=K.programs,R.capabilities=q,R.extensions=lt,R.properties=$,R.renderLists=J,R.shadowMap=yt,R.state=L,R.info=ot}x!==zn&&(P=new JS(x,e.width,e.height,o,i,r));let ft=new em(R,w);this.xr=ft,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let y=lt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=lt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(y){y===void 0||y===Lt||(Lt=y,this.setSize(Ut,Jt,!1))},this.getSize=function(y){return y.set(Ut,Jt)},this.setSize=function(y,I,G=!0){if(ft.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=y,Jt=I,e.width=Math.floor(y*Lt),e.height=Math.floor(I*Lt),G===!0&&(e.style.width=y+"px",e.style.height=I+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Ut*Lt,Jt*Lt).floor()},this.setDrawingBufferSize=function(y,I,G){Ut=y,Jt=I,Lt=G,e.width=Math.floor(y*G),e.height=Math.floor(I*G),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(x===zn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(xt)},this.getViewport=function(y){return y.copy(Bt)},this.setViewport=function(y,I,G,O){y.isVector4?Bt.set(y.x,y.y,y.z,y.w):Bt.set(y,I,G,O),L.viewport(xt.copy(Bt).multiplyScalar(ve()).round())},this.getScissor=function(y){return y.copy(ne)},this.setScissor=function(y,I,G,O){y.isVector4?ne.set(y.x,y.y,y.z,y.w):ne.set(y,I,G,O),L.scissor(St.copy(ne).multiplyScalar(ve()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(y){L.setScissorTest(se=y)},this.setOpaqueSort=function(y){bt=y},this.setTransparentSort=function(y){Wt=y},this.getClearColor=function(y){return y.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,G=!0){let O=0;if(y){let k=!1;if(j!==null){let st=j.texture.format;k=m.has(st)}if(k){let st=j.texture.type,mt=g.has(st),gt=Ct.getClearColor(),At=Ct.getClearAlpha(),zt=gt.r,Kt=gt.g,ue=gt.b;mt?(v[0]=zt,v[1]=Kt,v[2]=ue,v[3]=At,w.clearBufferuiv(w.COLOR,0,v)):(b[0]=zt,b[1]=Kt,b[2]=ue,b[3]=At,w.clearBufferiv(w.COLOR,0,b))}else O|=w.COLOR_BUFFER_BIT}I&&(O|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&w.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),P!==null&&P.dispose(),Ct.dispose(),J.dispose(),it.dispose(),dt.dispose(),$.dispose(),C.dispose(),pt.dispose(),X.dispose(),wt.dispose(),Pt.dispose(),K.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Nt),ft.removeEventListener("sessionend",Vt),Zt.stop()};function nt(y){y.preventDefault(),ua("WebGLRenderer: Context Lost."),N=!0}function Dt(){ua("WebGLRenderer: Context Restored."),N=!1;let y=ot.autoReset,I=yt.enabled,G=yt.autoUpdate,O=yt.needsUpdate,k=yt.type;Et(),ot.autoReset=y,yt.enabled=I,yt.autoUpdate=G,yt.needsUpdate=O,yt.type=k}function _t(y){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ot(y){let I=y.target;I.removeEventListener("dispose",Ot),oe(I)}function oe(y){Ee(y),$.remove(y)}function Ee(y){let I=$.get(y).programs;I!==void 0&&(I.forEach(function(G){K.releaseProgram(G)}),(y.isShaderMaterial||y.isNodeMaterial)&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,G,O,k,st){I===null&&(I=de);let mt=k.isMesh&&k.matrixWorld.determinantAffine()<0,gt=fo(y,I,G,O,k);L.setMaterial(O,mt);let At=G.index,zt=1;if(O.wireframe===!0){if(At=X.getWireframeAttribute(G),At===void 0)return;zt=2}let Kt=G.drawRange,ue=G.attributes.position,jt=Kt.start*zt,_e=(Kt.start+Kt.count)*zt;st!==null&&(jt=Math.max(jt,st.start*zt),_e=Math.min(_e,(st.start+st.count)*zt)),At!==null?(jt=Math.max(jt,0),_e=Math.min(_e,At.count)):ue!=null&&(jt=Math.max(jt,0),_e=Math.min(_e,ue.count));let $e=_e-jt;if($e<0||$e===1/0)return;wt.setup(k,O,gt,G,At);let Ge,Be=Q;if(At!==null&&(Ge=T.get(At),Be=et,Be.setIndex(Ge)),k.isMesh)O.wireframe===!0?(L.setLineWidth(O.wireframeLinewidth*ve()),Be.setMode(w.LINES)):Be.setMode(w.TRIANGLES);else if(k.isLine){let Sn=O.linewidth;Sn===void 0&&(Sn=1),L.setLineWidth(Sn*ve()),k.isLineSegments?Be.setMode(w.LINES):k.isLineLoop?Be.setMode(w.LINE_LOOP):Be.setMode(w.LINE_STRIP)}else k.isPoints?Be.setMode(w.POINTS):k.isSprite&&Be.setMode(w.TRIANGLES);if(k.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Be.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Sn=k._multiDrawStarts,Qt=k._multiDrawCounts,Dn=k._multiDrawCount,Ce=At?T.get(At).bytesPerElement:1,Js=$.get(O).currentProgram.getUniforms();for(let bn=0;bn<Dn;bn++)Js.setValue(w,"_gl_DrawID",bn),Be.render(Sn[bn]/Ce,Qt[bn])}else if(k.isInstancedMesh)Be.renderInstances(jt,$e,k.count);else if(G.isInstancedBufferGeometry){let Sn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Qt=Math.min(G.instanceCount,Sn);Be.renderInstances(jt,$e,Qt)}else Be.render(jt,$e)};function as(y,I,G,O){F!==null&&y.isNodeMaterial&&F.setObject(O,y),Rt===!0&&at.setState(y,G,!1),y.transparent===!0&&y.side===En&&y.forceSinglePass===!1?(y.side=gn,y.needsUpdate=!0,Jn(y,I,O),y.side=Fi,y.needsUpdate=!0,Jn(y,I,O),y.side=En):Jn(y,I,O)}this.compile=function(y,I,G=null){G===null&&(G=y),F!==null&&F.renderStart(y,I,G),S=it.get(G),S.init(I),A.push(S),G.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),y!==G&&y.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),qt=this.localClippingEnabled,Rt=at.init(this.clippingPlanes,qt),Rt===!0&&at.setGlobalState(this.clippingPlanes,I),F!==null&&yt.render(S.state.shadowsArray,G,I);let O=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let st=k.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){let gt=st[mt];as(gt,G,I,k),O.add(gt)}else as(st,G,I,k),O.add(st)}),S=A.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(y,I,G=null){let O=this.compile(y,I,G);return new Promise(k=>{function st(){if(O.forEach(function(mt){let At=$.get(mt).currentProgram;(At===void 0||At.isReady())&&O.delete(mt)}),O.size===0){k(y);return}setTimeout(st,10)}lt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Ze=null;function uo(y){Ze&&Ze(y)}function Nt(){Zt.stop()}function Vt(){Zt.start()}let Zt=new Lx;Zt.setAnimationLoop(uo),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(y){Ze=y,ft.setAnimationLoop(y),y===null?Zt.stop():Zt.start()},ft.addEventListener("sessionstart",Nt),ft.addEventListener("sessionend",Vt),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(y,I);let G=ft.enabled===!0&&ft.isPresenting===!0,O=P!==null&&(j===null||G)&&P.begin(R,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(I),I=ft.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,I,j),S=it.get(y,A.length),S.init(I),S.state.textureUnits=dt.getTextureUnits(),A.push(S),Ft.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Tt.setFromArrayCamera(I):ut.setFromProjectionMatrix(Ft,Vn,I.reversedDepth),qt=this.localClippingEnabled,Rt=at.init(this.clippingPlanes,qt),E=J.get(y,_.length),E.init(),_.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let mt=R.xr.getDepthSensingMesh();mt!==null&&te(mt,I,-1/0,R.sortObjects)}te(y,I,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(bt,Wt),pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,pe&&Ct.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&at.beginShadows();let k=S.state.shadowsArray;if(yt.render(k,y,I),Rt===!0&&at.endShadows(),(O&&P.hasRenderPass())===!1){let mt=E.opaque,gt=E.transmissive;if(S.setupLights(),I.isArrayCamera){let At=I.cameras;if(gt.length>0)for(let zt=0,Kt=At.length;zt<Kt;zt++){let ue=At[zt];Ln(mt,gt,y,ue)}pe&&Ct.render(y);for(let zt=0,Kt=At.length;zt<Kt;zt++){let ue=At[zt];Ne(E,y,ue,ue.viewport)}}else gt.length>0&&Ln(mt,gt,y,I),pe&&Ct.render(y),Ne(E,y,I)}j!==null&&V===0&&(dt.updateMultisampleRenderTarget(j),dt.updateRenderTargetMipmap(j)),O&&P.end(R),y.isScene===!0&&y.onAfterRender(R,y,I),wt.resetDefaultState(),Z=-1,tt=null,A.pop(),A.length>0?(S=A[A.length-1],dt.setTextureUnits(S.state.textureUnits),Rt===!0&&at.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function te(y,I,G,O){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let mt=I.isArrayCamera?Tt:ut;if(!y.frustumCulled||y.intersectsFrustum(mt)){O&&Gt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ft);let gt=pt.update(y),At=y.material;At.visible&&E.push(y,gt,At,G,Gt.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let mt=I.isArrayCamera?Tt:ut;if(!y.frustumCulled||y.intersectsFrustum(mt)){let gt=pt.update(y),At=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Gt.copy(y.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Gt.copy(gt.boundingSphere.center)),Gt.applyMatrix4(y.matrixWorld).applyMatrix4(Ft)),Array.isArray(At)){let zt=gt.groups;for(let Kt=0,ue=zt.length;Kt<ue;Kt++){let jt=zt[Kt],_e=At[jt.materialIndex];_e&&_e.visible&&E.push(y,gt,_e,G,Gt.z,jt,I)}}else At.visible&&E.push(y,gt,At,G,Gt.z,null,I)}}}let st=y.children;for(let mt=0,gt=st.length;mt<gt;mt++)te(st[mt],I,G,O)}function Ne(y,I,G,O){let{opaque:k,transmissive:st,transparent:mt}=y;S.setupLightsView(G),Rt===!0&&at.setGlobalState(R.clippingPlanes,G),O&&L.viewport(xt.copy(O)),k.length>0&&Zn(k,I,G),st.length>0&&Zn(st,I,G),mt.length>0&&Zn(mt,I,G),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Ln(y,I,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let jt=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new on(1,1,{generateMipmaps:!0,type:jt?qn:zn,minFilter:ni,samples:Math.max(4,q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let st=S.state.transmissionRenderTarget[O.id],mt=O.viewport||xt;st.setSize(mt.z*R.transmissionResolutionScale,mt.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),At=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(st),R.getClearColor(rt),vt=R.getClearAlpha(),vt<1&&R.setClearColor(16777215,.5),R.clear(),pe&&Ct.render(G);let Kt=R.toneMapping;R.toneMapping=Oi;let ue=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),Rt===!0&&at.setGlobalState(R.clippingPlanes,O),Zn(y,G,O),dt.updateMultisampleRenderTarget(st),dt.updateRenderTargetMipmap(st),lt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let _e=0,$e=I.length;_e<$e;_e++){let Ge=I[_e],{object:Be,geometry:Sn,material:Qt,group:Dn}=Ge;if(Qt.side===En&&Be.layers.test(O.layers)){let Ce=Qt.side;Qt.side=gn,Qt.needsUpdate=!0,Wi(Be,G,O,Sn,Qt,Dn),Qt.side=Ce,Qt.needsUpdate=!0,jt=!0}}jt===!0&&(dt.updateMultisampleRenderTarget(st),dt.updateRenderTargetMipmap(st))}R.setRenderTarget(gt,At,zt),R.setClearColor(rt,vt),ue!==void 0&&(O.viewport=ue),R.toneMapping=Kt}function Zn(y,I,G){let O=I.isScene===!0?I.overrideMaterial:null;for(let k=0,st=y.length;k<st;k++){let mt=y[k],{object:gt,geometry:At,group:zt}=mt,Kt=mt.material;Kt.allowOverride===!0&&O!==null&&(Kt=O),gt.layers.test(G.layers)&&Wi(gt,I,G,At,Kt,zt)}}function Wi(y,I,G,O,k,st){F!==null&&k.isNodeMaterial&&F.setObject(y,k),y.onBeforeRender(R,I,G,O,k,st),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(R,I,G,O,y,st),k.transparent===!0&&k.side===En&&k.forceSinglePass===!1?(k.side=gn,k.needsUpdate=!0,R.renderBufferDirect(G,I,O,k,y,st),k.side=Fi,k.needsUpdate=!0,R.renderBufferDirect(G,I,O,k,y,st),k.side=En):R.renderBufferDirect(G,I,O,k,y,st),y.onAfterRender(R,I,G,O,k,st)}function $n(y){let I=0;for(let G of y)G.texture!==null&&I++;return I}function Jn(y,I,G){I.isScene!==!0&&(I=de);let O=$.get(y),k=S.state.lights,st=S.state.shadowsArray,mt=k.state.version,gt=K.getParameters(y,k.state,st,I,G,S.state.lightProbeGridArray),At=K.getProgramCacheKey(gt),zt=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Kt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=C.get(y.envMap||O.environment,Kt),O.envMapRotation=O.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,zt===void 0&&(y.addEventListener("dispose",Ot),zt=new Map,O.programs=zt,O.programVariants=new Map);let ue=zt.get(At);if(ue!==void 0){if(O.currentProgram===ue&&O.lightsStateVersion===mt)return Fr(y,gt),ue}else gt.uniforms=K.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,G,gt),y.onBeforeCompile(gt,R),ue=K.acquireProgram(gt,At),zt.set(At,ue),O.uniforms=gt.uniforms;let jt=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(jt.clippingPlanes=at.uniform),Fr(y,gt),O.needsLights=Lm(y),O.lightsStateVersion=mt,O.needsLights&&(jt.ambientLightColor.value=k.state.ambient,jt.sunLights.value=k.state.sun,jt.sunLightShadows.value=k.state.sunShadow,jt.directionalLights.value=k.state.directional,jt.directionalLightShadows.value=k.state.directionalShadow,jt.spotLights.value=k.state.spot,jt.spotLightShadows.value=k.state.spotShadow,jt.rectAreaLights.value=k.state.rectArea,jt.ltc_1.value=k.state.rectAreaLTC1,jt.ltc_2.value=k.state.rectAreaLTC2,jt.pointLights.value=k.state.point,jt.pointLightShadows.value=k.state.pointShadow,jt.hemisphereLights.value=k.state.hemi,jt.sunShadowMatrix.value=k.state.sunShadowMatrix,jt.sunShadowCascade.value=k.state.sunShadowCascade,jt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,jt.spotLightMatrix.value=k.state.spotLightMatrix,jt.spotLightMap.value=k.state.spotLightMap,jt.pointShadowMatrix.value=k.state.pointShadowMatrix),O.numLightProbeGrids=$n(S.state.lightProbeGridArray),O.currentProgram=ue,O.uniformsList=null,ue}function li(y,I,G,O,k){let st=$.get(y),mt=st.currentProgram.id+","+O+","+k,gt=st.programVariants.get(mt);return gt===void 0?(gt=Jn(y,I,G),st.programVariants.set(mt,gt)):(st.currentProgram=gt,st.uniformsList=null,st.outputColorSpace=O,st.toneMapping=k),gt}function fn(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=no.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Fr(y,I){let G=$.get(y);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function fo(y,I,G,O,k){I.isScene!==!0&&(I=de),dt.resetTextureUnits();let st=I.fog,mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,gt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:we.workingColorSpace,At=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,zt=C.get(O.envMap||mt,At),Kt=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ue=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),jt=!!G.morphAttributes.position,_e=!!G.morphAttributes.normal,$e=!!G.morphAttributes.color,Ge=Oi;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ge=R.toneMapping);let Be=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Sn=Be!==void 0?Be.length:0,Qt=$.get(O),Dn=S.state.lights;if(Rt===!0&&(qt===!0||y!==tt)){let He=y===tt&&O.id===Z;at.setState(O,y,He)}let Ce=!1,Js=!1;O.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Dn.state.version||k.isBatchedMesh&&Qt.batching===!1||!k.isBatchedMesh&&Qt.batching===!0||k.isBatchedMesh&&Qt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Qt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Qt.instancing===!1||!k.isInstancedMesh&&Qt.instancing===!0||k.isSkinnedMesh&&Qt.skinning===!1||!k.isSkinnedMesh&&Qt.skinning===!0||k.isInstancedMesh&&Qt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Qt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Qt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Qt.instancingMorph===!1&&k.morphTexture!==null||Qt.envMap!==zt||O.fog===!0&&Qt.fog!==st||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==at.numPlanes||Qt.numIntersection!==at.numIntersection)||Qt.vertexAlphas!==Kt||Qt.vertexTangents!==ue||Qt.morphTargets!==jt||Qt.morphNormals!==_e||Qt.morphColors!==$e||Qt.morphTargetsCount!==Sn||Qt.numLightProbeGrids!==$n(S.state.lightProbeGridArray)?Ce=!0:(Qt.outputColorSpace!==gt||Qt.toneMapping!==Ge)&&(Js=!0):(Ce=!0,Qt.__version=O.version);let bn=Qt.currentProgram;(Ce===!0||Js===!0)&&(bn=Js===!0?li(O,I,k,gt,Ge):Jn(O,I,k),F&&O.isNodeMaterial&&F.onUpdateProgram(O,bn,Qt));let Kc=!1,As=!1,Ks=!1,Re=bn.getUniforms(),dn=Qt.uniforms;if(L.useProgram(bn.program)&&(Kc=!0,As=!0,Ks=!0),O.id!==Z&&(Z=O.id,As=!0),Kc||tt!==y){L.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Re.setValue(w,"projectionMatrix",y.projectionMatrix),Re.setValue(w,"viewMatrix",y.matrixWorldInverse);let sn=Re.map.cameraPosition;sn!==void 0&&sn.setValue(w,le.setFromMatrixPosition(y.matrixWorld)),q.logarithmicDepthBuffer&&Re.setValue(w,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Re.setValue(w,"isOrthographic",y.isOrthographicCamera===!0),tt!==y&&(tt=y,As=!0,Ks=!0)}if(Qt.needsLights&&(Dn.state.sunShadowMap.length>0&&Re.setValue(w,"sunShadowMap",Dn.state.sunShadowMap,dt),Dn.state.directionalShadowMap.length>0&&Re.setValue(w,"directionalShadowMap",Dn.state.directionalShadowMap,dt),Dn.state.spotShadowMap.length>0&&Re.setValue(w,"spotShadowMap",Dn.state.spotShadowMap,dt),Dn.state.pointShadowMap.length>0&&Re.setValue(w,"pointShadowMap",Dn.state.pointShadowMap,dt)),k.isSkinnedMesh){Re.setOptional(w,k,"bindMatrix"),Re.setOptional(w,k,"bindMatrixInverse");let He=k.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Re.setValue(w,"boneTexture",He.boneTexture,dt))}k.isBatchedMesh&&(Re.setOptional(w,k,"batchingTexture"),Re.setValue(w,"batchingTexture",k._matricesTexture,dt),Re.setOptional(w,k,"batchingIdTexture"),Re.setValue(w,"batchingIdTexture",k._indirectTexture,dt),Re.setOptional(w,k,"batchingColorTexture"),k._colorsTexture!==null&&Re.setValue(w,"batchingColorTexture",k._colorsTexture,dt));let Ti=G.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&D.update(k,G,bn),(As||Qt.receiveShadow!==k.receiveShadow)&&(Qt.receiveShadow=k.receiveShadow,Re.setValue(w,"receiveShadow",k.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(dn.envMapIntensity.value=I.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Pw()),As){if(Re.setValue(w,"toneMappingExposure",R.toneMappingExposure),Qt.needsLights&&Jf(dn,Ks),st&&O.fog===!0&&ht.refreshFogUniforms(dn,st),ht.refreshMaterialUniforms(dn,O,Lt,Jt,S.state.transmissionRenderTarget[y.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let He=M,sn=0;for(let Xi of S.state.lightProbeGridArray)Xi.texture!==null&&(He.textures[sn]=Xi.texture,He.min[sn]=Xi.boundingBox.min,He.max[sn]=Xi.boundingBox.max,He.resolution[sn]=Xi.resolution,He.intensity[sn]=Xi.intensity,sn++);for(let Xi in He)He[Xi].length=sn;dn.probesSH.value=He.textures,dn.probesMin.value=He.min,dn.probesMax.value=He.max,dn.probesResolution.value=He.resolution,dn.probesIntensity.value=He.intensity}no.upload(w,fn(Qt),dn,dt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(no.upload(w,fn(Qt),dn,dt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Re.setValue(w,"center",k.center),Re.setValue(w,"modelViewMatrix",k.modelViewMatrix),Re.setValue(w,"normalMatrix",k.normalMatrix),Re.setValue(w,"modelMatrix",k.matrixWorld),O.uniformsGroups!==void 0){let He=O.uniformsGroups;for(let sn=0,Xi=He.length;sn<Xi;sn++){let Dm=He[sn];Pt.update(Dm,bn),Pt.bind(Dm,bn)}}return bn}function Jf(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Lm(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,I,G){let O=$.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),$.get(y.texture).__webglTexture=I,$.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let G=$.get(y);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,G=0){j=y,z=I,V=G;let O=null,k=!1,st=!1;if(y){let gt=$.get(y);if(gt.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(w.FRAMEBUFFER,gt.__webglFramebuffer),xt.copy(y.viewport),St.copy(y.scissor),It=y.scissorTest,L.viewport(xt),L.scissor(St),L.setScissorTest(It),Z=-1;return}else if(gt.__webglFramebuffer===void 0)dt.setupRenderTarget(y);else if(gt.__hasExternalTextures)dt.rebindTextures(y,$.get(y.texture).__webglTexture,$.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Kt=y.depthTexture;if(gt.__boundDepthTexture!==Kt){if(Kt!==null&&$.has(Kt)&&(y.width!==Kt.image.width||y.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(y)}}let At=y.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(st=!0);let zt=$.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[I])?O=zt[I][G]:O=zt[I],k=!0):y.samples>0&&dt.useMultisampledRTT(y)===!1?O=$.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[G]:O=zt,xt.copy(y.viewport),St.copy(y.scissor),It=y.scissorTest}else xt.copy(Bt).multiplyScalar(Lt).round(),St.copy(ne).multiplyScalar(Lt).round(),It=se;if(G!==0&&(O=B),L.bindFramebuffer(w.FRAMEBUFFER,O)&&L.drawBuffers(y,O),L.viewport(xt),L.scissor(St),L.setScissorTest(It),k){let gt=$.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+I,gt.__webglTexture,G)}else if(st){let gt=I;for(let At=0;At<y.textures.length;At++){let zt=$.get(y.textures[At]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+At,zt.__webglTexture,G,gt)}}else if(y!==null&&G!==0){let gt=$.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,gt.__webglTexture,G)}Z=-1};function po(y){let I=$.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=q.textureFormatReadable(y.format),I.__typeReadable=q.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,G,O,k,st,mt,gt=0){if(!(y&&y.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=$.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(At=At[mt]),Array.isArray(At)&&(At=At[0]),At){let zt=L.getBoundFramebuffer(w.READ_FRAMEBUFFER);L.bindFramebuffer(w.READ_FRAMEBUFFER,At);try{let Kt=y.textures[gt],ue=Kt.format,jt=Kt.type;y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+gt);let _e=po(Kt);if(_e.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-O&&G>=0&&G<=y.height-k&&w.readPixels(I,G,O,k,ct.convert(ue),ct.convert(jt),st)}finally{L.bindFramebuffer(w.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(y,I,G,O,k,st,mt,gt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=$.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(At=At[mt]),Array.isArray(At)&&(At=At[0]),At)if(I>=0&&I<=y.width-O&&G>=0&&G<=y.height-k){let zt=L.getBoundFramebuffer(w.READ_FRAMEBUFFER);L.bindFramebuffer(w.READ_FRAMEBUFFER,At);let Kt=y.textures[gt],ue=Kt.format,jt=Kt.type;y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+gt);let _e=po(Kt);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,$e),w.bufferData(w.PIXEL_PACK_BUFFER,st.byteLength,w.STREAM_READ),w.readPixels(I,G,O,k,ct.convert(ue),ct.convert(jt),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(w.READ_FRAMEBUFFER,zt);let Ge=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await jg(w,Ge,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,$e),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,st),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer($e),w.deleteSync(Ge),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,G=0){let O=Math.pow(2,-G),k=Math.floor(y.image.width*O),st=Math.floor(y.image.height*O),mt=I!==null?I.x:0,gt=I!==null?I.y:0;dt.setTexture2D(y,0),L.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,G,0,0,mt,gt,k,st),L.unbindTexture()},this.copyTextureToTexture=function(y,I,G=null,O=null,k=0,st=0){let mt,gt,At,zt,Kt,ue,jt,_e,$e,Ge=y.isCompressedTexture?y.mipmaps[st]:y.image;if(G!==null)mt=G.max.x-G.min.x,gt=G.max.y-G.min.y,At=G.isBox3?G.max.z-G.min.z:1,zt=G.min.x,Kt=G.min.y,ue=G.isBox3?G.min.z:0;else{let Re=Math.pow(2,-k);mt=Math.floor(y.width*Re),gt=Math.floor(y.height*Re),y.isDataArrayTexture?At=Ge.depth:y.isData3DTexture?At=Math.floor(Ge.depth*Re):At=1,zt=0,Kt=0,ue=0}O!==null?(jt=O.x,_e=O.y,$e=O.z):(jt=0,_e=0,$e=0);let Be=ct.convert(I.format),Sn=ct.convert(I.type),Qt;I.isData3DTexture?(dt.setTexture3D(I,0),Qt=w.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(dt.setTexture2DArray(I,0),Qt=w.TEXTURE_2D_ARRAY):(dt.setTexture2D(I,0),Qt=w.TEXTURE_2D),L.activeTexture(w.TEXTURE0),L.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(w.UNPACK_ALIGNMENT,I.unpackAlignment);let Dn=L.getParameter(w.UNPACK_ROW_LENGTH),Ce=L.getParameter(w.UNPACK_IMAGE_HEIGHT),Js=L.getParameter(w.UNPACK_SKIP_PIXELS),bn=L.getParameter(w.UNPACK_SKIP_ROWS),Kc=L.getParameter(w.UNPACK_SKIP_IMAGES);L.pixelStorei(w.UNPACK_ROW_LENGTH,Ge.width),L.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ge.height),L.pixelStorei(w.UNPACK_SKIP_PIXELS,zt),L.pixelStorei(w.UNPACK_SKIP_ROWS,Kt),L.pixelStorei(w.UNPACK_SKIP_IMAGES,ue);let As=y.isDataArrayTexture||y.isData3DTexture,Ks=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let Re=$.get(y),dn=$.get(I),Ti=$.get(Re.__renderTarget),He=$.get(dn.__renderTarget);L.bindFramebuffer(w.READ_FRAMEBUFFER,Ti.__webglFramebuffer),L.bindFramebuffer(w.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let sn=0;sn<At;sn++)As&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(y).__webglTexture,k,ue+sn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(I).__webglTexture,st,$e+sn)),w.blitFramebuffer(zt,Kt,zt+mt,Kt+gt,jt,_e,jt+mt,_e+gt,w.DEPTH_BUFFER_BIT,w.NEAREST);L.bindFramebuffer(w.READ_FRAMEBUFFER,null),L.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||$.has(y)){let Re=$.get(y),dn=$.get(I);L.bindFramebuffer(w.READ_FRAMEBUFFER,Y),L.bindFramebuffer(w.DRAW_FRAMEBUFFER,H);for(let Ti=0;Ti<At;Ti++)As?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Re.__webglTexture,k,ue+Ti):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Re.__webglTexture,k),Ks?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,dn.__webglTexture,st,$e+Ti):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,dn.__webglTexture,st),k!==0?w.blitFramebuffer(zt,Kt,zt+mt,Kt+gt,jt,_e,jt+mt,_e+gt,w.COLOR_BUFFER_BIT,w.NEAREST):Ks?w.copyTexSubImage3D(Qt,st,jt,_e,$e+Ti,zt,Kt,mt,gt):w.copyTexSubImage2D(Qt,st,jt,_e,zt,Kt,mt,gt);L.bindFramebuffer(w.READ_FRAMEBUFFER,null),L.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Ks?y.isDataTexture||y.isData3DTexture?w.texSubImage3D(Qt,st,jt,_e,$e,mt,gt,At,Be,Sn,Ge.data):I.isCompressedArrayTexture?w.compressedTexSubImage3D(Qt,st,jt,_e,$e,Ge.width,Ge.height,At,Be,Ge.data):w.texSubImage3D(Qt,st,jt,_e,$e,mt,gt,At,Be,Sn,Ge):y.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,st,jt,_e,mt,gt,Be,Sn,Ge.data):y.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,st,jt,_e,Ge.width,Ge.height,Be,Ge.data):w.texSubImage2D(w.TEXTURE_2D,st,jt,_e,mt,gt,Be,Sn,Ge);L.pixelStorei(w.UNPACK_ROW_LENGTH,Dn),L.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ce),L.pixelStorei(w.UNPACK_SKIP_PIXELS,Js),L.pixelStorei(w.UNPACK_SKIP_ROWS,bn),L.pixelStorei(w.UNPACK_SKIP_IMAGES,Kc),st===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&w.generateMipmap(Qt),L.unbindTexture()},this.initRenderTarget=function(y){$.get(y).__webglFramebuffer===void 0&&dt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?dt.setTextureCube(y,0):y.isData3DTexture?dt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?dt.setTexture2DArray(y,0):dt.setTexture2D(y,0),L.unbindTexture()},this.resetState=function(){z=0,V=0,j=null,L.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Ht=(s,t,e=1)=>[s[0]+t[0]*e,s[1]+t[1]*e,s[2]+t[2]*e],ae=(s,t)=>Ht(s,t,-1),si=s=>Math.hypot(...s),If=(s,t)=>si(ae(s,t)),ke=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Xe=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],hn=(s,t,e)=>s.map((n,i)=>n+(t[i]-n)*e),Oe=(s,t,e)=>s+(t-s)*e,ie=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),nm=s=>(s=ie(s),s*s*(3-2*s)),he=s=>{let t=si(s)||1;return s.map(e=>e/t)},ye=(s,t)=>he(Ht(s,t,-ke(s,t)));var bs=(s,t,e)=>[...s.length===4?s.flat():[s,s,s,s].flat(),t,...e],CT={relax:bs([[.25,.4,.25],[.3,.5,.3],[.36,.58,.35],[.42,.66,.4]],.04,[.5,0,.45,.3,.25]),open:bs([.1,.3,.15],.12,[.95,0,.3,.15,.1]),flat:bs([.02,.06,.02],.16,[1.05,0,.06,.05,.02]),jug:bs([.62,.8,.55],.03,[.35,0,.75,.5,.45]),pinch:bs([[.48,.2,.12],[.6,.32,.12],[.72,.44,.12],[.84,.56,.12]],0,[.44,.43,.82,.69,.02]),sloper:bs([[.2,.2,.16],[.22,.2,.16],[.22,.2,.16],[.2,.2,.16]],.17,[1,0,.28,.1,.1]),crimp:bs([[.42,1.62,-.3],[.36,1.68,-.32],[.38,1.66,-.32],[.52,1.5,-.25]],.015,[-.5,.5,1,.5,.35]),mono:bs([[1.35,1.65,.9],[.5,1.05,.25],[1.4,1.65,.9],[1.45,1.6,.9]],.01,[-.2,.3,1.15,.75,.6]),fist:bs([1.45,1.65,1],.01,[-.1,.2,1.2,.8,.7])};var ge=Math.PI/180,kn=(s,t,e)=>(e=ie((e-s)/(t-s)),e*e*(3-2*e)),Ae=(s,t)=>{let[e,n,i]=s;return[e[0]*t[0]+n[0]*t[1]+i[0]*t[2],e[1]*t[0]+n[1]*t[1]+i[1]*t[2],e[2]*t[0]+n[2]*t[1]+i[2]*t[2]]},In=(s,t)=>[ke(s[0],t),ke(s[1],t),ke(s[2],t)],We=(s,t,e)=>{let n=Math.cos(e),i=Math.sin(e),r=ke(t,s)*(1-n),a=Xe(t,s);return[s[0]*n+a[0]*i+t[0]*r,s[1]*n+a[1]*i+t[1]*r,s[2]*n+a[2]*i+t[2]*r]},ws=(s,t,e)=>{let n=ke(s,t),i=Xe(s,t);if(n<-.9999)return e;let r=Xe(i,e),a=ke(i,e)/(1+n);return[e[0]*n+r[0]+i[0]*a,e[1]*n+r[1]+i[1]*a,e[2]*n+r[2]+i[2]*a]},Ys=(s,t,e)=>Math.atan2(ke(Xe(s,t),e),ke(s,t)),nn=(s,t)=>(t=ye(t,s),[Xe(s,t),s,t]),Lw=(s,t)=>t.map(e=>Ae(s,e)),Wx=(s,t)=>{let e=Math.cos(t),n=Math.sin(t),[i,r,a]=s;return[i,Ht(r.map(o=>o*e),a,n),Ht(a.map(o=>o*e),r,-n)]},Xx=(s,t)=>{let e=Math.cos(t),n=Math.sin(t),[i,r,a]=s;return[Ht(i.map(o=>o*e),a,-n),r,Ht(a.map(o=>o*e),i,n)]},qx=(s,t)=>{let e=Math.cos(t),n=Math.sin(t),[i,r,a]=s;return[Ht(i.map(o=>o*e),r,n),Ht(r.map(o=>o*e),i,-n),a]},Cn={hipFlex:[-18,134],hipOut:[-28,45],hipOutBent:68,hipTurn:[-42,50],knee:[0,142],shinTurn:35,ankle:[-62,35],ankleRoll:[-20,30],spineBend:[-25,50],spineSide:[-30,30],spineTwist:[-40,40],shoulderUp:[-8,34],shoulderFwd:[-22,25],armBack:60,armAcross:45,armTurn:[-80,90],elbow:[0,150],forearm:[-85,85],wristBend:[-75,70],wristSide:[-35,25],neckTurn:[-70,70],neckNod:[-50,60]},un=4*ge,ki=s=>Cn[s].map((t,e)=>t*ge+(e?-un:un));function Uf(s){let t=(r,a)=>hn(s[r],s[a],.5),e=t("upperleg01.L","upperleg01.R"),n=["spine05","spine04","spine03","spine02","spine01"],i=(r,a)=>si(ae(s[r],s[a]));return{J:s,H0:e,SP:n,step:n.map((r,a)=>ae(s[r],a?s[n[a-1]]:e)),top:s.spine01,C0:ae(t("upperarm01.L","upperarm01.R"),s.spine01),side:[".L",".R"].map(r=>{let a=l=>s[l+r],o=s["finger2-1"+r];return{s:r,hip:ae(a("upperleg01"),e),thigh:i("upperleg01"+r,"lowerleg01"+r),shin:i("lowerleg01"+r,"foot"+r),ankle:a("foot"),cl:ae(a("clavicle"),s.spine01),bar:ae(a("upperarm01"),a("clavicle")),upper:i("upperarm01"+r,"lowerarm01"+r),fore:i("lowerarm01"+r,"wrist"+r)}})}}var Yx=[.12,.38,.62,.85,1],Dw=[.04,.16,.36,.72,1],im=[.05,0,-.365],sm=[0,.03,.04],rm=[.015,.1,-.285],be=15,Ff=(s,t,e,n,i,r,a)=>{let o=ae(t,s),l=si(o)||1e-6,c=o.map(x=>x/l),h=Math.sqrt(e*e+n*n+2*e*n*Math.cos(r)),u=Math.sqrt(e*e+n*n+2*e*n*Math.cos(a)),f=ie(l,u,h),d=(e*e-n*n+f*f)/(2*f),p=Math.sqrt(Math.max(0,e*e-d*d));return{mid:Ht(Ht(s,c,d),i,p),end:Ht(s,c,f),u:c,over:l-h,under:u-l,bend:Math.acos(ie((f*f-e*e-n*n)/(2*e*n),-1,1))}},Zx=Cn.wristBend.map(s=>s*ge*.93),$x=Cn.wristSide.map(s=>s*ge*.9),Jx=Cn.forearm.map(s=>s*ge*.95);function Nw(s,t,e,n){let i=In(s,t),r=ye(e,t),a=Xe(r,t).map(p=>p*n),o=ye(s[2],t),l=Math.atan2(-i[2],i[1]),c=Math.asin(ie(i[0]*n,-1,1)),h=Math.atan2(ke(o,a),ke(o,r)),u=ie(l,Zx[0],Zx[1]),f=ie(c,$x[0],$x[1]),d=ie(h,Jx[0],Jx[1]);return u===l&&f===c&&d===h?s:ev(t,r,n,u,f,d)}function ev(s,t,e,n,i,r){let a=ye(t,s),o=Xe(a,s).map(f=>f*e),l=Math.cos(i),c=[e*Math.sin(i),l*Math.cos(n),-l*Math.sin(n)],h=nn(c,[0,0,1]),u=nn(s,Ht(a.map(f=>f*Math.cos(r)),o,Math.sin(r)));return[0,1,2].map(f=>[0,1,2].map(d=>u[0][d]*h[0][f]+u[1][d]*h[1][f]+u[2][d]*h[2][f]))}var nv=(s,t)=>t*Math.tanh(s/t);function iv(s,t){let e=[t[0],t[1],t[2]],n=qx(Wx(Xx([[1,0,0],[0,1,0],[0,0,1]],t[3]),-t[4]),t[5]),i=[],r=e,a=n;for(let o=0;o<5;o++)r=Ht(r,Ae(a,s.step[o])),a=Wx(qx(Xx(n,t[8]*Dw[o]),t[7]*Yx[o]),-t[6]*Yx[o]),i.push({p:r,R:a});return{H:e,P:n,sp:i,R:a,p:r,C:Ht(r,Ae(a,s.C0))}}function am(s,t,e,n,i){let r=s.side[n],a=n?1:-1,o=Ht(t.p,Ae(t.R,r.cl)),l=In(t.R,ae(i.p,o)),c=si(l),h=l.map(P=>P/c),u=(kn(-.35,.95,h[1])*(24+8*(i.hang??.5))-4)*ge,f=ie((-h[2]-.25)*16+kn(.95,1.2,c)*10-4,-18,21)*ge,d=We(We(r.bar,[0,0,1],a*u),[0,1,0],a*f),p=Ht(o,Ae(t.R,d)),x=he([a*.3,.6,-.74]),m=ye([a*.6,-.7,.3],x),g=i.a||he(ae(i.p,p)),v,b=i.R,M,E,S=i.l||null;for(let P=0;P<4;P++){let R=i.R[1],N=Math.acos(ie(ke(R,g),-1,1)),F=N>1e-4?nv(N*(i.give??0),.95)/N:0,B=he(Ht(R.map(H=>H*Math.sin((1-F)*N)),g,Math.sin(F*N)));b=N>1e-4?[ws(R,B,i.R[0]),B,ws(R,B,i.R[2])]:i.R,S&&(b=Nw(b,g,S,a));let Y=ae(i.p,Ae(b,i.part));E=In(t.R,he(ae(Y,p))),M=Ae(t.R,We(ye(ws(x,E,m),E),E,a*e[13+n])),v=Ff(p,Y,r.upper,r.fore,M,4*ge,146*ge),g=he(ae(v.end,v.mid)),S=he(Xe(M,v.u)).map(H=>H*a)}let _=Ht(v.end,Ae(b,i.part)),A=he(ae(v.mid,p));return{sh:p,cl:o,lift:u,fwd:f,el:v.mid,wr:v.end,R:b,held:_,bend:v.bend,gap:Math.max(0,v.over),under:Math.max(0,v.under),t1:A,t2:g,e:M,lat:S}}function Bc(s,t,e,n,i){let r=s.side[n],a=n?1:-1,o=Ht(t.H,Ae(t.P,r.hip)),l=e[9+n*2],c=e[10+n*2],h=Math.cos(c),u=[a*Math.sin(l)*h,Math.sin(c),-Math.cos(l)*h],f=he([-u[2],0,u[0]]),d=Xe(u.map(_=>-_),f),p=i.hook?[a*(i.hook==="heel"?sm:rm)[0],(i.hook==="heel"?sm:rm)[1]-r.ankle[1],(i.hook==="heel"?sm:rm)[2]-r.ankle[2]]:ae([r.ankle[0]-a*im[0]*(i.edge??1)+a*.03,im[1],im[2]],r.ankle),x=_=>{let A=Math.cos(_),P=Math.sin(_),R=Ht(f.map(F=>F*A),d,P),N=Ht(d.map(F=>F*A),f,-P);return[R,N,u.map(F=>-F)]},m=x(0),g=ae(i.p,Ae(m,p)),v=he(ae(g,o)),b=Math.atan(-ke(f,v)/Math.min(-.15,ke(d,v))),M=nv(b,i.tilt||.5);m=x(M),g=ae(i.p,Ae(m,p)),v=he(ae(g,o));let E=he(Xe(ye(m[0],v),v)),S=Ff(o,g,r.thigh,r.shin,E,4*ge,138*ge);return{hj:o,kn:S.mid,an:S.end,F:m,held:Ht(S.end,Ae(m,p)),bend:S.bend,gap:Math.max(0,S.over),under:Math.max(0,S.under),e:E,u:S.u,t1:he(ae(S.mid,o)),t2:he(ae(S.end,S.mid)),f:u,toe:p}}var Uw=s=>{let[t,e,n]=s,i=[t[0],e[0],n[0],t[1],e[1],n[1],t[2],e[2],n[2]],r=i[0]+i[4]+i[8];if(r>0){let o=Math.sqrt(r+1)*2;return[(i[7]-i[5])/o,(i[2]-i[6])/o,(i[3]-i[1])/o,o/4]}if(i[0]>i[4]&&i[0]>i[8]){let o=Math.sqrt(1+i[0]-i[4]-i[8])*2;return[o/4,(i[1]+i[3])/o,(i[2]+i[6])/o,(i[7]-i[5])/o]}if(i[4]>i[8]){let o=Math.sqrt(1+i[4]-i[0]-i[8])*2;return[(i[1]+i[3])/o,o/4,(i[5]+i[7])/o,(i[2]-i[6])/o]}let a=Math.sqrt(1+i[8]-i[0]-i[4])*2;return[(i[2]+i[6])/a,(i[5]+i[7])/a,a/4,(i[3]-i[1])/a]},Fw=([s,t,e,n])=>[[1-2*(t*t+e*e),2*(s*t+e*n),2*(s*e-t*n)],[2*(s*t-e*n),1-2*(s*s+e*e),2*(t*e+s*n)],[2*(s*e+t*n),2*(t*e-s*n),1-2*(s*s+t*t)]],Ow=(s,t,e)=>{let n=s.reduce((o,l,c)=>o+l*t[c],0),i=n<0?-1:1;if(n*=i,n>.9995){let o=s.map((c,h)=>c+(t[h]*i-c)*e),l=Math.hypot(...o);return o.map(c=>c/l)}let r=Math.acos(n),a=Math.sin(r);return s.map((o,l)=>(o*Math.sin((1-e)*r)+t[l]*i*Math.sin(e*r))/a)},Bw=(s,t)=>t.map(e=>In(s,e)),Pr=(s,[t,e])=>ie(s,t,e),sv=(s,t,e)=>Ht(s.map(n=>n*Math.cos(e)),t,-Math.sin(e)),Kx=(s,t,e)=>Ht(t.map(n=>n*Math.cos(e)),s,Math.sin(e)),rv=(s,t)=>ie(t,Cn.hipOut[0]*ge+un,Nf(s)-un),lo=(s,t,e,n)=>{let[i,r,a]=cv(s.P,t,e),o=Pr(i,qe.f),l=Uw(Bw(nn(t.t2,t.e),t.F));return n?{f:i,o:r,r:a,b:t.bend,c:l}:{f:o,o:rv(o,r),r:Pr(a,qe.r),b:t.bend,c:l}},Gc=(s,t,e,n)=>{let[i,r,a,o]=hm(s.R,t,e),[l,c,h]=hv(t,e);return n?{d:In(s.R,t.t1),r:o,b:t.bend,w:l,s:c,p:h,lift:t.lift,fwd:t.fwd}:{d:In(s.R,t.t1),r:Pr(o,qe.t),b:t.bend,w:Pr(l,qe.w),s:Pr(c,qe.s),p:Pr(h,qe.p),lift:t.lift,fwd:t.fwd}},Pf=(s,t,e)=>{let n=Math.acos(ie(ke(s,t),-1,1));return n<.02?he(hn(s,t,e)):he(Ht(s.map(i=>i*Math.sin((1-e)*n)),t,Math.sin(e*n)))},av=(s,t,e)=>s[2]<t?[s[0],s[1],Oe(t,s[2],e)]:s,ov=s=>Math.max(kn(.5,1,s),1-kn(0,.45,s)),zc=s=>(Cn.shinTurn*kn(0,60*ge,s)+4)*ge,om=(s,t,e,n)=>{let i=ye(s,e),r=ye(n[2].map(a=>-a),e);return Math.abs(ke(n[2],e))>.97?0:Ys(i,r,e)};function lm(s,t,e,n,i,r,a,o,l){let c=s.side[e],h=e?1:-1,u=Ht(t.H,Ae(t.P,c.hip)),f=Oe(n.f,i.f,r)+a*.35,d=Oe(n.o,i.o,r),p=Oe(d,rv(f,d),kn(0,.3,r)),x=Oe(n.r,i.r,r),m=Math.cos(f),g=Math.sin(f),v=Math.sin(p),b=Math.cos(p),M=Math.sin(x),E=Math.cos(x),S=ie(Oe(n.b,i.b,r)+a,5*ge,136*ge),_=Ae(t.P,[h*v,-b*m,-b*g]),A=Ae(t.P,[h*b*M,v*m*M+g*E,v*g*M-m*E]),P=Ht(u,_,c.thigh),R=sv(_,A,S),N=Ht(P,R,c.shin),F=Fw(Ow(n.c,i.c,r)),B=av(N,l(N[0],N[1])+.12,ov(r));if(B!==N){let H=Ff(u,B,c.thigh,c.shin,ye(A,he(ae(B,u))),4*ge,138*ge);P=H.mid,N=H.end,S=H.bend,_=he(ae(P,u)),R=he(ae(N,P)),A=ye(A,_)}let Y=Lw(nn(R,Kx(_,A,S)),F);{let[H]=Df({t2:R,F:Y,f:Y[2].map(V=>-V)},h),z=Pr(H,qe.a);if(z!==H){let V=Y.map(Z=>We(Z,Y[0],z-H)),[j]=Df({t2:R,F:V,f:V[2].map(Z=>-Z)},h);Y=Math.abs(j-z)<.02?V:Y.map(Z=>We(Z,Y[0],H-z))}}{let H=om(Kx(_,A,S),_,R,Y),z=ie(H,-zc(S),zc(S));z!==H&&r>0&&(Y=Y.map(V=>We(V,R,(z-H)*kn(0,.3,r))))}return{hj:u,kn:P,an:N,F:Y,held:Ht(N,Ae(Y,o||[0,-.1,-.2])),bend:S,gap:0,under:0,e:ye(A,he(ae(N,u))),t1:_,t2:R,f:Y[2].map(H=>-H),toe:o}}var lv=(s,t)=>{for(let e=0;e<2;e++){let n=um(Math.acos(ie(-s[1],-1,1)))-.07,i=-Math.sin(Cn.armAcross*ge-un);if(s[2]>n){let r=Math.sqrt((1-n*n)/Math.max(1e-6,s[0]*s[0]+s[1]*s[1]));s=[s[0]*r,s[1]*r,n]}if(s[0]*t<i){let r=Math.sqrt((1-i*i)/Math.max(1e-6,s[1]*s[1]+s[2]*s[2]));s=[i*t,s[1]*r,s[2]*r]}}return s},zw=(s,t,e,n)=>{let i=kn(.25,-.8,ke(s,t));if(!i)return Pf(s,t,e);let r=he(Ht(Ht(s,t),[n*.8,-.1,-.55],1.6*i));return Pf(Pf(s,r,e),Pf(r,t,e),e)},jx=(s,t)=>{let e=he([t*.3,.6,-.74]);return ye(ws(e,s,ye([t*.6,-.7,.3],e)),s)};function cm(s,t,e,n,i,r,a,o,l,c){let h=s.side[e],u=e?1:-1,f=Ht(t.p,Ae(t.R,h.cl)),d=(j,Z)=>Oe(j,Z,r),p=Ht(f,Ae(t.R,We(We(h.bar,[0,0,1],u*d(n.lift,i.lift)),[0,1,0],u*d(n.fwd,i.fwd)))),x=zw(n.d,i.d,r,u),m=he(hn(x,lv(x,u),kn(0,.3,r))),g=ie(d(n.b,i.b)+a,5*ge,144*ge),v=We(ye(ws([u*.5,0,-.866],m,[-u*.853,.174,-.492]),m),m,u*d(n.r,i.r)).map(j=>-j),b=Ht(m.map(j=>j*h.upper),sv(m,v,g),h.fore),M=he(b),E=Ys(jx(M,u),ye(v,M),M),S=Ht(p,Ae(t.R,b)),_=av(S,l(S[0],S[1])+.1,ov(r)),A=In(t.R,he(ae(_,p))),P=jx(A,u),R=j=>{let Z=Ff(p,_,h.upper,h.fore,Ae(t.R,We(P,A,E+j)),4*ge,146*ge),tt=he(ae(Z.mid,p));return{Q:Z,t1:tt,e:ye(Ae(t.R,We(P,A,E+j)),tt)}},N=j=>{let Z=R(j),[tt,xt,St,It]=hm(t.R,Z,u);return(Si(It,qe.t)**2+Math.max(0,Math.sin(xt)-um(tt)+.02)**2+Math.max(0,St-Cn.armAcross*ge+un)**2)*60+j*j*.5+(j-c.a)**2*3};if(r>=1)c.a=0;else{let j=c.a;for(let Z=0;Z<3;Z++){let xt=N(j-.02),St=N(j),It=N(j+.02),rt=(It-xt)/(2*.02),vt=Math.max(2,(xt-2*St+It)/(.02*.02));j-=ie(rt/vt,-.1,.1)}c.a=j*(1-kn(.85,1,r))}let{Q:F,t1:B,e:Y}=R(c.a),H=he(ae(F.end,F.mid)),z=he(Xe(Y,B)).map(j=>j*u),V=ev(H,z,u,d(n.w,i.w),d(n.s,i.s),d(n.p,i.p));return{sh:p,cl:f,lift:d(n.lift,i.lift),fwd:d(n.fwd,i.fwd),el:F.mid,wr:F.end,R:V,held:Ht(F.end,Ae(V,o||[0,.1,0])),bend:F.bend,gap:0,under:0,t1:B,t2:H,e:ye(Y,he(ae(F.end,p))),lat:z}}function cv(s,t,e){let n=In(s,t.t1),i=Math.asin(ie(e*n[0],-1,1)),r=Math.atan2(-n[2],-n[1]),a=Math.cos(r),o=Math.sin(r),l=In(s,ye(t.e,t.t1));return[r,i,Math.atan2(l[0]*e*Math.cos(i)+Math.sin(i)*(l[1]*a+l[2]*o),l[1]*o-l[2]*a)]}function Df(s,t){let e=s.t2.map(i=>-i),n=ke(e,s.F[0])*t;return[Math.asin(ie(ke(s.f,e)/Math.sqrt(Math.max(1e-6,1-n*n)),-1,1)),-Math.asin(ie(n,-1,1))]}function hm(s,t,e){let n=In(s,t.t1),i=[e*.5,0,-.866],r=Math.acos(ie(-n[1],-1,1)),a=[-e*.853,.174,-.492],o=ye(ws(i,n,a),n),l=In(s,ye(t.e,t.t1)).map(c=>-c);return[r,Math.asin(ie(n[2],-1,1)),Math.asin(ie(-e*n[0],-1,1)),Ys(o,l,n)*e]}function hv(s,t){let e=In(s.R,s.t2),n=ye(s.R[2],s.t2),i=Xe(s.lat,s.t2).map(a=>a*t),r=ye(s.lat,s.t2);return[Math.atan2(-e[2],e[1]),Math.asin(ie(e[0]*t,-1,1)),Math.atan2(ke(n,i),ke(n,r))]}var Nf=s=>(Cn.hipOut[1]+(Cn.hipOutBent-Cn.hipOut[1])*kn(10*ge,75*ge,s))*ge,um=s=>Math.sin(Oe(Cn.armBack,18,kn(40*ge,120*ge,s))*ge),Vc=(s,t)=>{let e=In(s,he(t));return[ie(Math.atan2(e[0],Math.max(.3,-e[2])),-66*ge,66*ge),ie(Math.asin(ie(e[1],-1,1)),-46*ge,56*ge)]};var is={hips:.142,belly:.139,chest:.216,head:.081,thigh:.1,shin:.0465,foot:.0145,upper:.028,fore:.016,hand:.006};function fm(s,t){let e=[0,0,0],n=(r,a)=>{e[0]+=r[0]*a,e[1]+=r[1]*a,e[2]+=r[2]*a},i=t.T;n(Ht(i.H,i.P[1],.06),is.hips),n(i.sp[2].p,is.belly),n(Ht(i.p,i.R[1],-.06),is.chest),n(Ht(i.p,i.R[1],.5),is.head);for(let r of t.leg)n(hn(r.hj,r.kn,.433),is.thigh),n(hn(r.kn,r.an,.433),is.shin),n(hn(r.an,r.held,.5),is.foot);for(let r of t.arm)n(hn(r.sh,r.el,.436),is.upper),n(hn(r.el,r.wr,.43),is.fore),n(r.held,is.hand);return e}function kw(s,t){let e=Array.from({length:6},()=>new Float64Array(7));e[1][6]=1;let n=t.map(({p:r,w:a})=>{let o=ae(r,s),l=[[1,0,0],[0,1,0],[0,0,1],[0,-o[2],o[1]],[o[2],0,-o[0]],[-o[1],o[0],0]];for(let c=0;c<6;c++)for(let h=0;h<6;h++)e[c][h]+=(l[c][0]*l[h][0]+l[c][1]*l[h][1]+l[c][2]*l[h][2])*a;return l});for(let r=0;r<6;r++)e[r][r]+=1e-5;for(let r=0;r<6;r++){let a=e[r][r];for(let o=r;o<7;o++)e[r][o]/=a;for(let o=0;o<6;o++)if(o!==r){let l=e[o][r];if(l)for(let c=r;c<7;c++)e[o][c]-=l*e[r][c]}}return t.map(({w:r},a)=>[0,1,2].map(o=>{let l=0;for(let c=0;c<6;c++)l+=n[a][c][o]*e[c][6];return l*r}))}var Gw=Array.from({length:be},(s,t)=>t<6?[1,1,1,1]:t<9?[0,0,1,1]:t<11?[1,0,0,0]:t<13?[0,1,0,0]:t<14?[0,0,1,0]:[0,0,0,1]);function Qx(s,t,e){let n=iv(s,t),i=a=>e.foot[a].skip||Bc(s,n,t,a,e.foot[a]),r=a=>e.hand[a].skip||am(s,n,t,a,e.hand[a]);return{T:n,leg:[i(0),i(1)],arm:[r(0),r(1)]}}var qe={f:ki("hipFlex"),r:ki("hipTurn"),a:ki("ankle"),v:ki("ankleRoll"),t:ki("armTurn"),w:ki("wristBend"),s:ki("wristSide"),p:ki("forearm")},Vw=[ki("spineBend"),ki("spineSide"),ki("spineTwist")],Si=(s,[t,e])=>s<t?s-t:s>e?s-e:0,ao=14,kc=12;function uv(s,t,e,n,i,r,a,o){{let g=om(s.e,s.t1,s.t2,s.F),v=zc(s.bend);a[o+13]=Math.max(0,Math.abs(g)-v)*12}let l=e?1:-1,c=t.w??1,[h,u,f]=cv(i,s,l),[d,p]=Df(s,l),x=g=>n(g[0],g[1]);a[o]=s.gap*60*c,a[o+1]=s.under*40,a[o+2]=Si(h,qe.f)*14,a[o+3]=(u>Nf(h)-un?u-Nf(h)+un:u<Cn.hipOut[0]*ge+un?u-Cn.hipOut[0]*ge-un:0)*14,a[o+4]=Si(f,qe.r)*14,a[o+5]=Si(d,qe.a)*14,a[o+6]=Si(p,qe.v)*14;let m=(g,v,b,M)=>{let E=g[0]+(v[0]-g[0])*b,S=g[1]+(v[1]-g[1])*b;return Math.max(0,n(E,S)+M-g[2]-(v[2]-g[2])*b)};a[o+7]=(Math.max(0,x(s.kn)+.115-s.kn[2])+m(s.hj,s.kn,.6,.115)+m(s.kn,s.an,.5,.075))*26,a[o+8]=Math.max(0,x(s.an)+.07-s.an[2])*20,a[o+9]=t.hook==="heel"?Math.max(0,n(s.an[0],s.an[1])+.05-(s.an[2]-.06*s.F[1][2]-.33*s.F[2][2]))*20:Math.max(0,.13-s.kn[1])*20,a[o+10]=r&&r.knee?(s.bend-r.knee[e])*r.kneeW:0,a[o+11]=u*.1+Math.max(0,u-.55)*(r?1.1:.2),a[o+12]=r?Math.max(0,Math.abs(f)-.45)*.9+Math.max(0,d-.3)*.9:0}function fv(s,t,e,n,i,r,a,o){let l=e?1:-1,c=t.w??1,[h,u,f,d]=hm(i.R,s,l),[p,x,m]=hv(s,l);a[o]=s.gap*60*c,a[o+1]=s.under*40,a[o+2]=Math.max(0,Math.sin(u)-um(h)+.06)*14,a[o+3]=Math.max(0,f-(Cn.armAcross*ge-un))*14,a[o+4]=Si(d,qe.t)*10,a[o+5]=Si(p,qe.w)*10,a[o+6]=Si(x,qe.s)*10,a[o+7]=Si(m,qe.p)*10,a[o+8]=Math.max(0,n(s.el[0],s.el[1])+.1-s.el[2])*26,a[o+9]=r&&r.elbow?(s.bend-r.elbow[e])*r.elbowW[e]:0,a[o+10]=x*.3,a[o+11]=(s.fwd>.3?s.fwd-.3:0)*3}var dv=40,oo=be+2*ao+2*kc+dv;function pv(s,t,e,n,i,r,a,o){let l=t.T,c=r.style,h=p=>i(p[0],p[1]),u=o;for(let p=0;p<3;p++)a[u++]=Si(e[6+p],Vw[p])*14;a[u++]=Math.max(0,h(l.H)+.245-l.H[2])*26,a[u++]=Math.max(0,h(l.sp[2].p)+.235-l.sp[2].p[2])*26;let f=Ht(Ht(l.p,l.R[1],-.08),l.R[2],-.17),d=Ht(Ht(l.p,l.R[1],.58),l.R[2],-.13);a[u++]=Math.max(0,h(f)+.07-f[2])*26;for(let p of[-1,1]){let x=Ht(Ht(l.p,l.R[0],p*.21),l.R[1],-.1);a[u++]=Math.max(0,h(x)+.13-x[2])*26}if(a[u++]=Math.max(0,h(d)+.06-d[2])*26,a[u++]=Math.max(0,.5-l.H[1])*20,a[u++]=Si(e[4],[-.35,.75])*6,a[u++]=Si(e[5],[-.45,.45])*6,c){let p=fm(s,t);if(t.mid=p,c.mid&&(a[u++]=(p[0]-c.mid[0])*c.midW[0],a[u++]=(p[1]-c.mid[1])*c.midW[1]),c.span&&(a[u++]=Math.max(0,c.span[0]-p[0],p[0]-c.span[1])*30),c.off&&(a[u++]=(l.H[2]-c.wall(l.H[0],l.H[1])-c.off)*c.offW),c.load){let x=[];[...t.leg,...t.arm].forEach((v,b)=>{let M=b<2?n.foot[b]:n.hand[b-2];M.w>.5&&M.load!==0&&x.push({p:v.held,w:M.load??(b<2?1:.45),h:M,foot:b<2})});let m=kw(p,x),g=[0,1,0];m.forEach(v=>{g=ae(g,v)}),a[u++]=si(g)*4*c.load,x.forEach((v,b)=>{let M=m[b],E=v.foot;a[u++]=(E?.25:1.1)*si(M)*c.load,a[u++]=Math.max(0,.02-M[1])*5*c.load,a[u++]=Math.max(0,E?M[2]*-1:M[2]-0)*1.5*c.load*(E?1:0)+(E?0:Math.max(0,-M[2]-(v.h.out??.3))*5*c.load)})}c.shoulders&&(a[u++]=(e[5]+e[7])*c.shoulders)}for(;u<o+dv;)a[u++]=0}var Hw=(s,t)=>s<t[0]-un?t[0]-un:s>t[1]+un?t[1]+un:s;function Of(s,t,e,n,i,r,a){let o=n?1:-1,l=0,c=(d,p)=>{let x=Hw(d,p);return Math.abs(x-d)>.002&&(l=1),x};if(i){let d=lo(t,e,o,1),[p,x]=Df(e,o),m=om(e.e,e.t1,e.t2,e.F);return d.f=c(d.f,qe.f),d.o=c(d.o,[Cn.hipOut[0]*ge+un,Nf(d.f)-un]),d.r=c(d.r,qe.r),c(p,qe.a),c(x,qe.v),c(m,[-zc(e.bend),zc(e.bend)]),l?lm(s,t,n,d,d,1,0,e.toe,a):e}let h=Gc(t,e,o,1),u=lv(h.d,o),f=si(ae(u,h.d));return h.r=c(h.r,qe.t),h.w=c(h.w,qe.w),h.s=c(h.s,qe.s),h.p=c(h.p,qe.p),f>un&&(l=1,h.d=he(hn(u,h.d,un/f))),l?cm(s,t,n,h,h,1,0,r.part,a,{a:0}):e}var Lf=new Float64Array(16);function Bf(s,t,e,n,i){let r=0;n?uv(s.leg[e],t,e,i,s.T.P,null,Lf,0):fv(s.arm[e],t,e,i,s.T,null,Lf,0);for(let a=0;a<10;a++)r+=Lf[a]*Lf[a];return r}var Ww=()=>({r:new Float64Array(oo),r2:new Float64Array(oo),J:new Float64Array(oo*be),A:Array.from({length:be},()=>new Float64Array(be+1))}),Xw=Ww();function mv(s,t,e,n,i,r,a){let o=t.T;for(let l=0;l<4;l++){if(!a[l])continue;let c=l&1,h=l<2?e.foot[c]:e.hand[c],u=be+(l<2?c*ao:2*ao+c*kc),f=l<2?ao:kc,d=h.ramp??1;if(h.skip||!d){r.fill(0,u,u+f);continue}if(l<2?uv(t.leg[c],h,c,n,o.P,i.style,r,u):fv(t.arm[c],h,c,n,o,i.style,r,u),d<1)for(let p=u;p<u+f;p++)r[p]*=d}}function tv(s,t,e,n,i,r,a){for(let l=0;l<be;l++)a[l]=(e[l]-r.q[l])*r.w[l];mv(s,t,n,i,r,a,[1,1,1,1]),pv(s,t,e,n,i,r,a,be+2*ao+2*kc);let o=0;for(let l=0;l<oo;l++)o+=a[l]*a[l];return o}var qw=[.12,.12,.12,.25,.2,.2,.2,.2,.25,.4,.3,.4,.3,.5,.5];function Zs(s,t,e,n,i,r=2,a=.001){let{r:o,r2:l,J:c,A:h}=Xw;t=Float64Array.from(t);let u=Qx(s,t,e),f=tv(s,u,t,e,n,i,o);for(let d=0;d<r;d++){for(let x=0;x<be;x++){let g=t[x],v=Gw[x],b=e.foot,M=e.hand;t[x]+=1e-4;let E=x<9?iv(s,t):u.T,S={T:E,leg:[v[0]&&!b[0].skip?Bc(s,E,t,0,b[0]):u.leg[0],v[1]&&!b[1].skip?Bc(s,E,t,1,b[1]):u.leg[1]],arm:[v[2]&&!M[0].skip?am(s,E,t,0,M[0]):u.arm[0],v[3]&&!M[1].skip?am(s,E,t,1,M[1]):u.arm[1]]};l.set(o),l[x]=(t[x]-i.q[x])*i.w[x],mv(s,S,e,n,i,l,v),(x<9||i.style)&&pv(s,S,t,e,n,i,l,be+2*ao+2*kc),t[x]=g;for(let _=0;_<oo;_++)c[_*be+x]=(l[_]-o[_])/1e-4}for(let x=0;x<be;x++)for(let m=x;m<=be;m++){let g=0;for(let v=0;v<oo;v++){let b=c[v*be+x];b&&(g+=b*(m<be?c[v*be+m]:-o[v]))}h[x][m]=g,m<be&&(h[m][x]=g)}let p=!1;for(let x=0;x<4&&!p;x++){let m=h.map(S=>Float64Array.from(S));for(let S=0;S<be;S++)m[S][S]=m[S][S]*(1+a)+1e-4+a;for(let S=0;S<be;S++){let _=m[S][S];for(let A=S+1;A<be;A++){let P=m[A][S]/_;if(P)for(let R=S;R<=be;R++)m[A][R]-=P*m[S][R]}}let g=new Float64Array(be);for(let S=be-1;S>=0;S--){let _=m[S][be];for(let A=S+1;A<be;A++)_-=m[S][A]*g[A];g[S]=_/m[S][S]}let v=1;for(let S=0;S<be;S++)v=Math.max(v,Math.abs(g[S])/qw[S]);let b=t.map((S,_)=>S+g[_]/v),M=Qx(s,b,e),E=tv(s,M,b,e,n,i,l);if(E<f){if(t=b,u=M,p=f-E>1e-7,f=E,o.set(l),a=Math.max(1e-5,a*.3),!p)return{q:t,B:u,cost:f}}else a=a*8+1e-4}if(!p)break}return{q:t,B:u,cost:f}}function xv(s,t=".R"){let e=s["wrist"+t],n=h=>ae(h,e),i=he(n(s["finger3-1"+t])),r=ye(Xe(ae(s["finger2-1.R"],s["finger5-1.R"]),he(ae(s["finger3-1.R"],s["wrist.R"]))),he(ae(s["finger3-1.R"],s["wrist.R"]))),a=ke(r,ae(s["finger3-3.R"],s["finger3-1.R"]))>0?r.map(h=>-h):r,o=ye(t===".R"?a:[-a[0],a[1],a[2]],i),l=Xe(i,o).map(h=>t===".R"?h:-h),c=[l,i,o];return{R:[Xe(i,o),i,o],F:[1,2,3,4,5].map(h=>{let u=[1,2,3].map(d=>s[`finger${h}-${d}${t}`]).concat([s[`finger${h}-3${t}^`]]),f=n(u[0]);return{at:c.map(d=>ke(d,f)),l:[0,1,2].map(d=>si(ae(u[d+1],u[d])))}})}}var gv=[[.02,.018,.015],[.0185,.017,.0135],[.0185,.017,.0135],[.0175,.016,.013],[.016,.0145,.012]];function vv(s,t){let e=[];for(let u=0;u<4;u++){let f=(u-1.5)*-t[12],d=Math.cos(f),p=Math.sin(f),x=s.F[u+1].at,m=0;for(let g=0;g<3;g++){m+=t[u*3+g];let v=Math.cos(m),b=Math.sin(m),M=[-p*v,d*v,-b],E=s.F[u+1].l[g];e.push({a:x,t:M,z:[-p*b,d*b,v],l:E,r:gv[u+1][g],f:u+1,n:g}),x=Ht(x,M,E)}}let[n,i,r,a,o]=t.slice(13),l=u=>We(We(u,[0,1,0],i),[0,0,1],n),c=s.F[0].at,h=r;for(let u=0;u<3;u++){h+=[0,a,o][u];let f=l([0,Math.cos(h),-Math.sin(h)]);e.push({a:c,t:f,z:l([0,Math.sin(h),Math.cos(h)]),l:s.F[0].l[u],r:gv[0][u],f:0,n:u}),c=Ht(c,f,s.F[0].l[u])}return e}var zf=(s,t,e)=>[...s.length===4?s.flat():[s,s,s,s].flat(),t,...e],bi={relax:zf([[.25,.4,.25],[.3,.5,.3],[.36,.58,.35],[.42,.66,.4]],.04,[.5,0,.45,.3,.25]),open:zf([.1,.3,.15],.1,[.8,0,.3,.15,.1]),flat:zf([.02,.08,.04],.12,[.9,0,.1,.05,.02]),fist:zf([1.4,1.65,.95],.01,[.1,.3,.9,.7,.6]),jug:[.64,.58,.72,.79,.59,.68,.72,.42,.48,1.3,.76,.33,-.31,.67,.47,.58,.64,.44],pinch:[.52,.48,.23,.97,.3,-.04,1.17,.06,-.3,1.17,.15,-.2,-.53,-.12,.56,.86,.6,-.06],sloper:[.17,.04,.15,.27,0,.15,.28,0,.11,.22,0,.05,.22,.77,-.02,.2,-.03,0],crimp:[1.17,1.56,-.03,1.07,1.77,.03,1.05,1.76,.03,1.13,1.48,-.05,.02,-.14,.47,.63,.33,.35],mono:[1.47,1.64,.8,.48,.86,.14,1.35,1.6,.8,1.4,1.6,.8,.23,-.03,.5,.98,.76,.6],underjug:[.64,1.29,-.23,.18,.99,-.39,.71,1.39,-.38,.58,1.26,-.38,-.01,-.22,-.06,.3,.18,.55],undercrimp:[.74,.79,.55,.91,.91,.48,.85,.8,.52,.63,.52,.38,.11,.5,0,.4,.3,.3],chip:[.57,1.3,-.4,.64,1.34,-.4,.62,1.27,-.4,.57,1.24,-.26,-.48,.22,.39,.72,.52,.4]},Yw=[null,{g:"jug",y:[.053,.797,-.602],z:[-.188,.6,.778],at:[0,.057,.282],part:[-.004,.195,-.056]},{g:"pinch",y:[.611,.785,.102],z:[.01,-.137,.991],at:[.017,-.026,.267],part:[-.033,.188,-.109]},{g:"sloper",y:[-.145,.88,-.451],z:[.043,.461,.886],at:[0,.138,.232],part:[.016,.161,-.031]},{g:"crimp",y:[.059,.731,-.68],z:[.041,.679,.733],at:[0,.23,.047],part:[-.019,.221,.016]},{g:"mono",y:[-.31,.893,-.326],z:[.229,.402,.886],at:[0,-.045,.172],part:[.023,.126,-.113]},{g:"chip",y:[-.091,.946,-.31],z:[-.006,.311,.95],at:[0,.07,.07],part:[.006,.2,-.099]},{g:"underjug",y:[-.118,-.053,-.992],z:[.291,.953,-.085],at:[0,.057,.282],part:[.044,.214,-.048]},{g:"undercrimp",y:[-.041,-.532,-.846],z:[.202,.825,-.528],at:[0,.23,.047],part:[-.002,.108,.013]}],dm=(s,t)=>{let e=Math.cos(s.a),n=Math.sin(s.a),i=t[0]*e-t[1]*n,r=t[0]*n+t[1]*e,a=Math.cos(s.b),o=Math.sin(s.b);return[i,r*a-t[2]*o,r*o+t[2]*a]};function _v(s,t,e=0){let n=Yw[s.t],i=l=>[l[0]*t,l[1],l[2]],r=he(dm(s,i(n.y))),a=ye(dm(s,i(n.z)),r),o=i(n.at);return{p:Ht(s.p,dm(s,[o[0]*1.02+e,o[1]*1.02,o[2]])),R:[Xe(r,a),r,a],part:i(n.part),g:bi[n.g]}}var mm=s=>{s=Math.floor(s)%2147483646+1;let t=()=>(s=s*16807%2147483647)/2147483647;return t(),t(),t},Zw=3.05,$w=3.05,Jw=1.32,Gi=[0,[.38,.27,.31],[.11,.38,.33],[.4,.285,.27],[.4,.13,.23],[.29,.28,.23]],wi=[0,[.054,.27],0,[.235,.13],[.069,.16],[.225,.12]],Gf={static:"Static reach",flag:"Side flag",inside:"Inside flag",outside:"Outside flag",backstep:"Backstep",drop:"Drop knee",high:"High step and rock-over",heel:"Heel hook",toe:"Toe hook",swap:"Foot swap",smear:"Smear",lock:"Lock-off",cross:"Cross-through",match:"Match",bump:"Bump",side:"Sidepull",gaston:"Gaston",under:"Undercling",dead:"Deadpoint",lunge:"One-handed lunge",dyno:"Dyno",cut:"Feet cut loose",campus:"Campus move",slap:"Miss: slaps and slides off",barn:"Miss: swings open like a door",pop:"Miss: a foot slips",short:"Miss: jumps and falls short"},pm=["dyno","heel","toe"],gm=["slap","barn","pop","short"],Kw=(s,t,e,n=0)=>Math.hypot((s-e[0])/(.38+n),(t-e[1])/(.27+n))<1;function Vf(s,t){let e=mm(t*7919+13),n=[],i=[],r=[],a=[],o="norm",l=-(.3+e()*.2),c=Zw+(e()-.5)*.1,h=0;n.push([l,c,Math.round((e()-.5)*24),""]);for(let d=1;d<s;d++){let p="norm";if(d>1){if(!a.length){a=["long","wide","cross","near","norm"];for(let A=4;A>0;A--){let P=Math.floor(e()*(A+1));[a[A],a[P]]=[a[P],a[A]]}}let _=a.findIndex(A=>A!==o&&!(A==="cross"&&l*(h?1:-1)>.5)&&!(d<3&&A==="wide"));p=a.splice(Math.max(0,_),1)[0]}let x=1-h,m=x?1:-1,g=e(),v=e(),b=e(),M,E,S="";p==="long"?(M=l*.35+m*(.14+g*.16),E=.82+v*.08):p==="wide"?(M=m*(.68+g*.12),E=.28+v*.12,S=b<.45?"side":""):p==="cross"?(M=l-m*(.28+g*.1),E=.42+v*.1):p==="near"?(M=l+m*(.36+g*.12),E=.26+v*.1,S=b<.4?"under":b<.75?"gaston":""):(M=m*(.4+g*.18),l*m>.3&&(M=l+m*.14),E=.5+v*.12),l=ie(M,-.82,.82),c+=E,h=x,o=p,n.push([l,c,Math.round((e()-.5)*24),S])}let u=(d,p,x)=>!n.some((m,g)=>g!==x&&Kw(d,p,m,.05))&&Math.abs(d)<1.1,f=(d,p,x)=>{for(let[m,g]of[[0,0],[.1,0],[-.1,0],[0,-.1],[.18,-.05],[-.18,-.05],[0,.1],[.28,0],[-.28,0],[0,-.2]])if(u(d+m,p+g,x))return[d+m,p+g];return[d,p]};i.push(null);for(let d=1;d<=s;d++){let p=d&1?1:-1,x=n[d-1],m=n[d]||[x[0]*.5,x[1]+.5],g=i[d-1]||[-.2,0],v=ie(m[1]-$w+(e()-.5)*.08,Math.max(.36,g[1]+.24),Math.max(.42,g[1]+.64)),M=(x[0]+m[0])*.3+p*(.17+e()*.07);Math.abs(M-g[0])<.27&&(M=g[0]+p*.27),i.push([...f(M,v,-1),Math.round((e()-.5)*20)])}return n.forEach((d,p)=>r.push([...f(d[0]*.94,d[1]-.47,p),Math.round((e()-.5)*20)])),{spots:n,low:i,high:r}}var Hc=(s,t,e)=>{let n=s[3];return e===1||e===4?n==="side"?-t*78:n==="gaston"?t*74:n==="under"?180+s[2]*.4:s[2]:e===2?n==="side"?-t*32:n==="gaston"?t*24:s[2]:s[2]},xm=()=>({hand:[null,null],last:"",lastMiss:"",used:{},show:0}),kf=[0,1,0,1,1,0],jw=[0,1,1,0,1,0];function Wc(s,t,e,n,i,r,a,o=""){let{spots:l,low:c,high:h}=s,u=l.length,f=l[t],d=It=>It?i[It.k]?l[It.k]:h[It.k]:null,[p,x]=n.hand,m=p&&x&&p.k===x.k,g=m?1:p&&(!x||p.k>x.k)?0:1,v=d(n.hand[g]),b=v?m?f[0]>=v[0]?1:0:1-g:t&1,M=b?1:-1,E=v&&i[n.hand[g].k]||0,S={k:t,t:e,i:b,held:E};if(t<1||!v)return{...S,type:e?"static":"slap"};let _=c[t],A=c[t-1]||[-.2*(_[0]>0?1:-1),0],P=_[0]>A[0]?1:0,R=1-P,N=f[0]-v[0],F=f[1]-v[1],B=Math.hypot(N,F),Y=!m&&N*-M>.1,H=(f[0]+v[0])*.3,z=v[1]-1.75,V=f[1]-1.72,j=f[1]>4.6,Z=mm(r*131+t*977+e*31),tt={};if(Object.assign(S,{up:P}),!e)tt.slap=1,tt.barn=E===5?0:.9,tt.pop=t>1?.9:0,tt.short=jw[E]&&t>1&&!Y?.8:0,tt[n.lastMiss]=0;else{let It=null,rt=null,vt=null;for(let bt=t-2;bt>=0;bt--){let Wt=i[bt],Bt=l[bt];if(!Wt||n.hand.some(Rt=>Rt&&Rt.k===bt)||Math.abs(Hc(Bt,1,Wt))>60)continue;let ne=Bt[0]>H?1:0,se=ne?1:-1,ut=Math.abs(Bt[0]-H),Tt=Bt[1]+(wi[Wt]?wi[Wt][0]:0);wi[Wt]&&!It&&ne===R&&ut>.5&&ut<1.15&&Tt-z<.3&&Tt-_[1]<1.42&&Tt-z>-.3&&Tt-V>-.62&&(It={j:bt,at:[Bt[0]-se*Gi[Wt][0]*.35,Tt]}),Wt!==4&&!rt&&ne===R&&ut>.5&&ut<.95&&Bt[1]-z>-.75&&Bt[1]-z<.15&&(rt={j:bt,dir:se,at:[Bt[0]+se*(Gi[Wt][0]+.015),Bt[1]]}),wi[Wt]&&!vt&&Tt-z>-.62&&Tt-z<.06&&ut<.55&&Bt[0]>_[0]==(R===1)&&(vt={j:bt,at:[ie(_[0]+(R?1:-1)*.3,Bt[0]-Gi[Wt][0]*.6,Bt[0]+Gi[Wt][0]*.6),Tt]})}R===1&&H>-.12&&z>1.2&&(rt={edge:1,at:[Jw+.012,z-.1]});for(let bt=0;bt<t-1&&!vt;bt++){let Wt=h[bt];Wt[1]-z>-.62&&Wt[1]-z<.06&&Math.abs(Wt[0]-H)<.5&&Wt[0]>_[0]==(R===1)&&!n.hand.some(Bt=>Bt&&Bt.k===bt)&&(vt={chip:bt,at:[Wt[0],Wt[1]+.052]})}let Ut=null;if(P===b&&e!==3&&c[t+1])for(let bt=t-2;bt>=0&&!Ut;bt--){let Wt=i[bt],Bt=l[bt],ne=h[bt],se=(ut,Tt)=>(ut-H)*M>.12&&(ut-H)*M<.8&&V-Tt>.72&&V-Tt<1.2&&Math.abs(ut-c[t+1][0])>.4&&Math.abs(ut-c[t+1][0])<1.3&&Math.abs(Tt-c[t+1][1])<.4;Wt&&wi[Wt]&&!n.hand.some(ut=>ut&&ut.k===bt)&&Math.abs(Hc(Bt,1,Wt))<60&&se(Bt[0],Bt[1]+wi[Wt][0])?Ut={j:bt,at:[Bt[0],Bt[1]+wi[Wt][0]]}:se(ne[0],ne[1]+.052)&&(Ut={chip:bt,at:[ne[0],ne[1]+.052]})}if(P===b&&Ut===null)for(let bt of c)bt&&bt!==_&&bt!==c[t+1]&&(bt[0]-H)*M>.12&&V-bt[1]>.72&&V-bt[1]<1.2&&Math.abs(bt[0]-c[t+1][0])>.4&&(Ut={chip:-1,at:[bt[0],bt[1]+.052]});Object.assign(S,{heel:It,toe:rt,step:vt,drop:Ut});let Jt=e===5||E===5||E===3||!E,Lt=e===4||e===2;Y?(tt.cross=1,kf[E]&&(tt.match=1)):(P===b?(tt.flag=e===5?.5:.6,tt.backstep=Lt?.9:e===1?.35:0):(tt.inside=1.3,tt.outside=1.3),Ut&&(tt.drop=Lt||e===5?1.8:.8),tt.swap=.5,tt.static=B<.75?.7:0,vt&&(tt.high=.9),(e===1||e===3)&&F<.72&&(tt.smear=.8),E!==3&&E!==5&&B>.5&&(tt.lock=e>3?.7:.3),e!==5&&B<.85&&(tt.bump=e===3?.7:.45),kf[E]&&!m&&B<.7&&(tt.match=.5),Jt||(F>.45&&(tt.dead=.7),F>.7&&e!==3&&(tt.lunge=1),F>.7&&kf[e]&&!f[3]&&(tt.dyno=e===4?1.4:3),e<3&&B>.55&&j&&(tt.cut=.8),e===1&&E===1&&B<.75&&j&&(tt.campus=1))),tt.lock=tt.lock||.04,tt.static=tt.static||.03,It&&(tt.heel=4),rt&&(tt.toe=rt.edge?.5:1),f[3]==="side"&&(e===1||e===2||e===4)&&(tt.side=1.5),f[3]==="gaston"&&(e===1||e===2||e===4)&&(tt.gaston=1.4),f[3]==="under"&&(e===1||e===4)&&(tt.under=1.8),n.show>1?pm.forEach(bt=>{tt[bt]&&(tt[bt]*=.06)}):!n.show&&t>=u-3&&pm.forEach(bt=>{tt[bt]&&(tt[bt]*=3)})}let xt=null,St=0;for(let It of Object.keys(Gf)){if(!tt[It]||o.includes(" "+It))continue;let rt=tt[It]*(It===n.last?0:.22**(n.used[It]||0))*(.55+Z()*.9);rt>St&&(St=rt,xt=It)}return S.can=Object.keys(tt).filter(It=>tt[It]),a&&tt[a]&&(xt=a),{...S,type:xt||(e?Y?"cross":P===b?"flag":"outside":"slap")}}function Hf(s,t,e,n){let i=[...s.hand],{k:r,i:a,type:o}=t,l=a?1:-1;if(o==="match"?(i[a]={k:i[1-a].k,off:l*.22},i[1-a]={k:r,off:0}):o==="dyno"?(i[0]={k:r,off:-.14},i[1]={k:r,off:.14}):i[a]={k:r,off:0},r===n-1&&kf[t.t]){let c=i[0]&&i[0].k===r&&!(i[1]&&i[1].k===r)?1:i[1]&&i[1].k===r&&!(i[0]&&i[0].k===r)?0:-1;c>=0&&(i[c]={k:r,off:(c?1:-1)*.22,late:1})}return{hand:i,last:o,lastMiss:t.t?s.lastMiss:o,used:{...s.used,[o]:(s.used[o]||0)+1},show:s.show+(pm.includes(o)?1:0)}}function yv(s,t=7,e=0){for(let n=1;n<900;n++){let i=mm(n*53+5),r=Vf(t,n),a=[],o=xm();for(let l=0;l<t;l++){let c=gm.includes(s)&&l>2?0:1+Math.floor(i()*5),h=Wc(r,l,c,o,a,n);if(h.type===s&&l>(s==="static"?1:2)&&e--<1)return{seed:n,tiers:[...a],t:c,k:l};a.push(c),o=Hf(o,h,a,t)}}return null}var Wf=[{off:.46,elbow:.3,under:.35,hang:.6,open:.05,lean:0,low:0,heel:0,bend:.1,pitch:.04},{off:.74,elbow:.06,under:.4,hang:1,open:.25,lean:0,low:.12,heel:-.15,bend:.26,pitch:.02},{off:.46,elbow:.62,under:.15,hang:.4,open:-.15,lean:.3,low:-.02,heel:0,bend:.04,pitch:.04,roll:.2},{off:.33,elbow:.05,under:1,hang:.8,open:0,lean:0,low:.24,heel:-.3,bend:-.04,pitch:.1,out:.8},{off:.2,elbow:1.15,under:.45,hang:.05,open:.62,in:1,lean:0,low:-.1,heel:.32,bend:-.12,pitch:-.3},{off:.26,elbow:.24,under:1,hang:.15,open:0,lean:0,low:-.14,heel:.1,bend:-.05,pitch:-.12,other:1.1}],Qw=[{off:.36,elbow:.25},{off:.42,elbow:.16},{off:.36,elbow:.34},{off:.29,elbow:.1},{off:.225,elbow:.42},{off:.27,elbow:.28}],Mv=[{sag:.05,hand:.32,push:.14,sit:.5,give:.4},{sag:.09,hand:.34,push:.17,sit:.55,give:1},{sag:.05,hand:.36,push:.14,sit:.5,give:.5},{sag:.03,hand:.46,push:.1,sit:.8,give:.1},{sag:.04,hand:.36,push:.12,sit:.45,give:.18},{sag:.03,hand:.46,push:.1,sit:.9,give:.06}],Sv={drop:.44,heel:.42,toe:.4,dyno:.34,match:.38,high:.36,bump:.3,swap:.3,campus:.34,lunge:.2,cross:.1,lock:.1,smear:.26,dead:.06,short:.3,pop:.1},tT=[.86,.86,.86,.9,.9,.9,1,1,1,.8,.8,.8,.8,1,1],eT=new Float64Array([1.4,1.4,1.4,1.6,1.3,1,1.1,1,1.1,.5,.5,.5,.5,.35,.35]),Pn=()=>new Float64Array(be);function bv(s,t,e={}){let n=Uf(s),i={t:0,calm:30,on:e,spots:[],tiers:[],holds:[],sk:n},r=[],a=w=>[i.spots[w][0],i.spots[w][1],t(i.spots[w][0],i.spots[w][1])],o=(w,W)=>r.push([i.t+w,W]),l=w=>w?1:-1,c=w=>Math.atan((t(0,w+.05)-t(0,w-.05))*10),h=w=>({p:[w],v:[0]}),u=w=>i.spots[w][0]<0?-1:1,f=(w,W,lt,q,L)=>{for(let ot=0;ot<w.p.length;ot++)w.v[ot]+=((W[ot]-w.p[ot])*lt-w.v[ot]*q)*L,w.p[ot]+=w.v[ot]*L};i.turnOf=(w,W=i.tiers[w])=>Hc(i.spots[w],u(w),W);let d=(w,W)=>{let lt=t(w,W);for(let q=Math.max(0,i.tiers.length-8);q<i.tiers.length;q++){let L=i.tiers[q];if(!L)continue;let ot=i.spots[q],$=Math.abs(Math.abs(i.turnOf(q))-90)<45,[dt,C,T]=Gi[L],X=$?C:dt,pt=$?dt:C,K=Math.hypot((w-ot[0])/(X+.05),(W-ot[1])/(pt+.05));K<1.5&&(lt+=T*.85*kn(1.5,.55,K)*(i.holds[q]?i.holds[q].up:1))}return lt},p={p:[0,0,0],R:[[1,0,0],[0,1,0],[0,0,1]],part:[0,.1,0],w:0,give:1,hang:1,g:bi.relax,k:null},x=(w,W,lt)=>{if(!w)return null;let{k:q,off:L}=w,ot=lt[q]||0,$=ot?i.spots[q]:i.route.high[q],dt=ot?Hc($,u(q),ot):$[2],C=Math.abs(dt)>120,T={p:[$[0],$[1],t($[0],$[1])],a:dt*ge,b:c($[1]),t:ot?C&&{1:7,4:8}[ot]||ot:6};return{..._v(T,l(W)*(C?-1:1),ot?C?-L:L:0),w:1,give:[.5,.5,.45,.5,.4,.4][ot],hang:Wf[ot].hang,load:[.35,.6,.4,.5,.4,.16][ot],out:[.12,.6,.3,.06,.3,.25][ot],k:q,t:ot,off:L}},m=(w,W,lt=0)=>{let q=i.spots[w],L=l(W),ot=c(q[1]),$=he([L*-.1,Math.cos(ot),Math.sin(ot)]),dt=ye([0,-Math.sin(ot),Math.cos(ot)],$);return{p:[q[0],q[1]-lt,t(q[0],q[1])+.004+lt*.6],R:[Xe($,dt),$,dt],part:[0,.12,-.036],w:lt?0:1,give:lt?.8:.1,hang:.5,load:.02,out:0,g:lt?bi.open:bi.flat,k:null,t:0}},g=(w,W,lt=.06,q)=>({p:[w,W,t(w,W)+lt],w:1,edge:1,load:1,on:"hold",...q}),v=(w,W)=>({p:[w,0,W],w:1,edge:0,load:1,on:"mat"}),b=(w,W=1)=>{let lt=i.route.low[w];return lt?g(lt[0],lt[1]+.052,.06,{edge:W}):v((i.route.low[1][0]>0?-1:1)*.2,.52)},M=(w,W,lt)=>({p:[w,W,lt],w:0,edge:0,load:0,on:null}),E=(w,W,lt=1,q)=>{for(let L=i.tiers.length-1;L>=0;L--){let ot=i.tiers[L],$=i.spots[L];if(!ot||Math.abs(w-$[0])>Gi[ot][0]+.12)continue;let dt=wi[ot];if(dt&&!q&&Math.abs(i.turnOf(L))<50&&Math.abs(W-$[1])<.34){let C=ie(w,$[0]-Gi[ot][0]*.55,$[0]+Gi[ot][0]*.55);return g(C,$[1]+dt[0],dt[1],{edge:.8,load:.6})}Math.abs(W-$[1])<Gi[ot][1]+.15&&(W=$[1]-Gi[ot][1]-.17)}return{p:[w,W,t(w,W)+.012],w:lt,edge:.6,load:.4,on:"wall"}};function*S(w,W,lt=16){let q=[W.x,W.y,0],L=Pn(),ot=Pn();q[2]=t(W.x,W.y)+W.off,ot.set([...q,W.yaw||0,W.pitch??.04,W.roll||0,W.bend||0,0,W.twist??-(W.yaw||0)*.45,W.ph[0],W.th[0],W.ph[1],W.th[1],W.wing?.[0]||0,W.wing?.[1]||0]),L.set([.15,W.yW??.12,.1,1.6,.9,.5,.8,.45,.8,.3,.45,.3,.45,.22,.22]),W.wing&&(L[13]=L[14]=.7),W.yawW&&(L[3]=W.yawW);let $={q:ot,w:L,style:{elbow:W.elbow,elbowW:W.elbowW,knee:W.knee,kneeW:W.kneeW??.35,off:W.off,offW:5,span:W.span,wall:t,mid:[W.x,0],midW:[W.xW??2.4,0],load:W.load??.5,shoulders:.3}},dt=null;if(W.from){let C={q:W.from,cost:1e9};for(let T=0;T<lt;T++){let X=C.cost;if(C=Zs(n,C.q,w,d,$,1,.001),yield,X-C.cost<2e-4*X&&T>5)break}if(C.cost<3)return{q:C.q,B:C.B,cost:C.cost,c:w,W:$};dt=C}for(let[C,T,X]of[[0,0,0],[.26,0,0],[.18,-.26,0],[.14,.22,0],[.2,0,.2],[.2,0,-.2]]){let pt=Float64Array.from(ot);pt[0]+=X,pt[1]+=T,pt[2]+=C;let K={q:pt,cost:1e9};for(let ht=0;ht<lt;ht++){let J=K.cost;if(K=Zs(n,K.q,w,d,$,1,.001),yield,J-K.cost<2e-4*J&&ht>5||dt&&ht>7&&K.cost>dt.cost*2)break}if((!dt||K.cost<dt.cost)&&(dt=K),dt.cost<(W.ok??5))break}return{q:dt.q,B:dt.B,cost:dt.cost,c:w,W:$}}let _=(w,W)=>w?W[w.k]?i.spots[w.k]:i.route.high[w.k]:null;function*A(w,W,lt,q){let L=yield*P(w,W,lt,q);if(L.cost<5||w<0)return L;let ot=yield*P(w,W,lt,L.q,1);return ot.cost<L.cost?ot:L}function*P(w,W,lt,q,L){if(w<0){let nt={hand:[{...p},{...p}],foot:[v(-.2,.92),v(.21,.84)]},Dt=Pn();Dt.set([0,1.5,1.32,0,.02,0,.02,0,0,.2,0,.24,0,0,0]),nt.hand.forEach((Ot,oe)=>{Ot.p=[l(oe)*.4,1.36,1.26],Ot.R=[[0,0,l(oe)],[0,-1,0],[l(oe),0,0]],Ot.give=.6});let _t;for(let Ot=0;Ot<6;Ot++)_t=Zs(n,_t?_t.q:Dt,nt,d,{q:Dt,w:Pn().fill(1.2)},1),yield;return{..._t,c:nt}}let ot=[0,1].map(nt=>x(lt.hand[nt],nt,W)),$=b(w),dt=b(w+1),C=dt.p[0]>$.p[0]?1:0,T=[null,null];T[C]=dt,T[1-C]=$,$.on==="mat"&&($.p[0]=l(1-C)*.2);let X=!ot[1]||ot[0]&&ot[0].p[1]>ot[1].p[1]?0:1,pt=ot[X],K=ot[1-X],ht=l(X),J=Wf[L?0:pt.t],it=Wf[K?K.t:0],at=(nt,Dt=.3)=>J[nt]*(1-Dt)+it[nt]*Dt;K||(ot[1-X]={...p,p:[-ht*.5,pt.p[1]-1.3,.75]});let yt=[J.out??.5,J.out??.5],Ct=[.42,.42];Ct[C]=1.3,J.in&&dt.on!=="mat"&&(T[C]={...dt,edge:-1},yt[C]=-.45,yt[1-C]=.8,Ct[C]=.9);let D=(T[0].p[0]+T[1].p[0])/2,Q=pt.p[0],et=Oe(D*.55+(Q+(K?K.p[0]:0))*.2,Q,J.under*.5)-ht*J.lean,ct=J.other||Math.max(.12,it.elbow),wt=[ct,ct],Pt=[.5,.5];wt[X]=J.elbow,Pt[X]=1.1;let Et=-at("heel"),ft=[pt,K||pt,...T].map(nt=>nt.p[0]);return yield*S({hand:ot,foot:T},{from:q,span:[Math.min(...ft)+.07,Math.max(...ft)-.07],off:at("off"),x:et,y:Math.max($.p[1]+.74,pt.p[1]-1.62-J.low),yW:.7,xW:2.6,yaw:(J.in?l(C):ht)*at("open",.15),yawW:J.in?3:2,roll:ht*(J.roll||0),pitch:J.pitch,bend:at("bend"),elbow:wt,elbowW:Pt,knee:Ct,kneeW:.3,ph:yt,th:$.on==="mat"?[C?0:Et,C?Et:0]:[Et,Et]})}function*R(w,W,lt){let{k:q,i:L,t:ot,type:$}=w,dt=1-L,C=l(L),T=lt.slice(0,q),X=[...T,ot],pt=Hf(W,w,X,i.spots.length),K=q-1===i.i&&i.P?i.P:yield*A(q-1,T,W),ht=ot?x({k:q,off:0},L,X):m(q,L,$==="short"?.2:0),J=K.c.hand[dt],it=K.c.hand[L],at=Qw[ot],yt=Mv[ot],Ct=q?w.up:1,D=1-Ct,Q=(ot?ot===5?1.08:.92:.5)+(Sv[$]||0),et=b(q),ct=[],wt=Nt=>({...Nt,p:[...Nt.p]}),Pt=(Nt,Vt)=>M(Nt,Vt,t(Nt,Vt)+.34),Et=J.w?J.p[0]:ht.p[0],ft=ht.p[1]-1.72,nt={off:at.off,x:Oe(et.p[0],(ht.p[0]+Et)/2,.38)+(ot===3||ot===5?(ht.p[0]-et.p[0])*.2:0),y:ft,bend:-.03,elbow:[1.1,1.1],elbowW:[.05,.05],knee:[.45,.45],kneeW:.4,ph:[.5,.5],th:[0,0],load:ot?.4:.1};nt.elbow[L]=at.elbow,nt.elbowW[L]=1.6,nt.th[Ct]=-Wf[ot].heel*.8;let Dt=Nt=>{let Vt=[J,J];return Vt[L]=Nt,Vt[dt]=J,Vt},_t=(Nt,Vt)=>{let Zt=[Nt,Nt];return Zt[Ct]=Nt,Zt[D]=Vt,Zt},Ot=function*(Nt,Vt,Zt,te,Ne,Ln={}){let Zn=(ct[ct.length-1]||K).q,Wi=te.findIndex(Jn=>Jn.on==="wall"&&Jn.w<1),$n=yield*S({hand:Zt,foot:te},{from:Zn,...nt,...Ne});if(Wi>=0){for(let Jn of[li=>E(Oe(li[0],te[1-Wi].p[0],.25),li[1]+.34,.8),li=>Pt(li[0],te[1-Wi].p[1]+.12)])if($n.cost>5){let li=[...te];li[Wi]=Jn(te[Wi].p);let fn=yield*S({hand:Zt,foot:li},{from:Zn,...nt,...Ne});fn.cost<$n.cost&&($n=fn)}}return ct.push({at:Nt,dur:Vt,...$n,...Ln}),$n},oe=l(D),Ee=(Nt,Vt,Zt=.8)=>{let te=E(Nt,Vt,Zt);return nt.ph[D]=.9,nt.th[D]=te.on==="wall"?.5:0,te},as=()=>(nt.ph[D]=.2,nt.th[D]=-.5,Pt(nt.x+oe*.22,ft-1.12)),Ze={hand:Q-yt.hand};if(q===0){let Nt=v(l(0)*.2,.6),Vt=v(.22,.6);nt.th=[-.35,-.3],yield*Ot(yt.push,Q-yt.push,Dt(ht),[Nt,Vt],{},Ze)}else if($==="flag"||$==="gaston"||$==="lock"||$==="static"||$==="side"||$==="under"||$==="dead"){let Nt=$==="static"||$==="lock"||$==="under"||ot===5,Vt=Ee(et.p[0]+oe*(Nt?.46:.74),et.p[1]+(Nt?.08:.22)),Zt={};if($==="lock"&&(nt.elbow[dt]=2.35,nt.elbowW[dt]=.9,Zt.off=.25,Ze.hand=Q-.5,Ze.air=.5),$==="static"&&(Ze.hand=Q-.48,Ze.air=.48),$==="side"&&(Zt.x=nt.x-C*.2,Zt.yaw=C*.35,Zt.xW=3,nt.elbow[L]=.12),$==="gaston"&&(Zt.x=nt.x+C*.1,Zt.yaw=-C*.2,nt.elbow[L]=1.25,Zt.wing=L?[0,.9]:[.9,0]),$==="under"&&(Zt.y=ht.p[1]-1.3,Zt.yW=1,Zt.off=.34,nt.elbow[L]=1.15,nt.knee=[.3,.3]),$==="dead"){let te=wt(K.c.foot[D]);yield*Ot(0,.34,[K.c.hand[0],K.c.hand[1]],_t(et,te),{y:J.p[1]-1.98,off:.62,x:Oe(nt.x,Et,.4),elbow:[.08,.08],elbowW:[.6,.6],knee:[1.4,1.4]}),Zt.off=.24,Zt.yaw=C*.1,yield*Ot(.32,Q-.32,Dt(ht),_t(et,Vt),Zt,{hand:Q-.25,air:.25,rush:1})}else yield*Ot(yt.push,Q-yt.push,Dt(ht),_t(et,Vt),Zt,Ze)}else if($==="inside"||$==="outside"){let Nt=et.p[0]-oe*($==="inside"?.42:.5),Vt=et.p[1]+($==="inside"?.1:.02),Zt=$==="inside"?E(Nt,Vt,.8,1):Pt(Nt,Vt);$==="outside"&&(Zt.p[2]+=.14),nt.ph[D]=-.55,nt.th[D]=$==="inside"?.3:-.4,nt.ph[Ct]=$==="inside"?.75:.25,nt.knee[Ct]=$==="inside"?.75:.4,yield*Ot(yt.push,Q-yt.push,Dt(ht),_t(et,Zt),{off:$==="inside"?.46:at.off+.04,yaw:-C*.15},Ze)}else if($==="backstep"){let Nt=Ee(et.p[0]+oe*.86,et.p[1]+.26),Vt={...et,edge:-1};nt.ph[Ct]=-.4,nt.knee[Ct]=.35,yield*Ot(yt.push,Q-yt.push,Dt(ht),_t(Vt,Nt),{yaw:l(Ct)*.64,off:at.off},Ze)}else if($==="drop"){let Nt=w.drop,Vt=b(q+1),Zt=g(Nt.at[0],Nt.at[1],Nt.chip===void 0?wi[T[Nt.j]][1]:.06),te=Oe(Vt.p[0],Zt.p[0],.5),Ne=_t(Zt,Vt);nt.ph=[.5,.5],nt.x=Oe(te,nt.x,.3),yield*Ot(0,.5,[K.c.hand[0],K.c.hand[1]],Ne,{y:Math.min(J.p[1]-1.8,Math.max(Vt.p[1],Zt.p[1])+1),off:.52,elbow:[.4,.4],elbowW:[.3,.3],knee:[1.2,1.2]},{foot:.02,step:.24,gap:.22,first:D}),nt.ph[Ct]=-.95,nt.th[Ct]=-.35,nt.knee[Ct]=1.7,nt.kneeW=.5,nt.ph[D]=.9,nt.knee[D]=.6,yield*Ot(.52,Q-.52,Dt(ht),_t({...Zt,edge:-1},Vt),{y:Math.min(ft,Zt.p[1]+1.02),yW:.3,yaw:l(Ct)*.95,yawW:3,off:.25},Ze)}else if($==="high"){let Nt=w.step,Vt=g(Nt.at[0],Nt.at[1],Nt.chip===void 0?wi[T[Nt.j]][1]:.06),Zt=_t(et,Vt);nt.ph[D]=.8;let te=nt.th[Ct];nt.th[Ct]=0,yield*Ot(0,.4,[K.c.hand[0],K.c.hand[1]],Zt,{x:Oe(K.q[0],Vt.p[0],.25),y:J.p[1]-1.74,off:.44,elbow:[.4,.4],elbowW:[.3,.3],knee:[1,1]},{foot:.02,step:.36}),nt.th[Ct]=-.5,yield*Ot(.4,Q-.4,Dt(ht),_t(Pt(nt.x-oe*.28,ft-1.18),Vt),{x:Oe(Vt.p[0],(ht.p[0]+Et)/2,.25),off:.3,knee:[1.2,1.2]},Ze)}else if($==="heel"||$==="toe"){let Nt=w[$],Vt=$==="heel",Zt=Vt?wi[T[Nt.j]][1]:0,te=Vt?{p:[Nt.at[0],Nt.at[1],t(...Nt.at)+Zt],hook:"heel",tilt:1.1}:Nt.edge?{p:[Nt.at[0],Nt.at[1],t(...Nt.at)-.06],hook:"toe",tilt:1.5}:{p:[Nt.at[0],Nt.at[1],t(...Nt.at)+.13],hook:"toe",tilt:1.5};Object.assign(te,{w:1,load:Vt?.9:.5,on:$,edge:0}),nt.ph[D]=Vt?1:.15,nt.th[D]=Vt?.6:.25;let Ne=_t(et,te),Ln=te.p[0]-nt.x;yield*Ot(0,.44,[K.c.hand[0],K.c.hand[1]],Ne,{x:Vt?te.p[0]-oe*Math.max(.62,Math.abs(te.p[0]-K.q[0])):K.q[0]-Math.sign(Ln)*.06,y:Vt?ie(te.p[1]+.04,J.p[1]-1.72,et.p[1]+1.34):J.p[1]-1.74,yW:Vt?1:.12,off:Vt?.52:.46,roll:Vt?oe*.4:0,pitch:Vt?-.12:.04,elbow:[.5,.5],elbowW:[.25,.25],knee:Vt?[1.6,1.6]:[.5,.5],kneeW:Vt?.5:.3},{foot:.02,step:.4}),Vt?(nt.knee[D]=1.75,nt.kneeW=.6):nt.knee[D]=.35,yield*Ot(.46,Q-.46,Dt(ht),Ne,{x:Vt?te.p[0]-oe*Math.max(.5,Math.abs(te.p[0]-nt.x)*.85):nt.x-Math.sign(Ln)*.1,y:Vt?ie(te.p[1]+.24,ft-.34,ft):ft,yW:Vt?.6:.12,off:Vt?.4:.42,roll:Vt?oe*.3:oe*.06,pitch:Vt?-.05:.04,yaw:Vt?0:-oe*.12},Ze),ct.keep=.3}else if($==="swap"){let Nt=_t(et,et),Vt=[null,null];Vt[D]=et,Vt[Ct]=Pt(et.p[0]+l(Ct)*.2,et.p[1]+.1),nt.ph=[.2,.2],yield*Ot(0,.4,[K.c.hand[0],K.c.hand[1]],Vt,{x:K.q[0],y:K.q[1],off:.5,knee:[1.1,1.1]},{swap:1});let Zt=E(et.p[0]+l(Ct)*.74,et.p[1]+.2,.8),te=[null,null];te[D]=et,te[Ct]=Zt,nt.ph[Ct]=.9,nt.th[Ct]=Zt.on==="wall"?.5:0,nt.ph[D]=.3,yield*Ot(.42,Q-.42,Dt(ht),te,{},Ze)}else if($==="smear"){let Nt=nt.x,Vt=Math.max(.35,ft-1.14),Zt=[E(Nt-.24,Vt,1,1),E(Nt+.24,Vt+.08,1,1)];nt.th=[.85,.85],nt.ph=[.3,.3];let te=Math.max(.3,K.q[1]-1),Ne=[E(Nt-.24,te,1,1),wt(Zt[1])];Ne[1].p[1]=te+.1,Ne[1].p[2]=t(Nt,te+.1)+.012,yield*Ot(0,.38,[K.c.hand[0],K.c.hand[1]],Ne,{x:K.q[0],y:K.q[1],off:.58,elbow:[.2,.2],elbowW:[.4,.4],knee:[.9,.9]},{foot:0,step:.26,gap:.1}),yield*Ot(.38,Q-.38,Dt(ht),Ne,{off:.5,knee:[.2,.2]},Ze)}else if($==="cross"){let Nt=Ee(et.p[0]+oe*.6,et.p[1]+.16);nt.elbow[L]=.3,yield*Ot(yt.push,Q-yt.push,Dt(ht),_t(et,Nt),{x:Oe(Et,nt.x,.5)-C*.06,yaw:-C*.34,off:at.off+.06,twist:-C*.3},{hand:Q-.46,air:.46})}else if($==="match"){let Nt=x({k:W.hand[dt].k,off:C*.22},L,T),Vt=Dt(Nt);yield*Ot(0,.42,Vt,[K.c.foot[0],K.c.foot[1]],{x:Oe(K.q[0],Et,.4),y:K.q[1]+.05,off:K.q[2]-t(K.q[0],K.q[1]),elbow:[.6,.6],elbowW:[.2,.2],knee:[.9,.9]},{hand:.04,air:.36,who:L});let Zt=ot?x({k:q,off:0},dt,X):ht,te=[Nt,Nt];te[dt]=Zt,nt.elbow=[1.1,1.1],nt.elbowW=[.05,.05],nt.elbow[dt]=at.elbow,nt.elbowW[dt]=1.6;let Ne=Ee(et.p[0]+oe*.6,et.p[1]+.16);yield*Ot(.44,Q-.44,te,_t(et,Ne),{},{...Ze,who:dt})}else if($==="bump"){let Nt={...x({k:q,off:0},L,T),k:null},Vt=Ee(et.p[0]+oe*.6,et.p[1]+.16);yield*Ot(yt.push,.48,Dt(Nt),_t(et,wt(K.c.foot[D])),{y:ft-.3,knee:[.9,.9],x:nt.x},{hand:.16,air:.34}),yield*Ot(.62,Q-.62,Dt(ht),_t(et,Vt),{},{hand:Q-.26,air:.26})}else if($==="dyno"||$==="lunge"||$==="short"||$==="cut"||$==="campus"){let Nt=$==="dyno",Vt=$==="dyno"||$==="lunge"||$==="short",Zt=nt.x;if(Vt){yield*Ot(0,.42,[K.c.hand[0],K.c.hand[1]],_t(et,wt(K.c.foot[D])),{x:Oe(K.q[0],Et,.3),y:J.p[1]-2.04,yW:.5,off:.74,elbow:[.06,.06],elbowW:[1,1],knee:[1.5,1.5],pitch:.14,bend:.16});let te=Nt?.84:.72;nt.ph[D]=.3,nt.th=[-.55,-.55],yield*Ot(.42,te-.42,Dt({...ht,w:0,ramp:0}),_t(et,as()),{x:Zt,y:et.p[1]+1.36,yW:.8,off:.36,elbow:[1.6,1.6],elbowW:[.1,.1],knee:[.12,.12],kneeW:.8,bend:-.1,load:0},{rise:Nt?1.9:1.2,foot:.12});let Ne=Nt?[0,1].map(Zn=>x({k:q,off:l(Zn)*.14},Zn,X)):Dt(ht),Ln=[M(Zt-.16,ft-1.22,t(Zt,ft-1.2)+.3),M(Zt+.14,ft-1.14,t(Zt,ft-1.1)+.22)];nt.th=[-.7,-.7],nt.ph=[.2,.2],Nt&&(nt.elbow=[.55,.55],nt.elbowW=[1.2,1.2]),yield*Ot(te,Q-te,Ne,Nt||$==="short"?Ln:_t(et,Ln[D]),{x:Nt?ht.p[0]:Zt,y:ft+.08,off:.4,knee:[.7,.5],load:0},{hand:Nt?L?[te-.03,.6]:[.6,te-.03]:.6,end:Q,both:Nt,cut:Nt||$==="short",rush:1})}else{let te=Ne=>[M(Zt-.15,Ne-1.16,t(Zt,Ne-1.2)+.3),M(Zt+.15,Ne-1.1,t(Zt,Ne-1.1)+.22)];nt.th=[-.6,-.6],nt.ph=[.2,.2],$==="campus"?(yield*Ot(0,.4,[K.c.hand[0],K.c.hand[1]],te(K.q[1]),{x:Oe(K.q[0],Et,.35),y:K.q[1]-.04,off:.6,elbow:[.12,.12],elbowW:[.8,.8],knee:[.6,.9],load:0},{cut:1,foot:.02}),nt.elbow[dt]=1.9,nt.elbowW[dt]=.5,yield*Ot(.42,Q-.42,Dt(ht),te(ft),{off:.46,knee:[1.1,1.3],load:0,x:Oe(Et,ht.p[0],.5)},{hand:Q-.36,air:.36,cut:1})):yield*Ot(yt.push,Q-yt.push,Dt(ht),_t(et,as()),{},{...Ze,leave:Q-.06})}if($!=="short"){let te=ft-.12,Ne=[M(ht.p[0]-.15-C*.08,te-1.02,t(Zt,te)+.72),M(ht.p[0]+.17-C*.08,te-.94,t(Zt,te)+.62)],Ln=ct[ct.length-1].c.hand;nt.th=[-.5,-.5],nt.elbow=[.12,.12],nt.elbowW=[.8,.8],ct.swing=yield*S({hand:Ln,foot:Ne},{...nt,x:Oe(ht.p[0],Et,Nt?0:.35),y:te,off:.74,pitch:.02,bend:.02,knee:[.5,.3],load:0})}}else{let Nt=Ee(et.p[0]+oe*.7,et.p[1]+.2);yield*Ot(yt.push,Q-yt.push,Dt(ht),_t(et,Nt),{},{hand:Q-.32,air:.32})}if($==="barn"){let Nt=_t(et,M(nt.x+C*.95,et.p[1]+.35,t(0,et.p[1])+.85)),Vt=Dt({...p,p:[J.p[0]+C*1.05,J.p[1]-.55,J.p[2]+.75],R:[[1,0,0],[0,.3,.95],[0,-.95,.3]]});Ct!==dt&&(Nt[dt]=b(q),Nt[L]=Nt[L]===Nt[dt]?M(nt.x+C*.7,et.p[1]+.3,.9):Nt[L],Nt[L]=M(nt.x+C*.7,et.p[1]+.3,t(0,et.p[1])+.9)),nt.elbow[dt]=.25,nt.elbowW[dt]=1,nt.elbowW[L]=.02,nt.ph[L]=1,ct.swing=yield*S({hand:Vt,foot:Nt},{...nt,x:Oe(J.p[0],et.p[0],.5),y:ft-.34,off:.62,yaw:C*-1,twist:-C*.3,load:.1,xW:1.2})}else if($==="pop"||$==="short"){let Nt=Oe(J.p[0],nt.x,.4),Vt=J.p[1]-1.92,Zt=[K.c.hand[0],K.c.hand[1]];nt.elbow=[.1,.1],nt.elbowW=[.8,.8],nt.th=[-.4,-.4];let te=[M(Nt-.22,Vt-1.16,t(Nt,Vt)+.42),M(Nt+.2,Vt-1.08,t(Nt,Vt)+.34)];$==="pop"&&b(q-1).on==="hold"&&(te[D]=b(q-1)),ct.swing=yield*S({hand:Zt,foot:te},{...nt,x:Nt,y:Vt,off:.66,knee:[.5,.5],load:0,bend:.12})}let uo=yield*A(q,X,pt,(ct.swing||ct[ct.length-1]).q);return{m:w,H:Q,beats:ct,rest:uo,end:pt}}let N=()=>performance.now(),F=w=>{let W;for(;!(W=w.next()).done;);return W.value};function*B(w,W,lt){if(W[w])return;let q=i.tiers.slice(0,i.i+1),L=dt=>Math.max(dt.rest.cost-1,...dt.beats.map(C=>C.cost)),ot=null,$="";for(let dt=0;dt<4;dt++){let C=lt||Wc(i.route,i.i+1,w,i.st,i.tiers,i.seed,i.force,$);if(dt&&$.includes(" "+C.type))break;let T=yield*R(C,i.st,q);if(T.m=C,(!ot||L(T)<L(ot))&&(ot=T),lt||i.force||L(T)<5)break;$+=" "+C.type}W[w]=ot}function*Y(){let w=i.plan;for(let W of[1,3,4,2,5,0])yield*B(W,w)}let H,z=null,V=null,j=0,Z=1,tt=(w,W,lt)=>{let q=w.dur*tT[W],L=ie((lt-w.t0)/q),ot=w.b[W]-w.a[W],$=w.v[W]*q,dt=w.c[W]*q*q,C=w.e[W]*q,T=L*L,X=T*L,pt=10*ot-6*$-1.5*dt-4*C,K=-15*ot+8*$+1.5*dt+7*C,ht=6*ot-3*$-.5*dt-3*C;return L>=1?[w.b[W]+w.e[W]*Math.min(.05,lt-w.t0-q),w.e[W],0]:[w.a[W]+$*L+dt*T/2+pt*X+K*T*T+ht*T*X,($+dt*L+3*pt*T+4*K*X+5*ht*T*T)/q,(dt+6*pt*L+12*K*T+20*ht*X)/q/q]},xt=(w,W,lt=0)=>{let q={t0:i.t,dur:W,a:Pn(),v:Pn(),c:Pn(),e:Pn(),b:Float64Array.from(w)};q.e[1]=lt;for(let L=0;L<be;L++)[q.a[L],q.v[L],q.c[L]]=tt(H,L,i.t);H=q},St=w=>(i.plan[w]||F(B(w,i.plan)),i.plan[w]),It=(w,W)=>{i.off.v[w]+=W},rt=w=>{i.cheer=Math.max(i.cheer,w)},vt=(w,W=.5)=>{i.lookTo=w,i.lookHold=i.t+W},Ut=(w,W)=>w.on===W.on&&w.hook===W.hook&&w.w>=.5&&If(w.p,W.p)<.02,Jt=w=>{if(!(w.fly&&!w.fly.to)){for(let W=0;W<be;W++)i.off.p[W]+=i.q[W]-i.tq[W],i.off.v[W]+=ie(i.vq[W],-.6,.6),i.tq[W]=i.q[W];i.vq.fill(0)}},Lt=(w,W,lt,q={})=>{let L=i.foot[w],ot=W.c.foot[w],$=ot.w>.4&&!q.B;Jt(L),i.foot[w]={...ot,w:$?1:0,on:null,ramp:0,skip:$?null:i.B.leg[w],fly:{u:0,bad:0,A:lo(i.B.T,i.B.leg[w],l(w),1),B:q.B||(()=>lo(W.B.T,W.B.leg[w],l(w))),t0:i.t,dur:lt,fold:.35,...q,to:$?ot:null}}},bt=(w,W,lt,q={})=>{let L=i.hand[w],ot=W.c.hand[w],$=ot.w>.4&&!q.B;Jt(L),i.hand[w]={...ot,w:$?1:0,k:null,g0:L.g,g:L.g,ramp:0,skip:$?null:i.B.arm[w],fly:{a:0,u:0,bad:0,A:Gc(i.B.T,i.B.arm[w],l(w),1),B:q.B||(()=>Gc(W.B.T,W.B.arm[w],l(w))),t0:i.t,dur:lt,fold:.5,...q,to:$?ot:null}}},Wt=(w,W=.12)=>{let lt=[0,1].filter(q=>!Ut(i.foot[q],w.c.foot[q])||i.foot[q].fly).sort((q,L)=>w.c.foot[L].p[1]-w.c.foot[q].p[1]);return lt.forEach((q,L)=>{let ot=w.c.foot[q].p;o(W+L*.26,()=>vt([...ot],.36)),o(W+.1+L*.26,()=>Lt(q,w,.36))}),W+.46+Math.max(0,lt.length-1)*.26};i.load=(w,W,lt)=>{i.seed=Array.isArray(lt)?7:lt,i.route=Array.isArray(lt)?{...Vf(lt.length,7),spots:lt.map(L=>[L[0],L[1],L[2]||0,L[3]||""])}:Vf(w,lt),i.spots=i.route.spots,i.tiers=[...W],i.i=W.length-1,i.st=xm();for(let L=0;L<W.length;L++){let ot=Wc(i.route,L,W[L],i.st,W,i.seed);i.st=Hf(i.st,ot,W,i.spots.length),i.move=ot.type}r.length=0,Object.assign(i,{fly:null,shake:0,kick:h(0),slow:1,slowTo:1,dim:0,dimTo:0,zoom:0,zoomTo:0,cheer:0,dog:0,tremble:0,smile:0,pump:0,dangle:0,flash:0,flashT:1,busy:!1,glow:0,lastHit:null,blink:0,blinkAt:i.t+2,bag:h(0),holds:i.tiers.map(()=>({wob:0,up:1,spin:h(0),size:h(1)})),off:{p:Array(be).fill(0),v:Array(be).fill(0)}});let q=i.P=F(A(i.i,i.tiers,i.st));i.q=q.q,i.B=q.B,i.hand=q.c.hand.map(L=>({...L})),i.foot=q.c.foot.map(L=>({...L})),i.tq=Float64Array.from(q.q),i.q=Float64Array.from(q.q),i.vq=Pn(),i.edge=[],i.dt=0,i.hand.forEach((L,ot)=>{L.w||Tt(ot)}),H={t0:i.t-9,dur:1,a:q.q,b:q.q,v:Pn(),c:Pn(),e:Pn()},i.chest={p:[...q.B.T.C]},i.hip={p:[...q.B.T.H],was:q.B.T.H[0]},i.view=q.B.T.C,i.cam={p:[.2,i.view[1],0],v:[0,0,0]},i.shakeAt=i.t+6+Math.random()*4,j=i.t+2,i.hair=Array.from({length:5},(L,ot)=>({p:Ht(i.view,[0,.3-ot*.12,.4]),o:Ht(i.view,[0,.3-ot*.12,.4])})),vt(a(Math.min(i.i+1,w-1)),2),[i.yaw,i.pit]=ne(),i.head=Vc(i.B.T.R,ve()),Bt()};let Bt=()=>{z=null,i.plan={},V=i.i<i.spots.length-1?Y():null},ne=()=>{let w=i.lookTo;if(w==="cam")return[-1.5,.06];if(w==="crowd")return[1.4,-.05];if(w==="down")return[-.45,-.7];let W=i.B.T.R,lt=Ht(Ht(i.B.T.p,W[1],.62),W[2],-.12),q=he(ae(w,lt));return[ie(Math.atan2(q[0],Math.max(.25,-q[2])),-1.2,1.2),ie(Math.asin(q[1]),-.95,.8)]},se=(w,W,lt,q={})=>{let L=q.g||bi.relax,ot=()=>{let[$,dt,C,T=0,X=-.03]=W(w);return{d:he([$[0]*l(w),$[1],$[2]]),r:dt*ge,b:C,w:T,s:0,p:0,lift:X,fwd:0}};bt(w,{c:{hand:[{...p,g:L},{...p,g:L}]}},lt,{fold:.3,...q,B:ot})},ut=()=>[[.22,-.97,-.06],18,.32,.15],Tt=w=>se(w,ut,.01),Rt=()=>[[.78,.38,-.22+(i.pump?Math.sin(i.t*13)*.05:0)],48,1.25-(i.pump?Math.sin(i.t*13)*.22:0),0,.28],qt=(w,W=1)=>{let lt=i.t;return()=>{let q=i.B.T,L=l(w),ot=Math.sin((i.t-lt)*5.2+w*.9)*.16*W,$={p:Ht(q.H,Ht(Ht(q.P[0].map(C=>C*L*.17),[0,-1,0],1.12-w*.08),q.P[2],.12+ot)),w:0,edge:0},dt=Pn();return dt.set([0,0,0,0,0,0,0,0,0,.15,-.5,.15,-.5,0,0]),lo(q,Bc(n,q,dt,w,$),L)}};i.answer=(w,W,lt)=>{if(i.busy||i.i>=i.spots.length-1)return!1;i.busy=!0;let q=i.i+1,L=i.plan[w]?i.plan[w].m:Wc(i.route,q,w,i.st,i.tiers,i.seed,i.force),ot=Sv[L.type]||0,$=w?(w===5?.72:.56)+ot*.7:.5+ot,dt=(w?w===5?1.08:.92:.5)+ot,C=a(q),T=[.55,.6,.75,.8,1,1.35][w],X=Mv[w];i.move=L.type,vt(L.heel&&L.type==="heel"?[...L.heel.at,0]:L.toe&&L.type==="toe"?[...L.toe.at,0]:L.type==="high"?[...L.step.at,0]:C,.3),o(.32,()=>vt(C,dt)),i.view=Ht(i.view,[0,C[1]-(q?i.spots[q-1][1]:C[1]-.3),0]),e.move&&e.move(L.type,q);let pt=i.route.low[q],K=fm(n,i.B),ht=Float64Array.from(i.P.q);pt&&!["dyno","dead","lunge","short","high","heel","toe","match","swap","smear","campus"].includes(L.type)&&(ht[0]+=ie((pt[0]-K[0])*.7,-.14,.14),ht[1]-=X.sag,ht[2]+=X.sag*.4,xt(ht,X.push+.1));let J=()=>{let D=i.plan[w];if(!D)return o(.001,J);i.way=D;let Q=L.i,et=i.t-.09;D.beats.forEach((ct,wt)=>{let Pt=Math.max(0,ct.at-.09),Et=wt===D.beats.length-1,ft=[0,1];o(Pt,()=>{xt(ct.q,ct.dur,ct.rise||0),i.edge=ct.c.foot.map(_t=>_t.edge);let nt=0,Dt=ct.swap?[L.up,1-L.up]:ct.first===1?[1,0]:ft;for(let _t of Dt){let Ot=ct.c.foot[_t];if(Ot.w<.5?i.foot[_t].fly&&!i.foot[_t].fly.to&&!ct.cut&&wt&&!Et:Ut(i.foot[_t],Ot))continue;let oe=(ct.foot??(Et?.1:.04))+nt;nt+=ct.gap||(ct.swap?.1:0),o(oe,()=>Lt(_t,ct,ct.step||Math.max(.24,Math.min(.5,ct.dur-oe-.06)),Ot.w<.5&&ct.cut?{B:qt(_t),dur:.3}:{fold:Ot.w<.5?.15:.35}))}ct.leave&&o(ct.leave-ct.at,()=>{ft.forEach(_t=>Lt(_t,ct,.3,{B:qt(_t,1.3),to:null})),i.dangle=1})}),ct.hand!==void 0&&(ct.both?[0,1]:[ct.who??Q]).forEach((Dt,_t)=>{let Ot=ct.hand[Dt]??ct.hand;o(Math.max(0,Ot-.09),()=>bt(Dt,ct,ct.end?ct.end-Ot:ct.air||X.hand,{fold:ct.rush?.25:.5,done:()=>{Et&&!_t?it(D,Dt):Et||e.grab&&e.grab(q,1,.3,i.hand[Dt].p)}}))})})};if(z={t:w,m:L},o(.09,J),w){let D=L.i;i.fly={k:q,t:w,t0:i.t+.1+ot*.5,dur:$-.1-ot*.5,from:[C[0]+(D?2.4:-2.4)*.7,C[1]-2.6,9],to:C},w>=4&&(i.dimTo=w===5?1:.45),o($,()=>{i.fly=null,i.tiers[q]=w,i.holds[q]={wob:0,up:0,spin:{p:[w===5?-7:-3.2],v:[0]},size:{p:[1.45],v:[-4]}},i.shake=T,i.kick.v[0]-=2.6*T,i.flash=1,i.flashT=w,i.lastHit={p:C,at:i.t,t:w},i.holds.forEach((Q,et)=>{et!==q&&(Q.wob=.5*T)}),i.dog=1,w===5?(i.slow=.3,o(.16,()=>{i.slowTo=1}),i.zoomTo=1):w===4&&(i.zoomTo=.5),e.hit&&e.hit(q,w,T,C),W&&W()})}let it=(D,Q)=>{let et=D.rest,ct=l(L.i);V=null,i.i=q,i.P=et,i.st=D.end;let wt;if(!w)return Ct(D);if(i.hand[Q].k=q,i.holds[q].size.v[0]-=2.4,i.glow=T,rt(T),w===4&&(i.tremble=1),e.grab&&e.grab(q,w,T,i.hand[Q].p),lt&&lt(),It(1,-1.5*X.give),It(2,.6*X.give),It(3,ct*.7*X.give),D.beats.swing){let Et=D.beats.swing;i.dangle=1,xt(Et.q,.4),[0,1].forEach(ft=>Lt(ft,Et,.4,{fold:0,to:null})),o(.4,()=>{xt(et.q,.72),[0,1].forEach(ft=>Lt(ft,et,.34,{B:qt(ft,.8),to:null,fold:0}))}),o(.62,()=>{i.dangle=0}),wt=.62+at(et,.62)}else{let Et=D.beats.keep||0;i.edge=et.c.foot.map(ft=>ft.edge),xt(et.q,X.sit+.12+Et),wt=Wt(et,.1+Et)}let Pt=[0,1].find(Et=>et.c.hand[Et].w>.5&&(et.c.hand[Et].k!==i.hand[Et].k||If(et.c.hand[Et].p,i.hand[Et].p)>.02)&&Et!==Q);Pt!==void 0&&!i.hand[Pt].fly&&(o(.34,()=>{vt(et.c.hand[Pt].p,.4),bt(Pt,et,.4,{done:()=>{i.hand[Pt].k=q,e.grab&&e.grab(q,1,.5,i.hand[Pt].p)}})}),wt=Math.max(wt,.8)),w===5&&o(1,()=>{let Et=1-Q;if(!i.hand[Et].w||i.hand[Et].fly)return;let ft=i.hand[Et];vt("cam",1.8),se(Et,Rt,.4,{g:bi.fist,done:()=>{i.pump=1,rt(1),o(.8,()=>{i.pump=0,vt(ft.p,.4),bt(Et,et,.42,{done:()=>{i.hand[Et].k=ft.k}})})}})}),(w===4||w===3)&&o(.95,()=>vt("cam",1)),o(1.1,()=>{i.dimTo=0,i.zoomTo=0}),o(Math.max(wt,w===5?2.75:1.1),yt)},at=(D,Q)=>(o(Q,()=>Wt(D,0)),.8),yt=()=>{i.busy=!1,Bt(),j=i.t+1.5},Ct=D=>{let Q=D.rest,et=L.i,ct=l(et),wt=D.beats.swing;i.shake=.5,i.kick.v[0]-=1.4,i.dog=.8,i.tiers[q]=0,i.holds[q]={wob:0,up:0,spin:h(0),size:h(1)},e.miss&&e.miss(q,i.hand[et].p),W&&W(),lt&&lt(),vt("down",.7);let Pt=.42;if(se(et,()=>[[.86,-.42+Math.sin(i.t*8)*.06,.12],-12,.75+Math.sin(i.t*9)*.12,-.3],.34,{fold:0}),L.type==="slap"){let Et=Float64Array.from(Q.q);Et[1]-=.04,Et[2]+=.1,Et[3]+=ct*.3,xt(Et,.4)}else Pt=L.type==="barn"?.72:.62,xt(wt.q,L.type==="barn"?.55:.34),L.type==="barn"?[0,1].forEach(Et=>{wt.c.foot[Et].w<.5&&Lt(Et,wt,.5,{to:null,fold:0})}):(L.type==="pop"&&(i.off.v[1]-=1.2),[0,1].forEach(Et=>{wt.c.foot[Et].w<.5&&Lt(Et,wt,.26,{B:qt(Et,1.2),to:null,fold:.1})}),i.dangle=1,o(Pt,()=>{i.dangle=0}));o(Pt,()=>{xt(Q.q,.62),o(.1,()=>Wt(Q,.04));let Et=Q.c.hand[et];vt(Et.p,.3),o(.06,()=>bt(et,Q,.44,{done:()=>{i.hand[et].k=q,e.grab&&e.grab(q,1,.4,i.hand[et].p)}}))}),o(Pt+1,yt)};return!0};let Ft=()=>{let[w,W]=i.hand;return i.i<0?1:w.w<.9||W.w<.9||w.fly||W.fly?-1:w.p[1]<W.p[1]?0:1};i.top=()=>{if(i.busy)return;let w=Ft();if(w<0)return;let W=i.hand[w];i.busy=!0,i.cheer=1.4,i.dog=1,i.smile=1,vt("cam",2.6),se(w,Rt,.42,{g:bi.fist,done:()=>{i.pump=1,o(1.8,()=>{if(i.pump=0,i.i<0){Tt(w),i.busy=!1;return}bt(w,i.P,.42,{done:()=>{i.hand[w].k=W.k,i.busy=!1}})})}})};let le=w=>{let W=i.busy?-1:Ft();if(W<0)return!1;i.busy=!0;let lt=l(W),q=i.hand[W],L=i.hand[1-W].p,ot=Float64Array.from(i.P.q);i.i>=0&&(ot[0]+=ie((L[0]-ot[0])*.28,-.12,.12),ot[1]-=.02,ot[3]-=lt*.1,xt(ot,.7));let $=0,dt=T=>Ht(T.H,Ht(Ht(T.P[0].map(X=>X*lt*.06),T.P[1],.05),T.P[2],.3)),C=w?()=>[[.4,-.7,.56],-72,1.18+($?Math.sin((i.t-$)*16)*.05:0),-.1]:()=>{let T=$?Math.min(1,(i.t-$)*3):0;return[[.28,-.95,.06],20+Math.sin(i.t*23)*9*T,.34+Math.sin(i.t*23+1)*.1*T,.2+Math.sin(i.t*23)*.3*T]};return o(i.i>=0?.22:0,()=>{vt(w?"down":a(Math.min(i.i+1,i.spots.length-1)),1),se(W,C,.5,{fold:.4,done:()=>{if($=i.t,w)for(let T=0;T<3;T++)o(.1+T*.16,()=>e.chalk&&e.chalk(dt(i.B.T)));o(w?.62:1.3,()=>{if(i.i<0){Tt(W),i.busy=!1;return}vt(q.p,.5),xt(i.P.q,.6),bt(W,i.P,.46,{done:()=>{i.hand[W].k=q.k,i.busy=!1}})})}})}),!0};i.chalk=()=>le(1),i.shakeOut=()=>le(0);function Gt(w){for(let[W,lt]of[[i.hand,0],[i.foot,1]])W.forEach((q,L)=>{if(q.fly||!q.w)return;q.sore=Bf(w,q,L,lt,d)>3?(q.sore||0)+1:0;let ot=lt?"leg":"arm",$=w[ot][L],dt=w[ot][L]=Of(n,w.T,$,L,lt,q,d);if(q.sore<2&&(dt===$||If(dt.held,q.p)<.03))return;let C={...q,sore:0},T={c:{hand:[C,C],foot:[C,C]},B:w};i.regrips=(i.regrips||0)+1,lt?Lt(L,T,.2,{fold:.12}):bt(L,T,.2,{fold:.15,done:()=>{i.hand[L].k=C.k}})})}function de(w){for(let W of[i.hand,i.foot])W.forEach((lt,q)=>{let L=lt.fly;if(!L)return;let ot=L.u=Math.min(1,L.u+i.dt/L.dur*(L.to&&L.u>.4&&w<L.t0+L.dur+.3?ie(1.2-L.bad*.3,.1,1):1));if(L.to&&ot<1)lt.ramp=kn(.3,.97,ot);else if(L.to){let $=W[q]={...L.to,a:lt.a,l:lt.l};W===i.foot&&$.on==="hold"&&e.step&&e.step($.p),L.done&&L.done()}else if(ot>=1&&L.done){let $=L.done;L.done=null,$()}});i.foot.forEach((W,lt)=>{let q=i.edge[lt];!W.fly&&q!==void 0&&W.edge!==q&&(W.edge+=ie(q-W.edge,-i.dt*6,i.dt*6))})}function pe(w,W){i.foot.forEach((lt,q)=>{let L=lt.fly;if(!L)return;let ot=L.u;L.to&&(L.bad=Bf(w,lt,q,1,d)),w.leg[q]=lm(n,w.T,q,L.A,L.to?lo(w.T,w.leg[q],l(q)):L.B(),nm(ot),L.fold*Math.sin(Math.PI*ot),L.to?w.leg[q].toe:null,d),L.to||(lt.skip=w.leg[q])}),i.hand.forEach((lt,q)=>{let L=lt.fly;if(!L)return;let ot=L.u;L.to&&(L.bad=Bf(w,lt,q,0,d));let $=L.to?bi.open:lt.g0,dt=L.to?L.to.g:L.g||bi.relax;w.arm[q]=cm(n,w.T,q,L.A,L.to?Gc(w.T,w.arm[q],l(q)):L.B(),nm(ot),L.fold*Math.sin(Math.PI*ot),lt.part,d,L),L.to||(lt.skip=w.arm[q]),lt.g=ot<.3?hn(lt.g0,L.to?$:dt,ot/.3):ot<.7?L.to?$:dt:L.to?hn($,dt,(ot-.7)/.3):dt})}i.step=w=>{i.slow=Oe(i.slow,i.slowTo,1-Math.exp(-w*5));let W=i.dt=w*i.slow;i.t+=W;let lt=i.t;de(lt);for(let J=0;J<r.length;J++)if(r[J][0]<=lt){let it=r[J][1];r.splice(J--,1),it()}if(V){z&&!i.plan[z.t]&&(V=B(z.t,i.plan,z.m),z=null);let J=N(),it=i.busy?5:3;do V.next().done&&(V=null);while(V&&N()-J<it)}let q=(J,it,at)=>{i[J]=Oe(i[J],it,1-Math.exp(-W*at))};q("shake",0,6),q("dim",i.dimTo,7),q("zoom",i.zoomTo,4),q("cheer",0,1.1),q("dog",0,.8),q("tremble",0,.9),q("smile",i.t<i.lookHold&&i.lookTo==="cam"?1:.15,3),q("flash",0,6),q("glow",0,3),f(i.kick,[0],420,11,W);for(let J of i.holds)J.wob*=Math.exp(-W*5),J.up=Math.min(1,J.up+W*2.5),f(J.spin,[0],150,15,W),f(J.size,[1],320,17,W);if(!i.busy&&lt>j){j=lt+2.4+Math.random()*1.8,Z=-Z;let J=Float64Array.from(i.P.q),it=.5+Math.random()*.5;J[0]+=Z*.055*it,J[1]-=.02*it,J[3]+=Z*.1*it,J[5]-=Z*.03*it,xt(J,1.5),Math.random()<.5&&vt(a(Math.min(i.i+1,i.spots.length-1)),1.6)}if(!i.busy&&i.i>=0&&lt>i.shakeAt&&(i.shakeAt=lt+8+Math.random()*6,le(Math.random()<.3)),lt>i.lookHold){let J=Math.min(i.i+1,i.spots.length-1),it=Math.random();vt(it<.55?a(J):it<.7?"cam":it<.85?"crowd":a(Math.max(0,i.i)),1.4+Math.random()*2)}f(i.off,Array(be).fill(0),95,15,W);let L=Pn();for(let J=0;J<be;J++)L[J]=tt(H,J,lt)[0]+i.off.p[J];let ot=Math.sin(lt*2.1);L[6]+=ot*.012,L[1]+=ot*.004,i.tremble>.02&&(L[13]+=Math.sin(lt*61)*i.tremble*.03,L[0]+=Math.sin(lt*73)*i.tremble*.004);let $=Float64Array.from(i.q);for(let J=0;J<be;J++)$[J]+=L[J]-i.tq[J];let dt={q:Pn(),w:Pn()},C=i.calm*Math.min(2,1/60/Math.max(W,.001));for(let J=0;J<be;J++){let it=eT[J]**2,at=it*C;dt.q[J]=(L[J]*it+$[J]*at)/(it+at),dt.w[J]=Math.sqrt(it+at)}let T={hand:i.hand,foot:i.foot},X=Zs(n,$,T,d,dt,2,1e-4);X.cost>2&&(X=Zs(n,X.q,T,d,dt,4,.01));for(let J=0;J<be;J++)i.vq[J]=(X.q[J]-i.q[J]-L[J]+i.tq[J])/Math.max(W,.001);i.tq=L,i.q=X.q,i.B={T:X.B.T,leg:[...X.B.leg],arm:[...X.B.arm]},i.hand.forEach((J,it)=>{J.skip||(J.a=i.B.arm[it].t2,J.l=i.B.arm[it].lat)}),Gt(i.B),pe(i.B,lt),i.hand.forEach((J,it)=>{J.fly&&(i.B.arm[it]=Of(n,i.B.T,i.B.arm[it],it,0,J,d))}),i.foot.forEach((J,it)=>{J.fly&&(i.B.leg[it]=Of(n,i.B.T,i.B.leg[it],it,1,J,d))}),i.cost=X.cost,X.cost>2&&(H.t0+=W*Math.min(.85,(X.cost-2)/8)),i.chest.p=X.B.T.C,i.hip.p=X.B.T.H;let pt=(i.hip.p[0]-i.hip.was)/Math.max(W,.001);i.hip.was=i.hip.p[0],f(i.bag,[-ie(pt,-3,3)*.28+Math.sin(lt*.9)*.05],70,5,W);{let[J,it]=ne(),at=i.q[3]+i.q[8],yt=(Q,et,ct)=>Q+ie((et-Q)*(1-Math.exp(-W*9)),-ct*W,ct*W);i.yaw=ie(yt(i.yaw,J,6),at-1.12,at+1.12),i.pit=yt(i.pit,it,4.5);let Ct=Vc(i.B.T.R,ve()),D=8*W;i.head=i.head?Ct.map((Q,et)=>i.head[et]+ie(Q-i.head[et],-D,D)):Ct}lt>i.blinkAt&&(i.blink=1,i.blinkAt=lt+1.6+Math.random()*3),i.blink=Math.max(0,i.blink-W*7);let K=i.fly,ht=[i.chest.p[0]*.3+.12,i.view[1],0];if((K||i.lastHit&&lt-i.lastHit.at<.7)&&(ht[1]+=.2),f(i.cam,ht,26,10,W),i.hairRoot){let J=i.hair;J[0].p=[...i.hairRoot];for(let it=1;it<J.length;it++){let at=J[it],yt=ae(at.p,at.o);at.o=[...at.p],at.p=Ht(Ht(at.p,yt,.93),[Math.sin(lt*1.3+it)*.02,-9,0],W*W);let Ct=ae(at.p,J[it-1].p),D=si(Ct)||1;at.p=Ht(J[it-1].p,Ct,.125/D)}}return W},i.still=()=>{i.hairRoot&&i.hair.forEach((w,W)=>{w.p=Ht(i.hairRoot,[0,-.125*W,0]),w.o=[...w.p]})};let ve=()=>{let w=Math.cos(i.pit);return[Math.sin(i.yaw)*w,Math.sin(i.pit),-Math.cos(i.yaw)*w]};return i.body=()=>({B:i.B,head:i.head,grip:i.hand.map(w=>w.g),flex:i.foot.map((w,W)=>w.on==="mat"?ie(-i.q[10+W*2],0,.6):w.on==="wall"?.35:0),hair:i.hair.map(w=>w.p),bag:i.bag.p[0]}),i.ground=d,i.tilt=c,i.at=a,i.try=(w,W,lt,q)=>{i.load(7,w,lt),i.force=q;let L=St(W);return i.force=null,L},i}var ri=Uint8Array,co=Uint16Array,nT=Int32Array,wv=new ri([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Tv=new ri([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),iT=new ri([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Av=function(s,t){for(var e=new co(31),n=0;n<31;++n)e[n]=t+=1<<s[n-1];for(var i=new nT(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)i[r]=r-e[n]<<5|n;return{b:e,r:i}},Ev=Av(wv,2),Rv=Ev.b,sT=Ev.r;Rv[28]=258,sT[258]=28;var Cv=Av(Tv,0),rT=Cv.b,YT=Cv.r,ym=new co(32768);for(Pe=0;Pe<32768;++Pe)Ts=(Pe&43690)>>1|(Pe&21845)<<1,Ts=(Ts&52428)>>2|(Ts&13107)<<2,Ts=(Ts&61680)>>4|(Ts&3855)<<4,ym[Pe]=((Ts&65280)>>8|(Ts&255)<<8)>>1;var Ts,Pe,Xc=(function(s,t,e){for(var n=s.length,i=0,r=new co(t);i<n;++i)s[i]&&++r[s[i]-1];var a=new co(t);for(i=1;i<t;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(e){o=new co(1<<t);var l=15-t;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=t-s[i],u=a[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[ym[u]>>l]=c}else for(o=new co(n),i=0;i<n;++i)s[i]&&(o[i]=ym[a[s[i]-1]++]>>15-s[i]);return o}),qc=new ri(288);for(Pe=0;Pe<144;++Pe)qc[Pe]=8;var Pe;for(Pe=144;Pe<256;++Pe)qc[Pe]=9;var Pe;for(Pe=256;Pe<280;++Pe)qc[Pe]=7;var Pe;for(Pe=280;Pe<288;++Pe)qc[Pe]=8;var Pe,Iv=new ri(32);for(Pe=0;Pe<32;++Pe)Iv[Pe]=5;var Pe;var aT=Xc(qc,9,1);var oT=Xc(Iv,5,1),vm=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Vi=function(s,t,e){var n=t/8|0;return(s[n]|s[n+1]<<8)>>(t&7)&e},_m=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},lT=function(s){return(s+7)/8|0},cT=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new ri(s.subarray(t,e))};var hT=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Hi=function(s,t,e){var n=new Error(t||hT[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Hi),!e)throw n;return n},uT=function(s,t,e,n){var i=s.length,r=n?n.length:0,a=i*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,x=t.m,m=t.n;if(!i||h&&!d)return o?new ri(0):e.subarray(0,t.b||0);o&&(e=new ri(i*3));var g=function(Bt){var ne=e.length;if(Bt>ne){var se=new ri(Math.max(ne*2,Bt));se.set(e),e=se}};do{if(!d){h=Vi(s,u,1);var v=Vi(s,u+1,3);if(u+=3,v)if(v==1)d=aT,p=oT,x=9,m=5;else if(v==2){var S=Vi(s,u,31)+257,_=Vi(s,u+10,15)+4,A=S+Vi(s,u+5,31)+1;u+=14;for(var P=new ri(A),R=new ri(19),N=0;N<_;++N)R[iT[N]]=Vi(s,u+N*3,7);u+=_*3;for(var F=vm(R),B=(1<<F)-1,Y=Xc(R,F,1),N=0;N<A;){var H=Y[Vi(s,u,B)];u+=H&15;var b=H>>4;if(b<16)P[N++]=b;else{var z=0,V=0;for(b==16?(V=3+Vi(s,u,3),u+=2,z=P[N-1]):b==17?(V=3+Vi(s,u,7),u+=3):b==18&&(V=11+Vi(s,u,127),u+=7);V--;)P[N++]=z}}var j=P.subarray(0,S),Z=P.subarray(S);x=vm(j),m=vm(Z),d=Xc(j,x,1),p=Xc(Z,m,1)}else Hi(1);else{var b=lT(u)+4,M=s[b-4]|s[b-3]<<8,E=b+M;if(E>i){l&&Hi(0);break}c&&g(f+M),e.set(s.subarray(b,Math.min(E,b+e.length-f)),f),t.b=f+=M,t.p=u=E*8,t.f=h;continue}if(u>a){l&&Hi(0);break}}c&&g(f+131072);for(var tt=(1<<x)-1,xt=(1<<m)-1,St=u;;St=u){var z=d[_m(s,u)&tt],It=z>>4;if(u+=z&15,u>a){l&&Hi(0);break}if(z||Hi(2),It<256)e[f++]=It;else if(It==256){St=u,d=null;break}else{var rt=It-254;if(It>264){var N=It-257,vt=wv[N];rt=Vi(s,u,(1<<vt)-1)+Rv[N],u+=vt}var Ut=p[_m(s,u)&xt],Jt=Ut>>4;Ut||Hi(3),u+=Ut&15;var Z=rT[Jt];if(Jt>3){var vt=Tv[Jt];Z+=_m(s,u)&(1<<vt)-1,u+=vt}if(u>a){l&&Hi(0);break}c&&g(f+131072);var Lt=f+rt;if(f<Z){var bt=r-Z,Wt=Math.min(Z,Lt);for(bt+f<0&&Hi(3);f<Wt;++f)e[f]=n[bt+f]}for(;f<Lt;++f)e[f]=e[f-Z]}}t.l=d,t.p=St,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=p,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&o?cT(e,0,f):e.subarray(0,f)};var fT=new ri(0);var dT=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&Hi(6,"invalid gzip data");var t=s[3],e=10;t&4&&(e+=(s[10]|s[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!s[e++]);return e+(t&2)},pT=function(s){var t=s.length;return(s[t-4]|s[t-3]<<8|s[t-2]<<16|s[t-1]<<24)>>>0};function Pv(s,t){var e=dT(s),n=s.length-e-8,i=pT(s);return(n<0||i>n*1032)&&Hi(6,"invalid gzip data"),uT(s.subarray(e,-8),{i:2},t&&t.out||new ri(i),t&&t.dictionary)}var mT=typeof TextDecoder<"u"&&new TextDecoder,gT=0;try{mT.decode(fT,{stream:!0}),gT=1}catch{}function Sm(s){let t=Pv(new Uint8Array(s)),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),i=n.S/2,r=n.v,a=new ArrayBuffer(r*n.S+n.i*2+2),o=new Int16Array(a),l=4+e,c=(h,u,f)=>{let d=0;for(let p=0;p<h;p++)d=d+(t[l+p]|t[l+h+p]<<8)&65535,o[u+p*f]=d;l+=h*2};for(let h=0;h<i;h++)c(r,h,i);return c(n.i,r*i,1),{b:a,h:n}}function Xf(s){let{b:t,h:e}=Sm(s),n=e.v,i=0,r=24,a=new Float32Array(n*3),o=new Int8Array(n*4),l=new Uint16Array(n*2),c=new Uint8Array(n*4),h=new Uint8Array(n*4),u=new Uint8Array(n*4),f=new Int16Array(t,i,n*r/2),d=new Int8Array(t,i,n*r),p=new Uint8Array(t,i,n*r),x=new Uint16Array(t,i,n*r/2);for(let v=0;v<n;v++){let b=v*r,M=b>>1;for(let E=0;E<3;E++)a[v*3+E]=f[M+E]/e.s,o[v*4+E]=d[b+8+E];c[v*4]=p[b+6],c[v*4+1]=p[b+7],l[v*2]=x[M+6],l[v*2+1]=x[M+7];for(let E=0;E<4;E++)h[v*4+E]=p[b+16+E],u[v*4+E]=p[b+20+E]}let m=new re,g=(v,b,M,E)=>m.setAttribute(v,new xe(b,M,E));return g("position",a,3),g("normal",o,4,!0),g("uv",l,2,!0),g("ao",c,4,!1),g("bi",h,4),g("bw",u,4,!0),m.setIndex(new xe(new Uint16Array(t,n*r,e.i),1)),{g:m,h:e}}var Yc="vec3 qr(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); } void bend(vec4 a0, vec4 a1, vec4 b0, vec4 b1, vec4 c0, vec4 c1, vec4 d0, vec4 d1, vec4 w, inout vec3 p, inout vec3 n){ w.yzw*=sign(vec3(dot(a0,b0),dot(a0,c0),dot(a0,d0))+1e-9); vec4 r=a0*w.x+b0*w.y+c0*w.z+d0*w.w, d=a1*w.x+b1*w.y+c1*w.z+d1*w.w; float l=1./length(r); r*=l; d*=l; p=qr(r,p)+2.*(r.w*d.xyz-d.w*r.xyz+cross(r.xyz,d.xyz)); n=qr(r,n); }",Yn=[[1,0,0],[0,1,0],[0,0,1]],Mm=(s,t,e)=>nn(he(hn(s[1],t[1],e)),hn(s[2],t[2],e));function qf(s){let t=s.joints,e=Uf(t),n=Object.fromEntries(s.bones.map((d,p)=>[d,p])),i=d=>d in n,r=new Float32Array(s.bones.length*8),a={},o=(d,p,x,m,g)=>{let v=[0,0,0,0,0,0,0,0,0];for(let R=0;R<3;R++)for(let N=0;N<3;N++)v[R*3+N]=m[0][R]*p[0][N]+m[1][R]*p[1][N]+m[2][R]*p[2][N];let b=[0,1,2].map(R=>g[R]-v[R*3]*x[0]-v[R*3+1]*x[1]-v[R*3+2]*x[2]);a[d]={m:v,t:b};let M=v[0]+v[4]+v[8],E,S,_,A;if(M>0){let R=Math.sqrt(M+1)*2;A=R/4,E=(v[7]-v[5])/R,S=(v[2]-v[6])/R,_=(v[3]-v[1])/R}else if(v[0]>v[4]&&v[0]>v[8]){let R=Math.sqrt(1+v[0]-v[4]-v[8])*2;A=(v[7]-v[5])/R,E=R/4,S=(v[1]+v[3])/R,_=(v[2]+v[6])/R}else if(v[4]>v[8]){let R=Math.sqrt(1+v[4]-v[0]-v[8])*2;A=(v[2]-v[6])/R,E=(v[1]+v[3])/R,S=R/4,_=(v[5]+v[7])/R}else{let R=Math.sqrt(1+v[8]-v[0]-v[4])*2;A=(v[3]-v[1])/R,E=(v[2]+v[6])/R,S=(v[5]+v[7])/R,_=R/4}let P=n[d]*8;r[P]*E+r[P+1]*S+r[P+2]*_+r[P+3]*A<0&&(E=-E,S=-S,_=-_,A=-A),r[P]=E,r[P+1]=S,r[P+2]=_,r[P+3]=A,r[P+4]=.5*(b[0]*A+b[1]*_-b[2]*S),r[P+5]=.5*(b[1]*A+b[2]*E-b[0]*_),r[P+6]=.5*(b[2]*A+b[0]*S-b[1]*E),r[P+7]=-.5*(b[0]*E+b[1]*S+b[2]*_)},l=(d,p)=>{let{m:x,t:m}=a[d];return[0,1,2].map(g=>x[g*3]*p[0]+x[g*3+1]*p[1]+x[g*3+2]*p[2]+m[g])},c=[".L",".R"].map(d=>{let p=R=>t[R+d],x=p("upperarm01"),m=p("lowerarm01"),g=p("wrist"),v=p("upperleg01"),b=p("lowerleg01"),M=p("foot"),E=(R,N)=>he(ae(N,R)),S=E(x,m),_=E(m,g),A=xv(t,d),P=i("finger2-1"+d)&&[1,2,3,4,5].map(R=>[1,2,3].map(N=>{let F=p(`finger${R}-${N}`),B=N<3?p(`finger${R}-${N+1}`):t[`finger${R}-3${d}^`];return{a:F,R:nn(E(F,B),A.R[2])}}));return{s:d,sh:x,el:m,wr:g,hj:v,kn:b,an:M,toe:p("toe3-1"),t1:S,t2:_,e:ye(ae(m,hn(x,g,.5)),he(ae(g,x))),HD:A,F:P,k1:E(v,b),k2:E(b,M)}}),h=[0,2.8,.1],u=Yn;function f(d){let{T:p,leg:x,arm:m}=d.B,g=p.P;for(let F of["root","pelvis.L","pelvis.R"])o(F,Yn,e.H0,p.P,p.H);e.SP.forEach((F,B)=>o(F,Yn,t[F],p.sp[B].R,p.sp[B].p));let[v,b]=d.head||Vc(p.R,d.look),M=d.tip||0,E=F=>Ae(p.R,We(We(We(F,[0,0,1],M),[1,0,0],b),[0,1,0],-v)),S=Yn.map(E),_=Mm(p.R,S,.3),A=Mm(p.R,S,.62),P=Ht(p.p,Ae(p.R,ae(t.neck01,t.spine01))),R=Ht(P,Ae(_,ae(t.neck02,t.neck01)));o("neck01",Yn,t.neck01,_,P),o("neck02",Yn,t.neck02,A,R);let N=Ht(R,Ae(A,ae(t.head,t.neck02)));if(o("head",Yn,t.head,S,N),u=S,t.knot&&(h=l("head",t.knot)),i("tail1")){let F=d.hair,B=.47/3,Y=[Xe([0,-1,0],[0,0,1]),[0,-1,0],[0,0,1]],H=p.R[2],z=[h];for(let V=1;V<4;V++){let j=F?Ht(F[Math.min(V,F.length-1)],ae(h,F[0])):Ht(z[V-1],[0,-1,.1],B);V===1&&(j=Ht(j,S[2],.05));let Z=ke(ae(j,p.C),H),tt=.2;Z<tt&&(j=Ht(j,H,tt-Z)),z.push(Ht(z[V-1],he(ae(j,z[V-1])),B))}for(let V=0;V<3;V++)o("tail"+(V+1),Y,[t.knot[0],t.knot[1]-V*B,t.knot[2]+.03],nn(he(ae(z[V+1],z[V])),S[2]),z[V])}if(i("bag")){let F=p.P,B=(d.bag||0)*1.3;o("bag",Yn,t.bag,nn(he(Ht(F[1],F[0],B)),F[2]),Ht(p.H,Ae(F,ae(t.bag,e.H0))))}c.forEach((F,B)=>{let Y=B?1:-1,H=F.s,z=m[B],V=Yn.map(Gt=>Ae(p.R,We(We(Gt,[0,0,1],Y*z.lift),[0,1,0],Y*z.fwd)));o("clavicle"+H,Yn,t["clavicle"+H],V,z.cl);let j=Gt=>ws(Ae(V,F.t1),z.t1,Ae(V,Gt)),Z=ye(j(F.e),z.t1),tt=Ys(Z,ye(z.e,z.t1),z.t1),xt=nn(F.t1,F.e),St=Gt=>nn(z.t1,We(Z,z.t1,tt*Gt)),It=St(.3),rt=Yn.map(Gt=>Ae(It,In(xt,Gt)));o("shoulder01"+H,Yn,F.sh,Mm(V,rt,.35),z.sh),o("upperarm01"+H,xt,F.sh,It,z.sh),o("upperarm02"+H,xt,F.sh,St(.85),z.sh);let vt=nn(F.t2,F.e),Ut=nn(z.t2,z.e),Jt=ye(F.HD.R[2],F.t2),Lt=Ys(Ae(Ut,In(vt,Jt)),ye(z.R[2],z.t2),z.t2),bt=Gt=>nn(z.t2,We(Ut[2],z.t2,Lt*Gt));if(o("lowerarm01"+H,vt,F.el,bt(.22),z.el),o("lowerarm02"+H,vt,F.el,bt(.78),z.el),o("wrist"+H,F.HD.R,F.wr,z.R,z.wr),F.F)for(let Gt of vv(F.HD,d.grip?d.grip[B]:bi.relax)){let de=F.F[Gt.f][Gt.n],pe=ve=>Ae(z.R,[ve[0]*Y,ve[1],ve[2]]);o(`finger${Gt.f+1}-${Gt.n+1}${H}`,de.R,de.a,nn(pe(Gt.t),pe(Gt.z)),Ht(z.wr,pe(Gt.a)))}let Wt=x[B],Bt=ye(ws(Ae(p.P,F.k1),Wt.t1,Ae(p.P,[0,0,-1])),Wt.t1),ne=Ys(Bt,ye(Wt.e,Wt.t1),Wt.t1),se=nn(F.k1,[0,0,-1]),ut=Gt=>nn(Wt.t1,We(Bt,Wt.t1,ne*Gt));o("upperleg01"+H,se,F.hj,ut(.5),Wt.hj),o("upperleg02"+H,se,F.hj,ut(.92),Wt.hj);let Tt=nn(F.k2,[0,0,-1]),Rt=nn(Wt.t2,Wt.e),qt=Ae(Wt.F,ye([0,0,-1],F.k2)),Ft=ie(Ys(Rt[2],ye(qt,Wt.t2),Wt.t2),-.6,.6);o("lowerleg01"+H,Tt,F.kn,Rt,Wt.kn),o("lowerleg02"+H,Tt,F.kn,nn(Wt.t2,We(Rt[2],Wt.t2,Ft*.6)),Wt.kn),o("foot"+H,Yn,F.an,Wt.F,Wt.an);let le=d.flex?d.flex[B]:0;o("toe"+H,Yn,F.toe,le?Wt.F.map(Gt=>We(Gt,Wt.F[0],le)):Wt.F,l("foot"+H,F.toe))})}return{dq:r,update:f,sk:e,J:t,H:c.map(d=>d.HD),get hairRoot(){return h},get head(){return u},joint:l}}function Lv(s){let{b:t,h:e}=Sm(s),n=16,i=e.v,r=new Float32Array(i*3),a=new Int8Array(i*4),o=new Uint16Array(i*2),l=new Uint8Array(i*4),c=new Int16Array(t),h=new Int8Array(t),u=new Uint8Array(t),f=new Uint16Array(t);for(let p=0;p<i;p++){let x=p*n;for(let m=0;m<3;m++)r[p*3+m]=c[x/2+m]/e.s,a[p*4+m]=h[x+8+m];l[p*4]=u[x+6],o[p*2]=f[x/2+6],o[p*2+1]=f[x/2+7]}let d=new re;return d.setAttribute("position",new xe(r,3)),d.setAttribute("normal",new xe(a,4,!0)),d.setAttribute("uv",new xe(o,2,!0)),d.setAttribute("ao",new xe(l,4)),d.setIndex(new xe(new Uint16Array(t,i*n,e.i),1)),{g:d,h:e}}function bm(s,t,e,n=3.3){let i=new Te(t,e);return i.frustumCulled=!1,i.renderOrder=n,i.matrixAutoUpdate=!1,s.sc.add(i),i}function Dv(s,t,e){let n=[],i=[],r=[],a=[];t.forEach((l,c)=>{l.forEach((h,u)=>{n.push(...h),r.push(0,0,1),i.push(u===1||u===2?1:0,u>1?1:0)}),a.push(c*4,c*4+1,c*4+2,c*4,c*4+2,c*4+3)});let o=new re;return o.setAttribute("position",new kt(n,3)),o.setAttribute("normal",new kt(r,3)),o.setAttribute("uv",new kt(i,2)),o.setAttribute("ao",new Di(new Uint8Array(n.length/3*4),4)),o.setIndex(a),bm(s,o,e,8)}function Nv(s,t,e,n,i=5){let r=Ss,a=new Float32Array(t*3),o=new Float32Array(t);for(let h=0;h<t;h++){for(let u=0;u<3;u++)a[h*3+u]=s.R(e[u][0],e[u][1]);o[h]=s.rnd()}let l=new r.BufferGeometry;l.setAttribute("position",new r.BufferAttribute(a,3)),l.setAttribute("b",new r.BufferAttribute(o,1));let c=new r.Points(l,new r.ShaderMaterial({transparent:!0,depthWrite:!1,blending:r.AdditiveBlending,uniforms:s.U,vertexShader:`attribute float b; uniform float uT; uniform vec2 uRes; varying float a; void main(){ vec3 p=position+vec3(sin(uT*.11+b*40.),sin(uT*.17+b*70.)*.7-mod(uT*.03+b,1.)*.4,cos(uT*.13+b*50.))*.5; a=.35+.65*pow(.5+.5*sin(uT*(.6+b)+b*60.),2.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uRes.y*${(i/1e3).toFixed(4)}*(.5+b)*6./-m.z; }`,fragmentShader:`precision highp float; varying float a; void main(){ float r=length(gl_PointCoord-.5)*2.; ${n} }`}));return c.frustumCulled=!1,c.renderOrder=8,s.sc.add(c),c}var xT=(s,t,e)=>{let n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5;return n-Math.floor(n)},wm=(s,t,e)=>{let n=Math.floor(s),i=Math.floor(t),r=Math.floor(e),a=f=>f*f*(3-2*f),o=a(s-n),l=a(t-i),c=a(e-r),h=(f,d,p)=>f+(d-f)*p,u=(f,d,p)=>xT(n+f,i+d,r+p);return h(h(h(u(0,0,0),u(1,0,0),o),h(u(0,1,0),u(1,1,0),o),l),h(h(u(0,0,1),u(1,0,1),o),h(u(0,1,1),u(1,1,1),o),l),c)},Uv=(s,t)=>{let e=t*(s.length-1),n=Math.min(s.length-2,Math.floor(e)),i=e-n,r=a=>s[Math.max(0,Math.min(s.length-1,a))];return s[0].map((a,o)=>{let l=r(n-1)[o],c=r(n)[o],h=r(n+1)[o],u=r(n+2)[o];return .5*(2*c+(h-l)*i+(2*l-5*c+4*h-u)*i*i+(3*c-l-3*h+u)*i*i*i)})};function Tm(s,t,e,n=.012){let i=[],r=[],a=[];for(let l=0;l<=s;l++)for(let c=0;c<=t;c++){let[h,u,f,d=1,p=0]=e(l/s,c/t),x=Math.min(1,f*14);if(i.push(h+(wm(h*7+3,u*7,f*7)-.5)*n*2.4*x,u+(wm(h*7,u*7+9,f*7)-.5)*n*2.4*x,f+(wm(h*9,u*9,f*9+5)-.5)*n*x),r.push(d*255,0,p*255,0),l<s&&c<t){let m=l*(t+1)+c,g=m+t+1;a.push(m,g,m+1,g,g+1,m+1)}}let o=new re;return o.setAttribute("position",new kt(i,3)),o.setAttribute("ao",new Di(r,4)),o.setIndex(a),o.computeVertexNormals(),o}var Fv=(s,t)=>{let e=s.attributes.normal,n=e.count/(t+1);for(let i=0;i<n;i++){let r=i*(t+1),a=r+t,o=[e.getX(r)+e.getX(a),e.getY(r)+e.getY(a),e.getZ(r)+e.getZ(a)],l=Math.hypot(...o)||1;e.setXYZ(r,o[0]/l,o[1]/l,o[2]/l),e.setXYZ(a,o[0]/l,o[1]/l,o[2]/l)}return s},vT=s=>{let t=s.index.array;for(let e=0;e<t.length;e+=3){let n=t[e];t[e]=t[e+1],t[e+1]=n}return s.computeVertexNormals(),s},Yf=(s,t,e,n=.5,i)=>vT(Tm(Math.max(26,s.length*3),30,(r,a)=>{let o=Math.sin((a-.5)*Math.PI),l=Math.pow(Math.max(0,1-o*o),n*.5),[c,h,u,f]=Uv(s,r);return[o*t,c*(.34+.66*l)+e*(1-l)+(i?i(r)*o*o:0),h*l,u,f*l]})),$c=(s,t=20,e=40)=>Fv(Tm(t,e,(n,i)=>{let r=i*6.2832;return s(n,Math.cos(r),Math.sin(r),r)}),e);function Lr(s,t,e,n=0,i=.046){let r=Fv(Tm(5,12,(o,l)=>{let c=-l*6.2832,h=[[.052,-.02,1],[.052,.012,1],[.04,.016,1],[.026,.014,.5],[.022,-.012,.12],[0,-.012,.1]][Math.round(o*5)];return[Math.cos(c)*h[0],Math.sin(c)*h[0],h[1],h[2]]},0),12);{let o=r.index.array;for(let l=0;l<o.length;l+=3){let c=o[l];o[l]=o[l+1],o[l+1]=c}for(let l=0,c=r.attributes.normal;l<c.count*3;l++)c.array[l]*=-1}let a=r.attributes.ao;for(let o=0;o<a.count;o++)a.setY(o,1);return r.scale(i/.046,i/.046,1),r.rotateX(n),r.translate(s,t,e),r}function $s(s){let t=[],e=[],n=[],i=[],r=0;for(let o of s)t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),n.push(...o.attributes.ao.array),i.push(...[...o.index.array].map(l=>l+r)),r+=o.attributes.position.count;let a=new re;return a.setAttribute("position",new kt(t,3)),a.setAttribute("normal",new kt(e,3)),a.setAttribute("ao",new Di(n,4)),a.setIndex(i),a}var Zc=s=>()=>s().scale(.86,.86,.86),Ov={1:Zc(()=>$s([Yf([[-.27,0,.55,0],[-.285,.08,.7,0],[-.235,.2,.85,0],[-.145,.295,.95,0],[-.045,.35,1,.2],[.03,.36,1,.8],[.064,.328,1,1],[.04,.29,.85,1],[-.04,.268,.4,.5],[-.115,.235,.12,.2],[-.142,.18,.06,.1],[-.115,.125,.05,.1],[-.02,.1,.05,.1],[.13,.092,.1,0],[.185,.1,.8,.2],[.27,.094,1,.1],[.315,.045,1,0],[.32,0,.9,0]],.45,-.02,.62,s=>.15*Math.exp(-(((s-.36)/.13)**2))+.09*Math.max(0,s-.6)/.4),Lr(0,.235,.108,.05)])),2:Zc(()=>$s([$c((s,t,e)=>{let n=Math.cos(s*3.1416*.5),i=Math.sin(s*3.1416*.5),r=e*i,a=t*i,o=.092+.115*r*r+.02*Math.sin(r*5+1);return[a*o*1.02,r*.435,n*.3*(.95+.1*r)+.12*Math.min(1,(1-s)*12),.55+.45*Math.min(1,(1-s)*4),Math.exp(-r*r*3)*.9]}),Lr(0,.22,.395,.1)])),3:Zc(()=>$s([$c((s,t,e,n)=>{let i=Math.sin(s*1.5708),r=Math.cos(s*1.5708),a=1+.025*Math.sin(n*3+1);return[t*i*.462*a,e*i*.33*a,r*.25+.06*Math.min(1,(1-s)*10),.5+.5*Math.min(1,(1-s)*4),Math.max(0,e*i+.25)*.9]}),Lr(.02,-.12,.285,.28)])),4:Zc(()=>$s([Yf([[-.18,0,.55,0],[-.185,.07,.75,0],[-.12,.175,.95,0],[-.01,.238,1,.2],[.06,.266,1,.8],[.09,.262,1,1],[.092,.23,.95,1],[.082,.17,.8,.9],[.084,.1,.7,.5],[.1,.05,.8,.2],[.105,0,.7,0]],.47,0,1.05),Lr(0,-.075,.19,.35)])),5:Zc(()=>$s([$c((s,t,e,n)=>{let i=1+.05*Math.sin(n*2+.6)+.03*Math.sin(n*5),[r,a,o,l]=Uv([[.325,0,.55,0],[.32,.07,.75,0],[.285,.15,.95,0],[.23,.215,1,.2],[.175,.256,1,.8],[.14,.262,1,1],[.115,.238,.8,1],[.102,.18,.35,.6],[.096,.1,.12,.2],[.05,.08,.06,0],[0,.08,.05,0]],1-s),c=1+(i-1)*Math.min(1,Math.max(0,(r-.12)*8));return[t*r*c,e*r*c,a,o,l]},26,40),Lr(0,.22,.2,-.6,.03)]))},Bv=[()=>$s([$c((s,t,e)=>{let n=Math.sin(s*1.5708),i=Math.cos(s*1.5708);return[t*n*.15,e*n*.11,i*.1+.01,.5+.5*Math.min(1,(1-s)*4),.3]},8,18)]),()=>$s([Yf([[-.12,0,.55,0],[-.12,.06,.8,0],[-.05,.12,1,0],[.03,.13,1,.7],[.05,.1,.95,1],[.055,0,.7,0]],.42,.02,.6),Lr(.2,-.05,.1,.3,.036)]),()=>$s([$c((s,t,e,n)=>{let i=Math.sin(s*1.5708),r=Math.cos(s*1.5708),a=1+.16*Math.cos(3*n+.5);return[t*i*.27*a,e*i*.27*a,r*.15+.01,.5+.5*Math.min(1,(1-s)*4),Math.max(0,e*i)*.6]},10,30),Lr(.04,-.04,.155,.1,.038)])],zv=()=>Yf([[-.075,0,.6,0],[-.07,.045,.8,0],[-.03,.085,.95,0],[.02,.1,1,.2],[.045,.092,1,.5],[.052,.06,.95,.5],[.056,0,.75,0]],.125,0,.8);var Nr=16,Am=7,Dr=Nr+1+Am,_T=8,Zf=Math.cos,Fe=Math.sin,Ur=({sx:s=0,dy:t=0,up:e=0,ln:n=0,hy:i=0,sy:r=0,look:a=[0,0],hands:o,feet:l=[[-.19,-.24],[.19,-.3]]})=>({q:[s,1.55-t+e,-.03+n*.35,i,.02+n*.8,0,.03+n*.5,0,r-i,.22,-e*3,.22,-e*3,0,0],look:[Fe(a[0])*Zf(a[1]),Fe(a[1]),-Zf(a[0])*Zf(a[1])],c:{hand:o.map(([c,h,u])=>{let f=he(h),d=ye(u,f);return{p:[c[0],c[1]+e,c[2]],R:[Xe(f,d),f,d],part:[0,.06,0],w:1,give:.9,hang:1,out:.15,load:0}}),foot:l.map(([c,h])=>({p:[c,e,h],w:1,edge:0,load:1}))}}),Em=(s,t=0,e=0)=>[[s*.42+e,1.42,-.08+t],[s*.05,-1,-.12],[s,0,-.1]],yT=(s,t=0)=>[[s*.3+t,1.6,-.02],[-s*.7,-.5,-.3],[s*.5,.3,.8]],MT={watch:s=>{let t=Fe(s),e=t*.05;return Ur({sx:e,hy:t*.06,sy:t*.1,look:[.08*Fe(s*2),.3+.06*Zf(s)],hands:[[[.1+e,1.94,-.36],[1,.22,.1],[0,.3,-1]],[[-.13+e,1.84,-.42],[-1,.12,.15],[0,.3,-1]]]})},talk:s=>{let t=Fe(s),e=ie(Fe(s*3)*1.4),n=-t*.06;return Ur({sx:n,sy:.12*Fe(s*2),look:[.12*Fe(s*2+1),.02+.1*Fe(s*3)],hands:[yT(-1,n),[[.38+.1*Fe(s*3)*e,1.62+e*.42,-.42-e*.08],[.25+.3*Fe(s*3),.5+e*.6,-.9],[.3,.4,.7]]]})},listen:s=>{let t=.07*Fe(s);return Ur({sx:t,hy:-.08*Fe(s),look:[-.1+.15*Fe(s+1),.05*Fe(s*4)],hands:[Em(-1,0,t),Em(1,.03*Fe(s),t)]})},rail:s=>{let t=.06*Fe(s);return Ur({sx:t,ln:.3,dy:.03,sy:.08*Fe(s),look:[.25*Fe(s)-.1,-.16+.06*Fe(s*2)],hands:[[[0,1.8,-.62],[.9,0,-.4],[0,1,0]],[[.14,1.84,-.64],[-.8,.05,-.5],[0,1,0]]],feet:[[-.18,-.14],[.2,-.2]]})},belay:s=>{let t=(Fe(s*2)+1)/2,e=.04*Fe(s);return Ur({sx:e,dy:.03,ln:-.04,look:[.05*Fe(s),.66],hands:[[[-.1,2+t*.22,-.4],[.1,1,-.25],[-.6,0,-.7]],[[.14,1.5-t*.1,-.4],[-.2,-.6,-.8],[.9,.1,0]]]})},phone:s=>{let t=-.05*Fe(s);return Ur({sx:t,look:[.05,-.42+.4*ie(Fe(s)*3-1.9)],hands:[[[-.1,1.88,-.42],[.5,.5,-.7],[-.4,-.4,-.7]],[[.12,1.9,-.42],[-.45,.5,-.7],[.4,-.4,-.7]]]})}},ST=(s,t)=>{let e=Math.abs(Fe(s)),n=t%3,i=(a,o=0)=>[[a*(.46+.06*Fe(s*2)),2.96+e*.08+o,-.1],[a*.15,1,0],[a*.5,0,.8]],r=a=>[[a*(.05+.1*Math.abs(Fe(s*2))),2.1,-.48],[-a*.2,.7,-.6],[a,.1,.2]];return Ur({dy:.07-e*.07,look:[0,.3],up:n===0?e*.09:0,sx:.02*Fe(s),hands:n===0?[i(-1),i(1)]:n===1?[r(-1),r(1)]:[Em(-1),i(1,.02)]})},ai=[[0,"talk",2.45,0,-4.6,2.5,0],[1,"listen",3.75,0,-4.9,-2.3,.3],[2,"rail",4,4.6,-7.95,3,.1],[3,"rail",5.35,4.6,-7.95,3.35,.55],[4,"belay",-5.1,0,-6.6,.7,.2],[5,"watch",-3.95,0,-4.4,1.2,.6],[2,"phone",6.4,0,-9.4,2.6,.5],[4,"watch",4.7,9.6,-7.9,2.9,.8]];function kv(s,t,{g:e,h:n}){let i=n.bones.length,r=i*2,a=new Float32Array(r*Dr*ai.length*4),o={},l=ai.length;for(let z in e.attributes)o[z]=e.attributes[z];let c=n.people.map((z,V)=>{let j=n.groups.filter(It=>It[0][0]===String(V)),Z=j[0][1],tt=j[j.length-1][1]+j[j.length-1][2],xt=1e9,St=0;for(let It=Z;It<tt;It++){let rt=e.index.array[It];xt=Math.min(xt,rt),St=Math.max(St,rt)}return{a:Z,b:tt,lo:xt,n:St-xt+1}}),h={},u=[],f=0,d=ai.reduce((z,V)=>z+c[V[0]].n,0);for(let z in o)h[z]=new o[z].array.constructor(d*o[z].itemSize);ai.forEach(([z],V)=>{let j=c[z];for(let Z in o){let tt=o[Z].itemSize;h[Z].set(o[Z].array.subarray(j.lo*tt,(j.lo+j.n)*tt),f*tt)}for(let Z=0;Z<j.n;Z++)h.ao[(f+Z)*4+1]=V;for(let Z=j.a;Z<j.b;Z++)u.push(e.index.array[Z]-j.lo+f);f+=j.n});let p=new re;for(let z in o)p.setAttribute(z,new xe(h[z],o[z].itemSize,o[z].normalized));p.setIndex(u);let x=[];{let z=0;ai.forEach(([V])=>{let j=c[V].b-c[V].a;x.push([z,j]),z+=j})}let m=new an(new Uint16Array(a.length),r,Dr*l,_n,qn);m.minFilter=m.magFilter=Ue;let g=(function*(){let z=new Float64Array(be).fill(1.2);z[1]=4,z[2]=3,z[13]=z[14]=.4;for(let V=0;V<l;V++){let[j,Z]=ai[V],tt=qf({joints:n.people[j],bones:n.bones}),xt=n.people[j]["upperleg01.L"][1]/1.54,St=null;for(let It=0;It<Dr;It++){let rt=It<=Nr?MT[Z](It/Nr*6.2832):ST((It-Nr-1)/(Am-1)*3.1416,V);for(let Jt of[...rt.c.hand,...rt.c.foot])Jt.p=Jt.p.map(Lt=>Lt*xt);for(let Jt of[0,1,2])rt.q[Jt]*=xt;let vt={q:Float64Array.from(rt.q),w:z},Ut;for(let Jt=St?It===Nr+1?6:1:7;Jt--;)Ut=Zs(tt.sk,St||vt.q,rt.c,()=>-50,vt,1,.001),St=Ut.q,yield;tt.update({B:Ut.B,look:rt.look}),a.set(tt.dq,(V*Dr+It)*r*4)}}for(let V=0;V<a.length;V++)m.image.data[V]=Ha.toHalfFloat(a[V]);m.needsUpdate=!0})(),v={value:ai.map(z=>new Se(z[2],z[3],z[4],z[5]))},b={value:ai.map(()=>new Se)},M=`attribute vec4 bi, bw; uniform sampler2D uB; uniform vec4 uP[${l}], uQ[${l}]; ${Yc} void bone(float b, vec4 Q, out vec4 r, out vec4 d){ vec2 k=1./vec2(${r}.,${Dr*l}.); float x=(b*2.+.5)*k.x, y=(Q.x+.5)*k.y, z=(Q.z+.5)*k.y; r=texture2D(uB,vec2(x,y)); d=texture2D(uB,vec2(x+k.x,y)); if(Q.y>.01){ vec4 s=texture2D(uB,vec2(x,z)), e=texture2D(uB,vec2(x+k.x,z)); float f=dot(r,s)<0.?-Q.y:Q.y; r=r*(1.-Q.y)+s*f; d=d*(1.-Q.y)+e*f; } }`,E=new Te(p,s.mat(t.folk,{uniforms:{uB:{value:m},uP:v,uQ:b},pars:M,vert:"int id=int(ao.y+.5); vec4 P=uP[id], Q=uQ[id], a0,a1,b0,b1,c0,c1,d0,d1; bone(bi.x,Q,a0,a1); bone(bi.y,Q,b0,b1); c0=d0=a0; c1=d1=a1; if(bw.z>.02) bone(bi.z,Q,c0,c1); if(bw.w>.02) bone(bi.w,Q,d0,d1); bend(a0,a1,b0,b1,c0,c1,d0,d1,bw,transformed,objectNormal); float c=cos(P.w), s=sin(P.w); mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c); transformed=Y*transformed+P.xyz; objectNormal=Y*objectNormal;"}));E.frustumCulled=!1,E.renderOrder=3,E.visible=!1,s.sc.add(E);let S=null;if(t.under){let z=new xi(1,1).rotateX(-Math.PI/2),V=new ce;S=new xs(z,s.mat(t.under,{attr:" ",inst:1,blend:ei,lift:1}),l),ai.forEach((j,Z)=>S.setMatrixAt(Z,V.makeScale(1.7,1,1.3).setPosition(j[2]-.12,j[3]+.02,j[4]))),S.frustumCulled=!1,S.visible=!1,S.renderOrder=3.4,s.sc.add(S)}let _=ai.map(()=>0),A=new mi,P=new ce,R=new Ke(new U,2),N=[E.material],F=1,B=0,Y=0,H=!1;return{mesh:E,cast:ai,tx:m,work:g,show(){H=E.visible=!0,S&&(S.visible=!0)},update(z,V,j,Z){if(Y+=V,!H||B++%F)return;Z&&(A.setFromProjectionMatrix(P.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse)),p.groups.length=0,ai.forEach((xt,St)=>{R.center.set(xt[2],xt[3]+1.6,xt[4]),A.intersectsSphere(R)&&p.addGroup(...x[St],0)}),E.material=N);let tt=Y;Y=0,ai.forEach((xt,St)=>{let It=j.cheer>.25+St%4*.07&&j.lastHit&&j.t-j.lastHit.at>.12+St*.37%1*.3?1:0;_[St]+=ie(It-_[St],-tt*1.8,tt*4);let rt=_[St]*_[St]*(3-2*_[St]),vt=(z/_T+xt[6])%1*Nr,Ut=Math.abs((z*2.6+St*.37)%2-1)*(Am-1);b.value[St].set(St*Dr+vt,rt,St*Dr+Nr+1+Ut,0)})},slower(){return F>1?!1:(F=2,!0)}}}var $f=[0,"#f6c21c","#ff7a2b","#1fb898","#f0428f","#5c2bdf"].map(s=>new Yt().setStyle(s||"#000",di)),Gv=[.5,.55,.65,.75,.95,1.4],ss=-2.3,ho=1.32,Vv=15.5,rs=(s,t)=>{let e=t-3.3;return e<-.4?0:e>.4?e*.17:.17*(e+.4)*(e+.4)/1.6},Cm=11,Jc=()=>(Cm=Cm*16807%2147483647)/2147483647,oi=(s,t)=>s+Jc()*(t-s),Rm="float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }";async function Im(s,t,e,n={}){var po;Cm=11;let i=new Oc({canvas:s,antialias:!0,stencil:!1,powerPreference:"high-performance"}),r=Math.min(devicePixelRatio||1,2),a=1;i.setPixelRatio(r),i.outputColorSpace=di,i.autoClear=!0,i.info.autoReset=!1,i.sortObjects=!0;let o=new ms,l=new Qe(t.fov,1,.5,80);o.background=new Yt().setStyle(t.back,di);let c={uHall:{value:null},uFolk:{value:null}},h=y=>{let I=new an(new Uint8Array(y),1,1);return I.needsUpdate=!0,I},u=y=>createImageBitmap(new Blob([y]),{premultiplyAlpha:"none"}).catch(async()=>{let I=new Image;return I.src=URL.createObjectURL(new Blob([y],{type:"image/webp"})),await I.decode(),I}),f=async(y,I,G)=>{let O=new Ve(await u(await e(y)));return O.flipY=!1,O.premultiplyAlpha=!1,O.colorSpace=yi,I&&(O.wrapS=O.wrapT=fi),O.anisotropy=G||1,O.needsUpdate=!0,O},d=async(y,I,G)=>{let O=await u(await e(y)),k=O.width,st=O.height,mt=Math.ceil(st/512);if(!k||typeof ImageBitmap>"u"||!(O instanceof ImageBitmap)){let zt=new Ve(O);return Object.assign(zt,{flipY:!1,premultiplyAlpha:!1,needsUpdate:!0,anisotropy:G||1}),I&&(zt.wrapS=zt.wrapT=fi),{t:zt,steps:[()=>i.initTexture(zt)]}}let gt=new _a(k,st);Object.assign(gt,{magFilter:Ue,minFilter:ni,generateMipmaps:!0,anisotropy:G||1}),I&&(gt.wrapS=gt.wrapT=fi);let At=await Promise.all(Array.from({length:mt},(zt,Kt)=>createImageBitmap(O,0,Kt*st/mt,k,st/mt,{premultiplyAlpha:"none"})));return O.close(),{t:gt,steps:[()=>i.initTexture(gt),...At.map((zt,Kt)=>()=>{let ue=new Ve(zt);ue.flipY=!1,ue.premultiplyAlpha=!1,gt.generateMipmaps=Kt===mt-1,i.copyTextureToTexture(ue,gt,null,new Mt(0,Kt*st/mt)),zt.close()})]}},p=e("climber.bin").then(Xf);await Promise.all(t.pics.map(async([y,,I,,G])=>{c[y]={value:G?await f(G,I):h([128,128,255,255])},i.initTexture(c[y].value)}));let x=1024,m=new on(x,x,{depthBuffer:!0});m.depthTexture=new gi(x,x,ys),m.depthTexture.compareFunction=eo,m.depthTexture.minFilter=m.depthTexture.magFilter=Ue;let g=new ms,v=new U(...t.light).normalize(),b=new Qi(-3.1,3.1,3.1,-3.1,1,16),M=(y,I)=>new yn({colorWrite:!1,side:En,vertexShader:y,fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",...I}),E=M("void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }"),S={uShadow:{value:m.depthTexture},uSM:{value:new ce},uL:{value:v},uCam:{value:new U},uT:{value:0},uHit:{value:new Se(0,0,9,0)},uRes:{value:new Mt(1,1)},uDot:{value:5},uDim:{value:0},uFlash:{value:0},...c},_=`precision highp float; precision highp sampler2DShadow; uniform sampler2DShadow uShadow; uniform sampler2D ${[...t.pics.map(y=>y[0]),"uHall","uFolk"].join(", ")}; uniform vec3 uL, uCam; uniform float uT, uDot, uDim, uFlash; uniform vec2 uRes; varying vec3 vN, vW, vS; varying vec2 vUv; varying vec4 vA;
${Rm}
float shadow(float soft){ vec3 s=vS; if(s.x<.01||s.x>.99||s.y<.01||s.y>.99) return 1.; s.z-=.0016; float r=soft/${x}.; float a=0.; a+=texture(uShadow,s+vec3(-.9*r,.3*r,0)); a+=texture(uShadow,s+vec3(.35*r,.95*r,0)); a+=texture(uShadow,s+vec3(.9*r,-.35*r,0)); a+=texture(uShadow,s+vec3(-.3*r,-.9*r,0)); return a*.25; }
`,A=`uniform vec4 uHit; float rip(vec2 p){ float r=distance(p,uHit.xy); return r<3.5 ? -.11*uHit.w*exp(-uHit.z*4.-r*.7)*cos(r*3.4-uHit.z*17.)*clamp(uHit.z*7.-r+1.,0.,1.) : 0.; }
`,{g:P,h:R}=await p,N=qf(R),F={value:N.dq},B=`attribute vec4 bi, bw; uniform vec4 uB[${R.bones.length*2}]; ${Yc}`,Y="ivec4 J=ivec4(bi+.5)*2; bend(uB[J.x],uB[J.x+1],uB[J.y],uB[J.y+1],uB[J.z],uB[J.z+1],uB[J.w],uB[J.w+1],bw,transformed,objectNormal);";function H(y,I={}){return new yn({uniforms:{...S,...I.skin?{uB:F}:{},...I.uniforms},side:I.side??Fi,transparent:!!I.blend,depthWrite:!I.blend,blending:I.blend||ei,polygonOffset:!!I.lift,polygonOffsetFactor:-2,polygonOffsetUnits:-2,defines:I.defines||{},vertexShader:`${I.attr||"attribute vec4 ao;"} ${I.skin?B:""} uniform mat4 uSM; uniform vec3 uCam; uniform float uT; uniform vec2 uRes; varying vec3 vN, vW, vS; varying vec2 vUv; varying vec4 vA;
${Rm}
${A}${I.pars||""}
void main(){ vec3 objectNormal=normal; vec3 transformed=position; vA=vec4(${I.attr?"0.":"ao/255."}); ${I.nouv?"vUv=position.xy;":"vUv=uv;"}${I.skin?Y:""}
${I.vert||""}
 vec4 w=modelMatrix*${I.inst?"instanceMatrix*":""}vec4(transformed,1.); vN=normalize(mat3(modelMatrix)*${I.inst?"mat3(instanceMatrix)*":""}objectNormal); ${I.world||""} vW=w.xyz; vS=(uSM*vec4(w.xyz+vN*.02,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*w; ${I.clip||""} }`,fragmentShader:(I.fpars||"")+_+t.glsl+y})}let z={T:Ss,U:S,pics:c,mat:H,gl:i,sc:o,wallZ:rs,XL:ss,XR:ho,TOP:Vv,rnd:Jc,R:oi,get:e,loadBin:Xf,COL:$f},V=[],j=[],Z=[],tt=[],xt=[],St=(y,I,G)=>{let O=V.length/3,k=62;for(let st=0;st<=k;st++)for(let mt=0;mt<=I;mt++){let gt=-.02+st/k*(Vv+.02),[At,zt,Kt,ue]=y(mt/I,gt);if(V.push(At,gt,zt),j.push(...ue),Z.push(Kt,gt),tt.push(G,0,0,0),mt<I&&st<k){let jt=O+st*(I+1)+mt,_e=jt+I+1;xt.push(jt,jt+1,_e,_e,jt+1,_e+1)}}},It=y=>y<2.9?0:y>3.7?.17:.17*(y-2.9)/.8,rt=(y,I)=>he([y[0],-It(I)*y[2],y[2]]);St((y,I)=>[ss+y*(ho-ss),rs(0,I),ss+y*(ho-ss),rt([0,0,1],I)],26,0),St((y,I)=>[ss-1.25+y*1.25,rs(0,I)-1.75*(1-y),ss-2.15*(1-y),rt(he([-.81,0,.58]),I)],6,1),St((y,I)=>[ho,rs(0,I)-y*.13,y,[1,0,0]],1,2),St((y,I)=>[ho-y*.3,rs(0,I)-.13-y*1.2,y,he([.9,0,.1])],1,3);let vt=new re;vt.setAttribute("position",new kt(V,3)),vt.setAttribute("normal",new kt(j,3)),vt.setAttribute("uv",new kt(Z,2)),vt.setAttribute("ao",new Di(tt,4)),vt.setIndex(xt);let Ut=ho-ss,Jt=8.5,Lt=new on(1024,2048,{depthBuffer:!1,generateMipmaps:!0,minFilter:ni,wrapS:fi,wrapT:fi}),bt=new ms,Wt=new Qi(-1,1,1,-1,0,1),Bt=new Te(new xi(2,2),new yn({uniforms:S,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){ p=vec2(${ss.toFixed(3)}+uv.x*${Ut.toFixed(3)},uv.y*${Jt}); gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`precision highp float; varying vec2 p; uniform sampler2D uWall;
${Rm}
${t.bake}`}));bt.add(Bt),S.uBake={value:Lt.texture};let ne=()=>{i.setRenderTarget(Lt),i.render(bt,Wt),i.setRenderTarget(null)};ne();let se=new Te(vt,H(t.wall,{fpars:`uniform sampler2D uBake; const vec3 PANEL=vec3(${ss.toFixed(3)},${(1/Ut).toFixed(6)},${(1/Jt).toFixed(6)});`,vert:"transformed.z += rip(position.xy);"}));se.frustumCulled=!1,se.renderOrder=2,o.add(se);let ut={},Tt={},Rt=t.ink&&((y,I={})=>H(t.ink,{side:gn,...I,uniforms:{uW:{value:y},...I.uniforms},pars:"uniform float uW;"+(I.pars||""),clip:t.inkClip,nouv:I.nouv})),qt=Rt&&Rt(t.holdInk||1,{nouv:1}),Ft=y=>H(t.hold,{nouv:1,uniforms:{uC:{value:y}},fpars:"uniform vec3 uC;"}),le=y=>{let I=new On;return ut[y]||(ut[y]=Ov[y]()),I.add(new Te(ut[y],Tt[y]||(Tt[y]=Ft($f[y])))),qt&&I.add(new Te(ut[y],qt)),I},Gt=8,de=Array.from({length:Gt},()=>{let y=new On,I=new On;return o.add(y),g.add(I),{g:y,s:I,t:0,h:null,d:null}}),pe=[],ve=t.quiet.map(y=>Ft(new Yt().setStyle(y,di)));for(let[y,I,G,O,k,st]of[[2,0,-1.95,1.35,.3,1],[0,1,-1.8,2,0,1.1],[1,2,-1.96,2.75,-.25,.9],[2,1,-1.98,4.35,1.2,.95],[0,2,-1.84,5.15,0,1.15],[1,0,-1.96,5.9,.3,.9],[0,0,-1.86,6.9,0,1],[2,2,-1.98,7.6,.4,.9]]){let mt=new Te(ut[po="q"+y]||(ut[po]=Bv[y]()),ve[I%ve.length]),gt=new On;gt.add(mt),qt&&gt.add(new Te(mt.geometry,qt)),gt.position.set(G,O,rs(G,O)),gt.rotation.set(It(O),0,k,"XYZ"),gt.scale.setScalar(st),o.add(gt);let At=new Te(mt.geometry,E);g.add(At),gt.updateMatrixWorld(),At.matrixAutoUpdate=!1,At.matrix.copy(gt.matrixWorld),pe.push({g:gt,s:At,p:[G,O,rs(G,O)],r:.3*st})}let w=zv(),W=[H(t.hold,{nouv:1,inst:1,uniforms:{uC:{value:new Yt().setStyle(t.chip,di)}},fpars:"uniform vec3 uC;"}),Rt&&Rt(t.holdInk||1,{nouv:1,inst:1}),M("void main(){ gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }")].map((y,I)=>{if(!y)return null;let G=new xs(w,y,24);return G.frustumCulled=!1,G.count=0,(I>1?g:o).add(G),G}),lt=()=>{let y=[...nt.route.low,...nt.route.high].filter(Boolean),I=new ce,G=new Wn;for(let O of W)O&&(O.count=Math.min(24,y.length),y.slice(0,24).forEach((k,st)=>O.setMatrixAt(st,I.makeRotationFromEuler(G.set(nt.tilt(k[1]),0,k[2]*ge)).setPosition(k[0],k[1],rs(k[0],k[1])))),O.instanceMatrix.needsUpdate=!0)},q=110,L=new Tr;L.setAttribute("position",new kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),L.setAttribute("normal",new kt([0,0,1,0,0,1,0,0,1,0,0,1],3)),L.setAttribute("uv",new kt([-1,-1,1,-1,1,1,-1,1],2)),L.setIndex([0,1,2,0,2,3]);let ot=new pi(new Float32Array(q*4),4),$=new pi(new Float32Array(q*4),4);L.setAttribute("a",ot),L.setAttribute("b",$);let dt=new Te(L,H(t.marks,{attr:"attribute vec4 a, b;",pars:"float wz(float y){ float k=y-3.3; return k<-.4?0.:k>.4?k*.17:.17*(k+.4)*(k+.4)/1.6; }",vert:"float c=cos(b.x), s=sin(b.x); vec2 q=mat2(c,s,-s,c)*(position.xy*a.zw)+a.xy; transformed=vec3(q,wz(q.y)+.006+rip(q)); vA=b;",blend:ei,lift:1}));dt.frustumCulled=!1,dt.renderOrder=3,o.add(dt);let C=Array.from({length:34},()=>Jc()<.55?[oi(-1.9,1.1),oi(.1,7.5),oi(.05,.16),oi(.03,.05),oi(-.9,.9),2,oi(.25,.8),Jc()]:[oi(-2,1.1),oi(1,8),oi(.18,.5),oi(.14,.4),oi(0,6),1,oi(.15,.4),Jc()]),T=()=>{let y=0,I=(G,O,k,st,mt,gt,At,zt)=>{y<q&&(ot.setXYZW(y,G,O,k,st),$.setXYZW(y++,mt,gt,At,zt))};for(let G of C)I(...G);for(let G of pe)G.g.visible&&I(G.p[0]-v.x*.06,G.p[1]-.05,G.r*1.5,G.r*1.4,0,0,.7,0);nt.spots.forEach((G,O)=>{let k=nt.tiers[O];if(!k){de[O].hid||I(G[0],G[1],.085,.085,0,3,1,0);return}let st=[0,.5,.3,.5,.5,.38][k],mt=[0,.36,.5,.4,.26,.38][k];I(G[0]+.02,G[1]+mt*.5,st*1.5,mt*1.6,O,1,.75,O*.37%1),I(G[0]-v.x*.1,G[1]-.07,st*1.32,mt*1.36,0,0,1,0)});for(let G of[...nt.route.low,...nt.route.high])G&&I(G[0]-v.x*.04,G[1]-.03,.22,.17,0,0,.8,0);L.instanceCount=y,ot.needsUpdate=$.needsUpdate=!0},X=R.groups.find(y=>y[0]==="hair");P.addGroup(0,X[1],0),P.addGroup(X[1],X[2],1);let pt=(y,I,G)=>{let O=new Te(P,y);return O.frustumCulled=!1,O.renderOrder=G,I.add(O),O},K=M(`attribute vec4 bi, bw; uniform vec4 uB[${R.bones.length*2}]; ${Yc} void main(){ vec3 transformed=position, objectNormal=normal; ${Y} gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.); }`,{uniforms:{uB:F}});if(pt([H(t.fig,{skin:1}),H(t.fig,{skin:1,side:En,defines:{HAIR:1}})],o,1),pt([K,K],g,0),Rt){let y=Rt(t.figInk||1,{skin:1});pt([y,y],o,1)}let ht=null,J=120,it=Array.from({length:J},()=>({p:[0,-99,0],v:[0,0,0],a:2,l:1,s:0,c:[1,1,1]})),at=0,yt=new re,Ct=new xe(new Float32Array(J*3),3),D=new xe(new Float32Array(J*4),4),Q=new xe(new Float32Array(J*3),3);yt.setAttribute("position",Ct),yt.setAttribute("b",D),yt.setAttribute("c",Q);let et={value:800},ct=new xr(yt,new yn({transparent:!0,depthWrite:!1,uniforms:{uH:et,...S},vertexShader:"attribute vec4 b; attribute vec3 c; varying vec4 vb; varying vec3 vc; varying float px; uniform float uH; void main(){ vb=b; vc=c; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; px=gl_PointSize=min(uH*.2,b.x*uH*1.5/-m.z); if(b.y<.01) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:`precision highp float; varying vec4 vb; varying vec3 vc; varying float px; uniform float uT; uniform vec2 uRes; uniform sampler2D uWall;
`+t.chalk}));ct.frustumCulled=!1,ct.renderOrder=9,o.add(ct);let wt=(y,I,G,O,k=[1,1,1],st=.4,mt=.9,gt=[0,0,.1],At=0)=>{for(let zt=0;zt<I*(t.puffs||1);zt++){let Kt=it[at++%J],ue=Math.random()*6.283,jt=Math.sqrt(Math.random())*G+At;Kt.p=Ht(y,[Math.cos(ue),Math.sin(ue),0],At),Kt.v=[Math.cos(ue)*jt+gt[0],Math.sin(ue)*jt+st+gt[1],Math.random()*gt[2]*G],Kt.a=0,Kt.l=mt*(.6+Math.random()*.8)*(t.life||1),Kt.s=O*(.5+Math.random())*(t.puffSize||1),Kt.c=k}},Pt=y=>1.38+.27*Gv[y],Et=new xi(1,1,16,16),ft=new Te(Et,H(t.star,{attr:" ",pars:"uniform vec4 uStar; float wz(float y){ float k=y-3.3; return k<-.4?0.:k>.4?k*.17:.17*(k+.4)*(k+.4)/1.6; }",vert:"float c=cos(uStar.w), s=sin(uStar.w); vec2 q=mat2(c,s,-s,c)*(position.xy*uStar.z)+uStar.xy; transformed=vec3(q,wz(q.y)+.012+rip(q));",blend:t.starBlend||ei,lift:1,uniforms:{uStar:S.uStar={value:new Se(0,0,1,0)},uAge:S.uAge={value:0},uTier:{value:new Yt}},fpars:"uniform float uAge; uniform vec3 uTier;"}));ft.frustumCulled=!1,ft.renderOrder=4,o.add(ft);let nt=bv(R.joints,rs,{move:(y,I)=>n.move&&n.move(y,I),hit:(y,I,G,O)=>{let k=Ht(O,[0,0,.16]),st=$f[I];wt(k,9+G*9,1+G,.13+G*.05,[1,1,1],.2,1,[0,0,.5],.3),t.shards&&wt(k,6+G*8,1.7+G,.035,[st.r,st.g,st.b],.4,.7,[0,0,.4],.5)},grab:(y,I,G,O)=>wt(Ht(O,[0,.02,.06]),6+G*6,.45,.12,[1,1,1],-.35,1),step:y=>wt(y,2,.3,.06,[1,1,1],.05,.6),miss:(y,I)=>wt(I,14,1,.1,[1,1,1],-.5,1.1),chalk:y=>{wt(y,6,.4,.14,[1,1,1],.4,1.3),n.chalk&&n.chalk()}});{let y=nt.answer,I=nt.step,G=null;nt.answer=(...O)=>nt.busy&&nt.i<nt.spots.length-1&&!nt.fly?(G=O,!0):y(...O),nt.step=O=>{if(I(G?Math.min(.05,O*2.6):O),G&&!nt.busy){let k=G;G=null,y(...k)}}}let Dt=0,_t="home",Ot=null,oe=0,Ee=0,as=4,Ze=[],uo=0,Nt=new U;function Vt(y){let I=nt,G=I.t;if(N.update(I.body()),I.hairRoot=N.hairRoot,de.forEach((st,mt)=>{let gt=I.tiers[mt]||0,At=I.holds[mt];if(mt>=I.spots.length){st.g.visible=st.s.visible=!1;return}if(st.t!==gt&&(st.h&&(st.g.remove(st.h),st.s.remove(st.d)),st.h=st.d=null,gt&&(st.h=le(gt),st.d=new Te(ut[gt],E),st.g.add(st.h),st.s.add(st.d)),st.t=gt,T()),st.h&&At){let zt=At.size.p[0];for(let Kt of[st.h,st.d])Kt.scale.set(zt*1.02,zt*1.02,2-zt),Kt.rotation.set(Math.sin(G*34+mt)*At.wob*.12,Math.cos(G*29+mt)*At.wob*.1,At.spin.p[0]+I.turnOf(mt)*ge)}}),I.fly){let st=I.fly;te!==st.t&&(Zt.clear(),Zt.add(le(st.t)),te=st.t);let mt=ie((G-st.t0)/st.dur),gt=mt*mt*(2-mt)*.4+mt*.6;Zt.visible=G>st.t0;let At=hn(st.from,st.to,gt);At[1]+=Math.sin(mt*3.14)*1.1,Zt.position.set(...At),Zt.rotation.set((1-mt)*5,(1-mt)*3,(1-mt)*9)}else Zt.visible=!1,te=0;let O=I.lastHit,k=O?G-O.at:9;S.uHit.value.set(O?O.p[0]:0,O?O.p[1]:0,Math.min(k,9),O&&k<1.2?Gv[O.t]:0),ft.visible=k<(t.starFor||.5),ft.visible&&(S.uStar.value.set(O.p[0],O.p[1],Pt(O.t)*(t.starSize||1)*(k<.1?.55+k*4.5:1),t.starTurn===0?0:O.at),S.uAge.value=k,ft.material.uniforms.uTier.value.copy($f[O.t])),ht&&ht.update(Dt,y,I,l)}let Zt=new On;Zt.visible=!1,o.add(Zt);let te=0;function Ne(y=s.clientWidth,I=s.clientHeight){y===oe&&I===Ee||!y||!I||(oe=y,Ee=I,i.setSize(y,I,!1),l.aspect=y/I,li(a))}function Ln(){Ne();let y=nt,I=y.t,G=Math.tan(l.fov*Math.PI/360),O=oe/Ee>1.1,k=t.view[_t]?t.view[_t](y,O):t.view.climb(y,O),st=Ot||{x:0,y:0,w:oe,h:Ee};as=Math.max(k.h*Ee/st.h,k.w*Ee/st.w)*(_t==="climb"?1-y.zoom*.06:1);let mt=as/(2*G),gt=y.shake*.045,At=(Math.sin(I*71)+Math.sin(I*113))*gt,zt=(Math.cos(I*83)+Math.sin(I*97))*gt,Kt=k.at[0]+At,ue=k.at[1]+zt,jt=t.drift||1;return l.position.set(Kt+k.dir[0]*mt+Math.sin(I*.19)*.42*jt,ue+k.dir[1]*mt+Math.sin(I*.27+1)*.16*jt,k.at[2]+(k.dir[2]??1)*mt),l.up.set(k.roll||0,1,0),l.lookAt(Kt,ue,k.at[2]),l.rotation.z+=y.kick.p[0]*.012,l.setViewOffset(oe,Ee,oe/2-st.x-st.w/2,Ee/2-st.y-st.h/2,oe,Ee),l.far=mt+60,l.updateProjectionMatrix(),l.updateMatrixWorld(),S.uCam.value.copy(l.position),k}function Zn(){if(!nt.cam)return;Ln();let y=(I,G)=>{let[O,k]=Jn(I),st=G*1.2*Ee/as+5;return Ze.some(mt=>O+st>mt.x&&O-st<mt.x+mt.w&&k+st>mt.y&&k-st<mt.y+mt.h)};for(let I of pe)I.g.visible=I.s.visible=!y(I.p,I.r);de.forEach((I,G)=>{I.hid=G<nt.spots.length&&y(nt.at(G),.08)}),T()}let Wi=new ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function $n(y){Ln();let I=nt,G=[0,I.chest.p[1]+.25,.2];b.position.set(G[0]+v.x*8,G[1]+v.y*8,G[2]+v.z*8),b.lookAt(...G),b.updateMatrixWorld(),S.uSM.value.copy(Wi).multiply(b.projectionMatrix).multiply(b.matrixWorldInverse),S.uT.value=Dt,S.uDim.value=I.dim,S.uFlash.value=I.flash;for(let k of de)k.s.position.copy(k.g.position),k.s.rotation.copy(k.g.rotation);let O=0;it.forEach((k,st)=>{if(k.a>1){D.setXYZW(st,0,0,0,0);return}O=1;let mt=y*I.slow;k.a+=mt/k.l;let gt=Math.exp(-mt*2.4);k.v[0]*=gt,k.v[1]=k.v[1]*gt-mt*.45,k.v[2]*=gt,k.p[0]+=k.v[0]*mt,k.p[1]+=k.v[1]*mt,k.p[2]+=k.v[2]*mt;let At=ie(k.a);Ct.setXYZ(st,...k.p),D.setXYZW(st,k.s*t.grow(At),1-At,At,st),Q.setXYZ(st,...k.c)}),ct.visible=!!O,O&&(Ct.needsUpdate=D.needsUpdate=Q.needsUpdate=!0),t.tick&&t.tick(Dt,I,z),i.info.reset(),i.setRenderTarget(m),i.clear(),i.render(g,b),i.setRenderTarget(null),i.render(o,l),uo++}let Jn=y=>(Nt.set(...y==="climber"?Ht(nt.chest.p,[0,-.35,0]):Array.isArray(y)?y:nt.at(y)).project(l),[(Nt.x+1)/2*oe,(1-Nt.y)/2*Ee]);function li(y){a=y,i.setViewport(0,0,oe*a,Ee*a),et.value=Ee*r*a,S.uRes.value.set(oe*r*a,Ee*r*a),S.uDot.value=(t.dot||5)*r*a;let I=s.style,G=(100-100*a).toFixed(2)+"%";I.transformOrigin="0 100%",I.transform=a<1?`scale(${1/a})`:"",I.clipPath=a<1?`inset(${G} ${G} 0 0)`:""}let fn=[],Fr=1,fo=(async()=>{for(let[mt,gt,At,zt]of t.pics.filter(Kt=>!Kt[5])){let{t:Kt,steps:ue}=await d(gt,At,zt);fn.push(...ue,()=>{c[mt].value.dispose(),c[mt].value=Kt,mt==="uWall"&&ne()})}let y=mt=>{let gt,At=0;fn.push(()=>{gt=mt();for(let zt of gt)zt.frustumCulled=!1,zt.visible=!1;i.compileAsync(o,l).then(()=>{At=1})},()=>{if(!At)return!1;for(let zt of gt)zt.visible=!0})},[I,G]=await Promise.all([e("hall.bin").then(Lv),d(...t.hallPic)]);fn.push(...G.steps),c.uHall.value=G.t,y(()=>t.hall(z,I));let[O,k]=await Promise.all([e("folk.bin").then(Xf),d(...t.folkPic)]),st;fn.push(...k.steps),c.uFolk.value=k.t,fn.push(()=>{st=kv(z,t,O),i.compileAsync(o,l).then(()=>{ht=st})},()=>{if(!ht)return!1;let mt=performance.now();do if(ht.work.next().done)return i.initTexture(ht.tx),ht.show(),!0;while(performance.now()-mt<5);return!1}),Fr=0})();fo.catch(()=>{Fr=0});let Jf=()=>{!fn.length||nt.busy||fn[0]()!==!1&&fn.shift()};return{sim:nt,items:pe,burst:Pt,rig:N,where:Jn,more:fo,left:()=>Fr+fn.length,finish:async()=>{for(await fo;fn.length;)fn[0]()!==!1?fn.shift():await new Promise(y=>setTimeout(y))},ready:async()=>{nt.load(7,[1,2,3,4,5],3),lt(),oe=Ee=0,Ne(s.clientWidth||64,s.clientHeight||64),Vt(0),i.compileAsync&&await i.compileAsync(o,l);let y=[];o.traverse(I=>{I.visible||(y.push(I),I.visible=!0)}),it[0].a=.5,$n(0),y.forEach(I=>{I.visible=!1}),it.forEach(I=>{I.a=2}),$n(0),i.getContext().finish()},load(y,I,G){nt.load(y,I,G),lt(),de.forEach((O,k)=>{let st=nt.spots[k];O.g.visible=O.s.visible=!!st,st&&(O.g.position.set(st[0],st[1],rs(st[0],st[1])),O.g.rotation.x=nt.tilt(st[1]),O.s.position.copy(O.g.position),O.s.rotation.copy(O.g.rotation))}),it.forEach(O=>{O.a=2}),Zn();for(let O=0;O<60;O++)nt.step(1/60),O%6===0&&Vt(0)},look(y,I,G=[]){_t=y,Ot=I,Ze=G,Zn()},put(){},wear(){},turn(){},chalk:()=>nt.chalk(),jug(){nt.holds[0]&&(nt.holds[0].spin.v[0]=60)},still(y=0){Vt(y),$n(y)},tick(y){nt.step(y),Jf(),Dt+=y,Vt(y),$n(y)},softer(){return a>.71?(li(a-.06),!0):!!ht&&ht.slower()},scale:()=>a,snap(){},info:()=>({...i.info.render,...i.info.memory}),dispose(){i.dispose(),i.forceContextLoss()},sc:o,cam:l,gl:i,kit:z,S:t}}var Pm={key:"b",fov:30,back:"#8d93b8",light:[1.05,.62,.8],drift:1.3,pics:[["uWall","b_wall.webp",1,1,"s_wall.webp"],["uFig","b_fig.webp",0,2,"s_fig.webp"],["uRel","b_fig_n.webp",0,1]],hallPic:["b_hall.webp",0,2],folkPic:["b_folk.webp",0,1],chip:"#aebfcb",view:{home:(s,t)=>({at:[t?.55:.1,2.62,.2],h:t?4.6:4.4,w:2.7,dir:[-.02,.1]}),climb:(s,t)=>({at:[s.cam.p[0]+(t?.18:.02),s.cam.p[1]-.64,.2],h:4.2,w:2.6,dir:[-.03,.05]}),right:s=>({at:[s.cam.p[0],s.cam.p[1]-.64,.35],h:4.15,w:2.6,dir:[.94,.04,.34]}),left:s=>({at:[s.cam.p[0],s.cam.p[1]-.64,.35],h:4.15,w:2.6,dir:[-.94,.04,.34]})},quiet:["#86b3cc","#e8d3b4","#6d9dbd"],grow:s=>.55+s*2.3,life:1.8,puffs:1.1,puffSize:1.7,shards:1,starFor:1.3,starSize:1.45,ink:"void main(){ vec2 p=vW.xy*vec2(9.,7.); float n=texture2D(uWall,p*.13).r; if(n<.27) discard; gl_FragColor=vec4(.20,.11,.16,1.); }",holdInk:1.25,figInk:1.35,inkClip:"{ vec3 e=mat3(viewMatrix)*vN; vec2 d=normalize(e.xy+1e-5); float k=.35+1.1*vn(vW.xy*vec2(5.,4.)); gl_Position.xy+=d*uW*k*(uRes.y/uRes.x>1.2?uRes.x/460.:uRes.y/569.)*2./uRes*gl_Position.w; gl_Position.z+=.0006*gl_Position.w; }",glsl:`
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
void main(){ vec2 q=vUv*2.-1.; float r=length(q), a=atan(q.y,q.x), u=clamp(uAge/1.25,0.,1.), g=1.-pow(1.-min(1.,uAge*7.),3.); float s=texture2D(uWall,q*.21+.4).r-.5, k=a*1.9099, i=floor(k), f=abs(fract(k)-.5)*2.; float R=mix(.34,.56+.36*h21(vec2(i,5.)),pow(f,1.6))*mix(.45,1.,g); float e=r+s*.11; float body=1.-smoothstep(R-.02,R+.03,e); float dry=smoothstep(.0,.30,s+.62-r*.55-u*.55); float al=body*dry*(1.-smoothstep(.45,1.,u)); vec3 c=mix(vec3(1.,.985,.94),mix(vec3(1.,.90,.74),uTier,.40),smoothstep(R*.55,R*1.02,e)); c-=vec3(.10,.09,.02)*smoothstep(.1,-.3,dot(q,vec2(.7,.6))+s*.5)*.8; gl_FragColor=vec4(c,al*.97); }`,chalk:"void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(vb.x<.05){ if(r>.8) discard; gl_FragColor=vec4(vc*.95,min(1.,vb.y*2.)); return; } float n=texture2D(uWall,q*.17+vb.w*.37).r; float a=smoothstep(.95,.55,r+(.5-n)*1.0)*vb.y*vb.y*.50*min(1.,vb.z*9.); if(a<.004) discard; vec3 c=mix(vec3(.72,.70,.86),vec3(1.,.95,.86),smoothstep(-.5,.7,dot(q,vec2(.7,-.6))+(n-.5)*1.2)); gl_FragColor=vec4(c*vc,a); }",hall(s,{g:t,h:e}){let n=e.names.indexOf("window"),i=e.names.indexOf("lamp"),r=bm(s,t,s.mat(`void main(){ float m=floor(vA.x*255.+.5); vec3 c=texture2D(uHall,vUv).rgb; if(m==${n}.) c=mix(vec3(1.,.93,.74),vec3(1.,.80,.58),smoothstep(5.,14.,vW.y)); if(m==${i}.) c=vec3(1.,.95,.8); c=mix(c,c*vec3(1.06,.98,.92),.6); c=air(c,vW.z); c=mix(c,c*vec3(.62,.58,.76),uDim); gl_FragColor=vec4(paper(c),1.); }`)),a=Dv(s,[[[7.5,14,-19],[9.6,14,-19],[3.4,0,-4],[-.6,0,-4]],[[3,14,-18],[4.6,14,-18],[-1.5,0,-5],[-4.6,0,-5]],[[11.5,14,-17],[13,14,-17],[7.6,0,-4.2],[4.8,0,-4.2]],[[-4.5,14,-18],[-3,14,-18],[-7.4,0,-4.5],[-10.4,0,-4.5]]],s.mat("void main(){ float s=sin(vUv.x*3.1416); s*=s; float n=texture2D(uWall,vec2(vUv.x*.35+uT*.004,vUv.y*.2-uT*.003)).r; float a=s*pow(1.-vUv.y,.8)*(.45+.9*n)*.34*(1.-uDim*.6); gl_FragColor=vec4(vec3(1.,.80,.50)*a,1.); }",{blend:Xa,side:En}));return[r,a,Nv(s,90,[[-3.5,5],[0,12],[-4,2.5]],"gl_FragColor=vec4(vec3(1.,.84,.58)*smoothstep(1.,.2,r)*a*.42,1.);",5)]}};function bT(s,t,e){let n=[],i={busy:!1,i:-1,step(){},top(){},answer(){},tiers:[]},r=null,a=c=>fetch((window.DRAFT_FILES||"/draft-files/")+c).then(h=>{if(!h.ok)throw Error(c);return h.arrayBuffer()}),o=c=>(...h)=>r?r[c](...h):(n.push([c,h]),c==="where"?[0,0]:c==="more"?0:void 0),l={get sim(){return r?r.sim:i}};for(let c of["load","look","put","wear","turn","chalk","jug","still","tick","scale","snap","info","dispose","where"])l[c]=o(c);return l.more=()=>0,l.softer=()=>r?r.softer():!1,l.assets=Im(s,Pm,a,e).then(async c=>{await c.ready(),await c.finish(),r=c,l.st=c;for(let[h,u]of n)h!=="tick"&&h!=="softer"&&c[h](...u);n.length=0}),l.assets.catch(c=>console.error("stage",c.message,c.stack)),l}return Yv(wT);})();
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
