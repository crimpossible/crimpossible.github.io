var GYM=(()=>{var ml=Object.defineProperty;var uf=Object.getOwnPropertyDescriptor;var ff=Object.getOwnPropertyNames;var df=Object.prototype.hasOwnProperty;var pf=(i,t)=>{for(var e in t)ml(i,e,{get:t[e],enumerable:!0})},mf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of ff(t))!df.call(i,s)&&s!==e&&ml(i,s,{get:()=>t[s],enumerable:!(n=uf(t,s))||n.enumerable});return i};var gf=i=>mf(ml({},"__esModule",{value:!0}),i);var C_={};pf(C_,{makeScene:()=>R_});var Ph=0,Kl=1,Lh=2;var es=1,Dh=2,Ns=3,ki=0,an=1,xn=2,ns=0,Us=1,Ql=2,jl=3,tc=4,Nh=5;var is=100,Uh=101,Fh=102,Oh=103,Bh=104,zh=200,kh=201,Gh=202,Vh=203,ec=204,nc=205,Hh=206,Wh=207,Xh=208,qh=209,Yh=210,Zh=211,Jh=212,$h=213,Kh=214,Ma=0,Sa=1,ba=2,bs=3,Ta=4,Aa=5,wa=6,Ea=7,ao=0,Qh=1,jh=2,ai=0,ic=1,sc=2,rc=3,ac=4,oc=5,lc=6,cc=7;var hc=300,Ti=301,Gi=302,Tr=303,Ar=304,Ts=1e3,ei=1001,Ra=1002,Ze=1003,oo=1004;var uc=1005;var Mn=1006,tu=1007;var ss=1008;var Tn=1009,fc=1010,dc=1011,Fs=1012,lo=1013,$n=1014,An=1015,Kn=1016,co=1017,ho=1018,rs=1020,pc=35902,mc=35899,gc=1021,_c=1022,Qn=1023,ii=1026,oi=1027,xc=1028,uo=1029,Vi=1030,fo=1031;var po=1033,wr=33776,Er=33777,Rr=33778,Cr=33779,mo=35840,go=35841,_o=35842,xo=35843,vo=36196,yo=37492,Mo=37496,So=37488,bo=37489,Ir=37490,To=37491,Ao=37808,wo=37809,Eo=37810,Ro=37811,Co=37812,Io=37813,Po=37814,Lo=37815,Do=37816,No=37817,Uo=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Go=36495,Vo=36283,Ho=36284,Pr=36285,Wo=36286;var tr=2300,Ca=2301,xa=2302,Hl=2303,Wl=2400,Xl=2401,ql=2402;var eu=3200;var Xo=0,nu=1,Ai="",je="srgb",er="srgb-linear",nr="linear",Ne="srgb";var va=7680;var iu=519,su=512,ru=513,au=514,vc=515,ou=516,lu=517,yc=518,Mc=519,cu=35044;var Sc="300 es",Bn=2e3,As=2001;function _f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xf.Float16Array=Float16Array);function vf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hu(){let i=ir("canvas");return i.style.display="block",i}var th={},ws=null;function bc(...i){let t="THREE."+i.shift();ws?ws("log",t,...i):console.log(t,...i)}function uu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=uu(i);let t="THREE."+i.shift();if(ws)ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=uu(i);let t="THREE."+i.shift();if(ws)ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in th||(th[t]=!0,ue(...i))}function fu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var du={[Ma]:Ma,[ba]:wa,[Ta]:Ta,[bs]:Aa,[Sa]:Sa,[wa]:ba,[Ea]:Ea,[Aa]:bs},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ya=Math.PI/180,Ia=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function yf(i,t){return(i%t+t)%t}function gl(i,t,e){return(1-e)*i+e*t}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ic=class Ic{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ic.prototype.isVector2=!0;var ne=Ic,ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],S=r[a+3];if(d!==S||c!==u||l!==f||h!==m){let p=c*u+l*f+h*m+d*S;p<0&&(u=-u,f=-f,m=-m,S=-S,p=-p);let _=1-o;if(p<.9995){let T=Math.acos(p),k=Math.sin(T);_=Math.sin(_*T)/k,o=Math.sin(o*T)/k,c=c*_+u*o,l=l*_+f*o,h=h*_+m*o,d=d*_+S*o}else{c=c*_+u*o,l=l*_+f*o,h=h*_+m*o,d=d*_+S*o;let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pc=class Pc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pc.prototype.isVector3=!0;var Y=Pc,_l=new Y,eh=new ri,Lc=class Lc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],S=s[0],p=s[3],_=s[6],T=s[1],k=s[4],C=s[7],N=s[2],A=s[5],g=s[8];return r[0]=a*S+o*T+c*N,r[3]=a*p+o*k+c*A,r[6]=a*_+o*C+c*g,r[1]=l*S+h*T+d*N,r[4]=l*p+h*k+d*A,r[7]=l*_+h*C+d*g,r[2]=u*S+f*T+m*N,r[5]=u*p+f*k+m*A,r[8]=u*_+f*C+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=d*S,t[1]=(s*l-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=f*S,t[7]=(n*c-l*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lc.prototype.isMatrix3=!0;var fe=Lc,xl=new fe,nh=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var Se=bf();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=ir("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tf=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vl(s[a].image)):r.push(vl(s[a]))}else r=vl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Af=0,yl=new Y,Sn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=Mn,a=ss,o=Qn,c=Tn,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Lr(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=hc;Sn.DEFAULT_ANISOTROPY=1;var Dc=class Dc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],S=c[2],p=c[6],_=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let k=(l+1)/2,C=(f+1)/2,N=(_+1)/2,A=(h+u)/4,g=(d+S)/4,R=(m+p)/4;return k>C&&k>N?k<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(k),s=A/n,r=g/n):C>N?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=A/s,r=R/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=g/r,s=R/r),this.set(n,s,r,e),this}let T=Math.sqrt((p-m)*(p-m)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(p-m)/T,this.y=(d-S)/T,this.z=(u-h)/T,this.w=Math.acos((l+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dc.prototype.isVector4=!0;var Oe=Dc,La=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends La{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sr=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ro=class ro{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,m,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,m,S,p)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,m,S,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=m,_[11]=S,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,S=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-S*l,e[9]=-o*c,e[2]=S-u*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,S=l*d;e[0]=u+S*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=S+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,S=l*d;e[0]=u-S*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=S-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,S=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+S,e[1]=c*d,e[5]=S*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,m=o*c,S=o*l;e[0]=c*h,e[4]=S-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-S*d}else if(t.order==="XZY"){let u=a*c,f=a*l,m=o*c,S=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+S,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wf,t,Ef)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ii.crossVectors(n,Rn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ii.crossVectors(n,Rn)),Ii.normalize(),Vr.crossVectors(Rn,Ii),s[0]=Ii.x,s[4]=Vr.x,s[8]=Rn.x,s[1]=Ii.y,s[5]=Vr.y,s[9]=Rn.y,s[2]=Ii.z,s[6]=Vr.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],S=n[6],p=n[10],_=n[14],T=n[3],k=n[7],C=n[11],N=n[15],A=s[0],g=s[4],R=s[8],X=s[12],U=s[1],E=s[5],w=s[9],L=s[13],O=s[2],K=s[6],tt=s[10],J=s[14],rt=s[3],it=s[7],at=s[11],_t=s[15];return r[0]=a*A+o*U+c*O+l*rt,r[4]=a*g+o*E+c*K+l*it,r[8]=a*R+o*w+c*tt+l*at,r[12]=a*X+o*L+c*J+l*_t,r[1]=h*A+d*U+u*O+f*rt,r[5]=h*g+d*E+u*K+f*it,r[9]=h*R+d*w+u*tt+f*at,r[13]=h*X+d*L+u*J+f*_t,r[2]=m*A+S*U+p*O+_*rt,r[6]=m*g+S*E+p*K+_*it,r[10]=m*R+S*w+p*tt+_*at,r[14]=m*X+S*L+p*J+_*_t,r[3]=T*A+k*U+C*O+N*rt,r[7]=T*g+k*E+C*K+N*it,r[11]=T*R+k*w+C*tt+N*at,r[15]=T*X+k*L+C*J+N*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],S=t[7],p=t[11],_=t[15],T=c*f-l*u,k=o*f-l*d,C=o*u-c*d,N=a*f-l*h,A=a*u-c*h,g=a*d-o*h;return e*(S*T-p*k+_*C)-n*(m*T-p*N+_*A)+s*(m*k-S*N+_*g)-r*(m*C-S*A+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],S=t[13],p=t[14],_=t[15],T=e*o-n*a,k=e*c-s*a,C=e*l-r*a,N=n*c-s*o,A=n*l-r*o,g=s*l-r*c,R=h*S-d*m,X=h*p-u*m,U=h*_-f*m,E=d*p-u*S,w=d*_-f*S,L=u*_-f*p,O=T*L-k*w+C*E+N*U-A*X+g*R;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/O;return t[0]=(o*L-c*w+l*E)*K,t[1]=(s*w-n*L-r*E)*K,t[2]=(S*g-p*A+_*N)*K,t[3]=(u*A-d*g-f*N)*K,t[4]=(c*U-a*L-l*X)*K,t[5]=(e*L-s*U+r*X)*K,t[6]=(p*C-m*g-_*k)*K,t[7]=(h*g-u*C+f*k)*K,t[8]=(a*w-o*U+l*R)*K,t[9]=(n*U-e*w-r*R)*K,t[10]=(m*A-S*C+_*T)*K,t[11]=(d*C-h*A-f*T)*K,t[12]=(o*X-a*E-c*R)*K,t[13]=(e*E-n*X+s*R)*K,t[14]=(S*k-m*N-p*T)*K,t[15]=(h*N-d*k+u*T)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,S=a*h,p=a*d,_=o*d,T=c*l,k=c*h,C=c*d,N=n.x,A=n.y,g=n.z;return s[0]=(1-(S+_))*N,s[1]=(f+C)*N,s[2]=(m-k)*N,s[3]=0,s[4]=(f-C)*A,s[5]=(1-(u+_))*A,s[6]=(p+T)*A,s[7]=0,s[8]=(m+k)*g,s[9]=(p-T)*g,s[10]=(1-(u+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),c=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let l=1/a,h=1/o,d=1/c;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Bn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,S;if(c)m=r/(a-r),S=a*r/(a-r);else if(o===Bn)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===As)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,S;if(c)m=1/(a-r),S=a/(a-r);else if(o===Bn)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===As)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ro.prototype.isMatrix4=!0;var Fe=ro,hs=new Y,Xn=new Fe,wf=new Y(0,0,0),Ef=new Y(1,1,1),Ii=new Y,Vr=new Y,Rn=new Y,sh=new Fe,rh=new ri,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rf=0,ah=new Y,us=new ri,fi=new Fe,Hr=new Y,Zs=new Y,Cf=new Y,If=new ri,oh=new Y(1,0,0),lh=new Y(0,1,0),ch=new Y(0,0,1),hh={type:"added"},Pf={type:"removed"},fs={type:"childadded",child:null},Ml={type:"childremoved",child:null},Sl=!0,bl=!0,fn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new xi,n=new ri,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new fe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Zs,Hr,this.up):fi.lookAt(Hr,Zs,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),us.setFromRotationMatrix(fi),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),fs.child=t,this.dispatchEvent(fs),fs.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pf),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,If,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=t}};fn.DEFAULT_UP=new Y(0,1,0);var Ee=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lf={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),_=this._getHandJoint(l,S);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=yf(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Tl(a,r,t+1/3),this.g=Tl(a,r,t),this.b=Tl(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Se.workingToColorSpace(_n.copy(this),t),Math.round(ve(_n.r*255,0,255))*65536+Math.round(ve(_n.g*255,0,255))*256+Math.round(ve(_n.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=je){Se.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(Ji),qn.s===0&&(qn.h=Ji.h),Ji.s===0&&(Ji.h=qn.h);let n=gl(qn.h,Ji.h,e),s=gl(qn.s,Ji.s,e),r=gl(qn.l,Ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new pe;pe.NAMES=pu;var ar=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new Y,di=new Y,Al=new Y,pi=new Y,ds=new Y,ps=new Y,uh=new Y,wl=new Y,El=new Y,Rl=new Y,Cl=new Oe,Il=new Oe,Pl=new Oe,Cs=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),di.subVectors(n,e),Al.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(di),c=Yn.dot(Al),l=di.dot(di),h=di.dot(Al),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(a,pi.y),c.addScaledVector(o,pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(t,e),Il.fromBufferAttribute(t,n),Pl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Il,r.y),a.addScaledVector(Pl,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),di.subVectors(t,e),Yn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Yn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),ps.subVectors(r,n),wl.subVectors(t,n);let c=ds.dot(wl),l=ps.dot(wl);if(c<=0&&l<=0)return e.copy(n);El.subVectors(t,s);let h=ds.dot(El),d=ps.dot(El);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ds,a);Rl.subVectors(t,r);let f=ds.dot(Rl),m=ps.dot(Rl);if(m>=0&&f<=m)return e.copy(r);let S=f*l-c*m;if(S<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ps,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return uh.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(uh,o);let _=1/(p+S+u);return a=S*_,o=u*_,e.copy(n).addScaledVector(ds,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),Xr.subVectors(this.max,Js),ms.subVectors(t.a,Js),gs.subVectors(t.b,Js),_s.subVectors(t.c,Js),!Ll(Df,ms,gs,_s,Xr)))return!1;Pi.subVectors(gs,ms),Li.subVectors(_s,gs),$i.subVectors(ms,_s);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-$i.y,$i.x,0];return Ll(e,ms,gs,_s,Xr)?(qr.crossVectors(Pi,Li),e=[qr.x,qr.y,qr.z],Ll(e,ms,gs,_s,Xr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Zn=new Y,Wr=new Ni,ms=new Y,gs=new Y,_s=new Y,Pi=new Y,Li=new Y,$i=new Y,Js=new Y,Xr=new Y,qr=new Y,Ki=new Y,Df=[1,0,0,0,1,0,0,0,1];function Ll(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=t.dot(Ki),l=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var sn=new Y,Yr=new ne,Nf=0,en=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sf(t,this.array)}};var Is=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ps=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uf=new Ni,$s=new Y,Dl=new Y,ts=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Uf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Dl)),this.expandByPoint($s.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ff=0,On=new Fe,Nl=new fn,xs=new Y,Cn=new Ni,Ks=new Ni,jn=new Y,Zr=new Y,Jr=new Y,Je=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_f(t)?Ps:Is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zr.addVectors(this.boundingBox.min,Cn.min),Jr.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Zr),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Zr.addVectors(Cn.min,Ks.min),Jr.addVectors(Cn.max,Ks.max),Cn.expandByPoint(Zr),Cn.expandByPoint(Jr)):(Cn.expandByPoint(Ks.min),Cn.expandByPoint(Ks.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)jn.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(t,l),jn.add(xs)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new Y,c[X]=new Y;let h=new Y,d=new Y,u=new Y,f=new ne,m=new ne,S=new ne,p=new Y,_=new Y;function T(X,U,E){l[X]=l[U]=l[E]=1,h.fromBufferAttribute(n,X),d.fromBufferAttribute(n,U),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,X),m.fromBufferAttribute(r,U),S.fromBufferAttribute(r,E),d.sub(h),u.sub(h),m.sub(f),S.sub(f);let w=1/(m.x*S.y-S.x*m.y);isFinite(w)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(u,-m.y).multiplyScalar(w),_.copy(u).multiplyScalar(m.x).addScaledVector(d,-S.x).multiplyScalar(w),o[X].add(p),o[U].add(p),o[E].add(p),c[X].add(_),c[U].add(_),c[E].add(_))}let k=this.groups;k.length===0&&(k=[{start:0,count:t.count}]);for(let X=0,U=k.length;X<U;++X){let E=k[X],w=E.start,L=E.count;for(let O=w,K=Math.min(t.count,w+L);O<K;O+=3)T(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let C=new Y,N=new Y,A=new Y,g=new Y;function R(X){A.fromBufferAttribute(s,X),g.copy(A);let U=o[X];C.copy(U),C.sub(A.multiplyScalar(A.dot(U))).normalize(),C.lengthSq()===0&&(Math.abs(g.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(g,C).normalize()),N.crossVectors(g,U);let w=N.dot(c[X])<0?-1:1;a.setXYZW(X,C.x,C.y,C.z,w)}for(let X=0,U=n.count;X<U;++X)l[X]&&R(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,c=new Y,l=new Y,h=new Y,d=new Y;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),S=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let S=0,p=c.length;S<p;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*h;for(let _=0;_<h;_++)u[m++]=l[f++]}return new en(u,h,d)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ul=new Y,Of=new Y,Bf=new fe,Jn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ul.subVectors(n,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bf.getNormalMatrix(t),s=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zf=0,vi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Us,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new Y,Fl=new Y,$r=new Y,Kr=new Y,or=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=Kr.dot(this.direction),c=-Kr.dot($r),l=Kr.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fl).addScaledVector($r,u),f}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,S=e.y-a.y,p=e.z-a.z,_=n.x-a.x,T=n.y-a.y,k=n.z-a.z,C=Math.abs(c),N=Math.abs(l),A=Math.abs(h),g,R,X,U,E,w,L,O,K,tt,J,rt;if(C>=N&&C>=A?(X=c,w=d,K=m,rt=_,c>=0?(g=l,R=h,U=u,E=f,L=S,O=p,tt=T,J=k):(g=h,R=l,U=f,E=u,L=p,O=S,tt=k,J=T)):N>=A?(X=l,w=u,K=S,rt=T,l>=0?(g=h,R=c,U=f,E=d,L=p,O=m,tt=k,J=_):(g=c,R=h,U=d,E=f,L=m,O=p,tt=_,J=k)):(X=h,w=f,K=p,rt=k,h>=0?(g=c,R=l,U=d,E=u,L=m,O=S,tt=_,J=T):(g=l,R=c,U=u,E=d,L=S,O=m,tt=T,J=_)),X===0)return null;let it=g/X,at=R/X,_t=1/X,yt=U-it*w,ct=E-at*w,W=L-it*K,$=O-at*K,pt=tt-it*rt,wt=J-at*rt,ft=pt*$-wt*W,kt=yt*wt-ct*pt,de=W*ct-$*yt;if(s){if(ft<0||kt<0||de<0)return null}else if((ft<0||kt<0||de<0)&&(ft>0||kt>0||de>0))return null;let Gt=ft+kt+de;if(Gt===0)return null;let te=_t*(ft*w+kt*K+de*rt);return(Gt>0?te<0:te>0)?null:this.at(te/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fh=new Fe,Qi=new or,Qr=new ts,dh=new Y,jr=new Y,ta=new Y,ea=new Y,ph=new Y,mh=new Y,gh=new Y,na=new ne,ia=new ne,sa=new ne,Ol=new Oe,ra=new Oe,_h=new Y,aa=new Y,He=class extends fn{constructor(t=new Je,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){ra.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(Ol.fromBufferAttribute(a[l],e),o?ra.addScaledVector(Ol,d):ra.addScaledVector(Ol.sub(n),d))}n.add(ra)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(Qr.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Qr,dh)===null||Qi.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(fh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(fh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let p=u[m],_=a[p.materialIndex],T=Math.max(p.start,f.start),k=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let C=T,N=k;C<N;C+=3){let A=o.getX(C),g=o.getX(C+1),R=o.getX(C+2);s=oa(this,_,t,n,l,h,d,A,g,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=m,_=S;p<_;p+=3){let T=o.getX(p),k=o.getX(p+1),C=o.getX(p+2);s=oa(this,a,t,n,l,h,d,T,k,C),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let p=u[m],_=a[p.materialIndex],T=Math.max(p.start,f.start),k=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let C=T,N=k;C<N;C+=3){let A=C,g=C+1,R=C+2;s=oa(this,_,t,n,l,h,d,A,g,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let p=m,_=S;p<_;p+=3){let T=p,k=p+1,C=p+2;s=oa(this,a,t,n,l,h,d,T,k,C),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function kf(i,t,e,n,s,r,a,o){let c;if(t.side===an?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ki,o),c===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(aa);return l<e.near||l>e.far?null:{distance:l,point:aa.clone(),object:i}}function oa(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,jr),i.getVertexAttribute("position",c,ta),i.getVertexAttribute("position",l,ea);let h=kf(i,t,e,n,jr,ta,ea,_h);if(h){let d=new Y;Cs.getBarycoord(_h,jr,ta,ea,d),s&&(i.getVertexAttribute("uv",o,na),i.getVertexAttribute("uv",c,ia),i.getVertexAttribute("uv",l,sa),h.uv=new ne().addScaledVector(na,d.x).addScaledVector(ia,d.y).addScaledVector(sa,d.z)),r&&(i.getVertexAttribute("uv1",o,na),i.getVertexAttribute("uv1",c,ia),i.getVertexAttribute("uv1",l,sa),h.uv1=new ne().addScaledVector(na,d.x).addScaledVector(ia,d.y).addScaledVector(sa,d.z)),a&&(i.getVertexAttribute("normal",o,ph),i.getVertexAttribute("normal",c,mh),i.getVertexAttribute("normal",l,gh),h.normal=new Y().addScaledVector(ph,d.x).addScaledVector(mh,d.y).addScaledVector(gh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new Y,materialIndex:0};Cs.getNormal(jr,ta,ea,u.normal),h.face=u,h.barycoord=d}return h}var Na=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,h=Ze,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=new ts,Gf=new ne(.5,.5),la=new Y,Ui=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],S=r[9],p=r[10],_=r[11],T=r[12],k=r[13],C=r[14],N=r[15];if(s[0].setComponents(l-a,f-h,_-m,N-T).normalize(),s[1].setComponents(l+a,f+h,_+m,N+T).normalize(),s[2].setComponents(l+o,f+d,_+S,N+k).normalize(),s[3].setComponents(l-o,f-d,_-S,N-k).normalize(),n)s[4].setComponents(c,u,p,C).normalize(),s[5].setComponents(l-c,f-u,_-p,N-C).normalize();else if(s[4].setComponents(l-c,f-u,_-p,N-C).normalize(),e===Bn)s[5].setComponents(l+c,f+u,_+p,N+C).normalize();else if(e===As)s[5].setComponents(c,u,p,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=Gf.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new Fe,Ua=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fa=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vh=new Fe,Yl=new or,ca=new ts,ha=new Y,lr=class extends fn{constructor(t=new Je,e=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;vh.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(vh);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,S=f;m<S;m++){let p=l.getX(m);ha.fromBufferAttribute(d,p),yh(ha,p,c,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,S=f;m<S;m++)ha.fromBufferAttribute(d,m),yh(ha,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yh(i,t,e,n,s,r,a){let o=Yl.distanceSqToPoint(i);if(o<e){let c=new Y;Yl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var cr=class extends Sn{constructor(t=[],e=Ti,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fi=class extends Sn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends Sn{constructor(t,e,n=$n,s,r,a,o=Ze,c=Ze,l,h=ii,d=1){if(h!==ii&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hr=class extends yi{constructor(t,e=$n,n=Ti,s,r,a=Ze,o=Ze,c,l=ii){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ur=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ln=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2));function m(S,p,_,T,k,C,N,A,g,R,X){let U=C/g,E=N/R,w=C/2,L=N/2,O=A/2,K=g+1,tt=R+1,J=0,rt=0,it=new Y;for(let at=0;at<tt;at++){let _t=at*E-L;for(let yt=0;yt<K;yt++){let ct=yt*U-w;it[S]=ct*T,it[p]=_t*k,it[_]=O,l.push(it.x,it.y,it.z),it[S]=0,it[p]=0,it[_]=A>0?1:-1,h.push(it.x,it.y,it.z),d.push(yt/g),d.push(1-at/R),J+=1}}for(let at=0;at<R;at++)for(let _t=0;_t<g;_t++){let yt=u+_t+K*at,ct=u+_t+K*(at+1),W=u+(_t+1)+K*(at+1),$=u+(_t+1)+K*at;c.push(yt,ct,$),c.push(ct,W,$),rt+=6}o.addGroup(f,rt,X),f+=rt,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Mi=class i extends Je{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=n*2+r,S=s+1,p=new Y,_=new Y;for(let T=0;T<=m;T++){let k=0,C=0,N=0,A=0;if(T<=n){let X=T/n,U=X*Math.PI/2;C=-h-t*Math.cos(U),N=t*Math.sin(U),A=-t*Math.cos(U),k=X*d}else if(T<=n+r){let X=(T-n)/r;C=-h+X*e,N=t,A=0,k=d+X*u}else{let X=(T-n-r)/n,U=X*Math.PI/2;C=h+t*Math.sin(U),N=t*Math.cos(U),A=t*Math.sin(U),k=d+u+X*d}let g=Math.max(0,Math.min(1,k/f)),R=0;T===0?R=-.5/s:T===m&&(R=.5/s);for(let X=0;X<=s;X++){let U=X/s,E=U*Math.PI*2,w=Math.sin(E),L=Math.cos(E);_.x=-N*L,_.y=C,_.z=N*w,o.push(_.x,_.y,_.z),p.set(-N*L,A,N*w),p.normalize(),c.push(p.x,p.y,p.z),l.push(U+R,g)}if(T>0){let X=(T-1)*S;for(let U=0;U<s;U++){let E=X+U,w=X+U+1,L=T*S+U,O=T*S+U+1;a.push(E,w,L),a.push(w,O,L)}}}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Si=class i extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new Y,h=new ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dn=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,S=[],p=n/2,_=0;T(),a===!1&&(t>0&&k(!0),e>0&&k(!1)),this.setIndex(h),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function T(){let C=new Y,N=new Y,A=0,g=(e-t)/n;for(let R=0;R<=r;R++){let X=[],U=R/r,E=U*(e-t)+t;for(let w=0;w<=s;w++){let L=w/s,O=L*c+o,K=Math.sin(O),tt=Math.cos(O);N.x=E*K,N.y=-U*n+p,N.z=E*tt,d.push(N.x,N.y,N.z),C.set(K,g,tt).normalize(),u.push(C.x,C.y,C.z),f.push(L,1-U),X.push(m++)}S.push(X)}for(let R=0;R<s;R++)for(let X=0;X<r;X++){let U=S[X][R],E=S[X+1][R],w=S[X+1][R+1],L=S[X][R+1];(t>0||X!==0)&&(h.push(U,E,L),A+=3),(e>0||X!==r-1)&&(h.push(E,w,L),A+=3)}l.addGroup(_,A,0),_+=A}function k(C){let N=m,A=new ne,g=new Y,R=0,X=C===!0?t:e,U=C===!0?1:-1;for(let w=1;w<=s;w++)d.push(0,p*U,0),u.push(0,U,0),f.push(.5,.5),m++;let E=m;for(let w=0;w<=s;w++){let O=w/s*c+o,K=Math.cos(O),tt=Math.sin(O);g.x=X*tt,g.y=p*U,g.z=X*K,d.push(g.x,g.y,g.z),u.push(0,U,0),A.x=K*.5+.5,A.y=tt*.5*U+.5,f.push(A.x,A.y),m++}for(let w=0;w<s;w++){let L=N+w,O=E+w;C===!0?h.push(O,O+1,L):h.push(O+1,O,L),R+=3}l.addGroup(_,R,C===!0?1:2),_+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bi=class i extends dn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ua=new Y,fa=new Y,Bl=new Y,da=new Cs,fr=class extends Je{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ya*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:S,b:p,c:_}=da;if(S.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),_.fromBufferAttribute(o,l[2]),da.getNormal(Bl),d[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let T=0;T<3;T++){let k=(T+1)%3,C=d[T],N=d[k],A=da[h[T]],g=da[h[k]],R=`${C}_${N}`,X=`${N}_${C}`,U=u.get(X);U?(Bl.dot(U.normal)<=r&&(f.push(A.x,A.y,A.z),f.push(g.x,g.y,g.z)),u.set(X,null)):u.has(R)||u.set(R,{index0:l[T],index1:l[k],normal:Bl.clone()})}}for(let m of u.values())if(m){let{index0:S,index1:p}=m;ua.fromBufferAttribute(o,S),fa.fromBufferAttribute(o,p),f.push(ua.x,ua.y,ua.z),f.push(fa.x,fa.y,fa.z)}this.setAttribute("position",new Te(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ne:new Y);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],a=[],o=new Y,c=new Fe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new Y)}r[0]=new Y,a[0]=new Y;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ne){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oa=class extends dr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ac(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Mh=new Y,Sh=new Y,zl=new Ac,kl=new Ac,Gl=new Ac,Ls=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Sh.subVectors(s[0],s[1]).add(s[0]),l=Sh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),m<1e-4&&(m=S),p<1e-4&&(p=S),zl.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,S,p),kl.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,S,p),Gl.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,S,p)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),kl.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Gl.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(zl.calc(c),kl.calc(c),Gl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Vf(i,t){let e=1-i;return e*e*t}function Hf(i,t){return 2*(1-i)*i*t}function Wf(i,t){return i*i*t}function Qs(i,t,e,n){return Vf(i,t)+Hf(i,e)+Wf(i,n)}function Xf(i,t){let e=1-i;return e*e*e*t}function qf(i,t){let e=1-i;return 3*e*e*i*t}function Yf(i,t){return 3*(1-i)*i*i*t}function Zf(i,t){return i*i*i*t}function js(i,t,e,n,s){return Xf(i,t)+qf(i,e)+Yf(i,n)+Zf(i,s)}var Ba=class extends zn{constructor(t=new ne,e=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ne){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends zn{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y),js(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends zn{constructor(t=new ne,e=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ne){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ne){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends zn{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends zn{constructor(t=new ne,e=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ne){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pr=class extends zn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y),Qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ne){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(bh(o,c.x,l.x,h.x,d.x),bh(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ne().fromArray(s))}return this}},Jf=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:Ls,CubicBezierCurve:Ba,CubicBezierCurve3:za,EllipseCurve:dr,LineCurve:ka,LineCurve3:Ga,QuadraticBezierCurve:Va,QuadraticBezierCurve3:pr,SplineCurve:Ha});var kn=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],S=[],p=[];for(let _=0;_<h;_++){let T=_*u-a;for(let k=0;k<l;k++){let C=k*d-r;m.push(C,-T,0),S.push(0,0,1),p.push(k/o),p.push(1-_/c)}}for(let _=0;_<c;_++)for(let T=0;T<o;T++){let k=T+l*_,C=T+l*(_+1),N=T+1+l*(_+1),A=T+1+l*_;f.push(k,C,A),f.push(C,N,A)}this.setIndex(f),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(S,3)),this.setAttribute("uv",new Te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mr=class i extends Je{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=t,u=(e-t)/s,f=new Y,m=new ne;for(let S=0;S<=s;S++){for(let p=0;p<=n;p++){let _=r+p/n*a;f.x=d*Math.cos(_),f.y=d*Math.sin(_),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let S=0;S<s;S++){let p=S*(n+1);for(let _=0;_<n;_++){let T=_+p,k=T,C=T+n+1,N=T+n+2,A=T+1;o.push(k,C,A),o.push(C,N,A)}}this.setIndex(o),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Gn=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new Y,u=new Y,f=[],m=[],S=[],p=[];for(let _=0;_<=n;_++){let T=[],k=_/n,C=a+k*o,N=t*Math.cos(C),A=Math.sqrt(t*t-N*N),g=0;_===0&&a===0?g=.5/e:_===n&&c===Math.PI&&(g=-.5/e);for(let R=0;R<=e;R++){let X=R/e,U=s+X*r;d.x=-A*Math.cos(U),d.y=N,d.z=A*Math.sin(U),m.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(X+g,1-k),T.push(l++)}h.push(T)}for(let _=0;_<n;_++)for(let T=0;T<e;T++){let k=h[_][T+1],C=h[_][T],N=h[_+1][T],A=h[_+1][T+1];(_!==0||a>0)&&f.push(k,C,A),(_!==n-1||c<Math.PI)&&f.push(C,N,A)}this.setIndex(f),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(S,3)),this.setAttribute("uv",new Te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class i extends Je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new Y,f=new Y,m=new Y;for(let S=0;S<=n;S++){let p=a+S/n*o;for(let _=0;_<=s;_++){let T=_/s*r;f.x=(t+e*Math.cos(p))*Math.cos(T),f.y=(t+e*Math.cos(p))*Math.sin(T),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),u.x=t*Math.cos(T),u.y=t*Math.sin(T),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(_/s),d.push(S/n)}}for(let S=1;S<=n;S++)for(let p=1;p<=s;p++){let _=(s+1)*S+p-1,T=(s+1)*(S-1)+p-1,k=(s+1)*(S-1)+p,C=(s+1)*S+p;c.push(_,T,C),c.push(T,k,C)}this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var gr=class i extends Je{constructor(t=new pr(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,c=new Y,l=new ne,h=new Y,d=[],u=[],f=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function S(){for(let k=0;k<e;k++)p(k);p(r===!1?e:0),T(),_()}function p(k){h=t.getPointAt(k/e,h);let C=a.normals[k],N=a.binormals[k];for(let A=0;A<=s;A++){let g=A/s*Math.PI*2,R=Math.sin(g),X=-Math.cos(g);c.x=X*C.x+R*N.x,c.y=X*C.y+R*N.y,c.z=X*C.z+R*N.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function _(){for(let k=1;k<=e;k++)for(let C=1;C<=s;C++){let N=(s+1)*(k-1)+(C-1),A=(s+1)*k+(C-1),g=(s+1)*k+C,R=(s+1)*(k-1)+C;m.push(N,A,R),m.push(A,g,R)}}function T(){for(let k=0;k<=e;k++)for(let C=0;C<=s;C++)l.x=k/e,l.y=C/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Th(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function Th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $f(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var mu={clone:as,merge:vn},Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=$f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _r=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xa=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xl:r=t,o=2*e-n;break;case ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:a=t,c=2*n-e;break;case ql:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),S=m*m,p=S*m,_=-u*p+2*u*S-u*m,T=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*m+1,k=(-1-f)*p+(1.5+f)*S+.5*m,C=f*p-f*S;for(let N=0;N!==o;++N)r[N]=_*a[h+N]+T*a[l+N]+k*a[c+N]+C*a[d+N];return r}},Za=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Ja=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$a=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),S=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*S+a[c+p]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let S=a[l+m],p=a[c+m],_=f*u+m*2,T=d[_],k=d[_+1],C=t*u+m*2,N=h[C],A=h[C+1],g=td(n,e,T,N,s);r[m]=gu(g,S,k,A,p)}return r}};function gu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function td(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=jf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case Hl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){he("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){he("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&vf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){he("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let S=e[d+m];if(S!==e[u+m]||S!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ah(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ca;var Bi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=tr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="color";var Qa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="number";var ja=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ri.slerpFlat(r,0,a,l-o,a,l,c);return r}},xr=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Dn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=tr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="vector";var eo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new eo,no=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},yr=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vl=new Fe,Eh=new Y,Rh=new Y,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eh),Rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===As||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new Y,ga=new ri,ti=new Y,Mr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Di=new Y,Ch=new ne,Ih=new ne,yn=class extends Mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ih),e.subVectors(Ih,Ch)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ya*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sr=class extends Mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zl=class extends io{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Zl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ys=-90,Ms=1,Ds=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(ys,Ms,t,e);s.layers=this.layers,this.add(s);let r=new yn(ys,Ms,t,e);r.layers=this.layers,this.add(r);let a=new yn(ys,Ms,t,e);a.layers=this.layers,this.add(a);let o=new yn(ys,Ms,t,e);o.layers=this.layers,this.add(o);let c=new yn(ys,Ms,t,e);c.layers=this.layers,this.add(c);let l=new yn(ys,Ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},so=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ec="\\[\\]\\.:\\/",ed=new RegExp("["+Ec+"]","g"),Rc="[^"+Ec+"]",nd="[^"+Ec.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",Rc),sd=/(WCOD+)?/.source.replace("WCOD",nd),rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),od=new RegExp("^"+id+sd+rd+ad+"$"),ld=["material","materials","bones","map"],_a=["__proto__","constructor","prototype"],Jl=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ed,"")}static parseTrackName(t){let e=od.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(_a.includes(n)||_a.includes(e.objectIndex)||_a.includes(s)||_a.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;he("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Jl;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var Nc=class Nc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nc.prototype.isMatrix2=!0;var $l=Nc;function Cc(i,t,e,n){let s=cd(n);switch(e){case gc:return i*t;case xc:return i*t/s.components*s.byteLength;case uo:return i*t/s.components*s.byteLength;case Vi:return i*t*2/s.components*s.byteLength;case fo:return i*t*2/s.components*s.byteLength;case _c:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case po:return i*t*4/s.components*s.byteLength;case wr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:case xo:return Math.max(i,16)*Math.max(t,8)/4;case mo:case _o:return Math.max(i,8)*Math.max(t,8)/2;case vo:case yo:case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Ir:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zo:case ko:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vo:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pr:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cd(i){switch(i){case Tn:case fc:return{byteLength:1,components:1};case Fs:case dc:case Kn:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case $n:case lo:case An:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xd(i){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let S=u[f],p=u[m];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,S=u.length;m<S;m++){let p=u[m];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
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
#endif`,wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vd=`#define PI 3.141592653589793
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
} // validated`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ANISOTROPY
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`uniform sampler2D dfgLUT;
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
}`,_p=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform float backgroundBlurriness;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:vd,alphahash_pars_fragment:yd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:bd,alphatest_pars_fragment:Td,aomap_fragment:Ad,aomap_pars_fragment:wd,batching_pars_vertex:Ed,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Id,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Od,color_fragment:Bd,color_pars_fragment:zd,color_pars_vertex:kd,color_vertex:Gd,common:Vd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:qd,emissivemap_pars_fragment:Yd,colorspace_fragment:Zd,colorspace_pars_fragment:Jd,envmap_fragment:$d,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Qd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:hp,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:ap,lights_lambert_fragment:op,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:fp,lights_phong_fragment:dp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:xp,lights_fragment_end:vp,lightprobes_pars_fragment:yp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Tp,map_fragment:Ap,map_pars_fragment:wp,map_particle_fragment:Ep,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Pp,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Np,morphtarget_vertex:Up,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:kp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Zp,project_vertex:Jp,dithering_fragment:$p,dithering_pars_fragment:Kp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:fm,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:_m,background_vert:xm,background_frag:vm,backgroundCube_vert:ym,backgroundCube_frag:Mm,cube_vert:Sm,cube_frag:bm,depth_vert:Tm,depth_frag:Am,distance_vert:wm,distance_frag:Em,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Im,linedashed_frag:Pm,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Nm,meshlambert_frag:Um,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:km,meshphong_frag:Gm,meshphysical_vert:Vm,meshphysical_frag:Hm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Zm,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Km},Ur=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ns});r.uniforms.tEquirect.value=e;let a=new He(s,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=Mn),new Ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new He(new Ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $o(i,t,e){return new Ur(i,{minFilter:ss,generateMipmaps:t,type:Kn,colorSpace:er,depthBuffer:e})}function Bs(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:an,blending:ns,depthTest:!1,depthWrite:!1})}function xu(i){return Bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(i){return Bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qm=256,yu=256,jm=512,Oc=class{constructor(t){this._cubeMapGenerator=new Jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qo(6/r),16),Qm),o=Math.min(2*a,yu),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$o(a,!1,!1),n.texture.minFilter=Mn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qo(s),yu),jm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$o(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t0(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Yt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ci={basic:{uniforms:vn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:vn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:vn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:vn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:vn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new pe(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:vn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:vn([Yt.points,Yt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:vn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:vn([Yt.common,Yt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:vn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:vn([Yt.sprite,Yt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:vn([Yt.common,Yt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:vn([Yt.lights,Yt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ci.physical={uniforms:vn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Yo={r:0,b:0,g:0},e0=new Fe,ku=new fe;ku.set(-1,0,0,0,1,0,0,0,1);function n0(i,t,e,n,s,r){let a=new pe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,m=null;function S(N){let A=N.isScene===!0?N.background:null;if(A&&A.isTexture){let g=A.mapping;(g===Ti||g===Gi||g===Tr||g===Ar)&&N.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(N):A=t.get(A)}return A}function p(N){let A=N.background,g=f.get(N);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(N,g));let R=N.backgroundBlurriness;if(g.texture!==A||g.version!==A.pmremVersion||g.blurriness!==R){let X=A.image;if(!(X&&(A.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;m===null&&(m=new Oc(i)),g.renderTarget=m.fromTexture(A,R,g.renderTarget),g.texture!==A&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),A.addEventListener("dispose",g.onTextureDispose),g.texture=A),g.version=A.pmremVersion,g.blurriness=R}return g.renderTarget.texture}function _(N){let A=!1,g=S(N);g===null?k(a,o):g&&g.isColor&&(k(g,1),A=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(N,A){let g=S(A);g&&g.isCubeTexture?(l===void 0&&(l=new He(new Ln(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:as(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,X,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e0.makeRotationFromEuler(A.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ku),l.material.toneMapped=Se.getTransfer(g.colorSpace)!==Ne,(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new He(new kn(2,2),new Hn({name:"BackgroundMaterial",uniforms:as(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Se.getTransfer(g.colorSpace)!==Ne,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),N.unshift(c,c.geometry,c.material,0,0,null))}function k(N,A){N.getRGB(Yo,wc(i)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,A,r)}function C(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(N,A=1){a.set(N),o=A,k(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(N){o=N,k(a,o)},render:_,addToRenderList:T,dispose:C}}function i0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(E,w,L,O,K){let tt=!1,J=d(E,O,L,w);r!==J&&(r=J,l(r.object)),tt=f(E,O,L,K),tt&&m(E,O,L,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,C(E,w,L,O),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function d(E,w,L,O){let K=O.wireframe===!0,tt=n[w.id];tt===void 0&&(tt={},n[w.id]=tt);let J=E.isInstancedMesh===!0?E.id:0,rt=tt[J];rt===void 0&&(rt={},tt[J]=rt);let it=rt[L.id];it===void 0&&(it={},rt[L.id]=it);let at=it[K];return at===void 0&&(at=u(c()),it[K]=at),at}function u(E){let w=[],L=[],O=[];for(let K=0;K<e;K++)w[K]=0,L[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:O,object:E,attributes:{},index:null}}function f(E,w,L,O){let K=r.attributes,tt=w.attributes,J=0,rt=L.getAttributes();for(let it in rt)if(rt[it].location>=0){let _t=K[it],yt=tt[it];if(yt===void 0&&(it==="instanceMatrix"&&E.instanceMatrix&&(yt=E.instanceMatrix),it==="instanceColor"&&E.instanceColor&&(yt=E.instanceColor)),_t===void 0||_t.attribute!==yt||yt&&_t.data!==yt.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function m(E,w,L,O){let K={},tt=w.attributes,J=0,rt=L.getAttributes();for(let it in rt)if(rt[it].location>=0){let _t=tt[it];_t===void 0&&(it==="instanceMatrix"&&E.instanceMatrix&&(_t=E.instanceMatrix),it==="instanceColor"&&E.instanceColor&&(_t=E.instanceColor));let yt={};yt.attribute=_t,_t&&_t.data&&(yt.data=_t.data),K[it]=yt,J++}r.attributes=K,r.attributesNum=J,r.index=O}function S(){let E=r.newAttributes;for(let w=0,L=E.length;w<L;w++)E[w]=0}function p(E){_(E,0)}function _(E,w){let L=r.newAttributes,O=r.enabledAttributes,K=r.attributeDivisors;L[E]=1,O[E]===0&&(i.enableVertexAttribArray(E),O[E]=1),K[E]!==w&&(i.vertexAttribDivisor(E,w),K[E]=w)}function T(){let E=r.newAttributes,w=r.enabledAttributes;for(let L=0,O=w.length;L<O;L++)w[L]!==E[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function k(E,w,L,O,K,tt,J){J===!0?i.vertexAttribIPointer(E,w,L,K,tt):i.vertexAttribPointer(E,w,L,O,K,tt)}function C(E,w,L,O){S();let K=O.attributes,tt=L.getAttributes(),J=w.defaultAttributeValues;for(let rt in tt){let it=tt[rt];if(it.location>=0){let at=K[rt];if(at===void 0&&(rt==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),rt==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),at!==void 0){let _t=at.normalized,yt=at.itemSize,ct=t.get(at);if(ct===void 0)continue;let W=ct.buffer,$=ct.type,pt=ct.bytesPerElement,wt=$===i.INT||$===i.UNSIGNED_INT||at.gpuType===lo;if(at.isInterleavedBufferAttribute){let ft=at.data,kt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,de=at.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Gt=0;Gt<it.locationSize;Gt++)_(it.location+Gt,ft.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Gt=0;Gt<it.locationSize;Gt++)p(it.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Gt=0;Gt<it.locationSize;Gt++)k(it.location+Gt,yt/it.locationSize,$,_t,kt*pt,(de+yt/it.locationSize*Gt)*pt,wt)}else{if(at.isInstancedBufferAttribute){for(let ft=0;ft<it.locationSize;ft++)_(it.location+ft,at.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ft=0;ft<it.locationSize;ft++)p(it.location+ft);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ft=0;ft<it.locationSize;ft++)k(it.location+ft,yt/it.locationSize,$,_t,yt*pt,yt/it.locationSize*ft*pt,wt)}}else if(J!==void 0){let _t=J[rt];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(it.location,_t);break;case 3:i.vertexAttrib3fv(it.location,_t);break;case 4:i.vertexAttrib4fv(it.location,_t);break;default:i.vertexAttrib1fv(it.location,_t)}}}}T()}function N(){X();for(let E in n){let w=n[E];for(let L in w){let O=w[L];for(let K in O){let tt=O[K];for(let J in tt)h(tt[J].object),delete tt[J];delete O[K]}}delete n[E]}}function A(E){if(n[E.id]===void 0)return;let w=n[E.id];for(let L in w){let O=w[L];for(let K in O){let tt=O[K];for(let J in tt)h(tt[J].object),delete tt[J];delete O[K]}}delete n[E.id]}function g(E){for(let w in n){let L=n[w];for(let O in L){let K=L[O];if(K[E.id]===void 0)continue;let tt=K[E.id];for(let J in tt)h(tt[J].object),delete tt[J];delete K[E.id]}}}function R(E){for(let w in n){let L=n[w],O=E.isInstancedMesh===!0?E.id:0,K=L[O];if(K!==void 0){for(let tt in K){let J=K[tt];for(let rt in J)h(J[rt].object),delete J[rt];delete K[tt]}delete L[O],Object.keys(L).length===0&&delete n[w]}}}function X(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:U,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfObject:R,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:p,disableUnusedAttributes:T}}function s0(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Qn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let R=g===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Tn&&g!==An&&!R&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),k=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:T,maxVaryings:k,maxFragmentUniforms:C,maxSamples:N,samples:A}}function a0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,_=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let T=r?0:n,k=T*4,C=_.clippingState||null;c.value=C,C=h(m,u,k,f);for(let N=0;N!==k;++N)C[N]=e[N];_.clippingState=C,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=c.value,m!==!0||p===null){let _=f+S*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<_)&&(p=new Float32Array(_));for(let k=0,C=f;k!==S;++k,C+=4)a.copy(d[k]).applyMatrix4(T,o),a.normal.toArray(p,C),p[C+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var Mu=256,o0=3,l0=20,Gu=256,Vu=16,c0=3,h0=new Y,u0=new pe,Ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=h0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(u0));let p=new Ds(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mu,qo(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Gi?this._setSize(t.image.length===0?Mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$o(t,!1,!1),n=Math.log2(t)-o0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$o(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f0(),this._integrationMaterial=d0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-c0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function f0(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function d0(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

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
	`)}function p0(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l0}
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
	`)}function m0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Tr||f===Ar)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let S=new Ur(m.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Tr||f===Ar,S=f===Ti||f===Gi;if(m||S){let p=e.get(u),_=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Ko(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let T=u.image;return m&&T&&T.height>0||S&&T&&c(T)?(n===null&&(n=new Ko(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Tr?u.mapping=Ti:f===Ar&&(u.mapping=Gi),u}function c(u){let f=0,m=6;for(let S=0;S<m;S++)u[S]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function g0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function _0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(m){let S=m.attributes;for(let p in S)t.update(S[p],i.ARRAY_BUFFER)}function d(m){let S=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let T=S!==null?S.count:p.count-1,k=p.count>=65535?Ps:Is,C=new k(Math.ceil(T/3)*6,1),N=C.array;if(S!==null){let g=S.array;_=S.version;for(let R=0,X=0;R<T;R+=3){let U=g[R+0],E=g[R+1],w=g[R+2];N[X++]=U,N[X++]=E,N[X++]=E,N[X++]=w,N[X++]=w,N[X++]=U}}else{_=p.version;for(let g=0,R=0;g<T;g+=3){let X=g+0,U=g+1,E=g+2;N[R++]=X,N[R++]=U,N[R++]=U,N[R++]=E,N[R++]=E,N[R++]=X}}C.version=_;let A=r.get(m);A&&t.remove(A),r.set(m,C)}function u(m){let S=r.get(m);if(S){let p=m.index;p!==null&&S.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let S=s[m].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function x0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let p=0;p<f;p++)S+=u[p];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function v0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y0(i,t,e){let n=new WeakMap,s=new Oe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let X=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",X)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],k=0;f===!0&&(k=1),m===!0&&(k=2),S===!0&&(k=3);let C=o.attributes.position.count*k,N=1;C>t.maxTextureSize&&(N=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let A=new Float32Array(C*N*4*d),g=new sr(A,C,N,d);g.type=An,g.needsUpdate=!0;let R=k*4;for(let U=0;U<d;U++){let E=p[U],w=_[U],L=T[U],O=C*N*4*U;for(let K=0;K<E.count;K++){let tt=K*R;f===!0&&(s.fromBufferAttribute(E,K),A[O+tt+0]=s.x,A[O+tt+1]=s.y,A[O+tt+2]=s.z,A[O+tt+3]=0),m===!0&&(s.fromBufferAttribute(w,K),A[O+tt+4]=s.x,A[O+tt+5]=s.y,A[O+tt+6]=s.z,A[O+tt+7]=0),S===!0&&(s.fromBufferAttribute(L,K),A[O+tt+8]=s.x,A[O+tt+9]=s.y,A[O+tt+10]=s.z,A[O+tt+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new ne(C,N)},n.set(o,u),o.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<l.length;S++)f+=l[S];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function M0(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var S0={[ic]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[rc]:"CINEON_TONE_MAPPING",[ac]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function b0(i,t,e,n,s,r){let a=new In(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Je;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));let d=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,d),f=new Sr(-1,1,1,-1,0,1),m=null,S=null,p=!1,_,T=null,k=[],C=!1,N=performance.now();this.setSize=function(A,g){a.setSize(A,g),o!==null&&o.setSize(A,g),c!==null&&c.setSize(A,g);for(let R=0;R<k.length;R++){let X=k[R];X.setSize&&X.setSize(A,g)}},this.setEffects=function(A){k=A,C=k.length>0&&k[0].isRenderPass===!0;let g=a.width,R=a.height;k.length>0&&o===null&&(o=new In(g,R,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),c=new In(g,R,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let X=s===!0&&k.some(U=>U.needsDepthTexture===!0);X!==(a.depthTexture!==null)&&(X===!0&&l===null&&(l=new yi(g,R),r===!0&&(l.format=oi,l.type=rs)),a.dispose(),a.depthTexture=X?l:null,a.resolveDepthBuffer=X,a.storeMultisampledDepthBuffer=X);for(let U=0;U<k.length;U++){let E=k[U];E.setSize&&E.setSize(g,R),X&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(A,g){if(p||A.toneMapping===ai&&k.length===0)return!1;if(T=g,g!==null){let R=g.width,X=g.height;(a.width!==R||a.height!==X)&&this.setSize(R,X)}return C===!1&&A.setRenderTarget(a),_=A.toneMapping,A.toneMapping=ai,!0},this.hasRenderPass=function(){return C},this.end=function(A){A.toneMapping=_,p=!0;let g=performance.now(),R=(g-N)/1e3;N=g;let X=a,U=o;for(let E=0;E<k.length;E++){let w=k[E];w.enabled!==!1&&(w.render(A,U,X,R),w.needsSwap!==!1&&(X=U,U=U===o?c:o))}if(m!==A.outputColorSpace||S!==A.toneMapping){m=A.outputColorSpace,S=A.toneMapping,d.defines={},Se.getTransfer(m)===Ne&&(d.defines.SRGB_TRANSFER="");let E=S0[S];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=X.texture,A.setRenderTarget(T),A.render(u,f),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Hu=new Sn,Wu=new yi(1,1),Xu=new hr(1),qu=new sr,Yu=new Da,Zu=new cr,Su=[],bu=[],Tu=new Float32Array(16),Au=new Float32Array(9),wu=new Float32Array(4);function zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jo(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),ln(e,n)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),ln(e,n)}}function I0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),ln(e,n)}}function P0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function U0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function tl(i){return i.version===0&&(i.compareFunction=Mc,i.needsUpdate=!0),i}function z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tl(Wu):r=Hu,e.setTexture2D(t||r,s)}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tl(Xu):r=Zu,e.setTextureCube(t||r,s)}function V0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function H0(i){switch(i){case 5126:return T0;case 35664:return A0;case 35665:return w0;case 35666:return E0;case 35674:return R0;case 35675:return C0;case 35676:return I0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return V0}}function W0(i,t){i.uniform1fv(this.addr,t)}function X0(i,t){let e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function q0(i,t){let e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function Y0(i,t){let e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function Z0(i,t){let e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J0(i,t){let e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $0(i,t){let e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K0(i,t){i.uniform1iv(this.addr,t)}function Q0(i,t){i.uniform2iv(this.addr,t)}function j0(i,t){i.uniform3iv(this.addr,t)}function tg(i,t){i.uniform4iv(this.addr,t)}function eg(i,t){i.uniform1uiv(this.addr,t)}function ng(i,t){i.uniform2uiv(this.addr,t)}function ig(i,t){i.uniform3uiv(this.addr,t)}function sg(i,t){i.uniform4uiv(this.addr,t)}function rg(i,t,e){let n=this.cache,s=t.length,r=jo(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tl(Wu):a=Hu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ag(i,t,e){let n=this.cache,s=t.length,r=jo(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function og(i,t,e){let n=this.cache,s=t.length,r=jo(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tl(Xu):a=Zu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function lg(i,t,e){let n=this.cache,s=t.length,r=jo(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qu,r[a])}function cg(i){switch(i){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return Z0;case 35675:return J0;case 35676:return $0;case 5124:case 35670:return K0;case 35667:case 35671:return Q0;case 35668:case 35672:return j0;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}var Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H0(e.type)}},zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cg(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function Eu(i,t){i.seq.push(t),i.map[t.id]=t}function hg(i,t,e){let n=i.name,s=n.length;for(Uc.lastIndex=0;;){let r=Uc.exec(n),a=Uc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Eu(e,l===void 0?new Bc(o,i,t):new zc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new kc(o),Eu(e,d)),e=d}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);hg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ug=37297,fg=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cu=new fe;function pg(i){Se._getMatrix(Cu,Se.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case nr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(t),o)}else return r}function mg(i,t){let e=pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gg={[ic]:"Linear",[sc]:"Reinhard",[rc]:"Cineon",[ac]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[oc]:"Custom"};function _g(i,t){let e=gg[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zo=new Y;function xg(){Se.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function yg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Nr(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(Sg,bg)}function bg(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gc(e)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(Tg,Ag)}function Ag(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wg={[es]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Eg(i){return wg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rg={[Gi]:"ENVMAP_MODE_REFRACTION"};function Cg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ig={[ao]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[jh]:"ENVMAP_BLENDING_ADD"};function Pg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[i.combine]||"ENVMAP_BLENDING_NONE"}function Lg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Eg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cg(e),d=Pg(e),u=vg(e),f=yg(r),m=s.createProgram(),S,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(S=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?xe.tonemapping_pars_fragment:"",e.toneMapping!==ai?_g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),a=Gc(a),a=Pu(a,e),a=Lu(a,e),o=Gc(o),o=Pu(o,e),o=Lu(o,e),a=Du(a),o=Du(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=_+S+a,k=_+p+o,C=Ru(s,s.VERTEX_SHADER,T),N=Ru(s,s.FRAGMENT_SHADER,k);s.attachShader(m,C),s.attachShader(m,N),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(U){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(m)||"",w=s.getShaderInfoLog(C)||"",L=s.getShaderInfoLog(N)||"",O=E.trim(),K=w.trim(),tt=L.trim(),J=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,N);else{let it=Iu(s,C,"vertex"),at=Iu(s,N,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+it+`
`+at)}else O!==""?ue("WebGLProgram: Program Info Log:",O):(K===""||tt==="")&&(rt=!1);rt&&(U.diagnostics={runnable:J,programLog:O,vertexShader:{log:K,prefix:S},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(C),s.deleteShader(N),g=new Os(s,m),R=Mg(s,m)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let R;this.getAttributes=function(){return R===void 0&&A(this),R};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(m,ug)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=N,this}var Dg=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hc(t),e.set(t,n)),n}},Hc=class{constructor(t){this.id=Dg++,this.code=t,this.usedTimes=0}};function Ng(i){return i===Vi||i===Ir||i===Pr}function Ug(i,t,e,n,s,r){let a=new rr,o=new Vc,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,R,X,U,E,w){let L=U.fog,O=E.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?U.environment:null,tt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=t.get(g.envMap||K,tt),rt=u[g.type],it=n.precision;g.precision!==null&&(it=n.getMaxPrecision(g.precision),it!==g.precision&&ue("WebGLProgram.getParameters:",g.precision,"not supported, using",it,"instead."));let at=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_t=at!==void 0?at.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let ct,W,$,pt;if(rt){let It=ci[rt];ct=It.vertexShader,W=It.fragmentShader}else{ct=g.vertexShader,W=g.fragmentShader;let It=o.getVertexShaderStage(g),Wt=o.getFragmentShaderStage(g);o.update(g,It,Wt),$=It.id,pt=Wt.id}let wt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),kt=E.isInstancedMesh===!0,de=E.isBatchedMesh===!0,Gt=!!g.map,te=!!g.matcap,ye=!!J,qt=ye&&J.isPMREMTexture===!0,ee=!!g.aoMap,be=!!g.lightMap,qe=!!g.bumpMap&&g.wireframe===!1,Ie=!!g.normalMap,tn=!!g.displacementMap,We=!!g.emissiveMap,Be=!!g.metalnessMap,nn=!!g.roughnessMap,Ce=g.anisotropy>0,Z=g.clearcoat>0,$e=g.diffuseRoughness>0,Me=g.dispersion>0,le=g.retroreflectivity>0,Rt=g.iridescence>0,Le=g.sheen>0,ae=g.transmission>0,ce=Ce&&!!g.anisotropyMap,D=Z&&!!g.clearcoatMap,y=Z&&!!g.clearcoatNormalMap,ot=Z&&!!g.clearcoatRoughnessMap,bt=$e&&!!g.diffuseRoughnessMap,gt=Rt&&!!g.iridescenceMap,Ft=Rt&&!!g.iridescenceThicknessMap,Pt=Le&&!!g.sheenColorMap,ut=Le&&!!g.sheenRoughnessMap,dt=!!g.specularMap,Ot=!!g.specularColorMap,Kt=!!g.specularIntensityMap,H=ae&&!!g.transmissionMap,ht=ae&&!!g.thicknessMap,Mt=!!g.gradientMap,Ct=!!g.alphaMap,Bt=g.alphaTest>0,Ut=!!g.alphaHash,jt=!!g.extensions,vt=ai;g.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Zt=qt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Jt={shaderID:rt,shaderType:g.type,shaderName:g.name,vertexShader:ct,fragmentShader:W,defines:g.defines,customVertexShaderID:$,customFragmentShaderID:pt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:it,batching:de,batchingColor:de&&E._colorsTexture!==null,instancing:kt,instancingColor:kt&&E.instanceColor!==null,instancingMorph:kt&&E.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Gt,matcap:te,envMap:ye,envMapMode:ye&&J.mapping,envMapPMREM:qt,envMapMaxLod:qt?Zt.length-1:null,envMapSize:qt?Zt[0].width:null,aoMap:ee,lightMap:be,bumpMap:qe,normalMap:Ie,displacementMap:tn,emissiveMap:We,normalMapObjectSpace:Ie&&g.normalMapType===nu,normalMapTangentSpace:Ie&&g.normalMapType===Xo,packedNormalMap:Ie&&g.normalMapType===Xo&&Ng(g.normalMap.format),metalnessMap:Be,roughnessMap:nn,anisotropy:Ce,anisotropyMap:ce,clearcoat:Z,clearcoatMap:D,clearcoatNormalMap:y,clearcoatRoughnessMap:ot,diffuseRoughness:$e,diffuseRoughnessMap:bt,dispersion:Me,retroreflection:le,iridescence:Rt,iridescenceMap:gt,iridescenceThicknessMap:Ft,sheen:Le,sheenColorMap:Pt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:Ot,specularIntensityMap:Kt,transmission:ae,transmissionMap:H,thicknessMap:ht,gradientMap:Mt,opaque:g.transparent===!1&&g.blending===Us&&g.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Bt,alphaHash:Ut,combine:g.combine,mapUv:Gt&&f(g.map.channel),aoMapUv:ee&&f(g.aoMap.channel),lightMapUv:be&&f(g.lightMap.channel),bumpMapUv:qe&&f(g.bumpMap.channel),normalMapUv:Ie&&f(g.normalMap.channel),displacementMapUv:tn&&f(g.displacementMap.channel),emissiveMapUv:We&&f(g.emissiveMap.channel),metalnessMapUv:Be&&f(g.metalnessMap.channel),roughnessMapUv:nn&&f(g.roughnessMap.channel),anisotropyMapUv:ce&&f(g.anisotropyMap.channel),clearcoatMapUv:D&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ut&&f(g.sheenRoughnessMap.channel),specularMapUv:dt&&f(g.specularMap.channel),specularColorMapUv:Ot&&f(g.specularColorMap.channel),specularIntensityMapUv:Kt&&f(g.specularIntensityMap.channel),transmissionMapUv:H&&f(g.transmissionMap.channel),thicknessMapUv:ht&&f(g.thicknessMap.channel),alphaMapUv:Ct&&f(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ie||Ce),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!O.attributes.uv&&(Gt||Ct),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&Ie===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:yt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Gt&&g.map.isVideoTexture===!0&&Se.getTransfer(g.map.colorSpace)===Ne,decodeVideoTextureEmissive:We&&g.emissiveMap.isVideoTexture===!0&&Se.getTransfer(g.emissiveMap.colorSpace)===Ne,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xn,flipSided:g.side===an,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:jt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&g.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function S(g){let R=[];if(g.shaderID?R.push(g.shaderID):(R.push(g.customVertexShaderID),R.push(g.customFragmentShaderID)),g.defines!==void 0)for(let X in g.defines)R.push(X),R.push(g.defines[X]);return g.isRawShaderMaterial===!1&&(p(R,g),_(R,g)),R.push(g.customProgramCacheKey),R.join()}function p(g,R){g.push(R.precision),g.push(R.outputColorSpace),g.push(R.envMapMode),g.push(R.envMapPMREM),g.push(R.envMapMaxLod),g.push(R.envMapSize),g.push(R.mapUv),g.push(R.alphaMapUv),g.push(R.lightMapUv),g.push(R.aoMapUv),g.push(R.bumpMapUv),g.push(R.normalMapUv),g.push(R.displacementMapUv),g.push(R.emissiveMapUv),g.push(R.metalnessMapUv),g.push(R.roughnessMapUv),g.push(R.anisotropyMapUv),g.push(R.clearcoatMapUv),g.push(R.clearcoatNormalMapUv),g.push(R.clearcoatRoughnessMapUv),g.push(R.diffuseRoughnessMapUv),g.push(R.iridescenceMapUv),g.push(R.iridescenceThicknessMapUv),g.push(R.sheenColorMapUv),g.push(R.sheenRoughnessMapUv),g.push(R.specularMapUv),g.push(R.specularColorMapUv),g.push(R.specularIntensityMapUv),g.push(R.transmissionMapUv),g.push(R.thicknessMapUv),g.push(R.combine),g.push(R.fogExp2),g.push(R.sizeAttenuation),g.push(R.morphTargetsCount),g.push(R.numSunLights),g.push(R.numDirLights),g.push(R.numPointLights),g.push(R.numSpotLights),g.push(R.numSpotLightMaps),g.push(R.numHemiLights),g.push(R.numRectAreaLights),g.push(R.numSunLightShadows),g.push(R.numDirLightShadows),g.push(R.numPointLightShadows),g.push(R.numSpotLightShadows),g.push(R.numSpotLightShadowsWithMaps),g.push(R.numLightProbeGrids),g.push(R.shadowMapType),g.push(R.toneMapping),g.push(R.numClippingPlanes),g.push(R.numClipIntersection),g.push(R.depthPacking)}function _(g,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function T(g){let R=u[g.type],X;if(R){let U=ci[R];X=mu.clone(U.uniforms)}else X=g.uniforms;return X}function k(g,R){let X=h.get(R);return X!==void 0?++X.usedTimes:(X=new Lg(i,R,g,s),l.push(X),h.set(R,X)),X}function C(g){if(--g.usedTimes===0){let R=l.indexOf(g);l[R]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function N(g){o.remove(g)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:T,acquireProgram:k,releaseProgram:C,releaseShaderCache:N,programs:l,dispose:A}}function Fg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,S,p,_){let T=i[t];return T===void 0?(T={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:_},i[t]=T):(T.id=u.id,T.object=u,T.geometry=f,T.material=m,T.materialVariant=a(u),T.groupOrder=S,T.renderOrder=u.renderOrder,T.z=p,T.group=_),t++,T}function c(u,f,m,S,p,_,T){T.reversedDepth===!0&&(p=-p);let k=o(u,f,m,S,p,_);m.transmission>0?n.push(k):m.transparent===!0?s.push(k):e.push(k)}function l(u,f,m,S,p,_){let T=o(u,f,m,S,p,_);m.transmission>0?n.unshift(T):m.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,f){e.length>1&&e.sort(u||Og),n.length>1&&n.sort(f||Uu),s.length>1&&s.sort(f||Uu)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Bg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new pe};break;case"SpotLight":e={position:new Y,direction:new Y,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gg=0;function Vg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hg(i){let t=new zg,e=kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Fe,a=new Fe;function o(l){let h=0,d=0,u=0,f=0,m=0,S=0,p=0,_=0,T=0,k=0,C=0,N=0,A=0,g=0,R=0,X=0;l.sort(Vg);for(let E=0,w=l.length;E<w;E++){let L=l[E],O=L.color,K=L.intensity,tt=L.distance,J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Vi?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*K,d+=O.g*K,u+=O.b*K;else if(L.isSunLight){let rt=t.get(L);if(rt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,at=e.get(L);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[m]=at,n.sunShadowMap[m]=J;let _t=it.getViewportCount();for(let yt=0;yt<_t;yt++)n.sunShadowMatrix[S+yt]=it.getMatrix(yt),n.sunShadowCascade[S+yt]=it._cascadeData[yt];S+=_t,m++}n.sun[f]=rt,f++}else if(L.isDirectionalLight){let rt=t.get(L);if(rt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,at=e.get(L);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=L.shadow.matrix,N++}n.directional[p]=rt,p++}else if(L.isSpotLight){let rt=t.get(L);rt.position.setFromMatrixPosition(L.matrixWorld),rt.color.copy(O).multiplyScalar(K),rt.distance=tt,rt.coneCos=Math.cos(L.angle),rt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),rt.decay=L.decay,n.spot[T]=rt;let it=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,it.updateMatrices(L),L.castShadow&&X++),n.spotLightMatrix[T]=it.matrix,L.castShadow){let at=e.get(L);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.spotShadow[T]=at,n.spotShadowMap[T]=J,g++}T++}else if(L.isRectAreaLight){let rt=t.get(L);rt.color.copy(O).multiplyScalar(K),rt.halfWidth.set(L.width*.5,0,0),rt.halfHeight.set(0,L.height*.5,0),n.rectArea[k]=rt,k++}else if(L.isPointLight){let rt=t.get(L);if(rt.color.copy(L.color).multiplyScalar(L.intensity),rt.distance=L.distance,rt.decay=L.decay,L.castShadow){let it=L.shadow,at=e.get(L);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,n.pointShadow[_]=at,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=L.shadow.matrix,A++}n.point[_]=rt,_++}else if(L.isHemisphereLight){let rt=t.get(L);rt.skyColor.copy(L.color).multiplyScalar(K),rt.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[C]=rt,C++}}k>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==_||U.spotLength!==T||U.rectAreaLength!==k||U.hemiLength!==C||U.numSunShadows!==m||U.numDirectionalShadows!==N||U.numPointShadows!==A||U.numSpotShadows!==g||U.numSpotMaps!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=T,n.rectArea.length=k,n.point.length=_,n.hemi.length=C,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+R-X,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=X,U.sunLength=f,U.directionalLength=p,U.pointLength=_,U.spotLength=T,U.rectAreaLength=k,U.hemiLength=C,U.numSunShadows=m,U.numDirectionalShadows=N,U.numPointShadows=A,U.numSpotShadows=g,U.numSpotMaps=R,n.version=Gg++)}function c(l,h){let d=0,u=0,f=0,m=0,S=0,p=0,_=h.matrixWorldInverse;for(let T=0,k=l.length;T<k;T++){let C=l[T];if(C.isSunLight){let N=n.sun[d];N.direction.setFromMatrixPosition(C.matrixWorld),N.direction.transformDirection(_),d++}else if(C.isDirectionalLight){let N=n.directional[u];N.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(_),u++}else if(C.isSpotLight){let N=n.spot[m];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(_),N.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(_),m++}else if(C.isRectAreaLight){let N=n.rectArea[S];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(_),a.identity(),r.copy(C.matrixWorld),r.premultiply(_),a.extractRotation(r),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),S++}else if(C.isPointLight){let N=n.point[f];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(_),f++}else if(C.isHemisphereLight){let N=n.hemi[p];N.direction.setFromMatrixPosition(C.matrixWorld),N.direction.transformDirection(_),p++}}}return{setup:o,setupView:c,state:n}}function Ou(i){let t=new Hg(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Wg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ou(i),t.set(s,[o])):r>=a.length?(o=new Ou(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`,Yg=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Zg=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Bu=new Fe,Dr=new Y,Fc=new Y;function Jg(i,t,e){let n=new Ui,s=new ne,r=new ne,a=new Oe,o=new Xa,c=new qa,l={},h=e.maxTextureSize,d={[ki]:an,[an]:ki,[xn]:xn},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new He(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let _=this.type;this.render=function(A,g,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Dh&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let X=i.getRenderTarget(),U=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),w=i.state;w.setBlending(ns),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let L=_!==this.type;L&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(K=>K.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,K=A.length;O<K;O++){let tt=A[O],J=tt.shadow;if(J===void 0){ue("WebGLShadowMap:",tt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let rt=J.getFrameExtents();s.multiply(rt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,J.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=it,J.map===null||L===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Ns){if(tt.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new In(s.x,s.y,{format:Vi,type:Kn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),J.map.texture.name=tt.name+".shadowMap",J.map.depthTexture=new yi(s.x,s.y,An),J.map.depthTexture.name=tt.name+".shadowMapDepth",J.map.depthTexture.format=ii,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ze,J.map.depthTexture.magFilter=Ze}else tt.isPointLight?(J.map=new Ur(s.x),J.map.depthTexture=new hr(s.x,$n)):(J.map=new In(s.x,s.y),J.map.depthTexture=new yi(s.x,s.y,$n)),J.map.depthTexture.name=tt.name+".shadowMap",J.map.depthTexture.format=ii,this.type===es?(J.map.depthTexture.compareFunction=it?yc:vc,J.map.depthTexture.minFilter=Mn,J.map.depthTexture.magFilter=Mn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ze,J.map.depthTexture.magFilter=Ze);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let at=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();tt.isPointLight!==!0&&J.updateMatrices(tt,R);let _t=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:R.layers;for(let yt=0;yt<at;yt++){let ct=J.getCamera(yt);if(tt.isPointLight){let W=J.camera,$=J.matrix,pt=tt.distance||W.far;pt!==W.far&&(W.far=pt,W.updateProjectionMatrix()),Dr.setFromMatrixPosition(tt.matrixWorld),W.position.copy(Dr),Fc.copy(W.position),Fc.add(Yg[yt]),W.up.copy(Zg[yt]),W.lookAt(Fc),W.updateMatrixWorld(),$.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Bu.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Bu,W.coordinateSystem,W.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(J.map),i.clear());let W=J.getViewport(yt);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),w.viewport(a)}n=J.getFrustum(yt),C(g,R,ct,tt,_t,this.type)}J.isPointLightShadow!==!0&&this.type===Ns&&T(J,R),J.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(X,U,E)};function T(A,g){let R=t.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new In(s.x,s.y,{format:Vi,type:Kn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,R,u,S,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,R,f,S,null)}function k(A,g,R,X){let U=null,E=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)U=E;else if(U=R.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let w=U.uuid,L=g.uuid,O=l[w];O===void 0&&(O={},l[w]=O);let K=O[L];K===void 0&&(K=U.clone(),O[L]=K,g.addEventListener("dispose",N)),U=K}if(U.visible=g.visible,U.wireframe=g.wireframe,X===Ns?U.side=g.shadowSide!==null?g.shadowSide:g.side:U.side=g.shadowSide!==null?g.shadowSide:d[g.side],U.alphaMap=g.alphaMap,U.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,U.map=g.map,U.clipShadows=g.clipShadows,U.clippingPlanes=g.clippingPlanes,U.clipIntersection=g.clipIntersection,U.displacementMap=g.displacementMap,U.displacementScale=g.displacementScale,U.displacementBias=g.displacementBias,U.wireframeLinewidth=g.wireframeLinewidth,U.linewidth=g.linewidth,R.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let w=i.properties.get(U);w.light=R}return U}function C(A,g,R,X,U,E){if(A.visible===!1)return;if(A.layers.test(U)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Ns)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let O=t.update(A),K=A.material;if(Array.isArray(K)){let tt=O.groups;for(let J=0,rt=tt.length;J<rt;J++){let it=tt[J],at=K[it.materialIndex];if(at&&at.visible){let _t=k(A,at,X,E);A.onBeforeShadow(i,A,g,R,O,_t,it),i.renderBufferDirect(R,null,O,_t,A,it),A.onAfterShadow(i,A,g,R,O,_t,it)}}}else if(K.visible){let tt=k(A,K,X,E);A.onBeforeShadow(i,A,g,R,O,tt,null),i.renderBufferDirect(R,null,O,tt,A,null),A.onAfterShadow(i,A,g,R,O,tt,null)}}let L=A.children;for(let O=0,K=L.length;O<K;O++)C(L[O],g,R,X,U,E)}function N(A){A.target.removeEventListener("dispose",N);for(let R in l){let X=l[R],U=A.target.uuid;U in X&&(X[U].dispose(),delete X[U])}}}function $g(i,t){function e(){let H=!1,ht=new Oe,Mt=null,Ct=new Oe(0,0,0,0);return{setMask:function(Bt){Mt!==Bt&&!H&&(i.colorMask(Bt,Bt,Bt,Bt),Mt=Bt)},setLocked:function(Bt){H=Bt},setClear:function(Bt,Ut,jt,vt,Zt){Zt===!0&&(Bt*=vt,Ut*=vt,jt*=vt),ht.set(Bt,Ut,jt,vt),Ct.equals(ht)===!1&&(i.clearColor(Bt,Ut,jt,vt),Ct.copy(ht))},reset:function(){H=!1,Mt=null,Ct.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,Mt=null,Ct=null,Bt=null;return{setReversed:function(Ut){if(ht!==Ut){let jt=t.get("EXT_clip_control");Ut?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),ht=Ut;let vt=Bt;Bt=null,this.setClear(vt)}},getReversed:function(){return ht},setTest:function(Ut){Ut?ft(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(Ut){Mt!==Ut&&!H&&(i.depthMask(Ut),Mt=Ut)},setFunc:function(Ut){if(ht&&(Ut=du[Ut]),Ct!==Ut){switch(Ut){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Ut}},setLocked:function(Ut){H=Ut},setClear:function(Ut){Bt!==Ut&&(Bt=Ut,ht&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){H=!1,Mt=null,Ct=null,Bt=null,ht=!1}}}function s(){let H=!1,ht=null,Mt=null,Ct=null,Bt=null,Ut=null,jt=null,vt=null,Zt=null;return{setTest:function(Jt){H||(Jt?ft(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Jt){ht!==Jt&&!H&&(i.stencilMask(Jt),ht=Jt)},setFunc:function(Jt,It,Wt){(Mt!==Jt||Ct!==It||Bt!==Wt)&&(i.stencilFunc(Jt,It,Wt),Mt=Jt,Ct=It,Bt=Wt)},setOp:function(Jt,It,Wt){(Ut!==Jt||jt!==It||vt!==Wt)&&(i.stencilOp(Jt,It,Wt),Ut=Jt,jt=It,vt=Wt)},setLocked:function(Jt){H=Jt},setClear:function(Jt){Zt!==Jt&&(i.clearStencil(Jt),Zt=Jt)},reset:function(){H=!1,ht=null,Mt=null,Ct=null,Bt=null,Ut=null,jt=null,vt=null,Zt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],S=null,p=!1,_=null,T=null,k=null,C=null,N=null,A=null,g=null,R=new pe(0,0,0),X=0,U=!1,E=null,w=null,L=null,O=null,K=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,rt=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(it)[1]),J=rt>=1):it.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),J=rt>=2);let at=null,_t={},yt=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),W=new Oe().fromArray(yt),$=new Oe().fromArray(ct);function pt(H,ht,Mt,Ct){let Bt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(H,Ut),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<Mt;jt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(ht+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ut}let wt={};wt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(bs),Ie(!1),tn(Kl),ft(i.CULL_FACE),be(ns);function ft(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function kt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function de(H,ht){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ht&&u[i.READ_FRAMEBUFFER]===ht?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ht),u[i.DRAW_FRAMEBUFFER]=ht,u[i.READ_FRAMEBUFFER]=ht,!0):u[H]===ht?!1:(i.bindFramebuffer(H,ht),u[H]=ht,!0)}function Gt(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function te(H,ht){let Mt=m,Ct=!1;if(H){Mt=f.get(ht),Mt===void 0&&(Mt=[],f.set(ht,Mt));let Bt=H.textures;if(Mt.length!==Bt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,jt=Bt.length;Ut<jt;Ut++)Mt[Ut]=i.COLOR_ATTACHMENT0+Ut;Mt.length=Bt.length,Ct=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(Mt)}function ye(H){return S!==H?(i.useProgram(H),S=H,!0):!1}let qt={[is]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};qt[Oh]=i.MIN,qt[Bh]=i.MAX;let ee={[zh]:i.ZERO,[kh]:i.ONE,[Gh]:i.SRC_COLOR,[ec]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[Zh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[$h]:i.CONSTANT_ALPHA,[Kh]:i.ONE_MINUS_CONSTANT_ALPHA};function be(H,ht,Mt,Ct,Bt,Ut,jt,vt,Zt,Jt){if(H===ns){p===!0&&(kt(i.BLEND),p=!1);return}if(p===!1&&(ft(i.BLEND),p=!0),H!==Nh){if(H!==_||Jt!==U){if((T!==is||N!==is)&&(i.blendEquation(i.FUNC_ADD),T=is,N=is),Jt)switch(H){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFunc(i.ONE,i.ONE);break;case jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",H);break}else switch(H){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jl:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",H);break}k=null,C=null,A=null,g=null,R.set(0,0,0),X=0,_=H,U=Jt}return}Bt=Bt||ht,Ut=Ut||Mt,jt=jt||Ct,(ht!==T||Bt!==N)&&(i.blendEquationSeparate(qt[ht],qt[Bt]),T=ht,N=Bt),(Mt!==k||Ct!==C||Ut!==A||jt!==g)&&(i.blendFuncSeparate(ee[Mt],ee[Ct],ee[Ut],ee[jt]),k=Mt,C=Ct,A=Ut,g=jt),(vt.equals(R)===!1||Zt!==X)&&(i.blendColor(vt.r,vt.g,vt.b,Zt),R.copy(vt),X=Zt),_=H,U=!1}function qe(H,ht){H.side===xn?kt(i.CULL_FACE):ft(i.CULL_FACE);let Mt=H.side===an;ht&&(Mt=!Mt),Ie(Mt),H.blending===Us&&H.transparent===!1?be(ns):be(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ct=H.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(H){E!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),E=H)}function tn(H){H!==Ph?(ft(i.CULL_FACE),H!==w&&(H===Kl?i.cullFace(i.BACK):H===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),w=H}function We(H){H!==L&&(J&&i.lineWidth(H),L=H)}function Be(H,ht,Mt){H?(ft(i.POLYGON_OFFSET_FILL),(O!==ht||K!==Mt)&&(O=ht,K=Mt,a.getReversed()&&(ht=-ht,Mt=-Mt),i.polygonOffset(ht,Mt))):kt(i.POLYGON_OFFSET_FILL)}function nn(H){H?ft(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function Ce(H){H===void 0&&(H=i.TEXTURE0+tt-1),at!==H&&(i.activeTexture(H),at=H)}function Z(H,ht,Mt){Mt===void 0&&(at===null?Mt=i.TEXTURE0+tt-1:Mt=at);let Ct=_t[Mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},_t[Mt]=Ct),(Ct.type!==H||Ct.texture!==ht)&&(at!==Mt&&(i.activeTexture(Mt),at=Mt),i.bindTexture(H,ht||wt[H]),Ct.type=H,Ct.texture=ht)}function $e(){let H=_t[at];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function Le(){try{i.texSubImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function D(){try{i.texStorage2D(...arguments)}catch(H){he("WebGLState:",H)}}function y(){try{i.texStorage3D(...arguments)}catch(H){he("WebGLState:",H)}}function ot(){try{i.texImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function bt(){try{i.texImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function gt(H){return d[H]!==void 0?d[H]:i.getParameter(H)}function Ft(H,ht){d[H]!==ht&&(i.pixelStorei(H,ht),d[H]=ht)}function Pt(H){W.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),W.copy(H))}function ut(H){$.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),$.copy(H))}function dt(H,ht){let Mt=l.get(ht);Mt===void 0&&(Mt=new WeakMap,l.set(ht,Mt));let Ct=Mt.get(H);Ct===void 0&&(Ct=i.getUniformBlockIndex(ht,H.name),i.uniformBlockBinding(ht,Ct,Ct),Mt.set(H,Ct))}function Ot(H,ht,Mt){let Bt=l.get(ht).get(H);c[Bt]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,Mt),c[Bt]=Mt)}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},at=null,_t={},u={},c={},f=new WeakMap,m=[],S=null,p=!1,_=null,T=null,k=null,C=null,N=null,A=null,g=null,R=new pe(0,0,0),X=0,U=!1,E=null,w=null,L=null,O=null,K=null,W.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:kt,bindFramebuffer:de,getBoundFramebuffer:Gt,drawBuffers:te,useProgram:ye,setBlending:be,setMaterial:qe,setFlipSided:Ie,setCullFace:tn,setLineWidth:We,setPolygonOffset:Be,setScissorTest:nn,activeTexture:Ce,bindTexture:Z,unbindTexture:$e,compressedTexImage2D:Me,compressedTexImage3D:le,texImage2D:ot,texImage3D:bt,pixelStorei:Ft,getParameter:gt,updateUBOMapping:dt,uniformBlockBinding:Ot,texStorage2D:D,texStorage3D:y,texSubImage2D:Rt,texSubImage3D:Le,compressedTexSubImage2D:ae,compressedTexSubImage3D:ce,scissor:Pt,viewport:ut,reset:Kt}}function Kg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,S=new FinalizationRegistry(D=>m.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,y){return p?new OffscreenCanvas(D,y):ir("canvas")}function T(D,y,ot){let bt=1,gt=ce(D);if((gt.width>ot||gt.height>ot)&&(bt=ot/Math.max(gt.width,gt.height)),bt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ft=Math.floor(bt*gt.width),Pt=Math.floor(bt*gt.height);u===void 0&&(u=_(Ft,Pt));let ut=y?_(Ft,Pt):u;return ut.width=Ft,ut.height=Pt,ut.getContext("2d").drawImage(D,0,0,Ft,Pt),ue("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Ft+"x"+Pt+")."),ut}else return"data"in D&&ue("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),D;return D}function k(D){return D.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function C(D){i.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(D,y,ot,bt,gt,Ft=!1){if(D!==null){if(i[D]!==void 0)return i[D];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Pt;bt&&(Pt=t.get("EXT_texture_norm16"),Pt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=y;if(y===i.RED&&(ot===i.FLOAT&&(ut=i.R32F),ot===i.HALF_FLOAT&&(ut=i.R16F),ot===i.UNSIGNED_BYTE&&(ut=i.R8),ot===i.UNSIGNED_SHORT&&Pt&&(ut=Pt.R16_EXT),ot===i.SHORT&&Pt&&(ut=Pt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ut=i.R8UI),ot===i.UNSIGNED_SHORT&&(ut=i.R16UI),ot===i.UNSIGNED_INT&&(ut=i.R32UI),ot===i.BYTE&&(ut=i.R8I),ot===i.SHORT&&(ut=i.R16I),ot===i.INT&&(ut=i.R32I)),y===i.RG&&(ot===i.FLOAT&&(ut=i.RG32F),ot===i.HALF_FLOAT&&(ut=i.RG16F),ot===i.UNSIGNED_BYTE&&(ut=i.RG8),ot===i.UNSIGNED_SHORT&&Pt&&(ut=Pt.RG16_EXT),ot===i.SHORT&&Pt&&(ut=Pt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ut=i.RG8UI),ot===i.UNSIGNED_SHORT&&(ut=i.RG16UI),ot===i.UNSIGNED_INT&&(ut=i.RG32UI),ot===i.BYTE&&(ut=i.RG8I),ot===i.SHORT&&(ut=i.RG16I),ot===i.INT&&(ut=i.RG32I)),y===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),ot===i.UNSIGNED_INT&&(ut=i.RGB32UI),ot===i.BYTE&&(ut=i.RGB8I),ot===i.SHORT&&(ut=i.RGB16I),ot===i.INT&&(ut=i.RGB32I)),y===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),ot===i.UNSIGNED_INT&&(ut=i.RGBA32UI),ot===i.BYTE&&(ut=i.RGBA8I),ot===i.SHORT&&(ut=i.RGBA16I),ot===i.INT&&(ut=i.RGBA32I)),y===i.RGB&&(ot===i.UNSIGNED_SHORT&&Pt&&(ut=Pt.RGB16_EXT),ot===i.SHORT&&Pt&&(ut=Pt.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),y===i.RGBA){let dt=Ft?nr:Se.getTransfer(gt);ot===i.FLOAT&&(ut=i.RGBA32F),ot===i.HALF_FLOAT&&(ut=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(ut=dt===Ne?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Pt&&(ut=Pt.RGBA16_EXT),ot===i.SHORT&&Pt&&(ut=Pt.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function g(D,y){let ot;return D?y===null||y===$n||y===rs?ot=i.DEPTH24_STENCIL8:y===An?ot=i.DEPTH32F_STENCIL8:y===Fs&&(ot=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$n||y===rs?ot=i.DEPTH_COMPONENT24:y===An?ot=i.DEPTH_COMPONENT32F:y===Fs&&(ot=i.DEPTH_COMPONENT16),ot}function R(D,y){return k(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ze&&D.minFilter!==Mn?Math.log2(Math.max(y.width,y.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?y.mipmaps.length:1}function X(D){let y=new WeakRef(D);n.get(D).__ref=y,m.add(y),S.register(D,y,y)}function U(D){let y=n.get(D).__ref;y!==void 0&&(m.delete(y),S.unregister(y))}function E(D){L(D.target)}function w(D){O(D.target)}function L(D){D.removeEventListener("dispose",E),U(D),tt(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function O(D){D.removeEventListener("dispose",w),U(D),rt(D)}function K(){for(let D of m){let y=D.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):L(y))}m.clear(),d.clear()}function tt(D){let y=n.get(D);if(y.__webglInit===void 0)return;let ot=D.source,bt=f.get(ot);if(bt){let gt=bt[y.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&J(D),Object.keys(bt).length===0&&f.delete(ot)}n.remove(D)}function J(D){let y=n.get(D);i.deleteTexture(y.__webglTexture);let ot=D.source,bt=f.get(ot);delete bt[y.__cacheKey],a.memory.textures--}function rt(D){let y=n.get(D);y.__depthDisposeCallback&&y.__depthDisposeCallback();let ot=D.depthTexture;if(ot&&ot.renderTarget===D&&L(ot),D.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(y.__webglFramebuffer[gt]))for(let Ft=0;Ft<y.__webglFramebuffer[gt].length;Ft++)i.deleteFramebuffer(y.__webglFramebuffer[gt][Ft]);else i.deleteFramebuffer(y.__webglFramebuffer[gt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[gt])}else{if(Array.isArray(y.__webglFramebuffer))for(let gt=0;gt<y.__webglFramebuffer.length;gt++)i.deleteFramebuffer(y.__webglFramebuffer[gt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let gt=0;gt<y.__webglColorRenderbuffer.length;gt++)y.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[gt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let bt=D.textures;for(let gt=0,Ft=bt.length;gt<Ft;gt++){let Pt=n.get(bt[gt]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),a.memory.textures--),n.remove(bt[gt])}n.remove(D)}let it=0;function at(){it=0}function _t(){return it}function yt(D){it=D}function ct(){let D=it;return D>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,D}function W(D){let y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.mipmapsAutoUpdate),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()}function $(D,y){let ot=n.get(D);if(D.isVideoTexture&&Le(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ot.__version!==D.version){let bt=D.image;if(bt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{be(ot,D,y);return}}else D.isExternalTexture&&(ot.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+y)}function pt(D,y){let ot=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ot.__version!==D.version){be(ot,D,y);return}else D.isExternalTexture&&(ot.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+y)}function wt(D,y){let ot=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ot.__version!==D.version){be(ot,D,y);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+y)}function ft(D,y){let ot=n.get(D);if(D.version>0&&ot.__version!==D.version){qe(ot,D,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+y)}let kt={[Ts]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},de={[Ze]:i.NEAREST,[oo]:i.NEAREST_MIPMAP_NEAREST,[uc]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[tu]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Gt={[su]:i.NEVER,[Mc]:i.ALWAYS,[ru]:i.LESS,[vc]:i.LEQUAL,[au]:i.EQUAL,[yc]:i.GEQUAL,[ou]:i.GREATER,[lu]:i.NOTEQUAL};function te(D,y){let ot=y.magFilter,bt=y.minFilter;if(y.type===An&&y.format!==ii&&y.format!==oi&&t.has("OES_texture_float_linear")===!1&&((ot!==Ze||bt!==Ze&&bt!==oo)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=Ze,bt=bt!==Ze&&bt!==Mn&&y.mipmaps.length>0?oo:Ze),i.texParameteri(D,i.TEXTURE_WRAP_S,kt[y.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,kt[y.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,kt[y.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,de[ot]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,de[bt]),y.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Gt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ze||y.minFilter!==uc&&y.minFilter!==ss||y.type===An&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ye(D,y){let ot=!1;D.__webglInit===void 0&&(D.__webglInit=!0,y.addEventListener("dispose",E),X(y));let bt=y.source,gt=f.get(bt);gt===void 0&&(gt={},f.set(bt,gt));let Ft=W(y);if(Ft!==D.__cacheKey){gt[Ft]===void 0&&(gt[Ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),gt[Ft].usedTimes++;let Pt=gt[D.__cacheKey];Pt!==void 0&&(gt[D.__cacheKey].usedTimes--,Pt.usedTimes===0&&J(y)),D.__cacheKey=Ft,D.__webglTexture=gt[Ft].texture}return ot}function qt(D,y,ot){return Math.floor(Math.floor(D/ot)/y)}function ee(D,y,ot,bt){let Ft=D.updateRanges;if(Ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,ot,bt,y.data);else{Ft.sort((Kt,H)=>Kt.start-H.start);let Pt=0;for(let Kt=1;Kt<Ft.length;Kt++){let H=Ft[Pt],ht=Ft[Kt],Mt=H.start+H.count,Ct=qt(ht.start,y.width,4),Bt=qt(H.start,y.width,4);ht.start<=Mt+1&&Ct===Bt&&qt(ht.start+ht.count-1,y.width,4)===Ct?H.count=Math.max(H.count,ht.start+ht.count-H.start):(++Pt,Ft[Pt]=ht)}Ft.length=Pt+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Kt=0,H=Ft.length;Kt<H;Kt++){let ht=Ft[Kt],Mt=Math.floor(ht.start/4),Ct=Math.ceil(ht.count/4),Bt=Mt%y.width,Ut=Math.floor(Mt/y.width),jt=Ct,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Bt,Ut,jt,vt,ot,bt,y.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function be(D,y,ot){let bt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(bt=i.TEXTURE_3D);let gt=ye(D,y),Ft=y.source;e.bindTexture(bt,D.__webglTexture,i.TEXTURE0+ot);let Pt=n.get(Ft);if(Ft.version!==Pt.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let vt=Se.getPrimaries(Se.workingColorSpace),Zt=y.colorSpace===Ai?null:Se.getPrimaries(y.colorSpace),Jt=y.colorSpace===Ai||vt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let dt=T(y.image,!1,s.maxTextureSize);dt=ae(y,dt);let Ot=r.convert(y.format,y.colorSpace),Kt=r.convert(y.type),H=A(y.internalFormat,Ot,Kt,y.normalized,y.colorSpace,y.isVideoTexture);te(bt,y);let ht,Mt=y.mipmaps,Ct=y.isVideoTexture!==!0,Bt=Pt.__version===void 0||gt===!0,Ut=Ft.dataReady,jt=R(y,dt);if(y.isDepthTexture)H=g(y.format===oi,y.type),Bt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,H,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,H,dt.width,dt.height,0,Ot,Kt,null));else if(y.isDataTexture)if(Mt.length>0){Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,jt,H,Mt[0].width,Mt[0].height);for(let vt=0,Zt=Mt.length;vt<Zt;vt++)ht=Mt[vt],Ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ht.width,ht.height,Ot,Kt,ht.data):e.texImage2D(i.TEXTURE_2D,vt,H,ht.width,ht.height,0,Ot,Kt,ht.data);y.generateMipmaps=!1}else Ct?(Bt&&e.texStorage2D(i.TEXTURE_2D,jt,H,dt.width,dt.height),Ut&&ee(y,dt,Ot,Kt)):e.texImage2D(i.TEXTURE_2D,0,H,dt.width,dt.height,0,Ot,Kt,dt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ct&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,H,Mt[0].width,Mt[0].height,dt.depth);for(let vt=0,Zt=Mt.length;vt<Zt;vt++)if(ht=Mt[vt],y.format!==Qn)if(Ot!==null)if(Ct){if(Ut)if(y.layerUpdates.size>0){let Jt=Cc(ht.width,ht.height,y.format,y.type);for(let It of y.layerUpdates){let Wt=ht.data.subarray(It*Jt/ht.data.BYTES_PER_ELEMENT,(It+1)*Jt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,It,ht.width,ht.height,1,Ot,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ht.width,ht.height,dt.depth,Ot,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,H,ht.width,ht.height,dt.depth,0,ht.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ht.width,ht.height,dt.depth,Ot,Kt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,H,ht.width,ht.height,dt.depth,0,Ot,Kt,ht.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,jt,H,Mt[0].width,Mt[0].height);for(let vt=0,Zt=Mt.length;vt<Zt;vt++)ht=Mt[vt],y.format!==Qn?Ot!==null?Ct?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,ht.width,ht.height,Ot,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,H,ht.width,ht.height,0,ht.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ht.width,ht.height,Ot,Kt,ht.data):e.texImage2D(i.TEXTURE_2D,vt,H,ht.width,ht.height,0,Ot,Kt,ht.data)}else if(y.isDataArrayTexture)if(Ct){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,H,dt.width,dt.height,dt.depth),Ut)if(y.layerUpdates.size>0){let vt=Cc(dt.width,dt.height,y.format,y.type);for(let Zt of y.layerUpdates){let Jt=dt.data.subarray(Zt*vt/dt.data.BYTES_PER_ELEMENT,(Zt+1)*vt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,dt.width,dt.height,1,Ot,Kt,Jt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ot,Kt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,dt.width,dt.height,dt.depth,0,Ot,Kt,dt.data);else if(y.isData3DTexture)Ct?(Bt&&e.texStorage3D(i.TEXTURE_3D,jt,H,dt.width,dt.height,dt.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ot,Kt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,H,dt.width,dt.height,dt.depth,0,Ot,Kt,dt.data);else if(y.isFramebufferTexture){if(Bt)if(Ct)e.texStorage2D(i.TEXTURE_2D,jt,H,dt.width,dt.height);else{let vt=dt.width,Zt=dt.height;for(let Jt=0;Jt<jt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,H,vt,Zt,0,Ot,Kt,null),vt>>=1,Zt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==vt){vt.appendChild(dt),d.add(y),vt.onpaint=Wt=>{let Ae=Wt.changedElements;for(let hn of d)Ae.includes(hn.image)&&(hn.needsUpdate=!0)},vt.requestPaint();return}let Zt;try{Zt=vt.getElementImageDefaultSize(dt)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;vt.requestPaint();return}let Jt=Math.ceil(Zt.width),It=Math.ceil(Zt.height);if(Jt===0||It===0)return;(Bt||D.__width!==Jt||D.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Jt,D.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:Jt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Ct&&Bt){let vt=ce(Mt[0]);e.texStorage2D(i.TEXTURE_2D,jt,H,vt.width,vt.height)}for(let vt=0,Zt=Mt.length;vt<Zt;vt++)ht=Mt[vt],Ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Ot,Kt,ht):e.texImage2D(i.TEXTURE_2D,vt,H,Ot,Kt,ht);y.generateMipmaps=!1}else if(Ct){if(Bt){let vt=ce(dt);e.texStorage2D(i.TEXTURE_2D,jt,H,vt.width,vt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Kt,dt)}else e.texImage2D(i.TEXTURE_2D,0,H,Ot,Kt,dt);k(y)&&y.mipmapsAutoUpdate===!0&&C(bt),Pt.__version=Ft.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function qe(D,y,ot){if(y.image.length!==6)return;let bt=ye(D,y),gt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ot);let Ft=n.get(gt);if(gt.version!==Ft.__version||bt===!0){e.activeTexture(i.TEXTURE0+ot);let Pt=Se.getPrimaries(Se.workingColorSpace),ut=y.colorSpace===Ai?null:Se.getPrimaries(y.colorSpace),dt=y.colorSpace===Ai||Pt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Ot=y.isCompressedTexture||y.image[0].isCompressedTexture,Kt=y.image[0]&&y.image[0].isDataTexture,H=[];for(let It=0;It<6;It++)!Ot&&!Kt?H[It]=T(y.image[It],!0,s.maxCubemapSize):H[It]=Kt?y.image[It].image:y.image[It],H[It]=ae(y,H[It]);let ht=H[0],Mt=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),Bt=A(y.internalFormat,Mt,Ct,y.normalized,y.colorSpace),Ut=y.isVideoTexture!==!0,jt=Ft.__version===void 0||bt===!0,vt=gt.dataReady,Zt=R(y,ht);te(i.TEXTURE_CUBE_MAP,y);let Jt;if(y.isDepthTexture){if(Bt=g(y.format===oi,y.type),jt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,ht.width,ht.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Bt,ht.width,ht.height,0,Mt,Ct,null)}else if(Ot){Ut&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Bt,ht.width,ht.height);for(let It=0;It<6;It++){Jt=H[It].mipmaps;for(let Wt=0;Wt<Jt.length;Wt++){let Ae=Jt[Wt];y.format!==Qn?Mt!==null?Ut?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt,0,0,Ae.width,Ae.height,Mt,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt,Bt,Ae.width,Ae.height,0,Ae.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt,0,0,Ae.width,Ae.height,Mt,Ct,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt,Bt,Ae.width,Ae.height,0,Mt,Ct,Ae.data)}}}else{if(Jt=y.mipmaps,Ut&&jt){Jt.length>0&&Zt++;let It=ce(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Bt,It.width,It.height)}for(let It=0;It<6;It++)if(Kt){Ut?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,H[It].width,H[It].height,Mt,Ct,H[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Bt,H[It].width,H[It].height,0,Mt,Ct,H[It].data);for(let Wt=0;Wt<Jt.length;Wt++){let hn=Jt[Wt].image[It].image;Ut?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt+1,0,0,hn.width,hn.height,Mt,Ct,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt+1,Bt,hn.width,hn.height,0,Mt,Ct,hn.data)}}else{Ut?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Mt,Ct,H[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Bt,Mt,Ct,H[It]);for(let Wt=0;Wt<Jt.length;Wt++){let Ae=Jt[Wt];Ut?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt+1,0,0,Mt,Ct,Ae.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt+1,Bt,Mt,Ct,Ae.image[It])}}}k(y)&&y.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Ft.__version=gt.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function Ie(D,y,ot,bt,gt,Ft){let Pt=r.convert(ot.format,ot.colorSpace),ut=r.convert(ot.type),dt=A(ot.internalFormat,Pt,ut,ot.normalized,ot.colorSpace),Ot=n.get(y),Kt=n.get(ot);if(Kt.__renderTarget=y,!Ot.__hasExternalTextures){let H=Math.max(1,y.width>>Ft),ht=Math.max(1,y.height>>Ft);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Ft,dt,H,ht,y.depth,0,Pt,ut,null):e.texImage2D(gt,Ft,dt,H,ht,0,Pt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Rt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,gt,Kt.__webglTexture,0,le(y)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,gt,Kt.__webglTexture,Ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(D,y,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,D),y.depthBuffer){let bt=y.depthTexture,gt=bt&&bt.isDepthTexture?bt.type:null,Ft=g(y.stencilBuffer,gt),Pt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(y),Ft,y.width,y.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(y),Ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,D)}else{let bt=y.textures;for(let gt=0;gt<bt.length;gt++){let Ft=bt[gt],Pt=r.convert(Ft.format,Ft.colorSpace),ut=r.convert(Ft.type),dt=A(Ft.internalFormat,Pt,ut,Ft.normalized,Ft.colorSpace);Rt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(y),dt,y.width,y.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(y),dt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,dt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(D,y,ot){let bt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(y.depthTexture);gt.__renderTarget=y;let Ft=bt?y.depthTexture.image[0]:y.depthTexture.image;(!gt.__webglTexture||Ft.width!==y.width||Ft.height!==y.height)&&(Ft.width=y.width,Ft.height=y.height,y.depthTexture.needsUpdate=!0),bt?ft(y.depthTexture,0):$(y.depthTexture,0);let Pt=gt.__webglTexture,ut=le(y),dt=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,Ot=y.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ii)Rt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,dt,Pt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,dt,Pt,0);else if(y.depthTexture.format===oi)Rt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,dt,Pt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,dt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(D){let y=n.get(D),ot=D.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==D.depthTexture){let bt=D.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),bt){let gt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,bt.removeEventListener("dispose",gt)};bt.addEventListener("dispose",gt),y.__depthDisposeCallback=gt}y.__boundDepthTexture=bt}if(D.depthTexture&&!y.__autoAllocateDepthBuffer)if(ot)for(let bt=0;bt<6;bt++)We(y.__webglFramebuffer[bt],D,bt);else D.texture.mipmaps.length>0?We(y.__webglFramebuffer[0],D,0):We(y.__webglFramebuffer,D,0);else if(ot){y.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[bt]),y.__webglDepthbuffer[bt]===void 0)y.__webglDepthbuffer[bt]=i.createRenderbuffer(),tn(y.__webglDepthbuffer[bt],D,!1);else{let gt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=y.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ft)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),tn(y.__webglDepthbuffer,D,!1);else{let gt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(D,y,ot){let bt=n.get(D);y!==void 0&&Ie(bt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&Be(D)}function Ce(D){let y=D.texture,ot=n.get(D),bt=n.get(y);D.addEventListener("dispose",w),X(D);let gt=D.textures,Ft=D.isWebGLCubeRenderTarget===!0,Pt=gt.length>1;if(Pt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=y.version,a.memory.textures++),Ft){ot.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(y.mipmaps.length>0){ot.__webglFramebuffer[ut]=[];for(let dt=0;dt<y.mipmaps.length;dt++)ot.__webglFramebuffer[ut][dt]=i.createFramebuffer()}else ot.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(y.mipmaps.length>0){ot.__webglFramebuffer=[];for(let ut=0;ut<y.mipmaps.length;ut++)ot.__webglFramebuffer[ut]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ut=0,dt=gt.length;ut<dt;ut++){let Ot=n.get(gt[ut]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Rt(D)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let ut=0;ut<gt.length;ut++){let dt=gt[ut];ot.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[ut]);let Ot=r.convert(dt.format,dt.colorSpace),Kt=r.convert(dt.type),H=A(dt.internalFormat,Ot,Kt,dt.normalized,dt.colorSpace,D.isXRRenderTarget===!0),ht=le(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,H,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(ot.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ft){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),te(i.TEXTURE_CUBE_MAP,y);for(let ut=0;ut<6;ut++)if(y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)Ie(ot.__webglFramebuffer[ut][dt],D,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,dt);else Ie(ot.__webglFramebuffer[ut],D,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);k(y)?C(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let ut=0,dt=gt.length;ut<dt;ut++){let Ot=gt[ut],Kt=n.get(Ot),H=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(H=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,Kt.__webglTexture),te(H,Ot),Ie(ot.__webglFramebuffer,D,Ot,i.COLOR_ATTACHMENT0+ut,H,0),k(Ot)&&C(H)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ut=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,bt.__webglTexture),te(ut,y),y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)Ie(ot.__webglFramebuffer[dt],D,y,i.COLOR_ATTACHMENT0,ut,dt);else Ie(ot.__webglFramebuffer,D,y,i.COLOR_ATTACHMENT0,ut,0);k(y)?C(ut):y.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Be(D)}function Z(D){let y=D.textures;for(let ot=0,bt=y.length;ot<bt;ot++){let gt=y[ot];if(k(gt)&&gt.mipmapsAutoUpdate===!0){let Ft=N(D),Pt=n.get(gt).__webglTexture;e.bindTexture(Ft,Pt),C(Ft),e.unbindTexture()}}}let $e=[];function Me(D){if(D.samples>0){if(Rt(D)===!1){let y=D.textures,ot=D.width,bt=D.height,gt=i.COLOR_BUFFER_BIT,Ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(D),ut=y.length>1;if(ut)for(let Ot=0;Ot<y.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ot=0;Ot<y.length;Ot++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ot]);let Kt=n.get(y[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,ot,bt,0,0,ot,bt,gt,i.NEAREST),c===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+Ot),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&$e.push(Ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Ot=0;Ot<y.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ot]);let Kt=n.get(y[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let y=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function le(D){return Math.min(s.maxSamples,D.samples)}function Rt(D){let y=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(D){let y=a.render.frame;h.get(D)!==y&&(h.set(D,y),D.update())}function ae(D,y){let ot=D.colorSpace,bt=D.format,gt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ot!==er&&ot!==Ai&&(Se.getTransfer(ot)===Ne?(bt!==Qn||gt!==Tn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",ot)),y}function ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=ct,this.resetTextureUnits=at,this.getTextureUnits=_t,this.setTextureUnits=yt,this.setTexture2D=$,this.setTexture2DArray=pt,this.setTexture3D=wt,this.setTextureCube=ft,this.rebindTextures=nn,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Rt,this.dispose=K}function Qg(i,t){function e(n,s=Ai){let r,a=Se.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return i.BYTE;if(n===dc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===lo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===_c)return i.RGB;if(n===Qn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===fo)return i.RG_INTEGER;if(n===po)return i.RGBA_INTEGER;if(n===wr||n===Er||n===Rr||n===Cr)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===_o||n===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===yo||n===Mo||n===So||n===bo||n===Ir||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===yo)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===So)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ir)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===wo||n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Ho||n===Pr||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:jg,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,S=typeof XRWebGLBinding<"u",p=new Wc,_={},T=e.getContextAttributes(),k=null,C=null,N=[],A=[],g=new ne,R=null,X=null,U=new yn;U.viewport=new Oe;let E=new yn;E.viewport=new Oe;let w=[U,E],L=new so,O=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=N[W];return $===void 0&&($=new Rs,N[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=N[W];return $===void 0&&($=new Rs,N[W]=$),$.getGripSpace()},this.getHand=function(W){let $=N[W];return $===void 0&&($=new Rs,N[W]=$),$.getHandSpace()};function tt(W){let $=A.indexOf(W.inputSource);if($===-1)return;let pt=N[$];pt!==void 0&&(pt.update(W.inputSource,W.frame,l||a),pt.dispatchEvent({type:W.type,data:W.inputSource}))}function J(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let W=0;W<N.length;W++){let $=A[W];$!==null&&(A[W]=null,N[W].disconnect($))}O=null,K=null,p.reset();for(let W in _)delete _[W];if(t.setRenderTarget(k),f=null,u=null,d=null,s=null,C=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(g.width,g.height,!1),X!==null){let W=X.camera;W.fov=X.fov,W.zoom=X.zoom,W.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(k=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),T.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,wt=null,ft=null;T.depth&&(ft=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=T.stencil?oi:ii,wt=T.stencil?rs:$n);let kt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new In(u.textureWidth,u.textureHeight,{format:Qn,type:Tn,depthTexture:new yi(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new In(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(W){for(let $=0;$<W.removed.length;$++){let pt=W.removed[$],wt=A.indexOf(pt);wt>=0&&(A[wt]=null,N[wt].disconnect(pt))}for(let $=0;$<W.added.length;$++){let pt=W.added[$],wt=A.indexOf(pt);if(wt===-1){for(let kt=0;kt<N.length;kt++)if(kt>=A.length){A.push(pt),wt=kt;break}else if(A[kt]===null){A[kt]=pt,wt=kt;break}if(wt===-1)break}let ft=N[wt];ft&&ft.connect(pt)}}function it(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let $=W.near,pt=W.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),L.near=E.near=U.near=$,L.far=E.far=U.far=pt,(O!==L.near||K!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,K=L.far),L.layers.mask=W.layers.mask|6,U.layers.mask=L.layers.mask&-5,E.layers.mask=L.layers.mask&-3;let wt=W.parent,ft=L.cameras;it(L,wt);for(let kt=0;kt<ft.length;kt++)it(ft[kt],wt);L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse),X===null&&W.isPerspectiveCamera&&(X={camera:W,fov:W.fov,zoom:W.zoom}),at(W,L,wt)};function at(W,$,pt){pt===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(pt.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ia*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(W){return _[W]};let _t=null;function yt(W,$){if(h=$.getViewerPose(l||a),m=$,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let wt=!1;pt.length!==L.cameras.length&&(L.cameras.length=0,wt=!0);for(let Gt=0;Gt<pt.length;Gt++){let te=pt[Gt],ye=null;if(f!==null)ye=f.getViewport(te);else{let ee=d.getViewSubImage(u,te);ye=ee.viewport,Gt===0&&(t.setRenderTargetTextures(C,ee.colorTexture,ee.depthStencilTexture),t.setRenderTarget(C))}let qt=w[Gt];qt===void 0&&(qt=new yn,qt.layers.enable(Gt),qt.viewport=new Oe,w[Gt]=qt),qt.matrix.fromArray(te.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(te.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ye.x,ye.y,ye.width,ye.height),Gt===0&&(L.matrix.copy(qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),wt===!0&&L.cameras.push(qt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Gt=d.getDepthInformation(pt[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,s.renderState)}if(ft&&ft.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let Gt=0;Gt<pt.length;Gt++){let te=pt[Gt].camera;if(te){let ye=_[te];ye||(ye=new ur,_[te]=ye);let qt=d.getCameraImage(te);ye.sourceTexture=qt}}}}for(let pt=0;pt<N.length;pt++){let wt=A[pt],ft=N[pt];wt!==null&&ft!==void 0&&ft.update(wt,$,l||a)}_t&&_t(W,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let ct=new zu;ct.setAnimationLoop(yt),this.setAnimationLoop=function(W){_t=W},this.dispose=function(){}}},e_=new Fe,Ju=new fe;Ju.set(-1,0,0,0,1,0,0,0,1);function n_(i,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,wc(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,T,k,C){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),d(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),u(p,_),_.isMeshPhysicalMaterial&&f(p,_,C)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),S(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?c(p,_,T,k):_.isSpriteMaterial?l(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===an&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===an&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let T=t.get(_),k=T.envMap,C=T.envMapRotation;k&&(p.envMap.value=k,p.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(C)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ju),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function c(p,_,T,k){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*T,p.scale.value=k*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function l(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function d(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function u(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function f(p,_,T){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===an&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function S(p,_){let T=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,t,e,n){let s={},r={};function a(T,k){let C=k.program;n.uniformBlockBinding(T,C,s[T.id])}function o(T,k){let C=s[T.id];C===void 0&&(m(T),C=c(T),s[T.id]=C,T.addEventListener("dispose",p));let N=k.program;n.updateUBOMapping(T,N);let A=t.render.frame;r[T.id]!==A&&(l(T),r[T.id]=A)}function c(T){let k=i.createBuffer(),C=T.__size,N=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,k),i.bufferData(i.UNIFORM_BUFFER,C,N),i.bindBuffer(i.UNIFORM_BUFFER,null),k}function l(T){let k=s[T.id],C=T.uniforms,N=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,k);for(let A=0,g=C.length;A<g;A++){let R=C[A];if(Array.isArray(R))for(let X=0,U=R.length;X<U;X++)h(R[X],A,X,N);else h(R,A,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,k,C,N){if(u(T,k,C,N)===!0){let A=T.__offset,g=T.value;if(Array.isArray(g)){let R=0;for(let X=0;X<g.length;X++){let U=g[X],E=S(U,!0);d(U,T.__data,R),R+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,T.__data)}}function d(T,k,C){typeof T=="number"||typeof T=="boolean"?k[C]=T:T.isMatrix3?(k[C]=T.elements[0],k[C+1]=T.elements[1],k[C+2]=T.elements[2],k[C+3]=0,k[C+4]=T.elements[3],k[C+5]=T.elements[4],k[C+6]=T.elements[5],k[C+7]=0,k[C+8]=T.elements[6],k[C+9]=T.elements[7],k[C+10]=T.elements[8],k[C+11]=0):ArrayBuffer.isView(T)?k.set(T.subarray(0,k.length-C),C):T.toArray(k,C)}function u(T,k,C,N){let A=T.value,g=k+"_"+C;if(Array.isArray(A)){N[g]===void 0&&(N[g]=[]);let R=N[g],X=!1;for(let U=0;U<A.length;U++)f(A[U],R,U)===!0&&(X=!0);return X}return f(A,N,g)}function f(T,k,C){if(k[C]===void 0)return typeof T=="number"||typeof T=="boolean"?k[C]=T:ArrayBuffer.isView(T)?k[C]=T.slice():k[C]=T.clone(),!0;{let N=k[C];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return k[C]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(N.equals(T)===!1)return N.copy(T),!0}}return!1}function m(T){let k=T.uniforms,C=0,N=16;for(let g=0,R=k.length;g<R;g++){let X=Array.isArray(k[g])?k[g]:[k[g]];for(let U=0,E=X.length;U<E;U++){let w=X[U],L=Array.isArray(w.value)?w.value:[w.value],O=Array.isArray(k[g])||Array.isArray(w.value),K=C;for(let J=0,rt=L.length;J<rt;J++){let it=L[J],at=S(it,O),_t=C%N,yt=_t%at.boundary,ct=_t+yt;C+=yt,ct!==0&&N-ct<at.storage&&(C+=N-ct),J===0&&(K=C),C+=at.storage}let tt=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new tt((C-K)/Float32Array.BYTES_PER_ELEMENT),w.__offset=K}}let A=C%N;return A>0&&(C+=N-A),T.__size=C,T.__cache={},this}function S(T,k){let C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=16,C.storage=48):T.isMatrix4?(C.boundary=16,C.storage=64):T.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(C.boundary=16,C.storage=T.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",T),k===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function p(T){let k=T.target;k.removeEventListener("dispose",p),i.deleteBuffer(s[k.id]),delete s[k.id],delete r[k.id]}function _(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:_}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function r_(){return li===null&&(li=new Na(s_,16,16,Vi,Kn),li.name="DFG_LUT",li.minFilter=Mn,li.magFilter=Mn,li.wrapS=ei,li.wrapT=ei,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Qo=class{constructor(t={}){let{canvas:e=hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Tn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=f,p=new Set([po,fo,uo]),_=new Set([Tn,$n,Fs,rs,co,ho]),T=new Uint32Array(4),k=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,A=null,g=[],R=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,E=!1,w=null,L=null,O=null,K=null;this._outputColorSpace=je;let tt=0,J=0,rt=null,it=-1,at=null,_t=new Oe,yt=new Oe,ct=null,W=new pe(0),$=0,pt=e.width,wt=e.height,ft=1,kt=null,de=null,Gt=new Oe(0,0,pt,wt),te=new Oe(0,0,pt,wt),ye=!1,qt=new Ui,ee=new Ua,be=!1,qe=!1,Ie=new Fe,tn=new Y,We=new Oe,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function Ce(){return rt===null?ft:1}let Z=n;function $e(x,B){return e.getContext(x,B)}let Me,le,Rt,Le,ae,ce,D,y,ot,bt,gt,Ft,Pt,ut,dt,Ot,Kt,H,ht,Mt,Ct,Bt,Ut;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",It,!1),Z===null){let B="webgl2";if(Z=$e(B,x),Z===null)throw $e(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(x){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),he("WebGLRenderer: "+x.message),x}function jt(){Me=new g0(Z),Me.init(),Ct=new Qg(Z,Me),le=new r0(Z,Me,t,Ct),Rt=new $g(Z,Me),le.reversedDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),L=Z.createFramebuffer(),O=Z.createFramebuffer(),K=Z.createFramebuffer(),Le=new v0(Z),ae=new Fg,ce=new Kg(Z,Me,Rt,ae,le,Ct,Le),D=new m0(U),y=new xd(Z),Bt=new i0(Z,y),ot=new _0(Z,y,Le,Bt),bt=new M0(Z,ot,y,Bt,Le),H=new y0(Z,le,ce),dt=new a0(ae),gt=new Ug(U,D,Me,le,Bt,dt),Ft=new n_(U,ae),Pt=new Bg,ut=new Wg(Me),Kt=new n0(U,D,Rt,bt,m,c),Ot=new Jg(U,bt,le),Ut=new i_(Z,Le,le,Rt),ht=new s0(Z,Me,Le),Mt=new x0(Z,Me,Le),Le.programs=gt.programs,U.capabilities=le,U.extensions=Me,U.properties=ae,U.renderLists=Pt,U.shadowMap=Ot,U.state=Rt,U.info=Le}S!==Tn&&(X=new b0(S,e.width,e.height,o,s,r));let vt=new Xc(U,Z);this.xr=vt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let x=Me.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Me.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(x){x===void 0||x===ft||(ft=x,this.setSize(pt,wt,!1))},this.getSize=function(x){return x.set(pt,wt)},this.setSize=function(x,B,j=!0){if(vt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=x,wt=B,e.width=Math.floor(x*ft),e.height=Math.floor(B*ft),j===!0&&(e.style.width=x+"px",e.style.height=B+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,x,B)},this.getDrawingBufferSize=function(x){return x.set(pt*ft,wt*ft).floor()},this.setDrawingBufferSize=function(x,B,j){pt=x,wt=B,ft=j,e.width=Math.floor(x*j),e.height=Math.floor(B*j),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,x,B)},this.setEffects=function(x){if(S===Tn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let B=0;B<x.length;B++)if(x[B].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(_t)},this.getViewport=function(x){return x.copy(Gt)},this.setViewport=function(x,B,j,q){x.isVector4?Gt.set(x.x,x.y,x.z,x.w):Gt.set(x,B,j,q),Rt.viewport(_t.copy(Gt).multiplyScalar(Ce()).round())},this.getScissor=function(x){return x.copy(te)},this.setScissor=function(x,B,j,q){x.isVector4?te.set(x.x,x.y,x.z,x.w):te.set(x,B,j,q),Rt.scissor(yt.copy(te).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(x){Rt.setScissorTest(ye=x)},this.setOpaqueSort=function(x){kt=x},this.setTransparentSort=function(x){de=x},this.getClearColor=function(x){return x.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(x=!0,B=!0,j=!0){let q=0;if(x){let Q=!1;if(rt!==null){let At=rt.texture.format;Q=p.has(At)}if(Q){let At=rt.texture.type,Vt=_.has(At),Nt=Kt.getClearColor(),v=Kt.getClearAlpha(),b=Nt.r,z=Nt.g,G=Nt.b;Vt?(T[0]=b,T[1]=z,T[2]=G,T[3]=v,Z.clearBufferuiv(Z.COLOR,0,T)):(k[0]=b,k[1]=z,k[2]=G,k[3]=v,Z.clearBufferiv(Z.COLOR,0,k))}else q|=Z.COLOR_BUFFER_BIT}B&&(q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&Z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),w=x},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),X!==null&&X.dispose(),Kt.dispose(),Pt.dispose(),ut.dispose(),ce.dispose(),ae.dispose(),D.dispose(),bt.dispose(),ot.dispose(),Bt.dispose(),Ut.dispose(),gt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",hi),vt.removeEventListener("sessionend",ui),M.stop()};function Zt(x){x.preventDefault(),bc("WebGLRenderer: Context Lost."),E=!0}function Jt(){bc("WebGLRenderer: Context Restored."),E=!1;let x=Le.autoReset,B=Ot.enabled,j=Ot.autoUpdate,q=Ot.needsUpdate,Q=Ot.type;jt(),Le.autoReset=x,Ot.enabled=B,Ot.autoUpdate=j,Ot.needsUpdate=q,Ot.type=Q}function It(x){he("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Wt(x){let B=x.target;B.removeEventListener("dispose",Wt),Ae(B)}function Ae(x){hn(x),ae.remove(x)}function hn(x){let B=ae.get(x).programs;B!==void 0&&(B.forEach(function(j){gt.releaseProgram(j)}),(x.isShaderMaterial||x.isNodeMaterial)&&gt.releaseShaderCache(x))}this.renderBufferDirect=function(x,B,j,q,Q,At){B===null&&(B=Be);let Vt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Nt=se(x,B,j,q,Q);Rt.setMaterial(q,Vt);let v=j.index,b=1;if(q.wireframe===!0){if(v=ot.getWireframeAttribute(j),v===void 0)return;b=2}let z=j.drawRange,G=j.attributes.position,V=z.start*b,et=(z.start+z.count)*b;At!==null&&(V=Math.max(V,At.start*b),et=Math.min(et,(At.start+At.count)*b)),v!==null?(V=Math.max(V,0),et=Math.min(et,v.count)):G!=null&&(V=Math.max(V,0),et=Math.min(et,G.count));let mt=et-V;if(mt<0||mt===1/0)return;Bt.setup(Q,q,Nt,j,v);let Lt,Tt=ht;if(v!==null&&(Lt=y.get(v),Tt=Mt,Tt.setIndex(Lt)),Q.isMesh)q.wireframe===!0?(Rt.setLineWidth(q.wireframeLinewidth*Ce()),Tt.setMode(Z.LINES)):Tt.setMode(Z.TRIANGLES);else if(Q.isLine){let Ht=q.linewidth;Ht===void 0&&(Ht=1),Rt.setLineWidth(Ht*Ce()),Q.isLineSegments?Tt.setMode(Z.LINES):Q.isLineLoop?Tt.setMode(Z.LINE_LOOP):Tt.setMode(Z.LINE_STRIP)}else Q.isPoints?Tt.setMode(Z.POINTS):Q.isSprite&&Tt.setMode(Z.TRIANGLES);if(Q.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ht=Q._multiDrawStarts,xt=Q._multiDrawCounts,re=Q._multiDrawCount,oe=v?y.get(v).bytesPerElement:1,Ke=ae.get(q).currentProgram.getUniforms();for(let we=0;we<re;we++)Ke.setValue(Z,"_gl_DrawID",we),Tt.render(Ht[we]/oe,xt[we])}else if(Q.isInstancedMesh)Tt.renderInstances(V,mt,Q.count);else if(j.isInstancedBufferGeometry){let Ht=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,xt=Math.min(j.instanceCount,Ht);Tt.renderInstances(V,mt,xt)}else Tt.render(V,mt)};function Ye(x,B,j,q){w!==null&&x.isNodeMaterial&&w.setObject(q,x),be===!0&&dt.setState(x,j,!1),x.transparent===!0&&x.side===xn&&x.forceSinglePass===!1?(x.side=an,x.needsUpdate=!0,Et(x,B,q),x.side=ki,x.needsUpdate=!0,Et(x,B,q),x.side=xn):Et(x,B,q)}this.compile=function(x,B,j=null){j===null&&(j=x),w!==null&&w.renderStart(x,B,j),A=ut.get(j),A.init(B),R.push(A),j.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),x!==j&&x.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights(),w!==null&&w.updateLights(A.state.lightsArray),qe=this.localClippingEnabled,be=dt.init(this.clippingPlanes,qe),be===!0&&dt.setGlobalState(this.clippingPlanes,B),w!==null&&Ot.render(A.state.shadowsArray,j,B);let q=new Set;return x.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let At=Q.material;if(At)if(Array.isArray(At))for(let Vt=0;Vt<At.length;Vt++){let Nt=At[Vt];Ye(Nt,j,B,Q),q.add(Nt)}else Ye(At,j,B,Q),q.add(At)}),A=R.pop(),w!==null&&w.renderEnd(),q},this.compileAsync=function(x,B,j=null){let q=this.compile(x,B,j);return new Promise(Q=>{function At(){if(q.forEach(function(Vt){let v=ae.get(Vt).currentProgram;(v===void 0||v.isReady())&&q.delete(Vt)}),q.size===0){Q(x);return}setTimeout(At,10)}Me.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let qi=null;function Ys(x){qi&&qi(x)}function hi(){M.stop()}function ui(){M.start()}let M=new zu;M.setAnimationLoop(Ys),typeof self<"u"&&M.setContext(self),this.setAnimationLoop=function(x){qi=x,vt.setAnimationLoop(x),x===null?M.stop():M.start()},vt.addEventListener("sessionstart",hi),vt.addEventListener("sessionend",ui),this.render=function(x,B){if(B!==void 0&&B.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;w!==null&&w.renderStart(x,B);let j=vt.enabled===!0&&vt.isPresenting===!0,q=X!==null&&(rt===null||j)&&X.begin(U,rt);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(B),B=vt.getCamera()),x.isScene===!0&&x.onBeforeRender(U,x,B,rt),A=ut.get(x,R.length),A.init(B),A.state.textureUnits=ce.getTextureUnits(),R.push(A),Ie.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ee.setFromArrayCamera(B):qt.setFromProjectionMatrix(Ie,Bn,B.reversedDepth),qe=this.localClippingEnabled,be=dt.init(this.clippingPlanes,qe),N=Pt.get(x,g.length),N.init(),g.push(N),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Vt=U.xr.getDepthSensingMesh();Vt!==null&&P(Vt,B,-1/0,U.sortObjects)}P(x,B,0,U.sortObjects),N.finish(),w!==null&&w.updateLights(A.state.lightsArray),U.sortObjects===!0&&N.sort(kt,de),nn=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,nn&&Kt.addToRenderList(N,x),this.info.autoReset===!0&&this.info.reset(),be===!0&&dt.beginShadows();let Q=A.state.shadowsArray;if(Ot.render(Q,x,B),be===!0&&dt.endShadows(),(q&&X.hasRenderPass())===!1){let Vt=N.opaque,Nt=N.transmissive;if(A.setupLights(),B.isArrayCamera){let v=B.cameras;if(Nt.length>0)for(let b=0,z=v.length;b<z;b++){let G=v[b];nt(Vt,Nt,x,G)}nn&&Kt.render(x);for(let b=0,z=v.length;b<z;b++){let G=v[b];I(N,x,G,G.viewport)}}else Nt.length>0&&nt(Vt,Nt,x,B),nn&&Kt.render(x),I(N,x,B)}rt!==null&&J===0&&(ce.updateMultisampleRenderTarget(rt),ce.updateRenderTargetMipmap(rt)),q&&X.end(U),x.isScene===!0&&x.onAfterRender(U,x,B),Bt.resetDefaultState(),it=-1,at=null,R.pop(),R.length>0?(A=R[R.length-1],ce.setTextureUnits(A.state.textureUnits),be===!0&&dt.setGlobalState(U.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?N=g[g.length-1]:N=null,w!==null&&w.renderEnd()};function P(x,B,j,q){if(x.visible===!1)return;if(x.layers.test(B.layers)){if(x.isGroup)j=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(B);else if(x.isLight)A.pushLight(x),x.castShadow&&A.pushShadow(x);else if(x.isSprite){let Vt=B.isArrayCamera?ee:qt;if(!x.frustumCulled||x.intersectsFrustum(Vt)){q&&We.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ie);let Nt=bt.update(x),v=x.material;v.visible&&N.push(x,Nt,v,j,We.z,null,B)}}else if(x.isMesh||x.isLine||x.isPoints){let Vt=B.isArrayCamera?ee:qt;if(!x.frustumCulled||x.intersectsFrustum(Vt)){let Nt=bt.update(x),v=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),We.copy(x.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),We.copy(Nt.boundingSphere.center)),We.applyMatrix4(x.matrixWorld).applyMatrix4(Ie)),Array.isArray(v)){let b=Nt.groups;for(let z=0,G=b.length;z<G;z++){let V=b[z],et=v[V.materialIndex];et&&et.visible&&N.push(x,Nt,et,j,We.z,V,B)}}else v.visible&&N.push(x,Nt,v,j,We.z,null,B)}}}let At=x.children;for(let Vt=0,Nt=At.length;Vt<Nt;Vt++)P(At[Vt],B,j,q)}function I(x,B,j,q){let{opaque:Q,transmissive:At,transparent:Vt}=x;A.setupLightsView(j),be===!0&&dt.setGlobalState(U.clippingPlanes,j),q&&Rt.viewport(_t.copy(q)),Q.length>0&&st(Q,B,j),At.length>0&&st(At,B,j),Vt.length>0&&st(Vt,B,j),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function nt(x,B,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let V=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new In(1,1,{generateMipmaps:!0,type:V?Kn:Tn,minFilter:ss,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let At=A.state.transmissionRenderTarget[q.id],Vt=q.viewport||_t;At.setSize(Vt.z*U.transmissionResolutionScale,Vt.w*U.transmissionResolutionScale);let Nt=U.getRenderTarget(),v=U.getActiveCubeFace(),b=U.getActiveMipmapLevel();U.setRenderTarget(At),U.getClearColor(W),$=U.getClearAlpha(),$<1&&U.setClearColor(16777215,.5),U.clear(),nn&&Kt.render(j);let z=U.toneMapping;U.toneMapping=ai;let G=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),be===!0&&dt.setGlobalState(U.clippingPlanes,q),st(x,j,q),ce.updateMultisampleRenderTarget(At),ce.updateRenderTargetMipmap(At),Me.has("WEBGL_multisampled_render_to_texture")===!1){let V=!1;for(let et=0,mt=B.length;et<mt;et++){let Lt=B[et],{object:Tt,geometry:Ht,material:xt,group:re}=Lt;if(xt.side===xn&&Tt.layers.test(q.layers)){let oe=xt.side;xt.side=an,xt.needsUpdate=!0,lt(Tt,j,q,Ht,xt,re),xt.side=oe,xt.needsUpdate=!0,V=!0}}V===!0&&(ce.updateMultisampleRenderTarget(At),ce.updateRenderTargetMipmap(At))}U.setRenderTarget(Nt,v,b),U.setClearColor(W,$),G!==void 0&&(q.viewport=G),U.toneMapping=z}function st(x,B,j){let q=B.isScene===!0?B.overrideMaterial:null;for(let Q=0,At=x.length;Q<At;Q++){let Vt=x[Q],{object:Nt,geometry:v,group:b}=Vt,z=Vt.material;z.allowOverride===!0&&q!==null&&(z=q),Nt.layers.test(j.layers)&&lt(Nt,B,j,v,z,b)}}function lt(x,B,j,q,Q,At){w!==null&&Q.isNodeMaterial&&w.setObject(x,Q),x.onBeforeRender(U,B,j,q,Q,At),x.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Q.onBeforeRender(U,B,j,q,x,At),Q.transparent===!0&&Q.side===xn&&Q.forceSinglePass===!1?(Q.side=an,Q.needsUpdate=!0,U.renderBufferDirect(j,B,q,Q,x,At),Q.side=ki,Q.needsUpdate=!0,U.renderBufferDirect(j,B,q,Q,x,At),Q.side=xn):U.renderBufferDirect(j,B,q,Q,x,At),x.onAfterRender(U,B,j,q,Q,At)}function F(x){let B=0;for(let j of x)j.texture!==null&&B++;return B}function Et(x,B,j){B.isScene!==!0&&(B=Be);let q=ae.get(x),Q=A.state.lights,At=A.state.shadowsArray,Vt=Q.state.version,Nt=gt.getParameters(x,Q.state,At,B,j,A.state.lightProbeGridArray),v=gt.getProgramCacheKey(Nt),b=q.programs;q.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;q.envMap=D.get(x.envMap||q.environment,z),q.envMapRotation=q.environment!==null&&x.envMap===null?B.environmentRotation:x.envMapRotation,b===void 0&&(x.addEventListener("dispose",Wt),b=new Map,q.programs=b,q.programVariants=new Map);let G=b.get(v);if(G!==void 0){if(q.currentProgram===G&&q.lightsStateVersion===Vt)return zt(x,Nt),G}else Nt.uniforms=gt.getUniforms(x),w!==null&&x.isNodeMaterial&&w.build(x,j,Nt),x.onBeforeCompile(Nt,U),G=gt.acquireProgram(Nt,v),b.set(v,G),q.uniforms=Nt.uniforms;let V=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(V.clippingPlanes=dt.uniform),zt(x,Nt),q.needsLights=Qt(x),q.lightsStateVersion=Vt,q.needsLights&&(V.ambientLightColor.value=Q.state.ambient,V.sunLights.value=Q.state.sun,V.sunLightShadows.value=Q.state.sunShadow,V.directionalLights.value=Q.state.directional,V.directionalLightShadows.value=Q.state.directionalShadow,V.spotLights.value=Q.state.spot,V.spotLightShadows.value=Q.state.spotShadow,V.rectAreaLights.value=Q.state.rectArea,V.ltc_1.value=Q.state.rectAreaLTC1,V.ltc_2.value=Q.state.rectAreaLTC2,V.pointLights.value=Q.state.point,V.pointLightShadows.value=Q.state.pointShadow,V.hemisphereLights.value=Q.state.hemi,V.sunShadowMatrix.value=Q.state.sunShadowMatrix,V.sunShadowCascade.value=Q.state.sunShadowCascade,V.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,V.spotLightMatrix.value=Q.state.spotLightMatrix,V.spotLightMap.value=Q.state.spotLightMap,V.pointShadowMatrix.value=Q.state.pointShadowMatrix),q.numLightProbeGrids=F(A.state.lightProbeGridArray),q.currentProgram=G,q.uniformsList=null,G}function Dt(x,B,j,q,Q){let At=ae.get(x),Vt=At.currentProgram.id+","+q+","+Q,Nt=At.programVariants.get(Vt);return Nt===void 0?(Nt=Et(x,B,j),At.programVariants.set(Vt,Nt)):(At.currentProgram=Nt,At.uniformsList=null,At.outputColorSpace=q,At.toneMapping=Q),Nt}function Xt(x){if(x.uniformsList===null){let B=x.currentProgram.getUniforms();x.uniformsList=Os.seqWithValue(B.seq,x.uniforms)}return x.uniformsList}function zt(x,B){let j=ae.get(x);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function se(x,B,j,q,Q){B.isScene!==!0&&(B=Be),ce.resetTextureUnits();let At=B.fog,Vt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Nt=rt===null?U.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Se.workingColorSpace,v=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,b=D.get(q.envMap||Vt,v),z=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,G=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),V=!!j.morphAttributes.position,et=!!j.morphAttributes.normal,mt=!!j.morphAttributes.color,Lt=ai;q.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Lt=U.toneMapping);let Tt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ht=Tt!==void 0?Tt.length:0,xt=ae.get(q),re=A.state.lights;if(be===!0&&(qe===!0||x!==at)){let Pe=x===at&&q.id===it;dt.setState(q,x,Pe)}let oe=!1,Ke=!1;q.version===xt.__version?xt.needsLights&&xt.lightsStateVersion!==re.state.version||Q.isBatchedMesh&&xt.batching===!1||!Q.isBatchedMesh&&xt.batching===!0||Q.isBatchedMesh&&xt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&xt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&xt.instancing===!1||!Q.isInstancedMesh&&xt.instancing===!0||Q.isSkinnedMesh&&xt.skinning===!1||!Q.isSkinnedMesh&&xt.skinning===!0||Q.isInstancedMesh&&xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&xt.instancingMorph===!1&&Q.morphTexture!==null||xt.envMap!==b||q.fog===!0&&xt.fog!==At||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==dt.numPlanes||xt.numIntersection!==dt.numIntersection)||xt.vertexAlphas!==z||xt.vertexTangents!==G||xt.morphTargets!==V||xt.morphNormals!==et||xt.morphColors!==mt||xt.morphTargetsCount!==Ht||xt.numLightProbeGrids!==F(A.state.lightProbeGridArray)?oe=!0:(xt.outputColorSpace!==Nt||xt.toneMapping!==Lt)&&(Ke=!0):(oe=!0,xt.__version=q.version);let we=xt.currentProgram;(oe===!0||Ke===!0)&&(we=Ke===!0?Dt(q,B,Q,Nt,Lt):Et(q,B,Q),w&&q.isNodeMaterial&&w.onUpdateProgram(q,we,xt));let mn=!1,ze=!1,En=!1,ge=we.getUniforms(),Ge=xt.uniforms;if(Rt.useProgram(we.program)&&(mn=!0,ze=!0,En=!0),q.id!==it&&(it=q.id,ze=!0),mn||at!==x){Rt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),ge.setValue(Z,"projectionMatrix",x.projectionMatrix),ge.setValue(Z,"viewMatrix",x.matrixWorldInverse);let Qe=ge.map.cameraPosition;Qe!==void 0&&Qe.setValue(Z,tn.setFromMatrixPosition(x.matrixWorld)),le.logarithmicDepthBuffer&&ge.setValue(Z,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(Z,"isOrthographic",x.isOrthographicCamera===!0),at!==x&&(at=x,ze=!0,En=!0)}if(xt.needsLights&&(re.state.sunShadowMap.length>0&&ge.setValue(Z,"sunShadowMap",re.state.sunShadowMap,ce),re.state.directionalShadowMap.length>0&&ge.setValue(Z,"directionalShadowMap",re.state.directionalShadowMap,ce),re.state.spotShadowMap.length>0&&ge.setValue(Z,"spotShadowMap",re.state.spotShadowMap,ce),re.state.pointShadowMap.length>0&&ge.setValue(Z,"pointShadowMap",re.state.pointShadowMap,ce)),Q.isSkinnedMesh){ge.setOptional(Z,Q,"bindMatrix"),ge.setOptional(Z,Q,"bindMatrixInverse");let Pe=Q.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ge.setValue(Z,"boneTexture",Pe.boneTexture,ce))}Q.isBatchedMesh&&(ge.setOptional(Z,Q,"batchingTexture"),ge.setValue(Z,"batchingTexture",Q._matricesTexture,ce),ge.setOptional(Z,Q,"batchingIdTexture"),ge.setValue(Z,"batchingIdTexture",Q._indirectTexture,ce),ge.setOptional(Z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ge.setValue(Z,"batchingColorTexture",Q._colorsTexture,ce));let rn=j.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&H.update(Q,j,we),(ze||xt.receiveShadow!==Q.receiveShadow)&&(xt.receiveShadow=Q.receiveShadow,ge.setValue(Z,"receiveShadow",Q.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Ge.envMapIntensity.value=B.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=r_()),ze){if(ge.setValue(Z,"toneMappingExposure",U.toneMappingExposure),xt.needsLights&&ie(Ge,En),At&&q.fog===!0&&Ft.refreshFogUniforms(Ge,At),Ft.refreshMaterialUniforms(Ge,q,ft,wt,A.state.transmissionRenderTarget[x.id]),xt.needsLights&&xt.numLightProbeGrids>0){let Pe=C,Qe=0;for(let bn of A.state.lightProbeGridArray)bn.texture!==null&&(Pe.textures[Qe]=bn.texture,Pe.min[Qe]=bn.boundingBox.min,Pe.max[Qe]=bn.boundingBox.max,Pe.resolution[Qe]=bn.resolution,Pe.intensity[Qe]=bn.intensity,Qe++);for(let bn in Pe)Pe[bn].length=Qe;Ge.probesSH.value=Pe.textures,Ge.probesMin.value=Pe.min,Ge.probesMax.value=Pe.max,Ge.probesResolution.value=Pe.resolution,Ge.probesIntensity.value=Pe.intensity}Os.upload(Z,Xt(xt),Ge,ce)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Os.upload(Z,Xt(xt),Ge,ce),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(Z,"center",Q.center),ge.setValue(Z,"modelViewMatrix",Q.modelViewMatrix),ge.setValue(Z,"normalMatrix",Q.normalMatrix),ge.setValue(Z,"modelMatrix",Q.matrixWorld),q.uniformsGroups!==void 0){let Pe=q.uniformsGroups;for(let Qe=0,bn=Pe.length;Qe<bn;Qe++){let ls=Pe[Qe];Ut.update(ls,we),Ut.bind(ls,we)}}return we}function ie(x,B){x.ambientLightColor.needsUpdate=B,x.sunLights.needsUpdate=B,x.sunLightShadows.needsUpdate=B,x.directionalLights.needsUpdate=B,x.directionalLightShadows.needsUpdate=B,x.pointLights.needsUpdate=B,x.pointLightShadows.needsUpdate=B,x.spotLights.needsUpdate=B,x.spotLightShadows.needsUpdate=B,x.rectAreaLights.needsUpdate=B,x.hemisphereLights.needsUpdate=B}function Qt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(x,B,j){let q=ae.get(x);q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ae.get(x.texture).__webglTexture=B,ae.get(x.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,B){let j=ae.get(x);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(x,B=0,j=0){rt=x,tt=B,J=j;let q=null,Q=!1,At=!1;if(x){let Nt=ae.get(x);if(Nt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(Z.FRAMEBUFFER,Nt.__webglFramebuffer),_t.copy(x.viewport),yt.copy(x.scissor),ct=x.scissorTest,Rt.viewport(_t),Rt.scissor(yt),Rt.setScissorTest(ct),it=-1;return}else if(Nt.__webglFramebuffer===void 0)ce.setupRenderTarget(x);else if(Nt.__hasExternalTextures)ce.rebindTextures(x,ae.get(x.texture).__webglTexture,ae.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let z=x.depthTexture;if(Nt.__boundDepthTexture!==z){if(z!==null&&ae.has(z)&&(x.width!==z.image.width||x.height!==z.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(x)}}let v=x.texture;(v.isData3DTexture||v.isDataArrayTexture||v.isCompressedArrayTexture)&&(At=!0);let b=ae.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(b[B])?q=b[B][j]:q=b[B],Q=!0):x.samples>0&&ce.useMultisampledRTT(x)===!1?q=ae.get(x).__webglMultisampledFramebuffer:Array.isArray(b)?q=b[j]:q=b,_t.copy(x.viewport),yt.copy(x.scissor),ct=x.scissorTest}else _t.copy(Gt).multiplyScalar(ft).round(),yt.copy(te).multiplyScalar(ft).round(),ct=ye;if(j!==0&&(q=L),Rt.bindFramebuffer(Z.FRAMEBUFFER,q)&&Rt.drawBuffers(x,q),Rt.viewport(_t),Rt.scissor(yt),Rt.setScissorTest(ct),Q){let Nt=ae.get(x.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Nt.__webglTexture,j)}else if(At){let Nt=B;for(let v=0;v<x.textures.length;v++){let b=ae.get(x.textures[v]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+v,b.__webglTexture,j,Nt)}}else if(x!==null&&j!==0){let Nt=ae.get(x.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Nt.__webglTexture,j)}it=-1};function $t(x){let B=ae.get(x);return(B.__readFormat!==x.format||B.__readType!==x.type)&&(B.__readFormat=x.format,B.__readType=x.type,B.__formatReadable=le.textureFormatReadable(x.format),B.__typeReadable=le.textureTypeReadable(x.type)),B}this.readRenderTargetPixels=function(x,B,j,q,Q,At,Vt,Nt=0){if(!(x&&x.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let v=ae.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Vt!==void 0&&(v=v[Vt]),Array.isArray(v)&&(v=v[0]),v){let b=Rt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,v);try{let z=x.textures[Nt],G=z.format,V=z.type;x.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Nt);let et=$t(z);if(et.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=x.width-q&&j>=0&&j<=x.height-Q&&Z.readPixels(B,j,q,Q,Ct.convert(G),Ct.convert(V),At)}finally{Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,b)}}},this.readRenderTargetPixelsAsync=async function(x,B,j,q,Q,At,Vt,Nt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let v=ae.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Vt!==void 0&&(v=v[Vt]),Array.isArray(v)&&(v=v[0]),v)if(B>=0&&B<=x.width-q&&j>=0&&j<=x.height-Q){let b=Rt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,v);let z=x.textures[Nt],G=z.format,V=z.type;x.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Nt);let et=$t(z);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,mt),Z.bufferData(Z.PIXEL_PACK_BUFFER,At.byteLength,Z.STREAM_READ),Z.readPixels(B,j,q,Q,Ct.convert(G),Ct.convert(V),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,b);let Lt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await fu(Z,Lt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,mt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,At),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(mt),Z.deleteSync(Lt),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,B=null,j=0){let q=Math.pow(2,-j),Q=Math.floor(x.image.width*q),At=Math.floor(x.image.height*q),Vt=B!==null?B.x:0,Nt=B!==null?B.y:0;ce.setTexture2D(x,0),Rt.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,j,0,0,Vt,Nt,Q,At),Rt.unbindTexture()},this.copyTextureToTexture=function(x,B,j=null,q=null,Q=0,At=0){let Vt,Nt,v,b,z,G,V,et,mt,Lt=x.isCompressedTexture?x.mipmaps[At]:x.image;if(j!==null)Vt=j.max.x-j.min.x,Nt=j.max.y-j.min.y,v=j.isBox3?j.max.z-j.min.z:1,b=j.min.x,z=j.min.y,G=j.isBox3?j.min.z:0;else{let ge=Math.pow(2,-Q);Vt=Math.floor(x.width*ge),Nt=Math.floor(x.height*ge),x.isDataArrayTexture?v=Lt.depth:x.isData3DTexture?v=Math.floor(Lt.depth*ge):v=1,b=0,z=0,G=0}q!==null?(V=q.x,et=q.y,mt=q.z):(V=0,et=0,mt=0);let Tt=Ct.convert(B.format),Ht=Ct.convert(B.type),xt;B.isData3DTexture?(ce.setTexture3D(B,0),xt=Z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ce.setTexture2DArray(B,0),xt=Z.TEXTURE_2D_ARRAY):(ce.setTexture2D(B,0),xt=Z.TEXTURE_2D),Rt.activeTexture(Z.TEXTURE0),Rt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,B.flipY),Rt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Rt.pixelStorei(Z.UNPACK_ALIGNMENT,B.unpackAlignment);let re=Rt.getParameter(Z.UNPACK_ROW_LENGTH),oe=Rt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ke=Rt.getParameter(Z.UNPACK_SKIP_PIXELS),we=Rt.getParameter(Z.UNPACK_SKIP_ROWS),mn=Rt.getParameter(Z.UNPACK_SKIP_IMAGES);Rt.pixelStorei(Z.UNPACK_ROW_LENGTH,Lt.width),Rt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Lt.height),Rt.pixelStorei(Z.UNPACK_SKIP_PIXELS,b),Rt.pixelStorei(Z.UNPACK_SKIP_ROWS,z),Rt.pixelStorei(Z.UNPACK_SKIP_IMAGES,G);let ze=x.isDataArrayTexture||x.isData3DTexture,En=B.isDataArrayTexture||B.isData3DTexture;if(x.isDepthTexture){let ge=ae.get(x),Ge=ae.get(B),rn=ae.get(ge.__renderTarget),Pe=ae.get(Ge.__renderTarget);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,rn.__webglFramebuffer),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Qe=0;Qe<v;Qe++)ze&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ae.get(x).__webglTexture,Q,G+Qe),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ae.get(B).__webglTexture,At,mt+Qe)),Z.blitFramebuffer(b,z,b+Vt,z+Nt,V,et,V+Vt,et+Nt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||x.isRenderTargetTexture||ae.has(x)){let ge=ae.get(x),Ge=ae.get(B);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,O),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,K);for(let rn=0;rn<v;rn++)ze?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ge.__webglTexture,Q,G+rn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ge.__webglTexture,Q),En?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ge.__webglTexture,At,mt+rn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ge.__webglTexture,At),Q!==0?Z.blitFramebuffer(b,z,b+Vt,z+Nt,V,et,V+Vt,et+Nt,Z.COLOR_BUFFER_BIT,Z.NEAREST):En?Z.copyTexSubImage3D(xt,At,V,et,mt+rn,b,z,Vt,Nt):Z.copyTexSubImage2D(xt,At,V,et,b,z,Vt,Nt);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else En?x.isDataTexture||x.isData3DTexture?Z.texSubImage3D(xt,At,V,et,mt,Vt,Nt,v,Tt,Ht,Lt.data):B.isCompressedArrayTexture?Z.compressedTexSubImage3D(xt,At,V,et,mt,Lt.width,Lt.height,v,Tt,Lt.data):Z.texSubImage3D(xt,At,V,et,mt,Vt,Nt,v,Tt,Ht,Lt):x.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,At,V,et,Vt,Nt,Tt,Ht,Lt.data):x.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,At,V,et,Lt.width,Lt.height,Tt,Lt.data):Z.texSubImage2D(Z.TEXTURE_2D,At,V,et,Vt,Nt,Tt,Ht,Lt);Rt.pixelStorei(Z.UNPACK_ROW_LENGTH,re),Rt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,oe),Rt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ke),Rt.pixelStorei(Z.UNPACK_SKIP_ROWS,we),Rt.pixelStorei(Z.UNPACK_SKIP_IMAGES,mn),At===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&Z.generateMipmap(xt),Rt.unbindTexture()},this.initRenderTarget=function(x){ae.get(x).__webglFramebuffer===void 0&&ce.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ce.setTextureCube(x,0):x.isData3DTexture?ce.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ce.setTexture2DArray(x,0):ce.setTexture2D(x,0),Rt.unbindTexture()},this.resetState=function(){tt=0,J=0,rt=null,Rt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};function ks(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Je;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Ku(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let S=0;S<a[h].length;++S)f.push(a[h][S][u]);let m=Ku(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Ku(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new en(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let S=h.getComponent(u,m);o.setComponent(u+d,m,S)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var a_=new Float64Array(1),Gy=new Int32Array(a_.buffer);var el=(i=0,t=0,e=0)=>[i,t,e],St=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],ke=(i,t)=>St(i,t,-1),Ei=i=>Math.hypot(...i),Ri=(i,t)=>Ei(ke(i,t)),Hi=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],cn=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],_e=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ue=(i,t,e)=>i+(t-i)*e,Re=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Nn=i=>(i=Re(i),i*i*(3-2*i)),me=i=>{let t=Ei(i)||1;return i.map(e=>e/t)},pn=(i,t)=>me(St(i,t,-Hi(i,t))),o_=(i,t,e,n,s,r=1)=>St(St(St(i,t,s[0]*r),e,s[1]*r),n,s[2]*r);var l_=[.05,.036,.024],c_=[.94,1.06,1,.8],wi=(i,t,e)=>[...i.length===4?i.flat():[i,i,i,i].flat(),t,...e],Wn={relax:wi([[.25,.4,.25],[.3,.5,.3],[.36,.58,.35],[.42,.66,.4]],.04,[.5,0,.45,.3,.25]),open:wi([.1,.3,.15],.12,[.95,0,.3,.15,.1]),flat:wi([.02,.06,.02],.16,[1.05,0,.06,.05,.02]),jug:wi([.62,.8,.55],.03,[.35,0,.75,.5,.45]),pinch:wi([[.48,.2,.12],[.6,.32,.12],[.72,.44,.12],[.84,.56,.12]],0,[.44,.43,.82,.69,.02]),sloper:wi([[.2,.2,.16],[.22,.2,.16],[.22,.2,.16],[.2,.2,.16]],.17,[1,0,.28,.1,.1]),crimp:wi([[.42,1.62,-.3],[.36,1.68,-.32],[.38,1.66,-.32],[.52,1.5,-.25]],.015,[-.5,.5,1,.5,.35]),mono:wi([[1.35,1.65,.9],[.5,1.05,.25],[1.4,1.65,.9],[1.45,1.6,.9]],.01,[-.2,.3,1.15,.75,.6]),fist:wi([1.45,1.65,1],.01,[-.1,.2,1.2,.8,.7])};function nl(i){let t=[];for(let u=0;u<4;u++){let f=(u-1.5)*-i[12],m=Math.cos(f),S=Math.sin(f),p=[(u-1.5)*.029,.112-Math.abs(u-1.3)*.006,0],_=0;for(let T=0;T<3;T++){_+=i[u*3+T];let k=[-S*Math.cos(_),m*Math.cos(_),-Math.sin(_)],C=l_[T]*c_[u];t.push({a:p,t:k,x:[m,S,0],l:C,r:.0168*(1-T*.09),n:T,f:u}),p=St(p,k,C)}}let[e,n,s,r,a]=i.slice(13),o=Math.cos(e),c=Math.sin(e),l=u=>{let f=[u[0]*Math.cos(n)+u[2]*Math.sin(n),u[1],u[2]*Math.cos(n)-u[0]*Math.sin(n)];return[f[0]*o-f[1]*c,f[0]*c+f[1]*o,f[2]]},h=[-.046,.022,-.012],d=s;return[.05,.036].forEach((u,f)=>{d+=[r,a][f];let m=l([0,Math.cos(d),-Math.sin(d)]);t.push({a:h,t:m,x:l([1,0,0]),l:u,r:.02*(1-f*.09),n:f+1,f:4}),h=St(h,m,u)}),t}var h_=(i,t)=>{let e=nl(i).filter(n=>n.f===t).pop();return St(e.a,e.t,e.l)},u_=["relax","jug","pinch","sloper","crimp","mono"],f_=[0,.07,-.03],d_=[null,{y:[0,.78,-.62],z:[0,.62,.78],part:[0,.118,-.017],at:[0,.012,.452]},{y:[.738,.62,-.265],z:[.301,.048,.952],part:[0,0,0],at:[-.013,-.092,.438]},{y:[0,.78,-.62],z:[0,.62,.78],part:f_,at:[0,.2,.262]},{y:[0,.98,-.2],z:[0,.2,.98],part:1,at:[0,.092,.255]},{y:[0,.97,-.24],z:[0,.24,.97],part:1,at:[0,-.022,.15]}],p_=[null,{p:[0,.012,.39],n:[0,1,.04]},{p:[0,.345,.26],n:[0,.8,.6]},{p:[0,.292,.18],n:[0,.84,.54]},{p:[0,.088,.245],n:[0,1,.1]},{p:[0,-.052,.25],n:[0,1,0],out:.12}],Gs=(i,t)=>{let e=Math.cos(i.a),n=Math.sin(i.a),s=t[0]*e-t[1]*n,r=t[0]*n+t[1]*e,a=Math.cos(i.b),o=Math.sin(i.b);return[s,r*a-t[2]*o,r*o+t[2]*a]},Qu=i=>[i[0]*1.05,i[1]*1.05,i[2]];function Wi(i,t,e=0){let n=Wn[u_[i.t]],s=d_[i.t],r=d=>[d[0]*t,d[1],d[2]],a=me(s.y),o=pn(s.z,a),c=cn(a,o),l=typeof s.part=="number"?h_(n,s.part):s.part,h=o_(Qu(s.at),c,a,o,l,-1.16);return{w:St(i.p,Gs(i,St(r(h),[e,0,0]))),y:Gs(i,r(a)),z:Gs(i,r(o)),g:n}}function il(i,t){let e=p_[i.t],n=me(e.n);return{p:St(i.p,Gs(i,Qu(e.p))),n:Gs(i,n),f:Gs(i,pn([t*(e.out??.5),0,-1],n)),flex:0}}var sl=(i,t,e,n,s)=>{let r=me([0,-n,1]);return{p:[i,t,e+.004],n:r,f:pn([s*.32,1,n],r),flex:.8}},rl=(i,t,e)=>({p:[i,.012,t],n:[0,1,0],f:me([e*.28,0,-1]),flex:0}),ju=(i,t,e,n=.2)=>{let s=me([t*n,Math.sin(e),-Math.cos(e)]);return{p:i,f:s,n:pn([0,Math.cos(e),Math.sin(e)],s),flex:0}},Vs=(i,t=i.flex)=>{let e=Math.cos(t),n=Math.sin(t),s=St(i.f.map(a=>a*e),i.n,-n),r=St(i.n.map(a=>a*e),i.f,n);return[s,r,St(St(St(i.p,i.f,-.07),s,-.09),r,.093)]},Fr=[.56,.55],Hs=[.63,.62],tf=.74;function al(i,t,e,n,s,r=1){let a=St(St(i,t,.135),e,n*.232*r),o=ke(s,a),c=Ei(o)||1,l=o.map(u=>u/c),h=Re(Hi(l,t)),d=Re((c-.75)/.4);return St(St(St(a,t,.065*h+.05*h*d),e,-n*.035*h),l,.05*d)}var Ws=(i,t,e,n,s=1)=>St(St(i,e,n*.112*s),t,-.08);function Or(i,t,e,n,s){let r=ke(t,i),a=Re(Ei(r),.05,e+n-.004),o=me(r),c=(e*e-n*n+a*a)/(2*a),l=Math.sqrt(Math.max(0,e*e-c*c));return{mid:St(St(i,o,c),pn(s,o),l),end:St(i,o,a)}}var m_=[.55,.6,.75,.8,1,1.35];function g_(i,t){let e=t*7919+13,n=()=>(e=e*16807%2147483647)/2147483647;return n(),Array.from({length:i},(s,r)=>[(r%2?1:-1)*(.42+n()*.24),2.6+r*.9+(n()-.5)*.16,Math.round((n()-.5)*28)])}var ol=1.2,Br=Fr[0]+Fr[1]-.025,ll=Hs[0]+Hs[1]-.02;function ef(i,t={}){let e={t:0,on:t,spots:[]},n=E=>[e.spots[E][0],e.spots[E][1],i(e.spots[E][0],e.spots[E][1])],s=[],r=(E,w)=>s.push([e.t+E,w]),a=(E,w,L,O,K)=>{for(let tt=0;tt<E.p.length;tt++)E.v[tt]+=((w[tt]-E.p[tt])*L-E.v[tt]*O)*K,E.p[tt]+=E.v[tt]*K},o=E=>({p:[E],v:[0]}),c=(E,w=e.tiers[E])=>({p:n(E),a:e.spots[E][2]*.017,b:e.spots[E][1]>3.3?.168:0,t:w}),l=(E,w)=>(i(E,w+.05)-i(E,w-.05))*10,h=(E,w,L)=>{let O=l(E,w);return{w:[E,w,i(E,w)+.055],y:me([-L*.12,1,O]),z:me([0,-O,1]),g:Wn.flat,k:null}},d=(E,w)=>({...il(c(E),w),pole:[w*1.1,.55,.1],on:"hold"}),u=(E,w,L)=>({...sl(E,w,i(E,w),l(E,w),L),pole:[L*.8,.3,.5],on:"wall"}),f=(E,w,L)=>({...rl(E,w,L),pole:[L*.3,0,-1],on:"mat"}),m=(E,w,L)=>({...ju(E,w,L),pole:[w*.45,.1,-.8],on:null}),S=(E,w,L,O,K,tt)=>{let J=me(ke(E,w)),rt=L[1].w[1]-L[0].w[1],it=O[1].p[1]-O[0].p[1],at=me([1,Re(it*.16,-.22,.22),Math.tan(K)]),_t=me([1,Re(rt*.2,-.3,.3)-Re(J[0],-.4,.4)*.3,Math.tan(tt)]);return{up:J,hs:at,ss:_t,ah:pn(at,J),s1:pn(_e(at,_t,.8),J)}};function p(E,w,L,O,K,tt,J,rt,it){for(;it--;){let at=S(E,w,L,O,K,tt),_t=($,pt,wt,ft,kt)=>{for(let de=0;de<3;de++)$[de]+=pt[de]*(1-ft/wt)*kt};O.forEach(($,pt)=>{if(!rt[pt])return;let wt=ke(Vs($)[2],Ws(w,at.up,at.ah,pt?1:-1)),ft=Ei(wt);ft>ll+.04&&O===e.foot?(rt[pt]=0,A($)):ft>ll?_t(w,wt,ft,ll,.6*rt[pt]):ft<.36&&_t(w,wt,ft,.36,.5*rt[pt])}),L.forEach(($,pt)=>{if(!J[pt])return;let wt=ke($.w,al(E,at.up,at.s1,pt?1:-1,$.w)),ft=Ei(wt);ft>Br?(_t(E,wt,ft,Br,J[pt]),_t(w,wt,ft,Br,.5*J[pt])):ft<.3&&_t(E,wt,ft,.3,.5*J[pt])});let yt=ke(E,w),ct=Ei(yt),W=(ct-tf)/ct;for(let $=0;$<3;$++)E[$]-=yt[$]*W*.3,w[$]+=yt[$]*W*.7;E[2]=Math.max(E[2],i(E[0],E[1])+.4),w[2]=Math.max(w[2],i(w[0],w[1])+.3)}}function _(E){let w=[null,null];for(let $=E;$>=0&&E-$<4;$--)e.tiers[$]&&w[$%2]===null&&(w[$%2]=$);if(E<2&&w[0]===null&&w[1]===null)return{c:[0,2.13,.6],hip:[0,1.4,.56],yaw:0,hand:[{w:[-.45,1.32,.52],y:me([-.06,-1,-.12]),z:me([-1,0,.35]),g:Wn.relax,k:null},h(.42,2.2,1)],foot:[f(-.19,.5,-1),f(.21,.42,1)]};let L=Math.max(...w.map($=>$??-1)),O=L%2?1:-1,K=Math.max(e.spots[E][1]-2.1,1.88),tt=w.filter($=>$!==null).map($=>n($)[0]),J=tt.reduce(($,pt)=>$+pt,0)/tt.length*(tt.length>1?.5:.62)||0,rt=[J,K,0];if(L>=0){let $=Wi(c(L),O).w,pt=$[0]-J-O*.2;rt[1]=Math.max(K,$[1]-Math.sqrt(1-Math.min(.6,pt*pt))-.26)}e.spots[E][3]&&([rt[0],rt[1]]=e.spots[E][3]),rt[2]=i(rt[0],rt[1])+.5;let it=[rt[0]*.7,rt[1]-.73,0];it[2]=i(it[0],it[1])+.4;let at=($,pt)=>$.w[1]>rt[1]-.05&&Ri($.w,[rt[0]+pt*.23,rt[1]+.2,rt[2]])<Br-.02,_t=[-1,1].map(($,pt)=>{let wt=w[pt]!==null&&Wi(c(w[pt]),$);return wt&&(w[pt]===E||at(wt,$))?{...wt,k:w[pt]}:null}),yt=_t.map(($,pt)=>{let wt=pt?1:-1,ft=_t[1-pt],kt=ft&&c(ft.k),de=kt&&[0,.17,0,.2,.2,0][kt.t];return $||(de&&ft.w[1]>rt[1]+.8?{...Wi(kt,wt,wt*de),k:ft.k}:h(rt[0]+wt*.46,rt[1]+.34,wt))});if(yt[0].k!==null&&yt[0].k===yt[1].k){let $=yt[0].k%2,pt=c(yt[0].k),wt=$?1:-1;yt[$]={...Wi(pt,wt,wt*[0,.17,0,.2,.2][pt.t]),k:yt[0].k}}let ct=[-1,1].map(($,pt)=>{let wt=Ws(it,[0,1,0],[1,0,0],$),ft=null,kt=9;for(let te=Math.max(0,E-5);te<E;te++)if(e.tiers[te]&&!yt.some(ye=>ye.k===te)){let ye=d(te,$),qt=Vs(ye)[2],ee=Ri(qt,wt);ee<ll-.03&&qt[1]<wt[1]-.2&&(qt[0]-it[0])*$>.05&&Math.abs(ee-.7)<kt&&(kt=Math.abs(ee-.7),ft=ye)}if(ft)return ft;let de=it[0]+$*.36,Gt=Math.max(.3,it[1]-(pt===L%2?.98:.88));for(let te=0;te<=E;te++)e.tiers[te]&&Math.abs(n(te)[0]-de)<.5&&Math.abs(n(te)[1]-Gt)<.5&&(Gt=n(te)[1]+.5);return u(de,Gt,$)});ct.forEach($=>{$.on==="hold"&&(it[0]+=($.p[0]-it[0])*.22)});let W=-O*.16;return p(rt,it,yt,ct,W,W*.5,[1,1],[1,1],14),{c:rt,hip:it,yaw:W,hand:yt,foot:ct}}function T(E,w,L,O){let K=E%2?1:-1,tt=w[0]*.34,J=w[0]-tt-K*.2,rt=[tt,Math.max(O,w[1]-Math.sqrt(.92-Math.min(.5,J*J))-.26),0],it=[Ue(tt,L.p[0],.3),rt[1]-.74,0];return rt[2]=i(rt[0],rt[1])+.43,it[2]=i(it[0],it[1])+.31,{c:rt,hip:it,yaw:-K*.42}}e.load=(E,w,L)=>{e.spots=Array.isArray(L)?L:g_(E,L),e.i=w.length-1,e.tiers=[...w],e.holds=e.tiers.map(()=>({wob:0,spin:o(0),size:o(1)})),s.length=0,e.fly=null,e.shake=0,e.kick=o(0),e.slow=1,e.slowTo=1,e.dim=0,e.dimTo=0,e.zoom=0,e.zoomTo=0,e.cheer=0,e.dog=0,e.tremble=0,e.smile=0,e.pump=0,e.dangle=0,e.flash=0,e.flashT=1,e.busy=!1,e.glow=0,e.lastHit=null;let O=_(e.i);e.P=e.go=O,e.view=O.c,e.chest={p:[...O.c],v:el()},e.hip={p:[...O.hip],v:el()},e.hand=O.hand.map(K=>({...K,tw:null})),e.foot=O.foot.map(K=>({...K,tw:null})),e.turn=O.yaw,e.shakeAt=e.t+6+Math.random()*5,e.firm=0,e.hair=Array.from({length:5},(K,tt)=>({p:St(O.c,[0,.3-tt*.12,.4]),o:St(O.c,[0,.3-tt*.12,.4])})),e.lookTo=n(Math.min(e.i+1,E-1)),e.lookHold=e.t+2,[e.yaw,e.pit]=k(),e.twist=O.yaw*.5,e.blink=0,e.blinkAt=e.t+2,e.cam={p:[.2,O.c[1],0],v:el()},e.bag=o(0)};let k=()=>{let E=e.lookTo;if(E==="cam")return[-1.5,.06];if(E==="crowd")return[1.4,-.05];if(E==="down")return[-.45,-.6];let w=me(ke(E,St(e.chest.p,[0,.55,0])));return[Re(Math.atan2(w[0],Math.max(.3,-w[2])),-ol,ol),Re(w[1],-.55,.5)]},C=(E,w,L,O={})=>{E.tw={a:{w:[...E.w],y:E.y,z:E.z,g:E.g},b:w,t0:e.t,dur:L,out:.2,over:.06,...O},E.k=E.off=null},N=(E,w,L=.28,O={})=>{let K=()=>{E.on=w.on,t.step&&w.on&&t.step(w.p)},tt=(J,rt,it)=>{E.tw={a:{p:[...E.p],n:E.n,f:E.f,flex:E.flex,pole:E.pole},b:J,t0:e.t,dur:rt,lift:.16,...it}};E.on=null,E.off=0,w.on==="wall"?tt({...w,p:St(w.p,[0,.04,0])},L,{...O,done:()=>{K(),tt(w,.16,{lift:0})}}):tt(w,L,{done:K,...O})},A=E=>{E.tw=null,E.on=null,E.off=1},g=E=>{e.cheer=Math.max(e.cheer,E)},R=E=>{let w=E?1:-1;return{w:St(e.P.c,[w*.5,.92,.42]),y:me([w*.1,1,0]),z:[0,0,1],g:Wn.fist}},X=(E,w,L)=>{let O=w?1:-1,K=[E.w[0]-O*.16,E.w[1]-1.24,0];K[2]=i(K[0],K[1])+.6,e.dangle=1,e.foot.forEach(A),e.go={c:K,hip:St(K,[-O*.12,-.72,.16]),yaw:L}};e.answer=(E,w,L)=>{if(e.busy||e.i>=e.spots.length-1)return!1;e.busy=!0;let O=e.i+1,K=O%2,tt=1-K,J=K?1:-1,rt=n(O),it=m_[E],at=e.hand[K],_t=e.hand[tt],yt=e.P,ct=E?E===5?.72:.56:.5;e.lookTo=rt,e.lookHold=e.t+2.2,e.tiers[O]=E;let W=_(O);e.tiers.length=O,e.view=W.c;let $=E?Wi(c(O,E),J):h(rt[0],Math.min(rt[1]-.1,yt.c[1]+1.6),J),pt=W.foot[tt],wt=T(O,$.w,pt,yt.c[1]+.06),ft=yt.foot[0].on==="mat",kt=_t.k===null?at.k!==null:_t.w[1]<wt.c[1]-.2||Ri(_t.w,St(wt.c,[-J*.23,.2,0]))>Br;e.go={c:St(yt.c,[0,-.07,.05]),hip:St(yt.hip,[-J*.05,-.09,.06]),yaw:yt.yaw},e.firm=1,r(.13,()=>{e.go={c:_e(yt.c,wt.c,kt?.12:.42),hip:_e(yt.hip,wt.hip,kt?.16:.6),yaw:wt.yaw*.6}}),pt.on!=="mat"&&!kt&&r(ft?.3:.2,()=>N(e.foot[tt],pt,.3));let de=()=>{e.go=wt,kt&&C(_t,W.hand[tt],.34,{done:()=>{_t.k=W.hand[tt].k}})};return E?(e.fly={k:O,t:E,t0:e.t+.1,dur:ct-.1,from:[rt[0]+(K?2.4:-2.4)*.7,rt[1]-2.6,9],to:rt},E>=4&&(e.dimTo=E===5?1:.45),r(ct,()=>{e.fly=null,e.tiers[O]=E,e.holds[O]={wob:0,spin:{p:[E===5?-7:-3.2],v:[0]},size:{p:[1.45],v:[-4]}},e.shake=it,e.kick.v[0]-=2.6*it,e.flash=1,e.flashT=E,e.lastHit={p:rt,at:e.t,t:E},e.holds.forEach((Gt,te)=>{te!==O&&(Gt.wob=.5*it)}),e.dog=1,E===5?(e.slow=.3,r(.16,()=>{e.slowTo=1}),e.zoomTo=1):E===4&&(e.zoomTo=.5),t.hit&&t.hit(O,E,it,rt),w&&w()}),r(ct+.04,()=>{e.i=O,e.P=W,de(),C(at,$,.32,{done:()=>{at.k=O,e.go=W,e.firm=0,e.chest.v=St(e.chest.v,[J*.3,-.5,.25],it),e.hip.v=St(e.hip.v,[J*.7,-.5,.5],it),e.holds[O].size.v[0]-=2.4,e.glow=it,g(it),E===4&&(e.tremble=1),t.grab&&t.grab(O,E,it,$.w),L&&L(),E===5?(X(at,K,J*.3),e.hip.v=St(e.hip.v,[J*2.4,-.4,3]),r(.62,()=>{e.dangle=0,e.go=W,N(e.foot[tt],pt),r(.2,()=>N(e.foot[K],W.foot[K]))})):(kt&&N(e.foot[tt],pt,.24),r(kt?.2:.08,()=>N(e.foot[K],W.foot[K]))),!kt&&Ri(W.hand[tt].w,_t.w)>.04&&r(.2,()=>C(_t,W.hand[tt],.28,{done:()=>{_t.k=W.hand[tt].k}}))}}),r(.16,()=>{A(e.foot[K]),kt&&A(e.foot[tt])})}),E===3&&r(ct+.95,()=>{let Gt={w:[...at.w],y:at.y,z:at.z,g:at.g},te={...Gt,w:St(Gt.w,[0,-.13,.05])};C(at,te,.4,{slide:1,done:()=>C(at,Gt,.16,{slide:1,out:.05,done:()=>{at.k=O,e.chest.v[1]+=.8,t.grab&&t.grab(O,1,.5,Gt.w)}})}),e.dog=.6}),E===5&&r(ct+1.25,()=>{let Gt=W.hand[tt];e.lookTo="cam",e.lookHold=e.t+1.7,C(_t,R(tt),.3,{free:1,done:()=>{e.pump=1,r(.75,()=>{e.pump=0,C(_t,Gt,.32,{done:()=>{_t.k=Gt.k}})})}})}),(E===4||E===3)&&r(ct+1.45,()=>{e.lookTo="cam",e.lookHold=e.t+1}),r(ct+1.5,()=>{e.dimTo=0,e.zoomTo=0}),r(ct+(E===5?2.75:1.6),()=>{e.busy=!1})):(r(ct-.26,()=>{de(),C(at,$,.26,{over:.02,done:()=>{e.shake=.5,e.kick.v[0]-=1.4,e.dog=.8,e.tiers[O]=0,e.holds[O]={wob:0,spin:o(0),size:o(1)},e.i=O,e.P=W,e.firm=0,t.miss&&t.miss(O,$.w),w&&w(),L&&L(),e.lookTo="down",e.lookHold=e.t+.9;let Gt=_t.k!==null;C(at,{...$,w:St($.w,[0,-.22,.01])},.13,{slide:1,done:()=>{at.off=Gt?[J*.62,-.5,.5]:[J*.6,.02,.28],Gt?(X(_t,tt,J*.75),e.chest.v=St(e.chest.v,[J*.6,-2.2,1.6]),e.hip.v=St(e.hip.v,[J*2,-1.6,2.6])):e.go={...e.go,c:St(yt.c,[0,-.1,.16]),hip:St(yt.hip,[0,-.12,.1])}}}),r(Gt?.85:.5,()=>{e.dangle=0,e.go=W,C(at,W.hand[K],.3,{done:()=>{at.k=W.hand[K].k,t.grab&&t.grab(O,1,.4,at.w)}}),Ri(W.hand[tt].w,_t.w)>.04&&r(.3,()=>C(_t,W.hand[tt],.28,{done:()=>{_t.k=W.hand[tt].k}})),[tt,K].forEach((te,ye)=>{(Ri(e.foot[te].p,W.foot[te].p)>.03||!e.foot[te].on)&&r(.06+ye*.2,()=>N(e.foot[te],W.foot[te]))})})}})}),r(2.1,()=>{e.busy=!1})),!0},e.top=()=>{if(e.busy)return;e.busy=!0;let E=e.i<0?1:1-e.i%2,w=e.hand[E],L=e.P.hand[E];e.cheer=1.4,e.dog=1,e.smile=1,e.lookTo="cam",e.lookHold=e.t+2.6,C(w,R(E),.35,{free:1,done:()=>{e.pump=1,r(1.8,()=>{e.pump=0,C(w,L,.35,{done:()=>{w.k=L.k,e.busy=!1}})})}})};let U=E=>{if(e.busy)return!1;e.busy=!0;let w=e.i<0?1:1-e.i%2,L=w?1:-1,O=e.hand[w],K=e.P.hand[w],tt=St(e.hip.p,[L*.06,.16,.42]),J=E?{w:tt,y:me([-L*.15,-1,-.1]),z:me([L*.3,0,1]),g:Wn.relax}:{w:St(e.hip.p,[L*.52,.1,.22]),y:me([L*.1,-1,.05]),z:me([L,0,.3]),g:Wn.relax},rt=E?4:8;return e.go={...e.P,c:St(e.P.c,[-L*.05,-.03,.05])},C(O,J,.42,{free:1,out:.25,over:0,done:()=>{for(let it=0;it<rt;it++)r(it*.12,()=>{C(O,{...J,w:St(J.w,E?[0,it%2?0:-.08,0]:[it%2?.035:-.035,it%2?.02:-.03,0]),y:me(St(J.y,[it%2?.3:-.3,0,0],E?.3:1))},.12,{slide:1,out:0,over:0}),E&&it<3&&t.chalk&&t.chalk(tt)});r(rt*.12+.06,()=>{e.go=e.P,C(O,K,.42,{done:()=>{O.k=K.k,e.busy=!1}})})}}),e.lookTo="down",e.lookHold=e.t+.9,!0};return e.chalk=()=>U(1),e.step=E=>{e.slow=Ue(e.slow,e.slowTo,1-Math.exp(-E*5));let w=E*e.slow;e.t+=w;let L=e.t;for(let ct=0;ct<s.length;ct++)if(s[ct][0]<=L){let W=s[ct][1];s.splice(ct--,1),W()}let O=(ct,W,$)=>{e[ct]=Ue(e[ct],W,1-Math.exp(-w*$))};O("shake",0,6),O("dim",e.dimTo,7),O("zoom",e.zoomTo,4),O("cheer",0,1.1),O("dog",0,.8),O("tremble",0,.9),O("smile",e.t<e.lookHold&&e.lookTo==="cam"?1:.15,3),O("flash",0,6),O("glow",0,3),a(e.kick,[0],420,11,w);for(let ct of e.holds)ct.wob*=Math.exp(-w*5),a(ct.spin,[0],150,15,w),a(ct.size,[1],320,17,w);for(let ct of e.hand)if(ct.tw){let W=ct.tw,$=Re((L-W.t0)/W.dur),pt=Math.sin(Math.PI*$),wt=ct===e.hand[1]?1:-1,ft=Nn($*1.2),kt=Wn.open;ct.w=St(_e(W.a.w,W.b.w,Nn($)),[0,Math.sin(Math.PI*$**1.7)*W.over,pt*W.out*(W.slide?.2:1)]);let de=_e(W.a.y,W.b.y,ft);Hi(W.a.y,W.b.y)<0&&(de[0]+=wt*Math.sin(Math.PI*ft)*1.2,de[2]+=Math.sin(Math.PI*ft)*.3),ct.y=me(de),ct.z=pn(_e(W.a.z,W.b.z,ft),ct.y),ct.g=W.slide?_e(W.a.g,W.b.g,$):$<.3?_e(W.a.g,kt,$/.3):$<.72?kt:_e(kt,W.b.g,($-.72)/.28),$>=1&&(ct.tw=null,Object.assign(ct,{w:[...W.b.w],y:W.b.y,z:W.b.z,g:W.b.g}),W.done&&W.done())}e.hand.forEach((ct,W)=>{if(!ct.off)return;let $=W?1:-1,pt=1-Math.exp(-w*9),wt=St(e.chest.p,[$*.23,.15,0]);ct.w=_e(ct.w,St(St(e.chest.p,ct.off),[Math.sin(L*9)*.1,Math.cos(L*7)*.12,0]),pt),ct.y=me(_e(ct.y,me(ke(ct.w,wt)),pt)),ct.z=pn(_e(ct.z,[$*.5,.5,.6],pt),ct.y),ct.g=_e(ct.g,Wn.relax,pt)});for(let ct of e.foot)if(ct.tw){let W=ct.tw,$=Re((L-W.t0)/W.dur),pt=Nn($);ct.p=St(_e(W.a.p,W.b.p,pt),[0,W.b.on==="hold"?Math.sin(Math.PI*$**1.6)*.12:0,Math.sin(Math.PI*$)*W.lift]),ct.n=me(_e(W.a.n,W.b.n,pt)),ct.f=pn(_e(W.a.f,W.b.f,pt),ct.n),ct.flex=W.lift?$<.65?Ue(W.a.flex,.1,Re($*4)):Ue(.1,W.b.flex,($-.65)/.35):Ue(W.a.flex,W.b.flex,$),ct.pole=_e(W.a.pole,W.b.pole,pt),$>=1&&(ct.tw=null,Object.assign(ct,{p:[...W.b.p],n:W.b.n,f:W.b.f,flex:W.b.flex}),W.done&&W.done())}let K=Math.sin(L*2.1),tt=e.tremble*.012,J=e.busy?.3:1,rt=St(e.go.c,[Math.sin(L*.7)*.035*J,K*.012*J,0]),it=St(e.go.hip,[Math.sin(L*.7-.8)*.06*J+e.dangle*Math.sin(L*5)*.1,K*.008*J,0]);if(tt&&(rt[0]+=Math.sin(L*61)*tt,rt[1]+=Math.sin(L*73)*tt),e.pump){let ct=e.hand[1-e.i%2];ct.tw||(ct.w[1]+=Math.sin(L*15)*w*1.4),rt[1]+=.05}let at=e.firm>.5?1.9:1;a(e.chest,rt,62*at,9.5*Math.sqrt(at),w),a(e.hip,it,52*at,8*Math.sqrt(at),w),a(e.bag,[-e.hip.v[0]*.28+Math.sin(L*.9)*.05],70,5,w),e.turn+=Re((e.go.yaw-e.turn)*(1-Math.exp(-w*7)),-3*w,3*w),e.foot.forEach((ct,W)=>{if(!ct.off)return;let $=W?1:-1,pt=e.dangle,wt=St(e.hip.p,[$*(pt?.16:.4)+pt*Math.sin(L*7+W*2)*.13-e.hip.v[0]*.06,-1.25+W*.08*pt,.1+pt*Math.cos(L*6+W*2.4)*.16-e.hip.v[2]*.05]),ft=m(wt,$,pt?-1:-.7),kt=1-Math.exp(-w*11);wt[1]=Math.max(.07,wt[1]),ct.p=_e(ct.p,wt,kt),ct.p[2]=Math.max(ct.p[2],i(ct.p[0],ct.p[1])+.09),ct.n=me(_e(ct.n,ft.n,kt)),ct.f=pn(_e(ct.f,ft.f,kt),ct.n),ct.flex*=1-kt,ct.pole=_e(ct.pole,ft.pole,kt)});{let ct=[...e.chest.p],W=[...e.hip.p];p(e.chest.p,e.hip.p,e.hand,e.foot,e.turn,e.twist,e.hand.map($=>$.tw?$.tw.free||$.tw.slide?0:Re((L-$.tw.t0)/$.tw.dur)**3:$.k!==null?1:0),e.foot.map($=>$.on&&!$.tw?1:0),5),e.chest.v=St(e.chest.v,ke(e.chest.p,ct),7),e.hip.v=St(e.hip.v,ke(e.hip.p,W),7)}if(!e.busy&&e.i>=0&&L>e.shakeAt&&(e.shakeAt=L+9+Math.random()*7,e.hand.every(ct=>ct.k!==null)&&U(0)),L>e.lookHold){let ct=Math.min(e.i+1,e.spots.length-1),W=Math.random();e.lookTo=W<.55?n(ct):W<.7?"cam":W<.85?"crowd":n(Math.max(0,e.i)),e.lookHold=L+1.4+Math.random()*2}{let[ct,W]=k(),$=(pt,wt,ft)=>pt+Re((wt-pt)*(1-Math.exp(-w*8)),-ft*w,ft*w);e.twist=$(e.twist,Re(ct*(e.pump?.45:.2)+e.turn*.55,-.7,.7),2.5),e.yaw=Re($(e.yaw,ct,6),e.twist-ol,e.twist+ol),e.pit=$(e.pit,W,4)}L>e.blinkAt&&(e.blink=1,e.blinkAt=L+1.6+Math.random()*3),e.blink=Math.max(0,e.blink-w*7);let _t=e.fly,yt=[e.chest.p[0]*.3+.12,e.view[1],0];if(_t&&(yt[1]+=.25),a(e.cam,yt,14,6.6,w),e.hairRoot){let ct=e.hair;ct[0].p=[...e.hairRoot];for(let W=1;W<ct.length;W++){let $=ct[W],pt=ke($.p,$.o);$.o=[...$.p],$.p=St(St($.p,pt,.93),[Math.sin(L*1.3+W)*.02,-9,0],w*w);let wt=ke($.p,ct[W-1].p),ft=Ei(wt)||1;$.p=St(ct[W-1].p,wt,.125/ft)}}return w},e.body=()=>{let E=e.chest.p,w=e.hip.p,L=S(E,w,e.hand,e.foot,e.turn,e.twist),O=Math.cos(e.turn),K=Math.sin(e.turn);return{C:E,H:w,hs:L.hs,ss:L.ss,hands:e.hand.map((tt,J)=>({...tt,pole:e.tiers[tt.k]===4?[J?1.2:-1.2,-.25,.7]:null})),feet:e.foot.map((tt,J)=>{let rt=Vs(tt)[2],it=Ws(w,L.up,L.ah,J?1:-1),at=tt.pole,_t=[at[0]*O-at[2]*K,at[1],at[2]*O+at[0]*K];for(let yt=0;yt<4;yt++){let ct=Or(it,rt,...Hs,_t).mid,W=ct[2]-i(ct[0],ct[1])-.18;W<0&&(_t[2]-=W*3)}return{...tt,pole:_t}})}},e.at=n,e}var lf=(i=Math.random)=>Object.fromEntries(Object.keys(LOOK).map(t=>[t,Math.floor(i()*LOOK[t].length)])),nf=[{s:1,c:1,w:1,h:1,l:1},{s:1.13,c:1.1,w:1.09,h:1,l:1.13},{s:.93,c:.94,w:.92,h:1.07,l:.94},{s:1.07,c:1.2,w:1.32,h:1.18,l:1.17}],Xe="#1c1340",__=Math.PI*2,wn=i=>t=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=Nn((t-n[0])/(s[0]-n[0]))*.5+Re((t-n[0])/(s[0]-n[0]))*.5;return n.slice(1).map((a,o)=>a+(s[o+1]-a)*r)},Yc=i=>{let t=parseInt(i.slice(1),16);return[t>>16,t>>8&255,t&255]},x_=i=>"#"+i.map(t=>Math.round(Re(t,0,255)).toString(16).padStart(2,"0")).join(""),Un=(i,t,e)=>x_(_e(Yc(i),Yc(t),e)),qs=i=>{let t=Yc(i);return(t[0]*.3+t[1]*.59+t[2]*.11)/255},sf=i=>qs(i)<.16?Un(i,"#6d62d8",.38):i,Xs=i=>qs(i)<.3?Un(i,"#ffffff",.42):Xe,zr=i=>qs(i)>.62?"#2c4a7c":"#fff3d6",rf=wn([[0,.086,.084,.082],[.1,.092,.09,.088],[.28,.075,.073,.088],[.44,.058,.064,.057],[.5,.057,.07,.054],[.62,.075,.068,.073],[.76,.062,.055,.058],[.92,.043,.036,.037],[1,.04,.032,.033]]),af=wn([[0,.124,.12,.14],[.12,.122,.124,.132],[.3,.102,.11,.105],[.45,.078,.09,.077],[.5,.076,.094,.072],[.57,.075,.078,.083],[.68,.078,.066,.098],[.82,.058,.052,.064],[.95,.043,.048,.046],[1,.045,.05,.05]]),v_=wn([[0,.2,.12,.13],[.2,.182,.11,.116],[.45,.205,.134,.134],[.7,.238,.145,.156],[.81,.243,.13,.15],[.9,.2,.104,.13],[.96,.125,.082,.104],[1,.072,.068,.08]]),qc=wn([[0,.25,.172,.2],[.13,.236,.156,.182],[.3,.206,.133,.142],[.5,.222,.149,.152],[.71,.251,.157,.168],[.81,.256,.143,.162],[.89,.234,.122,.15],[.95,.165,.1,.126],[1,.094,.085,.096]]),y_=wn([[0,.05,.045,.05],[.14,.16,.09,.13],[.4,.226,.124,.182],[.7,.222,.124,.166],[1,.202,.12,.134]]),M_=wn([[0,.008,.012,.01,0],[.05,.034,.05,.034,0],[.17,.046,.1,.042,0],[.33,.049,.1,.04,0],[.48,.051,.066,.038,0],[.68,.057,.046,.035,-.004],[.86,.05,.03,.029,-.014],[.96,.03,.018,.018,-.022],[1,.005,.004,.004,-.024]]),S_=wn([[-1,.02,.1,0],[-.94,.062,.146,.02],[-.8,.098,.163,.06],[-.55,.133,.168,.11],[-.25,.156,.172,.165],[.1,.167,.178,.2],[.4,.165,.178,.206],[.68,.137,.148,.172],[.88,.085,.092,.108],[1,.001,.001,.001]]),b_=i=>i>0?i*.215:i*.225,of=(i,t,e,n=.16)=>s=>{let r=Math.abs(s-.5)<n?(s-.5+n)/(2*n):-1;if(r<0)return s<.5?_e(i,t,s*2):_e(t,e,s*2-1);let a=_e(i,t,1-2*n),o=_e(t,e,2*n);return _e(_e(a,t,r),_e(t,o,r),r)};function Zc(i,t,e=!1){let{mat:n}=i,s=nf[t.build]||nf[0],r=new Ee,a=[],o=M=>e?Math.max(5,Math.round(M*.5)):M,c=M=>LOOK[M][t[M]]||LOOK[M][0],l=c("skin"),h=c("hairc"),d=sf(c("top")[1]),u=sf(c("legs")[1]),f=c("shoes")[1],m=c("hat")[1]||"#ffffff",S=t.cut,p=t.fit,_=t.hair===6,T=M=>(a.push(M),M),k=(M,P)=>P?T(i.line(M,P)):i.line(M);function C(M,P,I,nt){if(e)return null;let st=document.createElement("canvas");st.width=M,st.height=P;let lt=st.getContext("2d");I&&(lt.fillStyle=I,lt.fillRect(0,0,M,P)),lt.lineCap=lt.lineJoin="round",nt(lt,M,P);let F=T(new Fi(st));return F.colorSpace=je,F.anisotropy=8,F}let N=(M,P,I,nt,st=1)=>{M.globalAlpha=st,M.strokeStyle=nt,M.lineWidth=I,M.beginPath(),M.moveTo(P[0],P[1]),P.length===4?M.lineTo(P[2],P[3]):M.quadraticCurveTo(P[2],P[3],P[4],P[5]),M.stroke(),M.globalAlpha=1},A=(M,P,I,nt,st,lt,F,Et,Dt,Xt=1)=>{M.globalAlpha=Xt,M.fillStyle=Dt,M.beginPath();let zt=12,se=[],ie=[];for(let Qt=0;Qt<=zt;Qt++){let $t=Qt/zt,x=(1-$t)**2*P+2*$t*(1-$t)*nt+$t*$t*lt,B=(1-$t)**2*I+2*$t*(1-$t)*st+$t*$t*F,j=2*(1-$t)*(nt-P)+2*$t*(lt-nt),q=2*(1-$t)*(st-I)+2*$t*(F-st),Q=Math.hypot(j,q)||1,At=Et*.5*Math.sin(Math.PI*($t*.86+.07));se.push([x-q/Q*At,B+j/Q*At]),ie.unshift([x+q/Q*At,B-j/Q*At])}[...se,...ie].forEach((Qt,$t)=>$t?M.lineTo(...Qt):M.moveTo(...Qt)),M.fill(),M.globalAlpha=1},g=(M,P,I,nt=.8)=>{M.setLineDash([7,6]),N(M,P,2.4,I,nt),M.setLineDash([])},R=(M,P,I,nt,st,lt)=>{M.globalAlpha=lt,M.strokeStyle=nt,M.lineWidth=1.6,M.beginPath();for(let F=-I;F<P;F+=st)M.moveTo(F,I),M.lineTo(F+I,0);M.stroke(),M.globalAlpha=1},X=(M,P,I,nt,st,lt,F=9,Et=.55)=>{M.globalAlpha=Et,M.strokeStyle=lt,M.lineWidth=2.4,M.beginPath();for(let Dt=P;Dt<P+nt;Dt+=F)M.moveTo(Dt,I),M.lineTo(Dt,I+st);M.stroke(),M.globalAlpha=1};function U(M,P,I,nt={}){M=nt.exact?M:o(M),P=nt.exact?P:o(P);let st=(M+1)*(P+1),lt=new Float32Array(st*3),F=new Float32Array(st*2),Et=[],Dt=T(new Je),[Xt,zt]=nt.arc||[0,__],se=[],ie=[],Qt=[],$t=nt.sq||1;for(let B=0;B<=P;B++){let j=Xt+(zt-Xt)*B/P,q=Math.cos(j),Q=Math.sin(j);Qt.push(j),se.push(Math.sign(q)*Math.abs(q)**$t),ie.push(Math.sign(Q)*Math.abs(Q)**$t)}for(let B=0;B<=M;B++)for(let j=0;j<=P;j++){let q=B*(P+1)+j,Q=q+P+1;F[q*2]=j/P,F[q*2+1]=B/M,B<M&&j<P&&Et.push(q,q+1,Q,Q,q+1,Q+1)}Dt.setAttribute("position",new en(lt,3)),Dt.setAttribute("uv",new en(F,2)),Dt.setIndex(Et);let x=new He(Dt,I);if(x.castShadow=nt.cast!==!1,x.receiveShadow=!0,x.frustumCulled=!1,(nt.par||r).add(x),nt.line!==0){let B=new He(Dt,k(nt.line||.014,nt.lmap));B.frustumCulled=!1,x.add(B)}return x.n=M,x.k=P,x.an=Qt,x.ring=(B,j,q,Q,At,Vt,Nt,v)=>{let b=B*(P+1)*3;for(let z=0;z<=P;z++){let G=v?1+v(B/M,Qt[z]):1,V=se[z]*At*G,et=ie[z]*(ie[z]>0?Vt:Nt)*G;lt[b++]=j[0]+q[0]*V+Q[0]*et,lt[b++]=j[1]+q[1]*V+Q[1]*et,lt[b++]=j[2]+q[2]*V+Q[2]*et}},x.all=B=>{for(let j=0;j<=M;j++)for(let q=0;q<=P;q++){let Q=B(j/M,Qt[q],q/P),At=(j*(P+1)+q)*3;lt[At]=Q[0],lt[At+1]=Q[1],lt[At+2]=Q[2]}return x.done()},x.done=()=>{if(Dt.attributes.position.needsUpdate=!0,Dt.computeVertexNormals(),zt-Xt>6.28){let B=Dt.attributes.normal;for(let j=0;j<=M;j++){let q=j*(P+1),Q=q+P,At=B.getX(q)+B.getX(Q),Vt=B.getY(q)+B.getY(Q),Nt=B.getZ(q)+B.getZ(Q),v=Math.hypot(At,Vt,Nt)||1;B.setXYZ(q,At/v,Vt/v,Nt/v),B.setXYZ(Q,At/v,Vt/v,Nt/v)}}return x},x}let E=(M,P,I,nt,st,lt,F)=>{let Et=ke(P(1),P(0)),Dt=me(cn(Et,I));for(let Xt=0;Xt<=M.n;Xt++){let zt=Ue(st,lt,Xt/M.n),se=me(ke(P(Math.min(1,zt+.02)),P(Math.max(0,zt-.02)))),ie=me(cn(Dt,se)),Qt=nt(zt,Xt/M.n);M.ring(Xt,P(zt),cn(ie,se),ie,Qt[0],Qt[1],Qt[2],F)}M.done()},w=(M,P,I={})=>{let nt=T(n(P?"#ffffff":M,{map:P,...I}));return nt.userData.base=M,nt},L=(M,P,I,nt,st=.01)=>{let lt=new He(T(M),P);return lt.position.set(...I),lt.castShadow=!0,lt.receiveShadow=!0,st&&lt.add(new He(M,k(st))),nt.add(lt),lt},O=Un(l,Xe,qs(l)<.3?.62:.7),K=C(256,512,l,(M,P,I)=>{let nt=P*.25;A(M,nt-26,I*.5,nt,I*.478,nt+26,I*.5,5,O),A(M,nt-16,I*.522,nt,I*.535,nt+18,I*.52,4,O),A(M,P*.75-34,I*.5,P*.75,I*.512,P*.75+34,I*.497,5,O),A(M,P*.75-20,I*.53,P*.75+4,I*.54,P*.75+26,I*.525,3,O),A(M,P*.5,I*.46,P*.44,I*.34,P*.52,I*.22,5,O,.9),A(M,P*.95,I*.47,P*1,I*.36,P*.94,I*.25,5,O,.9),A(M,P*.55,I*.82,P*.6,I*.66,P*.54,I*.56,5,O,.9),A(M,P*.1,I*.8,P*.04,I*.68,P*.08,I*.57,4,O,.8);for(let st=0;st<4;st++)N(M,[P*(.32+st*.035),I*(.62+st*.012),P*(.32+st*.035),I*(.655+st*.012)],2.4,O,.7)}),tt=C(256,512,l,(M,P,I)=>{let nt=P*.25;A(M,nt-34,I*.47,nt,I*.44,nt+34,I*.47,5,O),A(M,nt-28,I*.52,nt,I*.55,nt+28,I*.52,5,O),A(M,P*.75-30,I*.5,P*.75,I*.51,P*.75+30,I*.5,4,O),A(M,P*.75,I*.8,P*.7,I*.7,P*.74,I*.58,6,O),A(M,P*.55,I*.9,P*.5,I*.78,P*.53,I*.62,5,O,.9),A(M,P*.97,I*.9,P*1,I*.78,P*.96,I*.64,5,O,.9)}),J=w(l),rt=w(l,K),it=w(l,tt),at=Xs(d),_t=zr(d),yt=S===3,ct=S>=2,W=C(1024,1024,d,(M,P,I)=>{let nt=(lt,F)=>[lt*P,(1-F)*I];if(t.print===1){M.fillStyle=_t;for(let lt=0;lt<7;lt++)M.fillRect(0,I*(.24+lt*.105),P,I*.045)}if(t.print===2&&(M.fillStyle=_t,M.beginPath(),M.moveTo(0,0),M.lineTo(P,0),M.lineTo(P,I*.34),M.quadraticCurveTo(P*.75,I*.47,P*.5,I*.34),M.quadraticCurveTo(P*.25,I*.47,0,I*.34),M.fill(),N(M,[P*.5,I*.34,P*.75,I*.47,P,I*.34],5,at),N(M,[0,I*.34,P*.25,I*.47,P*.5,I*.34],5,at)),R(M,P,I,at,11,yt?.1:.055),t.print===3)for(let[lt,F,Et]of[[.75,1,[[-104,104,0],[-104,44,1],[-104,84,2]]],[.25,.62,[[-70,70,0]]]])Et.forEach(([Dt,Xt,zt],se)=>{let ie=I*.36+se*62*F,Qt=25*F,$t=[0,9,3,12,5,10,2];M.fillStyle=[_t,"#a9dcf0","#f58d6c"][zt],M.beginPath(),$t.forEach((x,B)=>M[B?"lineTo":"moveTo"](P*lt+Dt*F+x,ie-Qt+B*Qt/3)),$t.forEach((x,B)=>M.lineTo(P*lt+Xt*F-$t[(B*3+se)%7],ie+Qt-B*Qt/3)),M.closePath(),M.fill(),M.lineWidth=5,M.strokeStyle=at,M.stroke();for(let x=0;x<3+se%2;x++)N(M,[P*lt+(Dt+26+x*34)*F,ie+9*F,P*lt+(Dt+40+x*34)*F,ie-12*F],6*F,Xe)});for(let lt of[0,.5,1])N(M,[P*lt,I*.2,P*lt,I],5,at,.8);g(M,[0,I*.955,P,I*.955],at),g(M,[0,I*.968,P,I*.968],at,.5),X(M,0,I*.012,P,I*.03,at),N(M,[0,I*.046,P,I*.046],4,at);let st=(lt,F,Et,Dt,Xt,zt,se,ie)=>A(M,...nt(lt,F),...nt(Et,Dt),...nt(Xt,zt),se,at,ie);st(.655,.74,.672,.64,.7,.575,12),st(.845,.74,.828,.64,.8,.575,12),st(.75,.5,.746,.42,.752,.3,8,.9),st(.56,.73,.6,.69,.64,.705,10),st(.545,.67,.59,.62,.635,.63,9),st(.94,.73,.9,.69,.86,.705,10),st(.955,.67,.91,.62,.865,.63,9),st(.6,.33,.66,.28,.71,.3,11),st(.9,.35,.84,.295,.79,.31,11),st(.63,.25,.7,.205,.77,.23,10),st(.88,.245,.83,.2,.79,.2,9),st(.57,.22,.6,.17,.655,.165,9),st(.94,.2,.9,.14,.84,.14,9),st(.54,.44,.57,.39,.61,.4,8),st(.96,.46,.93,.4,.89,.41,8),st(.06,.72,.1,.67,.16,.69,10),st(.44,.72,.4,.67,.34,.69,10),st(.08,.34,.15,.28,.22,.3,11),st(.42,.36,.35,.29,.28,.3,11),st(.12,.22,.2,.17,.3,.2,10),st(.4,.22,.37,.17,.32,.15,9);for(let lt=0;lt<6;lt++)N(M,[...nt(.665+lt*.008,.55-lt*.012),...nt(.678+lt*.008,.5-lt*.012)],4,at,.75),N(M,[...nt(.835-lt*.008,.55-lt*.012),...nt(.822-lt*.008,.5-lt*.012)],4,at,.75);if(yt&&(X(M,0,I*.9,P,I*.1,at,12),N(M,[0,I*.9,P,I*.9],6,at),M.fillStyle=d,M.strokeStyle=at,M.lineWidth=6,M.beginPath(),M.moveTo(P*.12,I*.86),M.lineTo(P*.16,I*.66),M.lineTo(P*.34,I*.66),M.lineTo(P*.38,I*.86),M.closePath(),M.stroke(),g(M,[P*.135,I*.85,P*.172,I*.675],at),g(M,[P*.365,I*.85,P*.328,I*.675],at)),S===1){M.globalCompositeOperation="destination-out";let lt=(F,Et,Dt,Xt)=>{M.beginPath(),M.ellipse(P*F,I*Xt,P*Et,I*Dt,0,0,7),M.fill()};for(let F of[0,.5,1])lt(F,.105,.17,.17);lt(.25,.1,.1,0),lt(.75,.085,.06,0),M.globalCompositeOperation="source-atop",M.lineWidth=16,M.strokeStyle=at;for(let F of[0,.5,1])M.beginPath(),M.ellipse(P*F,I*.17,P*.105,I*.17,0,0,7),M.stroke();for(let[F,Et,Dt]of[[.25,.1,.1],[.75,.085,.06]])M.beginPath(),M.ellipse(P*F,0,P*Et,I*Dt,0,0,7),M.stroke()}}),$=C(256,512,t.print===2?_t:d,(M,P,I)=>{let nt=t.print===2?Xs(_t):at;if(t.print===1){M.fillStyle=_t;for(let st=0;st<7;st++)M.fillRect(0,I*(.06+st*.15),P,I*.06)}if(R(M,P,I,nt,9,yt?.12:.06),N(M,[P*.75,0,P*.75,I],4,nt,.7),ct){X(M,0,0,P,I*.07,nt),N(M,[0,I*.07,P,I*.07],5,nt);for(let[st,lt]of[[.75,.5],[.7,.44],[.8,.56],[.25,.47],[.3,.54],[.7,.16],[.3,.13],[.72,.8]])A(M,P*(st-.16),I*lt,P*st,I*(lt+.03),P*(st+.16),I*(lt-.01),8,nt)}else{g(M,[0,I*.1,P,I*.1],nt);for(let[st,lt]of[[.2,.55],[.7,.4],[.45,.7],[.85,.75]])A(M,P*(st-.13),I*(lt+.05),P*st,I*lt,P*(st+.13),I*(lt+.1),9,nt)}}),pt=w(d,W,S===1&&!e?{alphaTest:.5,side:xn}:{}),wt=w(d,$),ft=Xs(u),kt=p===0,de=C(512,256,u,(M,P,I)=>{if(R(M,P,I,ft,7,kt?.16:.07),N(M,[P*.75,I*.3,P*.75,I],4,ft),N(M,[0,I*.16,P,I*.16],4,ft),p===0||p===3)for(let nt of[.655,.845])M.lineWidth=4,M.strokeStyle=ft,M.beginPath(),M.moveTo(P*nt-27,I*.34),M.lineTo(P*nt+27,I*.34),M.lineTo(P*nt+25,I*.6),M.lineTo(P*nt,I*.68),M.lineTo(P*nt-25,I*.6),M.closePath(),M.stroke(),g(M,[P*nt-22,I*.4,P*nt+22,I*.4],ft);for(let nt of[.6,.9])A(M,P*nt-16,I*.86,P*nt,I*.78,P*nt+20,I*.82,7,ft)}),Gt=C(256,1024,u,(M,P,I)=>{let nt=P*.25,st=P*.75,lt=(F,Et,Dt,Xt,zt=9)=>A(M,F-Dt,I*Et+Xt,F,I*Et-Xt,F+Dt,I*Et+Xt*.4,zt,ft);R(M,P,I,ft,7,kt?.16:.07);for(let F of[0,.5,1])N(M,[P*F,0,P*F,I],4,ft,.8),kt&&F&&g(M,[P*F-7,0,P*F-7,I],ft,.7);if(p===1)g(M,[0,I*.95,P,I*.95],ft),lt(st,.5,40,10),lt(st-14,.3,34,12),lt(nt,.4,36,-12),lt(nt+10,.7,40,10),lt(st+16,.72,30,12);else if(p===2)lt(st,.5,30,5,6),lt(st,.53,24,-5,5),lt(nt,.47,26,7,5),M.fillStyle=zr(u),M.fillRect(P*.5-9,0,18,I),N(M,[P*.5-9,0,P*.5-9,I],3,ft),N(M,[P*.5+9,0,P*.5+9,I],3,ft);else{lt(st,.485,46,10,12),lt(st-8,.52,40,-10,11),lt(st+12,.455,34,10,9),lt(st,.56,34,12,8),lt(nt-20,.43,30,10),lt(nt+24,.54,30,-10),lt(st-10,.13,44,14,11),lt(st+14,.19,36,12,9),lt(nt,.1,40,14,10),lt(nt+14,.17,30,12,8);for(let[F,Et]of[[.25,.83],[.6,.86],[.85,.82],[.1,.9],[.45,.93],[.75,.92]])lt(P*F,Et,34,9,9);kt?(M.fillStyle=Un(u,"#ffffff",.22),M.strokeStyle=ft,M.lineWidth=4,M.beginPath(),M.moveTo(nt-38,I*.435),M.lineTo(nt+38,I*.43),M.lineTo(nt+40,I*.565),M.lineTo(nt-36,I*.57),M.closePath(),M.fill(),M.stroke(),R(M,1,1,ft,9,.1),M.setLineDash([7,6]),M.lineWidth=2.4,M.strokeRect(nt-30,I*.443,61,I*.114),M.setLineDash([])):(X(M,0,I*.94,P,I*.06,ft),N(M,[0,I*.94,P,I*.94],5,ft))}});Gt&&(Gt.flipY=!1),tt&&(tt.flipY=!1),K&&(K.flipY=!1);let te=w(u,de),ye=w(u,Gt),qt={shirt:U(22,32,pt,{sq:.9,lmap:S===1?W:null}),sleeve:S===1?null:[0,1].map(()=>U(ct?22:9,16,wt)),arm:[0,1].map(()=>U(24,16,rt,{line:.011})),leg:[0,1].map(()=>U(24,16,it,{line:.011})),fit:[0,1].map(()=>U(p===1?12:28,18,ye)),seat:U(9,28,te,{sq:.92}),neck:U(5,14,J,{line:.01}),body:S===1?U(16,26,J,{sq:.9,line:.01}):null};qt.arm.forEach(M=>{M.visible=!ct});let ee=new Ee;ee.scale.setScalar(1.1),r.add(ee);let be=(M,P,I=0,nt=I)=>{let[st,lt,F]=S_(M),Et=Math.sin(P);return[-Math.cos(P)*(st+I),b_(M)+Math.max(0,M)*nt,Et*((Et>0?lt:F)+I)]},qe=(M,P,I,nt,st,lt={})=>U(M,P,I,{par:ee,line:.012,...lt}).all((F,Et)=>{let Dt=Math.abs(Math.atan2(Math.cos(Et),Math.sin(Et))),Xt=nt(Dt,Et),zt=Xt+(1-Xt)*F**.8,se=F<1?st*Math.min(1,F*(lt.edge||7)):0;return be(zt,Et,se*(lt.f?lt.f(F,Et):1),lt.top??st)});U(26,30,J,{par:ee,line:.012}).all((M,P)=>be(M*2-1,P));let Ie=U(6,10,J,{par:ee,line:.008});{let M=wn([[0,.004,.004,0],[.16,.03,.03,.02],[.4,.027,.034,.016],[.75,.015,.02,.012],[1,.008,.004,.01]]);for(let P=0;P<=Ie.n;P++){let I=P/Ie.n,nt=M(I);Ie.ring(P,[0,-.078+I*.1,.172+(1-I)*.012],[-1,0,0],[0,0,1],...nt)}Ie.done()}if(!_)for(let M of[-1,1]){let P=L(new Gn(1,12,10),J,[M*.168,-.018,-.012],ee,0);P.scale.set(.018,.046,.03),P.rotation.y=M*.35;let I=new He(P.geometry,k(.3));P.add(I);let nt=L(new Vn(.014,.0035,5,10,4),w(O),[M*.186,-.014,-.008],ee,0);nt.rotation.y=M*1.7}let tn=(M,P)=>C(512,256,M,(I,nt,st)=>{let lt=qs(M)<.2?Un(M,"#8d83ff",.42):Un(M,Xe,.5);for(let F=0;F<46;F++){let Et=(F+.3*Math.sin(F*7))*nt/45;A(I,Et,st*(P?.02:.1+.1*Math.sin(F*3)),Et+9*Math.sin(F),st*.5,Et+14*Math.sin(F*1.7),st*(.98-.22*Math.abs(Math.sin(F*5))),3.4,lt,.85)}}),We=w(h,t.hair===5?C(512,256,Un(h,l,.3),(M,P,I)=>{M.fillStyle=h;for(let nt=0;nt<900;nt++)M.beginPath(),M.arc(nt*97.3%P,nt*53.7%I,2.3,0,7),M.fill()}):tn(h)),Be=t.hat&&t.hat!==5,nn=wn([[0,.56],[.55,.52],[.85,.34],[1.05,-.12],[1.25,-.16],[1.42,.2],[1.75,.18],[2.05,-.5],[2.5,-.66],[3.15,-.7]]),Ce=t.hair,Z=null,$e=null,Me=null;if(_){let M=w(h,C(512,256,h,(I,nt,st)=>{let lt=Xs(h);for(let[F,Et,Dt,Xt,zt,se]of[[.75,.1,.6,.4,.62,.9],[.8,.1,.9,.4,.93,.9],[.7,.2,.55,.5,.5,.8],[.84,.2,1,.5,1,.8],[.76,.4,.74,.6,.78,.95],[.1,.15,.02,.4,.03,.9],[.4,.15,.48,.4,.47,.9]])A(I,nt*F,st*Et,nt*Dt,st*Xt,nt*zt,st*se,8,lt)})),P=wn([[0,.5],[.45,.42],[.7,.05],[.84,-.6],[.95,-1],[3.2,-1]]);qe(18,40,M,I=>P(I)[0],.028,{edge:12}),qt.drape=U(9,28,M)}else{let M=Ce===0?(I,nt)=>nn(I)[0]-(I<1?.17+.07*Math.sin(nt*17):0)+.025*Math.sin(nt*23):I=>nn(I)[0],P=[.034,.02,.02,.024,.028,.007][Ce]*(Be?.5:1);if(qe(16,40,We,M,P,{top:Be?.012:[.05,.022,.022,.03,.032,.007][Ce],...Ce===0&&!Be&&{f:(I,nt)=>1+.5*Math.sin(nt*9+I*7)*Math.sin(I*3.1)}}),Ce===3){let I=[],nt=e?34:92;for(let st=0;st<nt;st++){let lt=st*2.39996,F=1-(st+.5)/nt*1.62,Et=Math.abs(Math.atan2(Math.cos(lt),Math.sin(lt)));if(F<nn(Et)[0]+.06||Be&&F>.12)continue;let Dt=be(F,lt,.03+.02*Math.sin(st*5),.04),Xt=new Gn(.046+.013*Math.sin(st*3),e?6:10,e?5:8);Xt.translate(...Dt),I.push(Xt)}L(ks(I),w(h),[0,0,0],ee,.011)}if(Ce===2){let I=U(9,16,w(h,tn(h,1)),{par:ee,line:.012});for(let nt=0;nt<=I.n;nt++){let st=nt/I.n,lt=(st-.5)*Math.PI,F=Math.cos(lt)*(Be?.085:.112)+.001,Et=Be?[0,.125+st*.06,-.2-st*.12]:[0,.235+st*.18,-.03-st*.03];I.ring(nt,Et,[1,0,0],me(cn(me(Be?[0,.06,-.12]:[0,.13,-.05]),[1,0,0])),F,F,F,(Dt,Xt)=>.07*Math.sin(Xt*3+Dt*9))}I.done()}(Ce===1||Ce===4)&&(Z=U(Ce===1?14:12,Ce===1?12:20,w(h,tn(h,1))),$e=Ce===1?L(new Vn(.034,.014,8,14),w("#f0438f"),[0,.088,-.222],ee,.008):null,$e&&($e.rotation.x=-.35),Ce===4&&(Me=[0,1].map(()=>U(10,12,w(h,tn(h,1))))))}if(t.face===2&&!_&&U(9,26,We,{par:ee,line:.01,arc:[Math.PI/2-1.62,Math.PI/2+1.62]}).all((M,P)=>{let I=Math.abs(P-Math.PI/2),nt=Ue(I<.34?-.76:-.62+(I-.34)*.42,0,0),st=Ue(-1,Math.min(-.02,nt),M);return be(st,P,.017*Math.min(1,(1-M)*6+.15),0).map((lt,F)=>F===1?lt-.012*(1-M):lt)}),t.face===3){let M=w(Xe);for(let I of[-1,1]){let nt=L(new Vn(.05,.0075,6,24),M,[I*.067,.002,.182],ee,0);nt.rotation.y=I*.32,nt.scale.y=.86,L(new dn(.005,.005,.17,5),M,[I*.15,.014,.085],ee,0).rotation.set(1.57,0,I*-.36)}let P=L(new dn(.006,.006,.04,5),M,[0,.012,.196],ee,0);P.rotation.z=1.57}let le=Xs(m),Rt=M=>w(m,C(512,256,m,M));if(t.hat===1&&qe(14,36,Rt((M,P,I)=>{X(M,0,0,P,I,le,13,.7),M.fillStyle=Un(m,Xe,.12),M.fillRect(0,I*.66,P,I*.34),X(M,0,I*.66,P,I*.34,le,13,.8),N(M,[0,I*.655,P,I*.655],7,le)}),M=>M<1?.3:.3-(M-1)*.2,.042,{top:.075,edge:30,f:M=>M<.32?1.25:1}),t.hat===2){qe(14,36,Rt((P,I,nt)=>{for(let st=0;st<6;st++)N(P,[I*st/6,0,I*st/6,nt],4,le,.8),g(P,[I*st/6+7,0,I*st/6+7,nt],le,.6)}),P=>P<.4?.42:.3-(P>1.2?.22:0),.034,{top:.04,edge:20});let M=U(6,14,w(Un(m,Xe,.1)),{par:ee,arc:[Math.PI*1.16,Math.PI*1.84]}).all((P,I)=>{let nt=be(.06,I,.03+P*.14),st=(P<.5,1);return[nt[0]*(1-P*.12),nt[1]-P*.05*st,nt[2]]});M.material.side=xn}if(t.hat===3){qe(12,36,Rt((M,P,I)=>{M.fillStyle=zr(m);for(let nt=0;nt<60;nt++)M.beginPath(),M.arc(nt%12*P/12+(nt/12|0)%2*20,I*(.12+(nt/12|0)*.19),7,0,7),M.fill();g(M,[0,I*.93,P,I*.93],le)}),M=>M<.8?.44:.44-(M-.8)*.24,.027,{top:.03,edge:20});for(let M of[-1,1]){let P=U(5,8,w(m),{par:ee,line:.01});for(let I=0;I<=P.n;I++){let nt=I/P.n,st=.012+.022*Math.sin(nt*2.6);P.ring(I,[M*nt*.07,-.03-nt*.13,-.232-nt*.02],[0,0,1],[1,0,0],st*.35,st,st)}P.done()}L(new Gn(.026,10,8),w(m),[0,-.02,-.232],ee,.009)}if(t.hat===4&&(qe(14,36,Rt((M,P,I)=>{M.fillStyle=Un(m,Xe,.82);for(let nt of[.14,.25,.36,.64,.75,.86])M.beginPath(),M.roundRect(P*nt-11,I*.26,22,I*.34,11),M.fill();M.fillStyle="#ff7a2f",M.fillRect(0,I*.86,P,I*.07),N(M,[0,I*.86,P,I*.86],4,le),N(M,[0,I*.93,P,I*.93],4,le)}),M=>M<1?.38:.38-(M-1)*.24,.06,{top:.07,edge:24,f:(M,P)=>1+.1*Math.cos(P*6)*Math.sin(M*3.1)}),!_))for(let M of[-1,1])L(new dn(.007,.007,.26,5),w(Xe),[M*.15,-.12,.045],ee,0).rotation.set(-.42,0,M*-.36);if(t.hat===5){let M=L(new bi(.095,.27,20,1),Rt((P,I,nt)=>{P.fillStyle="#f7c51e";for(let st=0;st<26;st++)P.beginPath(),P.arc(st*83%I,nt*(.2+st*37%100/130),11,0,7),P.fill()}),[.03,.325,-.01],ee,.012);M.rotation.z=-.14,L(new Gn(.03,10,8),w("#f7c51e"),[.05,.46,-.01],ee,.01)}let Le=document.createElement("canvas");Le.width=Le.height=e?128:384;let ae=Le.getContext("2d"),ce=T(new Fi(Le));ce.colorSpace=je,ce.anisotropy=4;let D=w("#ffffff",ce,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),y=1.32,ot=U(14,18,D,{par:ee,line:0,cast:!1,exact:!0,arc:[Math.PI/2-y,Math.PI/2+y]}).all((M,P)=>be(-.96+M*1.46,P,.003));ot.renderOrder=2;let bt="",gt=qs(h)>.7||_?Un(_?"#3a241c":h,Xe,.45):h;function Ft({blink:M=0,mouth:P="calm",brow:I=0,gx:nt=0,gy:st=0}){let lt=[M>.5,P,I.toFixed(1),nt.toFixed(1),st.toFixed(1)].join();if(lt===bt)return;bt=lt;let F=ae,Et=Le.width/300;F.setTransform(Et,0,0,Et,0,0),F.clearRect(0,0,300,300),F.lineCap=F.lineJoin="round";let Dt=P==="oh",Xt=P==="grin";F.fillStyle="rgba(224,62,58,.3)";for(let ie of[-1,1])F.beginPath(),F.ellipse(150+ie*74,152,21,14,0,0,7),F.fill();if(t.face===1){F.fillStyle=O;for(let ie of[-1,1])for(let[Qt,$t]of[[44,138],[58,146],[72,139],[50,156],[66,158],[82,150]])F.beginPath(),F.arc(150+ie*Qt,$t,2.7,0,7),F.fill()}for(let ie of[-1,1]){let Qt=150+ie*49,$t=104,x=M>.5?0:Dt?27:Xt?19:22,B=28;if(!x)F.strokeStyle=Xe,F.lineWidth=7,F.beginPath(),F.moveTo(Qt-B,$t+2),F.quadraticCurveTo(Qt,$t+13,Qt+B,$t+2),F.stroke();else{let Q=()=>{F.beginPath(),F.moveTo(Qt-B,$t+(ie<0?-1:3)),F.quadraticCurveTo(Qt-4,$t-x*1.35,Qt+B,$t+(ie<0?3:-1)),F.quadraticCurveTo(Qt,$t+x*1.15,Qt-B,$t+(ie<0?-1:3))};F.fillStyle="#fff",Q(),F.fill(),F.save(),Q(),F.clip();let At=Qt+nt*10,Vt=$t-1-st*7;F.fillStyle="#5a3420",F.beginPath(),F.arc(At,Vt,16,0,7),F.fill(),F.fillStyle=Xe,F.beginPath(),F.arc(At,Vt,9.5,0,7),F.fill(),F.fillStyle="#fff",F.beginPath(),F.arc(At-5,Vt-6,4,0,7),F.fill(),F.restore(),F.strokeStyle=Xe,F.lineWidth=3,Q(),F.stroke(),F.lineWidth=7.5,F.beginPath(),F.moveTo(Qt-B,$t+(ie<0?-1:3)),F.quadraticCurveTo(Qt-4,$t-x*1.35,Qt+B,$t+(ie<0?3:-1)),F.stroke(),Ce!==0&&Ce!==5&&t.face!==2&&(F.lineWidth=5,F.beginPath(),F.moveTo(Qt+ie*B,$t),F.lineTo(Qt+ie*(B+9),$t-9),F.moveTo(Qt+ie*(B-7),$t-6),F.lineTo(Qt+ie*(B+1),$t-16),F.stroke())}let j=62-I*10-(Dt?8:0),q=P==="grit"?9:Dt?-7:0;F.fillStyle=gt,F.beginPath(),F.moveTo(Qt-ie*27,j+4+q),F.quadraticCurveTo(Qt,j-13,Qt+ie*30,j+5-q*.4),F.quadraticCurveTo(Qt,j-1,Qt-ie*26,j+14+q),F.closePath(),F.fill()}F.strokeStyle=O,F.lineWidth=4;for(let ie of[-1,1])F.beginPath(),F.arc(150+ie*20,170,7,ie<0?1.2:-.4,ie<0?3.6:2),F.stroke();let zt=222,se=Un(l,"#a3203a",.5);if(F.strokeStyle=Xe,F.lineWidth=6.5,P==="grin")F.fillStyle="#7a1230",F.beginPath(),F.moveTo(106,zt-13),F.quadraticCurveTo(150,zt+2,194,zt-13),F.quadraticCurveTo(182,zt+34,150,zt+34),F.quadraticCurveTo(118,zt+34,106,zt-13),F.fill(),F.save(),F.clip(),F.fillStyle="#fff",F.fillRect(100,zt-16,100,21),F.fillStyle="#ff6f7d",F.beginPath(),F.ellipse(150,zt+33,24,13,0,0,7),F.fill(),F.restore(),F.stroke();else if(P==="grit"){F.fillStyle="#fff",F.beginPath(),F.roundRect(114,zt-14,72,25,10),F.fill(),F.stroke(),F.lineWidth=3,F.beginPath(),F.moveTo(114,zt-1),F.lineTo(186,zt-1);for(let ie=128;ie<180;ie+=14)F.moveTo(ie,zt-13),F.lineTo(ie,zt+10);F.stroke()}else P==="oh"?(F.fillStyle="#7a1230",F.beginPath(),F.ellipse(150,zt+2,17,22,0,0,7),F.fill(),F.stroke()):(F.fillStyle=se,F.beginPath(),F.moveTo(122,zt-2),F.quadraticCurveTo(150,zt+24,178,zt-2),F.fill(),F.beginPath(),F.moveTo(114,zt-7),F.quadraticCurveTo(150,zt+13,186,zt-8),F.stroke());ce.needsUpdate=!0}let Pt=e?0:.8,ut=nl(Wn.relax),dt=T(n("#ffffff",{vertexColors:!0})),Ot=()=>{let M=new pe(l),P=new pe("#ffffff"),I=(F,Et)=>new Mi(F,Et,3,e?6:9).translate(0,Et/2,0),nt=[new Gn(1,14,10).scale(.058,.075,.027).translate(0,.058,0),new Mi(.034,.05,3,10).scale(1.12,1,.86).translate(0,-.015,0),...ut.map(F=>I(F.r,F.l))];nt.forEach((F,Et)=>{let Dt=F.attributes.position.count,Xt=new Float32Array(Dt*3),zt=M.clone().lerp(P,Et<2?0:Pt*[0,.4,1][ut[Et-2].n]);for(let se=0;se<Dt;se++)Xt.set([zt.r,zt.g,zt.b],se*3);F.setAttribute("color",new en(Xt,3))});let st=T(ks(nt)),lt=[];return nt.forEach(F=>lt.push((lt.at(-1)||0)+F.attributes.position.count)),{g:st,ends:lt,p:st.attributes.position.array.slice(),n:st.attributes.normal.array.slice()}},Kt=[0,1].map(M=>{let P=new Ee,I=Ot(),nt=new He(I.g,dt);P.scale.set(M?1.16:-1.16,1.16,1.16),nt.castShadow=nt.receiveShadow=!0,nt.frustumCulled=!1,nt.add(new He(I.g,k(.0085))),nt.children[0].frustumCulled=!1,P.add(nt),r.add(P);let st=null;return{g:P,pose(lt){if(st&&lt.every((zt,se)=>Math.abs(zt-st[se])<.002))return;st=lt;let F=I.g.attributes.position,Et=I.g.attributes.normal,Dt=F.array,Xt=Et.array;nl(lt).forEach((zt,se)=>{let ie=cn(zt.x,zt.t);for(let Qt=I.ends[se+1]*3;Qt<I.ends[se+2]*3;Qt+=3)for(let $t=0;$t<3;$t++)Dt[Qt+$t]=zt.a[$t]+zt.x[$t]*I.p[Qt]+zt.t[$t]*I.p[Qt+1]+ie[$t]*I.p[Qt+2],Xt[Qt+$t]=zt.x[$t]*I.n[Qt]+zt.t[$t]*I.n[Qt+1]+ie[$t]*I.n[Qt+2]}),F.needsUpdate=Et.needsUpdate=!0}}}),H="#2b2352",ht=Xs(f),Mt=C(256,512,f,(M,P,I)=>{M.fillStyle=Un(f,Xe,.8),M.beginPath(),M.ellipse(P*.25,I*.265,P*.15,I*.075,0,0,7),M.fill();for(let[nt,st]of[[.43,zr(f)],[.555,zr(f)]])M.fillStyle=st,M.strokeStyle=ht,M.lineWidth=5,M.beginPath(),M.roundRect(P*.02,I*nt,P*.46,I*.075,6),M.fill(),M.stroke(),g(M,[P*.07,I*(nt+.037),P*.43,I*(nt+.037)],st==="#fff3d6"?Xe:"#fff");M.fillStyle=H,M.beginPath(),M.moveTo(P*.53,0),M.lineTo(P*.55,I*.7),M.quadraticCurveTo(P*.46,I*.82,P*.25,I*.79),M.quadraticCurveTo(P*.04,I*.82,0,I*.7),M.lineTo(0,I),M.lineTo(P,I),M.lineTo(P,0),M.fill(),M.fillRect(0,0,P,I*.11),M.strokeStyle="#7a6fd0",M.lineWidth=4,M.beginPath(),M.moveTo(P*.08,I*.85),M.lineTo(P*.42,I*.85),M.moveTo(P*.12,I*.89),M.lineTo(P*.38,I*.89),M.stroke()});Mt&&(Mt.flipY=!1);let Ct=w(f,Mt),Bt=[0,1].map(M=>{let P=new Ee;r.add(P);let I=U(18,18,Ct,{par:P,line:.012,sq:.9}),nt=-9;return{g:P,bend(st){if(!(Math.abs(st-nt)<.004)){nt=st;for(let lt=0;lt<=I.n;lt++){let F=lt/I.n,Et=M_(F),Dt=-.19+F*.33,Xt=st*Nn((Dt+.06)/.1),zt=Math.cos(Xt),se=Math.sin(Xt),ie=.041+Et[3];I.ring(lt,[(M?-1:1)*.012*F*F,-.093+Dt*se+ie*zt,.09+Dt*zt-ie*se],[1,0,0],[0,zt,-se],Et[0],Et[1],Et[2])}I.done()}}}}),Ut=new Ee;r.add(Ut);{let M="#f58d6c",P=w(M,C(256,128,M,(F,Et,Dt)=>{R(F,Et,Dt,Xe,9,.14),F.fillStyle=Xe,F.fillRect(0,Dt*.3,Et,Dt*.07),g(F,[0,Dt*.1,Et,Dt*.1],Xe),N(F,[Et*.5,0,Et*.5,Dt],4,Xe)})),I=U(9,20,P,{par:Ut,line:.012}),nt=wn([[0,.02],[.03,.082],[.08,.092],[.5,.094],[1,.1]]);for(let F=0;F<=I.n;F++){let Et=F/I.n,Dt=nt(Et)[0];I.ring(F,[0,-.27+Et*.235,0],[1,0,0],[0,0,-1],Dt,Dt*.82,Dt*.92,(Xt,zt)=>.018*Math.sin(zt*4+Xt*3)*Xt)}I.done();let st=U(4,24,w("#ffe9c9",C(256,64,"#ffe9c9",(F,Et,Dt)=>{for(let Xt=0;Xt<150;Xt++)F.strokeStyle=Xe,F.globalAlpha=.4,F.lineWidth=2,F.beginPath(),F.arc(Xt*61.7%Et,Xt*23.3%Dt,4,Xt,Xt+2.6),F.stroke();F.globalAlpha=1})),{par:Ut,line:.01});for(let F=0;F<=st.n;F++){let Et=F/st.n,Dt=[.103,.113,.115,.111,.088][Math.round(Et*4)];st.ring(F,[0,-.075+Et*.052,0],[1,0,0],[0,0,-1],Dt,Dt*.84,Dt*.94)}st.done(),L(new Si(.09,18),w(Xe),[0,-.026,0],Ut,0).rotation.x=-1.57;for(let[F,Et]of[[-.014,.1],[.016,.075]]){let Dt=L(new Mi(.006,Et,3,6),w(Xe),[F,-.1-Et/2,.112],Ut,0);Dt.rotation.z=F*6}L(new Ln(.036,.03,.026),w("#ffffff"),[0,-.105,.113],Ut,.007);let lt=new Ee;lt.position.set(.112,-.16,.01),lt.rotation.z=-.05,Ut.add(lt),L(new Ln(.02,.17,.032),w("#e0a45c"),[0,0,0],lt,.007),L(new Ln(.03,.06,.03),w(Xe),[.02,-.05,0],lt,.006),L(new Ln(.042,.024,.046),w("#2c4a7c"),[-.006,.035,0],lt,.006)}let jt=U(2,28,w("#2c4a7c"),{sq:.92,exact:!e,line:.008}),vt=yt&&U(10,20,wt,{}),Zt=yt&&[0,1].map(()=>U(5,6,w("#ffffff"),{line:.006})),Jt=new fn,It=new Fe,Wt=(M,P)=>M.set(P[0],P[1],P[2]),Ae=new Y,hn=new Y,Ye=new Y,qi=!0;function Ys(M,P=1){let{H:I,C:nt}=M,st=me(ke(nt,I)),lt=St(nt,st,.3),F=M.arch??.03,Et=St(I,st,-.1),Dt=St(lt,Et,-1),Xt=b=>{let z=St(Et,Dt,b),G=Math.sin(Math.PI*Re(b));return[z[0],z[1],z[2]-F*G]},zt=b=>pn(_e(M.hs,M.ss,b),st),se=b=>cn(st,b),ie=(b,z)=>(1-b)*.035*Math.sin(z*5+b*8)+.012*Math.sin(z*3-b*21)*Math.sin(b*3.14),Qt=b=>(b>.6?Ue(s.c,s.s,Nn((b-.6)/.2)):Ue(s.h*.4+s.w*.6,s.c,Nn((b-.15)/.4)))*(yt?1.07:1),$t=b=>Ue(s.w*.7+.3,Ue(1,s.c,.6),Nn(b*2))*(yt?1.09:1),x=M.lift||0,B=p===2&&S===1;for(let b=0;b<=qt.shirt.n;b++){let z=b/qt.shirt.n,G=z*(1-x*.05)+x*.05,V=zt(G),et=qc(G),mt=G>.92?Ue(Qt(G),1,(G-.92)/.08):Qt(G),Lt=G>.92?1:$t(G);qt.shirt.ring(b,Xt(G),V,se(V),et[0]*mt,et[1]*Lt,et[2]*Lt,ie)}if(qt.shirt.done(),qt.body){for(let b=0;b<=qt.body.n;b++){let z=b/qt.body.n,G=Ue(.3,1,z),V=zt(G),et=v_(Ue(.2,1,z)),mt=Ue(Qt(G),1,Nn((G-.88)/.12));qt.body.ring(b,Xt(G),V,se(V),et[0]*mt,et[1]*$t(G),et[2]*$t(G))}qt.body.done()}let j=zt(0),q=se(j);for(let b=0;b<=qt.seat.n;b++){let z=b/qt.seat.n,G=y_(z),V=z>.5?Ue(s.h,s.w,(z-.5)*2):s.h;qt.seat.ring(b,St(I,st,-.22+z*.32),j,q,G[0]*V,G[1]*V,G[2]*V)}qt.seat.done();for(let b=0;b<=jt.n;b++){let z=qc(.1),G=Qt(.1),V=$t(.1);jt.ring(b,St(Xt(.12),st,(b/jt.n-.5)*.036),j,q,z[0]*G+.012,z[1]*V+.012,z[2]*V+.012)}jt.done();{let b=St(Xt(.12),q,-(qc(.1)[2]*$t(.1)+.085));Wt(Ut.position,St(b,st,.02)),It.makeBasis(Wt(Ae,j),Wt(hn,st),Wt(Ye,q.map(z=>-z))),Ut.quaternion.setFromRotationMatrix(It),Ut.rotateZ((M.bag||0)*1.4),Ut.rotateX(.1)}let Q=St(St(lt,st,.17),[M.look[0]*.02,.07,-.035+M.look[2]*.015]);Wt(ee.position,Q),Wt(Jt.position,Q),Jt.up.set(st[0]*.5,1,0),Jt.lookAt(...St(Q,M.look)),qi?ee.quaternion.copy(Jt.quaternion):ee.quaternion.slerp(Jt.quaternion,P),ee.updateMatrix();let At=Wt(Ae,[0,-.13,-.045]).applyMatrix4(ee.matrix).toArray(),Vt=zt(1),Nt=se(Vt);for(let b=0;b<=qt.neck.n;b++){let z=b/qt.neck.n,G=Ue(.074,.062,z)*Ue(1,s.l,.5);qt.neck.ring(b,_e(St(lt,st,-.07),At,z),Vt,Nt,G,G*.95,G)}if(qt.neck.done(),Ft(M.face||{}),ui.hairRoot=Wt(Ae,Ce===4?[0,.03,-.19]:[0,.088,-.215]).applyMatrix4(ee.matrix).toArray(),Z){let b=Ce===4,z=ui.hairRoot,G=Wt(Ae,[0,.25,-1]).applyQuaternion(ee.quaternion).toArray(),V=M.hair&&.2*Math.min(1,.08/(Ri(z,M.hair[0])||1)),et=M.hair?M.hair.map((Tt,Ht)=>St(Tt,ke(z,M.hair[0]),1-Ht*V)):b?[0,1,2,3,4].map(Tt=>St(z,[0,-Tt*.115,.02+(Tt?.05:0)])):[[0,0,0],[.13,-.02,.02],[.225,-.17,-.12],[.235,-.36,-.3],[.21,-.55,-.45],[.2,-.68,-.52]].map(Tt=>St(z,Tt));if(M.hair&&!b){let Tt=se(zt(.8)).map(Ht=>-Ht);et=et.map((Ht,xt)=>{if(!xt)return Ht;if(xt===1)return St(z,me(St(ke(Ht,z),G,.16)),.12);let re=Hi(ke(Ht,nt),Tt);return re<.26?St(Ht,Tt,.26-re):Ht})}let mt=Tt=>{let Ht=Tt*(et.length-1),xt=Math.min(et.length-2,Math.floor(Ht));return _e(et[xt],et[xt+1],Ht-xt)},Lt=wn(b?[[0,.15],[.2,.215],[.7,.19],[.92,.12],[1,.02]]:[[0,.026],[.14,.05],[.4,.066],[.75,.05],[1,.008]]);for(let Tt=0;Tt<=Z.n;Tt++){let Ht=Tt/Z.n,xt=me(ke(mt(Math.min(1,Ht+.06)),mt(Math.max(0,Ht-.06)))),re=pn(M.ss,xt),oe=Lt(Ht)[0];Z.ring(Tt,St(mt(Ht),[0,0,b?.02:0]),cn(cn(xt,re),xt),cn(xt,re),oe,oe*(b?.36:.9),oe*(b?.36:.9),(Ke,we)=>.06*Math.sin(we*4+Ke*5))}Z.done()}if(Me){let b=zt(1),z=se(b);Me.forEach((G,V)=>{let et=V?1:-1,mt=(re,oe,Ke)=>Wt(Ae,[re,oe,Ke]).applyMatrix4(ee.matrix).toArray(),Lt=Hi(ke(mt(1,0,0),mt(0,0,0)),b)>0?et:-et,Tt=(re,oe,Ke)=>St(St(St(lt,b,re),st,oe),z,Ke),Ht=[mt(Lt*.165,.06,0),mt(Lt*.195,-.12,.02),Tt(et*.185,.05,.1),Tt(et*.165,-.16,.175),Tt(et*.15,-.36,.19)],xt=wn([[0,.03],[.25,.055],[.6,.066],[.88,.045],[1,.006]]);for(let re=0;re<=G.n;re++){let oe=re/G.n*4,Ke=Math.min(3,Math.floor(oe)),we=Ge=>{let rn=Re(Ge)*4,Pe=Math.min(3,Math.floor(rn));return _e(Ht[Pe],Ht[Pe+1],rn-Pe)},mn=re/G.n,ze=me(ke(we(mn+.08),we(mn-.08))),En=pn(b,ze),ge=xt(mn)[0];G.ring(re,_e(Ht[Ke],Ht[Ke+1],oe-Ke),cn(cn(ze,En),ze),cn(ze,En),ge,ge*.6,ge*.6,(Ge,rn)=>.07*Math.sin(rn*4+Ge*5))}G.done()})}if(qt.drape){for(let b=0;b<=qt.drape.n;b++){let z=1-b/qt.drape.n,G=Ue(.115,.235,Nn(z*1.1)),V=zt(1);qt.drape.ring(b,St(_e(St(At,st,.06),St(lt,st,-.13),z),[0,0,0]),V,se(V),G*Ue(1,1.12,z),G*Ue(1.05,.82,z),G*Ue(1.1,.86,z),(et,mt)=>.05*z*Math.sin(mt*7)+.02*Math.sin(mt*3+et*9))}qt.drape.done()}if(vt){for(let b=0;b<=vt.n;b++){let z=b/vt.n,G=Math.PI*(z*1.5-.25),V=zt(1),et=se(V),mt=St(St(St(lt,V,Math.cos(G)*.135),et,-Math.sin(G)*.13+.02),st,.02+Math.max(0,Math.sin(G))*-.015),Lt=me(St(V.map(xt=>-xt*Math.sin(G)),et,-Math.cos(G))),Tt=.03+.05*Math.max(0,Math.sin(G)),Ht=me(cn(st,Lt));vt.ring(b,mt,Ht,cn(Lt,Ht),Tt,Tt*1.05,Tt*1.15)}vt.done(),Zt.forEach((b,z)=>{let G=zt(.9),V=se(G);for(let et=0;et<=b.n;et++){let mt=et/b.n;b.ring(et,St(St(St(lt,st,-.03-mt*.2),G,(z?1:-1)*.05),V,.115+mt*.05),G,cn(st.map(Lt=>-Lt),G),.008,.008,.008)}b.done()})}let v=zt(.8);[-1,1].forEach((b,z)=>{let G=M.hands[z],V=s.l,et=G.w||St(G.p,G.dir,-.15),mt=al(nt,st,v,b,et,s.s),Lt=me(ke(et,mt)),Tt=Re(Hi(Lt,st)),Ht=G.pole||St(St(v.map(De=>De*b*.85),st,-.8),se(v),-.5),xt=Or(mt,et,...Fr,Ht),re=of(mt,xt.mid,xt.end),oe=St(mt,v,-b*.045),Ke=De=>De<.12?_e(oe,re(.12),De/.12):re(De),we=De=>Math.sqrt(Re(De/.11+.02));ct||E(qt.arm[z],qt.sleeve?re:Ke,Ht,De=>{let un=qt.sleeve?1:we(De);return rf(De).map(Yi=>Yi*V*un)},qt.sleeve?.2:0,1),qt.sleeve&&E(qt.sleeve[z],Ke,Ht,(De,un)=>{let Yi=rf(De),dl=ct?(yt?.024:.013)+(un>.93?-.006:.008*Math.sin(De*30)):.014+.024*un,pl=we(De);return un>.985?Yi.map(Zi=>Zi*V*.8):Yi.map(Zi=>(Zi*V+dl)*pl)},0,ct?.97:.33+.02*(1-Tt),(De,un)=>(yt?.05:.03)*Math.sin(un*3+De*(ct?34:9)));let mn=Kt[z];mn.pose(G.g||Wn[G.grip||"relax"]);let ze=G.y||me(_e(me(ke(xt.end,xt.mid)),G.dir,.5)),En=pn(G.z||G.back,ze);It.makeBasis(Wt(Ae,cn(ze,En)),Wt(hn,ze),Wt(Ye,En)),mn.g.quaternion.setFromRotationMatrix(It),Wt(mn.g.position,xt.end);let ge=M.feet[z],[Ge,rn,Pe]=Vs(ge),Qe=Ws(I,st,j,b,s.h),bn=ge.pole||St(St(j.map(De=>De*b*1.05),st,.3),q,.8),ls=Or(Qe,Pe,...Hs,bn),Qc=of(Qe,ls.mid,ls.end);E(qt.leg[z],Qc,bn,De=>af(De).map(un=>un*V),p===1?.2:.75,1);let ul=[.02,.03,.006,.03][p],jc=[.95,.4,.97,.93][p];E(qt.fit[z],Qc,bn,(De,un)=>{let Yi=af(De),dl=p===1?.012+.03*un:p===3?un>.94?.012:ul+.012*Math.sin(De*40):p===0?ul+(De>.75?.012:0)+.005*Math.sin(De*44):ul,pl=Ue(.8,1,Nn(un*9));return un>.985?Yi.map(Zi=>Zi*V*.85):Yi.map(Zi=>(Zi*V+dl)*pl)},0,jc,p===2?null:(De,un)=>.032*Math.sin(un*3+De*27)*Math.exp(-(((De*jc-.5)/.16)**2))+.035*Math.sin(un*2-De*38)*Re(De*4-3));let fl=Bt[z];fl.bend(ge.flex),It.makeBasis(Wt(Ae,cn(rn,Ge)),Wt(hn,rn),Wt(Ye,Ge)),fl.g.quaternion.setFromRotationMatrix(It),Wt(fl.g.position,ls.end)}),qi=!1}function hi(){r.updateMatrixWorld(!0);let M=r.matrixWorld.clone().invert(),P=[];r.traverse(lt=>{if(!lt.isMesh||lt===ot||lt.material.side===an)return;for(let Et=lt;Et;Et=Et.parent)if(!Et.visible)return;let F=lt.geometry.index?lt.geometry.toNonIndexed():lt.geometry.clone();if(F.applyMatrix4(M.clone().multiply(lt.matrixWorld)),lt.matrixWorld.determinant()<0)for(let Et of["position","normal","color"]){let Dt=F.attributes[Et];if(Dt)for(let Xt=0;Xt<Dt.count;Xt+=3){let zt=[Dt.getX(Xt),Dt.getY(Xt),Dt.getZ(Xt)];Dt.setXYZ(Xt,Dt.getX(Xt+1),Dt.getY(Xt+1),Dt.getZ(Xt+1)),Dt.setXYZ(Xt+1,...zt)}}if(F.deleteAttribute("uv"),!F.attributes.color){let Et=new pe(lt.material.userData.base),Dt=F.attributes.position.count,Xt=new Float32Array(Dt*3);for(let zt=0;zt<Dt;zt++)Xt.set([Et.r,Et.g,Et.b],zt*3);F.setAttribute("color",new en(Xt,3))}P.push(F)});let I=ks(P),nt=new He(I,i.vc||(i.vc=n("#ffffff",{vertexColors:!0}))),st=ot.clone();return st.geometry=ot.geometry.clone().applyMatrix4(ee.matrix),nt.add(new He(I,k(.02)),st),nt.castShadow=!0,nt.receiveShadow=!0,nt}let ui={root:r,head:ee,tail:Z,bunch:$e,update:Ys,bake:hi,hairRoot:[0,2.5,0],look:t,dispose(){r.removeFromParent(),a.forEach(M=>{M.dispose(),M.isTexture&&(M.image.width=M.image.height=0)})}};return ui}function os(i="down",t=0,e={}){let n=Math.sin(t*.9)*.025,s=Math.sin(t*2.1)*.006,r=[n+.02,1.425,0],a=[n*.4,2.165+s,.01],o=e.a||0,c=(l,h)=>({down:{p:[l*.47,1.22,-.06],dir:[l*.05,-1,-.18],back:[l,0,.2]},hip:h?{p:[.36,1.5,-.1],dir:[-.75,-.35,-.35],back:[.1,.3,-1],pole:[1,-.1,.5],grip:"relax"}:{p:[-.46,1.2,-.08],dir:[-.05,-1,-.18],back:[-1,0,.2]},clap:{p:[l*(o>0?.05:.3),2.2,-.5],dir:[-l*.25,.8,-.5],back:[l,0,.1],pole:[l*.8,-1,0],grip:"flat"},point:h?{p:[.62,2.62+o*.08,-.72],dir:[.45,.45,-.75],back:[.2,1,0],pole:[.6,-.8,0],grip:"mono"}:{p:[-.36,1.5,-.1],dir:[.75,-.35,-.35],back:[-.1,.3,-1],pole:[-1,-.1,.5]},shout:{p:[l*.2,2.72+o*.02,-.27],dir:[-l*.15,1,-.25],back:[l,0,0],pole:[l,-.7,-.1],grip:"open"},fist:h?{p:[.44,o>0?3.1:2.6,-.2],dir:[.05,1,-.1],back:[.3,0,1],pole:[1,-.3,0],grip:"fist"}:{p:[-.47,1.22,-.06],dir:[-.05,-1,-.18],back:[-1,0,.2]},head:{p:[l*.13,3.02,.04+o*.03],dir:[-l*.8,.5,.1],back:[0,.8,.4],pole:[l,.25,.1],grip:"flat"},up:{p:[l*.44,3.1+o*.07*l,-.1],dir:[l*.1,1,-.05],back:[0,0,1],pole:[l,-.2,.1],grip:h?"fist":"sloper"},rail:{p:[l*.32,1.5,-.5],dir:[-l*.2,-.1,-1],back:[0,1,0],grip:"jug"},belay:{p:[l*.1+.05,h?1.75:1.35,-.45],dir:[-l*.3,.5,-1],back:[l*.8,.5,.3],grip:"fist"}})[i];return{H:r,C:a,hs:[1,.03,0],ss:[1,-.03,0],arch:-.02,hands:[-1,1].map(c),feet:[-1,1].map(l=>({...rl(l*.19,-.13,l),pole:[l*.2,0,-1]})),look:me(e.look||[0,0,-1]),face:{mouth:e.mouth||"calm",blink:e.blink||0,brow:e.brow||0},lift:/up|head/.test(i)?1:0}}var Jc=[0,16171548,16742955,2078872,15745679,6040543],Xi=1839936,hl=1.32,T_="#a9dcf0",kr=16771529,$c=16092524,A_=2902652,cf=[.5,.55,.65,.75,.95,1.4],Ci=(i,t)=>{let e=t-3.3;return e<-.4?0:e>.4?e*.17:.17*(e+.4)*(e+.4)/1.6},Kc=7,hf=()=>(Kc=Kc*16807%2147483647)/2147483647,Fn=(i,t)=>i+hf()*(t-i),Gr=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Fi(n);return s.wrapS=s.wrapT=Ts,s.anisotropy=4,s},w_=15.5,E_=10;function R_(i,t,e={}){Kc=7;let n=new Qo({canvas:i,antialias:!0}),r=Math.min(devicePixelRatio||1,2);n.setPixelRatio(r),n.shadowMap.enabled=!0,n.shadowMap.type=es;let a=new ar,o=new yn(33,1,.5,60);a.background=new pe(kr);let c={value:4.6*r};function l(v,b={}){let{map:z,...G}=b,V=new _r({color:v,...z&&{map:z},...G});return V.onBeforeCompile=et=>{et.uniforms.uDot=c,et.fragmentShader=`uniform float uDot;
`+et.fragmentShader.replace("#include <opaque_fragment>",`
        float lum = dot(outgoingLight, vec3(.333)) / max(.02, dot(diffuseColor.rgb, vec3(.333)));
        vec2 g = mat2(.7071, -.7071, .7071, .7071) * gl_FragCoord.xy / uDot; float d = length(fract(g) - .5);
        float ink = clamp((.86 - lum) * 1.25, 0., .74); float k = smoothstep(ink + .07, ink - .07, d);
        vec3 sh = diffuseColor.rgb * vec3(.42, .36, .62); outgoingLight = mix(diffuseColor.rgb, sh, k) + totalEmissiveRadiance;
        #include <opaque_fragment>`)},V}let h={};function d(v,b,z=0){if(!b&&h[v+z])return h[v+z];let G=new Pn({color:b?16777215:Xi,side:an,...b&&{map:b,alphaTest:.5}});return G.onBeforeCompile=V=>{V.uniforms.uW={value:v},V.uniforms.uL={value:z},V.vertexShader=V.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mvPosition.xyz *= 1. - uL / length(mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;`).replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * uW;").replace("void main",`uniform float uW, uL;
void main`),b&&(V.fragmentShader=V.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = vec3(.0116, .0065, .0513);
#include <opaque_fragment>`))},G.customProgramCacheKey=()=>"line"+!!b,b||(h[v+z]=G),G}let u={mat:l,line:d},f=(v,b,z,G=a,V={})=>{let et=new He(v,b);return z&&et.position.set(...z),et.castShadow=V.cast!==!1,et.receiveShadow=!0,V.line!==!1&&et.add(new He(v,d(.02,null,V.lift))),G.add(et),et},m=(v,b=20)=>new Gn(v,b,Math.round(b*.75)),S=(v,b,z)=>new Ln(v,b,z),p=(v,b)=>new Mi(v,b,5,12),_=new yr(16777215,16777215,1.35),T=new br(16777215,2.5);Object.assign(T.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:1,far:24}),T.castShadow=!0,T.shadow.mapSize.set(2048,2048),T.shadow.bias=-6e-4,T.shadow.normalBias=.02,a.add(_,T,T.target);let k=1.65,C=Gr(512,512,(v,b)=>{v.fillStyle=T_,v.fillRect(0,0,b,b);for(let z=0;z<9;z++){v.strokeStyle="rgba(28,19,64,.13)",v.lineWidth=Fn(3,7),v.lineCap="round";let G=Fn(40,b-60),V=Fn(40,b-40);v.beginPath(),v.moveTo(G,V),v.lineTo(G+Fn(8,34),V+Fn(-14,14)),v.stroke()}for(let z=0;z<6;z++)for(let G=0;G<6;G++){let V=(z+.5)*b/6,et=(G+.5)*b/6;v.fillStyle="rgba(28,19,64,.42)",v.beginPath(),v.arc(V,et,5,0,7),v.fill(),v.fillStyle="rgba(255,255,255,.35)",v.beginPath(),v.arc(V,et+5,3,0,7),v.fill()}v.strokeStyle="rgba(28,19,64,.3)",v.lineWidth=5,v.strokeRect(0,0,b,b);for(let[z,G]of[[18,18],[b-18,18],[18,b-18],[b-18,b-18]])v.fillStyle="rgba(28,19,64,.45)",v.beginPath(),v.arc(z,G,4.5,0,7),v.fill()});C.colorSpace=je;let N=Gr(256,256,(v,b)=>{v.fillStyle="#fff",v.fillRect(0,0,b,b);for(let z=0;z<260;z++)v.fillStyle=hf()<.8?"rgba(28,19,64,.32)":"rgba(28,19,64,.6)",v.beginPath(),v.arc(Fn(0,b),Fn(0,b),Fn(.8,2.3),0,7),v.fill()});N.colorSpace=je;let A=46,g=84,R=-14,X=-.6,U=w_,E=new kn(1,1,A,g),w=E.attributes.position,L=E.attributes.uv;for(let v=0;v<w.count;v++){let b=Ue(R,hl,Math.pow(w.getX(v)+.5,.5)),z=Ue(X,U,w.getY(v)+.5);w.setXYZ(v,b,z,Ci(b,z)),L.setXY(v,(b-hl)/k,z/k)}E.computeVertexNormals();let O=Float32Array.from({length:w.count},(v,b)=>w.getZ(b));f(E,l(16777215,{map:C,side:xn}),null,a,{line:!1});let K=l(kr),tt=new Ee;a.add(tt);for(let v=0;v<32;v++){let b=X+v*.5+.25,z=f(S(.09,.52,.3),K,[hl+.03,b,Ci(0,b)-.12],tt,{line:!1});z.rotation.x=b>3.5?Math.atan(.17):0}{let v=[];for(let b=X;b<U;b+=.3)v.push(new Y(hl+.08,b,Ci(0,b)+.04));f(new gr(new Ls(v),40,.025,5),new Pn({color:Xi}),null,a,{line:!1})}let J={1:v=>[[new Gn(.34,v+4,v/2|0,0,6.3,1.5,1.65),[1.16,1.2,.86],[0,.06,.14],[.42,0,0]],[new Vn(.33,.062,v/2.3|0,v+8),[1.16,.86,1],[0,.06,.14],[-1.15,0,0]]],2:v=>{let b=m(.3,v),z=b.attributes.position;for(let G=0;G<z.count;G++){let V=z.getY(G)/.3;z.setXYZ(G,z.getX(G)*(.36+.38*V*V),z.getY(G)*1.45,z.getZ(G)*(.95+.1*V))}return b.computeVertexNormals(),[[b,[1,1,1],[0,0,.12]]]},3:v=>[[m(.4,v),[1.12,.8,.62],[0,0,.06]]],4:v=>{let b=m(.34,v),z=b.attributes.position;for(let G=0;G<z.count;G++){let V=z.getY(G);z.setXYZ(G,z.getX(G)*1.3,V>0?V*.28:V*.55,z.getZ(G)*(V>0?.85:.6))}return b.computeVertexNormals(),[[b,[1,1,1],[0,0,.05]]]},5:v=>[[m(.31,v),[1,1,.7],[0,0,.04]],[new Vn(.115,.055,12,24),[1,1,1],[0,0,.24]]]},rt={};function it(v,b){var V;let z=new Ee;for(let[et,mt,Lt,Tt]of rt[v]||(rt[v]=J[v](28))){let Ht=f(et,rt[V="m"+v]||(rt[V]=l(Jc[v],{map:N})),Lt,z,{lift:v===1||et.type==="TorusGeometry"?0:.06});Ht.scale.set(...mt),Tt&&Ht.rotation.set(...Tt)}let G=rt.dk||(rt.dk=l(Xi));if(v===5)f(new Si(.095,20),G,[0,0,.262],z,{line:!1,cast:!1});else{let et=f(new dn(.05,.05,.03,14),G,v===1?[0,-.13,.42]:v===4?[0,-.05,.24]:v===2?[0,0,.4]:[0,.02,.31],z,{line:!1,cast:!1});et.rotation.x=1.57}if(v===1){let et=f(new Si(.31,28),rt.in1||(rt.in1=l(11565584)),[0,.05,.14],z,{line:!1,cast:!1});et.scale.set(1.16,.86,1),et.rotation.x=-1.15}return b.add(z),z}let at=v=>{v.updateMatrixWorld(!0);let b=v.matrixWorld.clone().invert(),z=new Map;v.traverse(G=>{if(!G.isMesh)return;let V=G.material.uuid+G.castShadow,et=z.get(V)||z.set(V,{m:G.material,c:G.castShadow,r:G.receiveShadow,l:[]}).get(V),mt=G.geometry.index?G.geometry.toNonIndexed():G.geometry.clone();mt.applyMatrix4(b.clone().multiply(G.matrixWorld)),et.l.push(mt)}),v.clear();for(let G of z.values()){let V=new He(ks(G.l),G.m);V.castShadow=G.c,V.receiveShadow=G.r,v.add(V),G.l.forEach(et=>et.dispose())}return v},_t=[9423844,8174038,12904179].map(v=>l(v,{map:N})),yt=rt.dk||(rt.dk=l(Xi)),ct=[],W=(v,b,z,G)=>(v.position.set(b,z,Ci(b,z)),z>3.3&&(v.rotation.x=.168),a.add(v),at(v),ct.push({g:v,p:[b,z,Ci(b,z)],r:G}),v),$=(v,b)=>{let z=v.attributes.position;for(let G=0;G<z.count;G++)z.setXYZ(G,...b(z.getX(G),z.getY(G),z.getZ(G)));return v.computeVertexNormals(),v},pt=[[()=>$(m(.3,18),(v,b,z)=>[v*(1.05-b*1.5),b*1.5,z*.6*(1.1-b)]),.5,[0,-.2,.27]],[()=>$(p(.1,.95).rotateZ(1.57),(v,b,z)=>[v,b+v*v*.45-.06,z*1.15]),.62,[.33,-.03,.12]],[()=>m(.11,12).scale(1.15,.85,.8),.15,null],[()=>$(m(.34,20),(v,b,z)=>[v*1.25,b>0?b*.4:b*.9,z*(b>0?1:.55)]),.42,[-.16,.03,.33]],[()=>$(m(.28,20),(v,b,z)=>{let G=.72+.5*Math.abs(v/.28)**1.5;return[v*1.75,b*G,z*G*.75]}),.5,null],[()=>$(new bi(.36,.46,24,6).rotateX(1.57),(v,b,z)=>{let G=Math.atan2(b,v),V=1+.2*Math.cos(3*G+.5);return[v*V,b*V,z+.2]}),.44,[.12,.1,.26]],[()=>$(m(.4,22),(v,b,z)=>[v*(1+.13*Math.sin(b*9)),b*(1+.1*Math.cos(v*8)),z*.42]),.46,[-.13,.15,.15]],[()=>$(m(.3,18),(v,b,z)=>[v*.62+b*b*1.5-.05,b*1.35,z*.7]),.46,[.02,-.05,.2]]],wt=[];for(let[v,b,z,G,V,et]of[[1,0,-1.55,1.15,.3,.9],[2,0,-1.2,1.75,0,1],[7,0,-1.72,2.05,.4,.8],[2,0,1.08,1.5,0,1],[3,2,-1.42,3.7,-.25,1.05],[3,2,-1.95,4.15,.35,.7],[2,2,-1.25,4.4,0,1],[0,1,1.02,3.35,.5,.62],[6,1,-1.62,5.75,.2,1],[2,1,-1.1,5.3,0,1.1],[2,1,-1.3,6.4,0,.9],[5,0,1.02,5.6,1.1,.6],[4,2,-1.5,7.6,-.7,1],[0,2,-2,8.3,2.4,.85],[2,2,-1.15,8.15,0,1],[7,1,1.05,7.85,2.9,.6],[5,1,-1.5,9.6,.3,1],[5,1,-2.1,10,1.3,.7],[1,0,-1.45,11.3,-.5,.85],[3,0,1,10.1,.4,.6],[6,2,-1.6,12.8,.8,.8],[0,0,-3.3,1.3,1.9,1],[7,0,-3.9,1.75,.8,1],[2,0,-3.5,2.2,0,1.2],[4,0,-4.4,2.6,.5,.9],[1,2,-5.8,1.2,.2,1],[6,2,-6.7,1.5,0,1.1],[2,2,-6.2,1.9,0,1.2],[3,1,-3.6,6.2,.3,1],[2,1,-3.2,6.8,0,1.2],[0,1,-4.2,7.1,.7,.9],[5,1,-4,8,2,1],[4,2,-6.4,6.6,.9,1],[7,2,-7,7.3,.2,1.1],[6,0,-4.6,11.2,0,1.1],[1,0,-5.4,11.8,.6,1]]){let[mt,Lt,Tt]=pt[v],Ht=new Ee,xt=new Ee;f(wt[v]||(wt[v]=mt()),_t[b],null,xt,{lift:.06}),Tt&&(f(new dn(.045,.045,.06,12),yt,Tt,xt,{line:!1,cast:!1}).rotation.x=1.57),xt.rotation.z=V,xt.scale.setScalar(et),xt.position.z=.09*et,Ht.add(xt),W(Ht,z,G,Lt*et)}let ft=l(kr),kt=new Pn({color:Xi});for(let[v,b,z,G]of[[-2.35,2.75,.7,.4],[-2.75,9,.85,1.5],[-5.1,4.5,1.05,2.2]]){let V=new Ee,et=new bi(z,z*.55,3).toNonIndexed().rotateX(1.57).rotateZ(G).translate(0,0,z*.25);et.computeVertexNormals(),f(et,ft,null,V,{line:!1});let mt=new fr(et).attributes.position;for(let Lt=0;Lt<mt.count;Lt+=2){let Tt=new Y().fromBufferAttribute(mt,Lt),Ht=new Y().fromBufferAttribute(mt,Lt+1),xt=f(p(.02,Tt.distanceTo(Ht)),kt,null,V,{line:!1,cast:!1});xt.position.copy(Tt).lerp(Ht,.5),xt.quaternion.setFromUnitVectors(new Y(0,1,0),Ht.sub(Tt).normalize())}W(V,v,b,z)}at(tt);let de=Array.from({length:E_},()=>{let v=new Ee;a.add(v);let b=new Ee;return f(new Si(.05,18),kt,[0,0,.014],b,{line:!1,cast:!1}),f(new mr(.05,.072,18),_t[1],[0,0,.012],b,{line:!1,cast:!1}),v.add(b),{g:v,nut:b,t:0,h:null}}),Gt={nut:new Ee,note:new Ee};{let v=l(14937329),b=Gt.nut,z=Gt.note;f(new dn(.1,.1,.03,20),v,[0,0,.02],b).rotation.x=1.57,f(new dn(.034,.034,.26,12),yt,[0,0,.13],b,{line:!1}).rotation.x=1.57,f(new dn(.085,.085,.07,6),v,[.004,.006,.15],b).rotation.set(1.3,0,.28);for(let mt=0;mt<3;mt++)f(new Vn(.036,.007,5,14),v,[0,0,.2+mt*.024],b,{line:!1});let V=Gr(128,160,(mt,Lt,Tt)=>{mt.fillStyle="#fff",mt.fillRect(0,0,Lt,Tt),mt.fillStyle="#1c1340";for(let[Ht,xt]of[[34,78],[58,92],[82,60],[106,84],[130,44]])mt.fillRect(16,Ht,xt,7)});V.colorSpace=je;let et=new Ee;et.position.set(0,.3,0),et.rotation.z=-.07,z.add(et),f(S(.46,.62,.035),l($c),[0,-.36,.05],et),f(new kn(.38,.48),l(16777215,{map:V}),[0,-.4,.07],et,{line:!1,cast:!1}),f(S(.2,.07,.05),v,[0,-.09,.08],et),f(new Vn(.045,.012,6,18),yt,[0,-.02,.06],et,{line:!1}),f(new dn(.016,.016,.14,8),yt,[0,.3,.06],z,{line:!1}).rotation.x=1.57,f(p(.016,.05),yt,[0,.325,.13],z,{line:!1});for(let mt of[b,z])a.add(mt),mt.visible=!1}let te=new Ee;a.add(te);let ye=0,qt=Gr(256,256,v=>{v.translate(128,128),v.fillStyle="#fff",v.strokeStyle="#1c1340",v.lineWidth=7,v.lineJoin="round",v.beginPath();for(let b=0;b<26;b++){let z=b%2?68+b*7%11:98+b*37%25,G=(b+b*5%3*.13)/26*6.283;v.lineTo(Math.cos(G)*z,Math.sin(G)*z)}v.closePath(),v.fill(),v.stroke()});qt.colorSpace=je;let ee=new He(new kn(1,1),new Pn({map:qt,alphaTest:.5}));a.add(ee);let be=320,qe=Array.from({length:be},()=>({p:[0,-99,0],v:[0,0,0],a:2,l:1,s:0,c:[1,1,1]})),Ie=0,tn=new Je,We=new en(new Float32Array(be*3),3),Be=new en(new Float32Array(be*4),4),nn=new en(new Float32Array(be*3),3);tn.setAttribute("position",We),tn.setAttribute("b",Be),tn.setAttribute("c",nn);let Ce={value:800},Z=new lr(tn,new Hn({transparent:!0,depthWrite:!1,uniforms:{uH:Ce},vertexShader:"attribute vec4 b; attribute vec3 c; varying vec4 vb; varying vec3 vc; uniform float uH; void main(){ vb=b; vc=c; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=b.x*uH*1.69/-m.z; }",fragmentShader:`varying vec4 vb; varying vec3 vc; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); if(d>.5||vb.y<.02) discard; float w=.5-fwidth(d)*2.5; gl_FragColor=vec4(mix(vc,vec3(.11,.075,.25),vb.z*smoothstep(w-.02,w,d)),1.);
#include <colorspace_fragment>
 }`}));Z.frustumCulled=!1,a.add(Z);let $e=new pe,Me=(v,b,z,G,V=16777215,et=.4,mt=.9,Lt=[0,0,.6],Tt=0)=>{for(let Ht=0;Ht<b;Ht++){let xt=qe[Ie++%be],re=Math.random()*6.283,oe=Math.sqrt(Math.random())*z+Tt;xt.p=St(v,[Math.cos(re),Math.sin(re),0],Tt),xt.v=[Math.cos(re)*oe+Lt[0],Math.sin(re)*oe+et+Lt[1],Math.random()*Lt[2]*z],xt.a=0,xt.l=mt*(.6+Math.random()*.8),xt.s=G*(.5+Math.random()),$e.set(V),xt.c=[$e.r,$e.g,$e.b]}},le=new Ee;a.add(le);let Rt=v=>({line:!1,cast:!1,...v});f(new kn(60,30),l(kr),[4,9,-11],le,Rt());let Le=Gr(256,256,(v,b)=>{v.fillStyle="#fff",v.fillRect(0,0,b,b),v.fillStyle="rgba(28,19,64,.42)";for(let z=0;z<16;z++)for(let G=0;G<7;G++)v.beginPath(),v.arc((z+G%2*.5+.25)*16,b-8-G*11,5.4-G*.75,0,7),v.fill();v.fillStyle="#1c1340",v.fillRect(0,0,b,5),v.fillRect(0,0,5,b)});Le.colorSpace=je,Le.repeat.set(24,16),Le.offset.x=.42;let ae=f(new kn(60,40),l(A_,{map:Le}),[0,0,7],le,Rt());ae.rotation.x=-1.57,f(S(60,.07,.05),new Pn({color:Xi}),[0,.03,-10.95],le,Rt());let ce=new Pn({color:16777215}),D=new Pn({color:Xi});for(let v=0;v<3;v++)for(let b=0;b<5;b++)f(new kn(1.5,1.7),ce,[2.6+v*3.6,4.6+b*2.1,-10.9],le,Rt()),f(S(1.7,.1,.12),D,[2.6+v*3.6,3.7+b*2.1,-10.85],le,Rt()),f(S(.08,1.8,.12),D,[2.6+v*3.6,4.6+b*2.1,-10.85],le,Rt());let y=new Ee;y.position.set(5.4,7.6,-7.2),y.rotation.set(.1,-.42,0),le.add(y);let ot=new Ee;y.add(ot),f(S(4.4,17,.6),l($c),null,ot,{cast:!1});let bt=l(14182474);for(let v=0;v<26;v++){let b=f(m(Fn(.1,.2),10),bt,[Fn(-2,2),-7.5+v*.6,.34],ot,Rt());b.scale.set(Fn(.9,1.7),Fn(.5,.9),.6),b.rotation.z=Fn(-1,1)}let gt=D,Ft=l(16777215),Pt=[2.81,7.41];for(let v of Pt){f(S(9,.22,2),Ft,[5.9,v-.11,-3.6],le,{cast:!1}),f(p(.045,8.6),gt,[5.9,v+1.01,-2.72],le,{cast:!1}).rotation.z=1.57;for(let b=0;b<18;b++)f(new dn(.018,.018,1.1,6),gt,[1.55+b*.5,v+.49,-2.72],le,Rt())}for(let v=0;v<3;v++){let b=1.95+v*2.6;f(new dn(.012,.012,4,5),D,[b,14.1,-2.4],le,Rt()),f(new bi(.42,.34,20,1,!0),l(v===1?16777215:$c,{side:xn}),[b,12.1,-2.4],le,Rt()),f(m(.14),new Pn({color:16774872}),[b,11.95,-2.4],le,Rt())}{let v=new Ee;for(let b of[...le.children])b!==y&&v.add(b);le.add(v),at(v),at(ot)}let ut=[],dt={ink:l(Xi)},Ot=v=>({H:[0,1.5,.46],C:[v*.04,2.24,.5],hs:[1,v*.12,0],ss:[1,-v*.16,0],hands:[-1,1].map(b=>Wi({p:[b*.42,2.95+b*v*.3,-.2],a:0,b:0,t:1},b)),feet:[-1,1].map(b=>b===v?sl(b*.42,.62-b*v*.22,0,0,b):il({p:[b*.42,.5-b*v*.22,-.1],a:0,b:0,t:4},b)),look:me([.2,.6,-.6]),face:{}});function Kt(v,b,z,G,V=le,et=ut.length+3){let mt=0,Lt=()=>{let we=Math.sin(++mt*127.1+et*311.7)*43758.5;return we-Math.floor(we)},Tt=lf(Lt);Tt.hat=Lt()<.55?0:1+Math.floor(Lt()*3),Tt.cut===1&&(Tt.cut=0);let Ht=H[ut.length%H.length],xt=Zc(u,Tt,!0),re=new Ee;re.position.set(v,b,z),re.scale.setScalar(.74),V.add(re);let oe=G==="climb"?[Ot(1),Ot(-1)]:G==="walk"?[os("down",0),os("down",2)]:[os(G,et),os(Ht,et,{a:1}),os(Ht,et+1,{a:-1})];G==="walk"&&oe.forEach((we,mn)=>{let ze=mn?1:-1;we.feet[0].p[2]+=ze*.24,we.feet[1].p[2]-=ze*.24,we.hands[0].p=[-.4,1.2,ze*-.3],we.hands[1].p=[.4,1.2,ze*.3]});let Ke=oe.map((we,mn)=>{xt.update({...we,face:{mouth:mn&&oe.length>2?/shout|head/.test(Ht)?"oh":"grin":et%3?"calm":"grin"}});let ze=xt.bake();return ze.castShadow=b<1&&G!=="climb",re.add(ze),ze});xt.root.removeFromParent(),ut.push({g:re,pose:Ke,kind:G,act:Ht,late:Lt()*.55,rate:2.4+Lt()*4,dull:.22+Lt()*.3,ph:et*1.7,x:v,y:b})}let H=["clap","up","point","shout","fist","head"],ht=[[1.95,Pt[0],-3.1,"rail"],[2.72,Pt[0],-3.2,"rail"],[2.5,0,-1.2,"belay"],[3.5,0,.1,"hip"],[-1.15,-1.9,.3,"climb",y],[.6,.4,.3,"climb",y],[3.6,Pt[0],-3.1,"rail"],[2.05,Pt[1],-3.1,"rail"],[3,Pt[1],-3.2,"rail"],[-1.2,4,.3,"climb",y],[5,0,-4,"walk"],[3,0,-5.5,"walk"],[4.6,Pt[0],-3.2,"rail"],[6.2,Pt[0],-3.1,"rail"],[4.3,Pt[1],-3.1,"rail"]],Mt=()=>(ht.length&&Kt(...ht.shift()),ht.length),Ct=new Ee;Ct.position.set(2.28,2.83,-2.98),le.add(Ct);let Bt=l(15247452),Ut=l(16774112);f(p(.13,.26),Bt,[.12,.28,-.1],Ct).rotation.set(1,0,0),[-.07,.07].forEach(v=>f(p(.04,.2),Ut,[.12+v,.13,.02],Ct));let jt=new Ee;jt.position.set(.12,.5,.06),Ct.add(jt),f(m(.13,16),Bt,null,jt),f(m(.08,14),Ut,[0,-.035,.1],jt),f(m(.028,10),dt.ink,[0,-.01,.175],jt,{line:!1}),[-1,1].forEach(v=>{f(m(.018,8),dt.ink,[v*.052,.035,.118],jt,{line:!1,cast:!1});let b=f(p(.036,.08),l(12088378),[v*.115,.03,-.01],jt);b.rotation.z=v*.35});let vt=new Ee;vt.position.set(.12,.24,-.28),Ct.add(vt),f(p(.03,.2),Bt,[0,.12,0],vt);let Zt=ef(Ci,{hit:(v,b,z,G)=>{let V=St(G,[0,0,.12]);Me(V,10+z*12,1+z,.1+z*.05,16777215,.2,.8,[0,0,.6],.72),Me(V,6+z*8,1.6+z,.05,Jc[b],.2,.7,[0,0,.6],.78)},grab:(v,b,z,G)=>Me(St(G,[0,-.24,.1]),5+z*5,.5,.08,16777215,-.5,.8),step:v=>Me(v,3,.4,.05,16777215,.1,.5),miss:(v,b)=>Me(b,16,1.2,.08,16777215,-.6,1),chalk:v=>{Me(v,7,.5,.11,16777215,.5,1.1),e.chalk&&e.chalk()}}),Jt=-1.4,It=null,Wt=!1,Ae=0,hn=0,Ye=0,qi=[0,0];function Ys(){let v=Zt,b=v.t,{yaw:z,pit:G}=v,V=Math.sqrt(1-G*G),et=v.dangle>.4?"oh":v.tremble>.3?"grit":v.pump||v.smile>.6?"grin":v.fly&&v.fly.t>=4?"oh":"calm";return{...v.body(),arch:.035+v.dangle*.03,bag:v.bag.p[0],look:[Math.sin(z)*V,G,-Math.cos(z)*V],hair:v.hair.map(mt=>mt.p),face:{blink:v.blink,mouth:et,brow:v.flash+v.dangle-v.tremble*.6,gx:v.lookTo==="cam"?1:Re(Math.sin(b*.8)*.5,-1,1),gy:0}}}let hi=0,ui=0,M=0,P=!1;function I(){let v=Zt,b=v.t;if(Wt){It.root.position.set(Jt,0,1.75),It.root.rotation.y=Math.PI+Ae;let V=os("hip",Ye,{blink:v.blink,mouth:Ye-hi<1.1?"grin":"calm",brow:Ye-hi<1.1?.6:0,look:[Math.sin(Ye*.5)*.16+Re(Math.sin(Ae),-.6,.6)*.9*Re(Math.cos(Ae)*2),.02,-1]});It.update(V)}else It.root.position.set(0,0,0),It.root.rotation.y=0,It.update(Ys()),v.hairRoot=It.hairRoot;if(de.forEach((V,et)=>{let mt=v.tiers[et]||0,Lt=v.holds[et];if(!(et>=v.spots.length)&&(V.t!==mt&&(V.h&&V.g.remove(V.h),V.h=mt?it(mt,V.g):null,V.t=mt),V.nut.visible=!mt&&!V.hid,V.h&&Lt)){let Tt=Lt.size.p[0];V.h.scale.set(Tt*1.05,Tt*1.05,2-Tt),V.h.rotation.set(Math.sin(b*34+et)*Lt.wob*.14,Math.cos(b*29+et)*Lt.wob*.12,Lt.spin.p[0]+v.spots[et][2]*.017)}}),v.fly){let V=v.fly;ye!==V.t&&(te.clear(),it(V.t,te),ye=V.t);let et=Re((b-V.t0)/V.dur),mt=et*et*(2-et)*.4+et*.6;te.visible=b>V.t0;let Lt=_e(V.from,V.to,mt);Lt[1]+=Math.sin(et*3.14)*1.1,te.position.set(...Lt),te.rotation.set((1-et)*5,(1-et)*3,(1-et)*9),Math.random()<.5&&Me(Lt,1,.1,.06,Jc[V.t],0,.4,[0,0,0])}else te.visible=!1,ye=0;let z=v.lastHit,G=z?b-z.at:9;if(G<1.1){let V=.13*cf[z.t]*Math.exp(-G*4);for(let et=0;et<w.count;et++){let mt=Math.hypot(w.getX(et)-z.p[0],w.getY(et)-z.p[1]);mt<4&&w.setZ(et,O[et]-V*Math.exp(-mt*.7)*Math.cos(mt*3.4-G*17)*Re(G*7-mt+1))}w.needsUpdate=!0,E.computeVertexNormals(),st=!0}else if(st){for(let V=0;V<w.count;V++)w.setZ(V,O[V]);w.needsUpdate=!0,E.computeVertexNormals(),st=!1}ee.visible=G<.5,ee.visible&&(ee.position.set(z.p[0],z.p[1],z.p[2]+.05),ee.rotation.set(z.p[1]>3.3?.168:0,0,z.at),ee.scale.setScalar(1.6*(.75+.3*cf[z.t])*(G<.1?.6+G*4.5:1.08))),v.cheer>M+.05&&(ui=Ye),M=v.cheer;for(let V of ut){let et=V.kind==="climb"||V.kind==="walk"||!P&&Ye-ui<V.late?0:Math.max(0,v.cheer-V.dull),mt=Ye*1.2+V.ph,Lt=0;V.kind==="climb"?(Lt=Math.floor(mt*.45)%2,V.g.position.y=V.y+.16*Math.sin(mt*.5)):V.kind==="walk"?(Lt=Math.floor(mt*1.7)%2,V.g.position.x=V.x+Math.sin(mt*.12)*4,V.g.rotation.y=Math.cos(mt*.12)>0?-1.57:1.57,V.g.position.y=Math.abs(Math.sin(mt*1.7*3.14))*.03):(Lt=et>.02?1+Math.floor(Ye*V.rate+V.ph)%2:0,V.g.position.y=V.y+(/up|fist/.test(V.act)?Math.abs(Math.sin(Ye*V.rate*1.6+V.ph))*et*.25:0),V.g.rotation.set(0,Math.PI+.5+Math.sin(mt*.4)*.16,Math.sin(mt*.7)*.025)),V.pose.forEach((Tt,Ht)=>{Tt.visible=Ht===Lt})}{let V=It&&nt()[1]>Pt[1]+.5;Ct.position.y=(V?Pt[1]:Pt[0])+.02+Math.abs(Math.sin(Ye*11))*Math.max(0,v.dog-.3)*.16}vt.rotation.z=Math.sin(Ye*(7+v.dog*12))*(.35+v.dog*.5),vt.rotation.x=-.6,jt.lookAt(nt()[0],nt()[1],3),jt.rotateZ(Math.sin(Ye*.8)*.14)}let nt=()=>se==="dress"?[Jt,2,0]:Zt.chest.p,st=!1,lt=0,F=0,Et=null;function Dt(v=i.clientWidth,b=i.clientHeight){v===lt&&b===F||!v||!b||(lt=v,F=b,n.setSize(v,b,!1),o.aspect=v/b,Ce.value=b*r)}let Xt=[-.22,.015,1],zt={home:()=>({at:[Zt.cam.p[0]+.2,Zt.cam.p[1]-.15,0],h:3.9,w:2.7,dir:Xt}),icon:()=>({at:[Zt.cam.p[0]-.2,Zt.cam.p[1]+.52,0],h:2.3,w:2.1,dir:Xt}),climb:()=>({at:[Zt.cam.p[0]+.1,Zt.cam.p[1]-.08,0],h:4.05,w:2.7,dir:Xt}),route:()=>{let v=Zt.spots.length,b=1.4,z=Math.max(Zt.spots[v-1][1]+1.2,6);return{at:[.1,(b+z)/2,.2],h:z-b,w:3,dir:Xt}},dress:()=>({at:[Jt,1.47,1.75],h:3.25,w:1.18,dir:[-.05,.02,1]})},se="home",ie=new Y,Qt=!1,$t=[],x=4;function B(){Qt||Dt();let v=Zt,b=v.t,z=Math.tan(o.fov*Math.PI/360),G=zt[se](),V=Et||{x:0,y:0,w:lt,h:F};x=Math.max(G.h*F/V.h,G.w*F/V.w)*(se==="climb"?1-v.zoom*.12:1);let et=x/(2*z),mt=Wt?0:1,Lt=v.shake*.05*mt,Tt=(Math.sin(b*71)+Math.sin(b*113))*Lt,Ht=(Math.cos(b*83)+Math.sin(b*97))*Lt,xt=G.at[0]+Tt,re=G.at[1]+Ht;return o.position.set(xt+G.dir[0]*et+Math.sin(b*.23)*.2*mt,re+G.dir[1]*et+Math.sin(b*.31)*.1*mt,G.at[2]+et),o.lookAt(xt,re,G.at[2]),o.rotation.z+=v.kick.p[0]*.012*mt,o.setViewOffset(lt,F,lt/2-V.x-V.w/2,F/2-V.y-V.h/2,lt,F),o.far=et+60,o.updateProjectionMatrix(),G}function j(){if(Qt||Dt(),!lt||!Zt.cam)return;let v=Zt,b=v.cam.p;v.cam.p=[b[0],v.view[1],b[2]],B(),o.updateMatrixWorld();let z=(G,V)=>{let[et,mt]=At(G),Lt=V*1.2*F/x+5;return $t.some(Tt=>et+Lt>Tt.x&&et-Lt<Tt.x+Tt.w&&mt+Lt>Tt.y&&mt-Lt<Tt.y+Tt.h)};for(let G of ct)G.g.visible=!Wt&&!z(G.p,G.r);de.forEach((G,V)=>{G.hid=V<v.spots.length&&z(v.at(V),.08)}),v.cam.p=b}function q(v){let b=Zt,z=B(),G=Wt?1.4:z.at[1],V=Wt?0:b.dim,et=Re(x/2+.8,4.2,9),mt=T.shadow.camera;Math.abs(mt.top-et)>.4&&(mt.left=mt.bottom=-et,mt.right=mt.top=et,mt.updateProjectionMatrix()),_.intensity=1.35*(1-V*.25),T.intensity=2.5*(1-V*.2);let Lt=Wt?Jt:0;T.position.set(Lt-4.5,G+7,Wt?9.5:7.5),T.target.position.set(Lt,G-.3,Wt?1:0),a.background.set(kr).multiplyScalar(1-V*.5),qe.forEach((Tt,Ht)=>{if(Tt.a>1){Be.setXYZW(Ht,0,0,0,0);return}let xt=v*b.slow;Tt.a+=xt/Tt.l,Tt.v=Tt.v.map(oe=>oe*Math.exp(-xt*2.6)),Tt.v[1]-=xt*.5,Tt.p=St(Tt.p,Tt.v,xt);let re=Re(Tt.a);We.setXYZ(Ht,...Tt.p),Be.setXYZW(Ht,Tt.s*(re<.2?re*5:1)*(1-Math.max(0,re-.4)/.6),1-re+.03,1,Ht),nn.setXYZ(Ht,...Tt.c)}),We.needsUpdate=Be.needsUpdate=nn.needsUpdate=!0,n.render(a,o)}let Q=v=>{r=v,n.setPixelRatio(r),c.value=4.6*r,Ce.value=F*r},At=v=>(ie.set(...v==="climber"?St(nt(),[0,-.35,0]):Array.isArray(v)?v:Zt.at(v)).project(o),[(ie.x+1)/2*lt,(1-ie.y)/2*F]),Vt=(v=0)=>{P=!0,I(),q(v),P=!1},Nt={sim:Zt,still:Vt,more:Mt,fig:()=>It,ready:()=>n.compileAsync?n.compileAsync(a,o):Promise.resolve(),load(v,b,z){if(Zt.load(v,b,z),de.forEach((G,V)=>{let et=Zt.spots[V];G.g.visible=!!et&&!Wt,et&&(G.g.position.set(et[0],et[1],Ci(et[0],et[1])),G.g.rotation.x=et[1]>3.3?.168:0)}),qe.forEach(G=>{G.a=2}),j(),It&&!Wt)for(let G=0;G<48;G++)Zt.step(1/60),G%8===0&&I()},look(v,b,z=[]){se=v,Et=b,$t=z;let G=v==="dress";G!==Wt&&(Wt=G,Ae=G?.35:0,hi=-9),de.forEach((V,et)=>{V.g.visible=!G&&et<Zt.spots.length});for(let V in Gt)Gt[V].visible=!1;j()},put(v,b,z,G){B(),o.updateMatrixWorld();let V=o.position,et=ie.set(b/lt*2-1,1-z/F*2,.5).unproject(o).sub(V),mt=-V.z/et.z;for(let Ht=0;Ht<4;Ht++)mt=(Ci(0,V.y+et.y*mt)-V.z)/et.z;let Lt=Gt[v],Tt=V.y+et.y*mt;Lt.position.set(V.x+et.x*mt,Tt,Ci(0,Tt)),Lt.rotation.x=Tt>3.3?.168:0,Lt.scale.setScalar(G*x/F),Lt.visible=!0},wear(v){let b=It;It=Zc(u,v),a.add(It.root),b&&b.dispose(),Wt&&b&&(hi=Ye)},tick(v){Zt.step(Wt?0:v),Ye+=v,Wt&&(Zt.blink=Math.max(0,Zt.blink-v*7),Ye>hn&&(Zt.blink=1,hn=Ye+2+Math.random()*3)),I(),q(v)},turn(v){Ae+=v},chalk:()=>Zt.chalk(),jug(){Zt.holds[0]&&(Zt.holds[0].spin.v[0]=60)},where:At,softer(){return r<=1?!1:(Q(Math.max(1,r*.72)),!0)},snap(v,b,z,G,V,et=[]){let mt=[lt,F,se,Et,r,Wt,$t];Q(1),$t=et,c.value=z/180,Qt=!0;for(let Lt in Gt)Gt[Lt].visible=!1;for(Wt=G==="dress",se=G,Et=V,Dt(b,z);Mt(););j(),I(),q(0),v.drawImage(i,0,0,b,z),[,,se,Et,,Wt,$t]=mt,Qt=!1,Q(mt[4]),lt=0,Dt(mt[0],mt[1]),j(),mt[0]&&Vt()},info:()=>({...n.info.render,...n.info.memory}),dispose(){It.dispose(),n.dispose(),n.forceContextLoss()}};return Nt.wear(t),Nt}return gf(C_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
