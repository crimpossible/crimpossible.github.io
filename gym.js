var GYM=(()=>{var Sl=Object.defineProperty;var Mf=Object.getOwnPropertyDescriptor;var Sf=Object.getOwnPropertyNames;var bf=Object.prototype.hasOwnProperty;var Tf=(i,t)=>{for(var e in t)Sl(i,e,{get:t[e],enumerable:!0})},Af=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Sf(t))!bf.call(i,s)&&s!==e&&Sl(i,s,{get:()=>t[s],enumerable:!(n=Mf(t,s))||n.enumerable});return i};var wf=i=>Af(Sl({},"__esModule",{value:!0}),i);var B_={};Tf(B_,{makeScene:()=>O_});var Oh=0,sc=1,Bh=2;var as=1,zh=2,Os=3,Hi=0,rn=1,_n=2,os=0,Bs=1,rc=2,ac=3,oc=4,kh=5;var ls=100,Gh=101,Vh=102,Hh=103,Wh=104,Xh=200,qh=201,Yh=202,Zh=203,lc=204,cc=205,Jh=206,$h=207,Kh=208,Qh=209,jh=210,tu=211,eu=212,nu=213,iu=214,Ta=0,Aa=1,wa=2,Rs=3,Ea=4,Ra=5,Ca=6,Ia=7,co=0,su=1,ru=2,ri=0,hc=1,uc=2,fc=3,dc=4,pc=5,mc=6,gc=7;var _c=300,Ai=301,Wi=302,Er=303,Rr=304,Cs=1e3,ti=1001,Pa=1002,$e=1003,ho=1004;var xc=1005;var Mn=1006,au=1007;var cs=1008;var Tn=1009,vc=1010,yc=1011,zs=1012,uo=1013,Zn=1014,An=1015,Jn=1016,fo=1017,po=1018,hs=1020,Mc=35902,Sc=35899,bc=1021,Tc=1022,$n=1023,ni=1026,ai=1027,Ac=1028,mo=1029,Xi=1030,go=1031;var _o=1033,Cr=33776,Ir=33777,Pr=33778,Lr=33779,xo=35840,vo=35841,yo=35842,Mo=35843,So=36196,bo=37492,To=37496,Ao=37488,wo=37489,Dr=37490,Eo=37491,Ro=37808,Co=37809,Io=37810,Po=37811,Lo=37812,Do=37813,No=37814,Uo=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,ko=37820,Go=37821,Vo=36492,Ho=36494,Wo=36495,Xo=36283,qo=36284,Nr=36285,Yo=36286;var ir=2300,La=2301,Ma=2302,$l=2303,Kl=2400,Ql=2401,jl=2402;var ou=3200;var Zo=0,lu=1,wi="",je="srgb",sr="srgb-linear",rr="linear",Oe="srgb";var Sa=7680;var cu=519,hu=512,uu=513,fu=514,wc=515,du=516,pu=517,Ec=518,Rc=519,mu=35044;var Cc="300 es",Fn=2e3,Is=2001;function Ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rf.Float16Array=Float16Array);function Cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=ar("canvas");return i.style.display="block",i}var ah={},Ps=null;function Ic(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function _u(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=_u(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=_u(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in ah||(ah[t]=!0,de(...i))}function xu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vu={[Ta]:Ta,[wa]:Ca,[Ea]:Ea,[Rs]:Ra,[Aa]:Aa,[Ca]:wa,[Ia]:Ia,[Ra]:Rs},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ba=Math.PI/180,Da=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function If(i,t){return(i%t+t)%t}function bl(i,t,e){return(1-e)*i+e*t}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Oc=class Oc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var ee=Oc,si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==m||h!==_){let d=l*u+c*m+h*_+f*v;d<0&&(u=-u,m=-m,_=-_,v=-v,d=-d);let g=1-o;if(d<.9995){let T=Math.acos(d),z=Math.sin(T);g=Math.sin(g*T)/z,o=Math.sin(o*T)/z,l=l*g+u*o,c=c*g+m*o,h=h*g+_*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+m*o,h=h*g+_*o,f=f*g+v*o;let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*m-c*u,t[e+1]=l*_+h*u+c*f-o*m,t[e+2]=c*_+h*m+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f-u*m*_;break;case"YXZ":this._x=u*h*f+c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f+u*m*_;break;case"ZXY":this._x=u*h*f-c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f-u*m*_;break;case"ZYX":this._x=u*h*f-c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f+u*m*_;break;case"YZX":this._x=u*h*f+c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f-u*m*_;break;case"XZY":this._x=u*h*f-c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f+u*m*_;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bc=class Bc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bc.prototype.isVector3=!0;var J=Bc,Tl=new J,oh=new si,zc=class zc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],_=n[8],v=s[0],d=s[3],g=s[6],T=s[1],z=s[4],E=s[7],N=s[2],w=s[5],p=s[8];return r[0]=a*v+o*T+l*N,r[3]=a*d+o*z+l*w,r[6]=a*g+o*E+l*p,r[1]=c*v+h*T+f*N,r[4]=c*d+h*z+f*w,r[7]=c*g+h*E+f*p,r[2]=u*v+m*T+_*N,r[5]=u*d+m*z+_*w,r[8]=u*g+m*E+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,_=e*f+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zc.prototype.isMatrix3=!0;var ge=zc,Al=new ge,lh=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:rr,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var Ae=Df();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=ar("canvas")),ps.width=t.width,ps.height=t.height;let s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nf=0,Ls=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wl(s[a].image)):r.push(wl(s[a]))}else r=wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var Uf=0,El=new J,Sn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=Mn,a=cs,o=$n,l=Tn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Ur(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=_c;Sn.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],_=l[9],v=l[2],d=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(c+1)/2,E=(m+1)/2,N=(g+1)/2,w=(h+u)/4,p=(f+v)/4,A=(_+d)/4;return z>E&&z>N?z<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(z),s=w/n,r=p/n):E>N?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=A/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=p/r,s=A/r),this.set(n,s,r,e),this}let T=Math.sqrt((d-_)*(d-_)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(d-_)/T,this.y=(f-v)/T,this.z=(u-h)/T,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var Ve=kc,Ua=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},or=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lo=class lo{constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,_,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,_,v,d)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,_,v,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=_,g[11]=v,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,_=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,_=c*h,v=c*f;e[0]=u+v*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,_=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,_=o*h,v=o*f;e[0]=l*h,e[4]=_*c-m,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=_*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+_,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Of)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Li.crossVectors(n,En),Li.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Li.crossVectors(n,En)),Li.normalize(),Xr.crossVectors(En,Li),s[0]=Li.x,s[4]=Xr.x,s[8]=En.x,s[1]=Li.y,s[5]=Xr.y,s[9]=En.y,s[2]=Li.z,s[6]=Xr.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],_=n[2],v=n[6],d=n[10],g=n[14],T=n[3],z=n[7],E=n[11],N=n[15],w=s[0],p=s[4],A=s[8],X=s[12],U=s[1],b=s[5],L=s[9],R=s[13],F=s[2],Z=s[6],it=s[10],Q=s[14],ot=s[3],tt=s[7],lt=s[11],bt=s[15];return r[0]=a*w+o*U+l*F+c*ot,r[4]=a*p+o*b+l*Z+c*tt,r[8]=a*A+o*L+l*it+c*lt,r[12]=a*X+o*R+l*Q+c*bt,r[1]=h*w+f*U+u*F+m*ot,r[5]=h*p+f*b+u*Z+m*tt,r[9]=h*A+f*L+u*it+m*lt,r[13]=h*X+f*R+u*Q+m*bt,r[2]=_*w+v*U+d*F+g*ot,r[6]=_*p+v*b+d*Z+g*tt,r[10]=_*A+v*L+d*it+g*lt,r[14]=_*X+v*R+d*Q+g*bt,r[3]=T*w+z*U+E*F+N*ot,r[7]=T*p+z*b+E*Z+N*tt,r[11]=T*A+z*L+E*it+N*lt,r[15]=T*X+z*R+E*Q+N*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],_=t[3],v=t[7],d=t[11],g=t[15],T=l*m-c*u,z=o*m-c*f,E=o*u-l*f,N=a*m-c*h,w=a*u-l*h,p=a*f-o*h;return e*(v*T-d*z+g*E)-n*(_*T-d*N+g*w)+s*(_*z-v*N+g*p)-r*(_*E-v*w+d*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],_=t[12],v=t[13],d=t[14],g=t[15],T=e*o-n*a,z=e*l-s*a,E=e*c-r*a,N=n*l-s*o,w=n*c-r*o,p=s*c-r*l,A=h*v-f*_,X=h*d-u*_,U=h*g-m*_,b=f*d-u*v,L=f*g-m*v,R=u*g-m*d,F=T*R-z*L+E*b+N*U-w*X+p*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/F;return t[0]=(o*R-l*L+c*b)*Z,t[1]=(s*L-n*R-r*b)*Z,t[2]=(v*p-d*w+g*N)*Z,t[3]=(u*w-f*p-m*N)*Z,t[4]=(l*U-a*R-c*X)*Z,t[5]=(e*R-s*U+r*X)*Z,t[6]=(d*E-_*p-g*z)*Z,t[7]=(h*p-u*E+m*z)*Z,t[8]=(a*L-o*U+c*A)*Z,t[9]=(n*U-e*L-r*A)*Z,t[10]=(_*w-v*E+g*T)*Z,t[11]=(f*E-h*w-m*T)*Z,t[12]=(o*X-a*b-l*A)*Z,t[13]=(e*b-n*X+s*A)*Z,t[14]=(v*z-_*N-d*T)*Z,t[15]=(h*N-f*z+u*T)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,_=r*f,v=a*h,d=a*f,g=o*f,T=l*c,z=l*h,E=l*f,N=n.x,w=n.y,p=n.z;return s[0]=(1-(v+g))*N,s[1]=(m+E)*N,s[2]=(_-z)*N,s[3]=0,s[4]=(m-E)*w,s[5]=(1-(u+g))*w,s[6]=(d+T)*w,s[7]=0,s[8]=(_+z)*p,s[9]=(d-T)*p,s[10]=(1-(u+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,f=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===Fn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Is)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===Fn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Is)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lo.prototype.isMatrix4=!0;var Ge=lo,ms=new J,Hn=new Ge,Ff=new J(0,0,0),Of=new J(1,1,1),Li=new J,Xr=new J,En=new J,hh=new Ge,uh=new si,yi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bf=0,fh=new J,gs=new si,pi=new Ge,qr=new J,Ks=new J,zf=new J,kf=new si,dh=new J(1,0,0),ph=new J(0,1,0),mh=new J(0,0,1),gh={type:"added"},Gf={type:"removed"},_s={type:"childadded",child:null},Rl={type:"childremoved",child:null},Cl=!0,Il=!0,un=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new yi,n=new si,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ge}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Cl,this.matrixWorldAutoUpdate=Il,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Ks,qr,this.up):pi.lookAt(qr,Ks,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(pi),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),_s.child=t,this.dispatchEvent(_s),_s.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gf),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il=t}};un.DEFAULT_UP=new J(0,1,0);var Ce=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vf={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),g=this._getHandJoint(c,v);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=If(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pl(a,r,t+1/3),this.g=Pl(a,r,t),this.b=Pl(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Ae.workingToColorSpace(gn.copy(this),t),Math.round(be(gn.r*255,0,255))*65536+Math.round(be(gn.g*255,0,255))*256+Math.round(be(gn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=je){Ae.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Qi),Wn.s===0&&(Wn.h=Qi.h),Qi.s===0&&(Qi.h=Wn.h);let n=bl(Wn.h,Qi.h,e),s=bl(Wn.s,Qi.s,e),r=bl(Wn.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new _e;_e.NAMES=yu;var cr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new J,mi=new J,Ll=new J,gi=new J,xs=new J,vs=new J,_h=new J,Dl=new J,Nl=new J,Ul=new J,Fl=new Ve,Ol=new Ve,Bl=new Ve,Ns=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),mi.subVectors(n,e),Ll.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(mi),l=Xn.dot(Ll),c=mi.dot(mi),h=mi.dot(Ll),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,n),Bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),vs.subVectors(r,n),Dl.subVectors(t,n);let l=xs.dot(Dl),c=vs.dot(Dl);if(l<=0&&c<=0)return e.copy(n);Nl.subVectors(t,s);let h=xs.dot(Nl),f=vs.dot(Nl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(xs,a);Ul.subVectors(t,r);let m=xs.dot(Ul),_=vs.dot(Ul);if(_>=0&&m<=_)return e.copy(r);let v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(vs,o);let d=h*_-m*f;if(d<=0&&f-h>=0&&m-_>=0)return _h.subVectors(r,s),o=(f-h)/(f-h+(m-_)),e.copy(s).addScaledVector(_h,o);let g=1/(d+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(xs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qs),Zr.subVectors(this.max,Qs),ys.subVectors(t.a,Qs),Ms.subVectors(t.b,Qs),Ss.subVectors(t.c,Qs),!zl(Hf,ys,Ms,Ss,Zr)))return!1;Di.subVectors(Ms,ys),Ni.subVectors(Ss,Ms),ji.subVectors(ys,Ss);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ji.z,ji.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ji.z,0,-ji.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ji.y,ji.x,0];return zl(e,ys,Ms,Ss,Zr)?(Jr.crossVectors(Di,Ni),e=[Jr.x,Jr.y,Jr.z],zl(e,ys,Ms,Ss,Zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new J,new J,new J,new J,new J,new J,new J,new J],qn=new J,Yr=new Fi,ys=new J,Ms=new J,Ss=new J,Di=new J,Ni=new J,ji=new J,Qs=new J,Zr=new J,Jr=new J,ts=new J,Hf=[1,0,0,0,1,0,0,0,1];function zl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new J,$r=new ee,Wf=0,en=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.array)}};var is=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ss=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xf=new Fi,js=new J,kl=new J,rs=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(kl)),this.expandByPoint(js.copy(t.center).sub(kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qf=0,Un=new Ge,Gl=new un,bs=new J,Rn=new Fi,tr=new Fi,Qn=new J,Kr=new J,Qr=new J,Ke=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ef(t)?ss:is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kr.addVectors(this.boundingBox.min,Rn.min),Qr.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Kr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kr.addVectors(Rn.min,tr.min),Qr.addVectors(Rn.max,tr.max),Rn.expandByPoint(Kr),Rn.expandByPoint(Qr)):(Rn.expandByPoint(tr.min),Rn.expandByPoint(tr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qn.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(t,c),Qn.add(bs)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new J,l[X]=new J;let h=new J,f=new J,u=new J,m=new ee,_=new ee,v=new ee,d=new J,g=new J;function T(X,U,b){c[X]=c[U]=c[b]=1,h.fromBufferAttribute(n,X),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,b),m.fromBufferAttribute(r,X),_.fromBufferAttribute(r,U),v.fromBufferAttribute(r,b),f.sub(h),u.sub(h),_.sub(m),v.sub(m);let L=1/(_.x*v.y-v.x*_.y);isFinite(L)&&(d.copy(f).multiplyScalar(v.y).addScaledVector(u,-_.y).multiplyScalar(L),g.copy(u).multiplyScalar(_.x).addScaledVector(f,-v.x).multiplyScalar(L),o[X].add(d),o[U].add(d),o[b].add(d),l[X].add(g),l[U].add(g),l[b].add(g))}let z=this.groups;z.length===0&&(z=[{start:0,count:t.count}]);for(let X=0,U=z.length;X<U;++X){let b=z[X],L=b.start,R=b.count;for(let F=L,Z=Math.min(t.count,L+R);F<Z;F+=3)T(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let E=new J,N=new J,w=new J,p=new J;function A(X){w.fromBufferAttribute(s,X),p.copy(w);let U=o[X];E.copy(U),E.sub(w.multiplyScalar(w.dot(U))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),N.crossVectors(p,U);let L=N.dot(l[X])<0?-1:1;a.setXYZW(X,E.x,E.y,E.z,L)}for(let X=0,U=n.count;X<U;++X)c[X]&&A(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,h=new J,f=new J;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),v=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let g=0;g<h;g++)u[_++]=c[m++]}return new en(u,h,f)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=new J,Yf=new J,Zf=new ge,Yn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vl.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(Vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jf=0,Mi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Bs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new J,Hl=new J,jr=new J,ta=new J,hr=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hl.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(Hl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=ta.dot(this.direction),l=-ta.dot(jr),c=ta.lengthSq(),h=Math.abs(1-a*a),f,u,m,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let v=1/h;f*=v,u*=v,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hl).addScaledVector(jr,u),m}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,_=e.x-a.x,v=e.y-a.y,d=e.z-a.z,g=n.x-a.x,T=n.y-a.y,z=n.z-a.z,E=Math.abs(l),N=Math.abs(c),w=Math.abs(h),p,A,X,U,b,L,R,F,Z,it,Q,ot;if(E>=N&&E>=w?(X=l,L=f,Z=_,ot=g,l>=0?(p=c,A=h,U=u,b=m,R=v,F=d,it=T,Q=z):(p=h,A=c,U=m,b=u,R=d,F=v,it=z,Q=T)):N>=w?(X=c,L=u,Z=v,ot=T,c>=0?(p=h,A=l,U=m,b=f,R=d,F=_,it=z,Q=g):(p=l,A=h,U=f,b=m,R=_,F=d,it=g,Q=z)):(X=h,L=m,Z=d,ot=z,h>=0?(p=l,A=c,U=f,b=u,R=_,F=v,it=g,Q=T):(p=c,A=l,U=u,b=f,R=v,F=_,it=T,Q=g)),X===0)return null;let tt=p/X,lt=A/X,bt=1/X,_t=U-tt*L,ct=b-lt*L,H=R-tt*Z,K=F-lt*Z,dt=it-tt*ot,Et=Q-lt*ot,yt=dt*K-Et*H,Vt=_t*Et-ct*dt,jt=H*ct-K*_t;if(s){if(yt<0||Vt<0||jt<0)return null}else if((yt<0||Vt<0||jt<0)&&(yt>0||Vt>0||jt>0))return null;let Xt=yt+Vt+jt;if(Xt===0)return null;let ie=bt*(yt*L+Vt*Z+jt*ot);return(Xt>0?ie<0:ie>0)?null:this.at(ie/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xh=new Ge,es=new hr,ea=new rs,vh=new J,na=new J,ia=new J,sa=new J,yh=new J,Mh=new J,Sh=new J,ra=new ee,aa=new ee,oa=new ee,Wl=new Ve,la=new Ve,bh=new J,ca=new J,Ze=class extends un{constructor(t=new Ke,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){la.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Wl.fromBufferAttribute(a[c],e),o?la.addScaledVector(Wl,f):la.addScaledVector(Wl.sub(n),f))}n.add(la)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(ea.containsPoint(es.origin)===!1&&(es.intersectSphere(ea,vh)===null||es.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(xh.copy(r).invert(),es.copy(t.ray).applyMatrix4(xh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let d=u[_],g=a[d.materialIndex],T=Math.max(d.start,m.start),z=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let E=T,N=z;E<N;E+=3){let w=o.getX(E),p=o.getX(E+1),A=o.getX(E+2);s=ha(this,g,t,n,c,h,f,w,p,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=_,g=v;d<g;d+=3){let T=o.getX(d),z=o.getX(d+1),E=o.getX(d+2);s=ha(this,a,t,n,c,h,f,T,z,E),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let d=u[_],g=a[d.materialIndex],T=Math.max(d.start,m.start),z=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let E=T,N=z;E<N;E+=3){let w=E,p=E+1,A=E+2;s=ha(this,g,t,n,c,h,f,w,p,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=_,g=v;d<g;d+=3){let T=d,z=d+1,E=d+2;s=ha(this,a,t,n,c,h,f,T,z,E),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function $f(i,t,e,n,s,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,na),i.getVertexAttribute("position",l,ia),i.getVertexAttribute("position",c,sa);let h=$f(i,t,e,n,na,ia,sa,bh);if(h){let f=new J;Ns.getBarycoord(bh,na,ia,sa,f),s&&(i.getVertexAttribute("uv",o,ra),i.getVertexAttribute("uv",l,aa),i.getVertexAttribute("uv",c,oa),h.uv=new ee().addScaledVector(ra,f.x).addScaledVector(aa,f.y).addScaledVector(oa,f.z)),r&&(i.getVertexAttribute("uv1",o,ra),i.getVertexAttribute("uv1",l,aa),i.getVertexAttribute("uv1",c,oa),h.uv1=new ee().addScaledVector(ra,f.x).addScaledVector(aa,f.y).addScaledVector(oa,f.z)),a&&(i.getVertexAttribute("normal",o,yh),i.getVertexAttribute("normal",l,Mh),i.getVertexAttribute("normal",c,Sh),h.normal=new J().addScaledVector(yh,f.x).addScaledVector(Mh,f.y).addScaledVector(Sh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new J,materialIndex:0};Ns.getNormal(na,ia,sa,u.normal),h.face=u,h.barycoord=f}return h}var Oa=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,h=$e,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new rs,Kf=new ee(.5,.5),ua=new J,Oi=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],_=r[8],v=r[9],d=r[10],g=r[11],T=r[12],z=r[13],E=r[14],N=r[15];if(s[0].setComponents(c-a,m-h,g-_,N-T).normalize(),s[1].setComponents(c+a,m+h,g+_,N+T).normalize(),s[2].setComponents(c+o,m+f,g+v,N+z).normalize(),s[3].setComponents(c-o,m-f,g-v,N-z).normalize(),n)s[4].setComponents(l,u,d,E).normalize(),s[5].setComponents(c-l,m-u,g-d,N-E).normalize();else if(s[4].setComponents(c-l,m-u,g-d,N-E).normalize(),e===Fn)s[5].setComponents(c+l,m+u,g+d,N+E).normalize();else if(e===Is)s[5].setComponents(l,u,d,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Kf.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new Ge,Ba=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var za=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ah=new Ge,tc=new hr,fa=new rs,da=new J,ur=class extends un{constructor(t=new Ke,e=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;Ah.copy(s).invert(),tc.copy(t.ray).applyMatrix4(Ah);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=u,v=m;_<v;_++){let d=c.getX(_);da.fromBufferAttribute(f,d),wh(da,d,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=u,v=m;_<v;_++)da.fromBufferAttribute(f,_),wh(da,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wh(i,t,e,n,s,r,a){let o=tc.distanceSqToPoint(i);if(o<e){let l=new J;tc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fr=class extends Sn{constructor(t=[],e=Ai,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bi=class extends Sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends Sn{constructor(t,e,n=Zn,s,r,a,o=$e,l=$e,c,h=ni,f=1){if(h!==ni&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dr=class extends Si{constructor(t,e=Zn,n=Ai,s,r,a=$e,o=$e,l,c=ni){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pr=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function _(v,d,g,T,z,E,N,w,p,A,X){let U=E/p,b=N/A,L=E/2,R=N/2,F=w/2,Z=p+1,it=A+1,Q=0,ot=0,tt=new J;for(let lt=0;lt<it;lt++){let bt=lt*b-R;for(let _t=0;_t<Z;_t++){let ct=_t*U-L;tt[v]=ct*T,tt[d]=bt*z,tt[g]=F,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[d]=0,tt[g]=w>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(_t/p),f.push(1-lt/A),Q+=1}}for(let lt=0;lt<A;lt++)for(let bt=0;bt<p;bt++){let _t=u+bt+Z*lt,ct=u+bt+Z*(lt+1),H=u+(bt+1)+Z*(lt+1),K=u+(bt+1)+Z*lt;l.push(_t,ct,K),l.push(ct,H,K),ot+=6}o.addGroup(m,ot,X),m+=ot,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bi=class i extends Ke{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,m=2*f+u,_=n*2+r,v=s+1,d=new J,g=new J;for(let T=0;T<=_;T++){let z=0,E=0,N=0,w=0;if(T<=n){let X=T/n,U=X*Math.PI/2;E=-h-t*Math.cos(U),N=t*Math.sin(U),w=-t*Math.cos(U),z=X*f}else if(T<=n+r){let X=(T-n)/r;E=-h+X*e,N=t,w=0,z=f+X*u}else{let X=(T-n-r)/n,U=X*Math.PI/2;E=h+t*Math.sin(U),N=t*Math.cos(U),w=t*Math.sin(U),z=f+u+X*f}let p=Math.max(0,Math.min(1,z/m)),A=0;T===0?A=-.5/s:T===_&&(A=.5/s);for(let X=0;X<=s;X++){let U=X/s,b=U*Math.PI*2,L=Math.sin(b),R=Math.cos(b);g.x=-N*R,g.y=E,g.z=N*L,o.push(g.x,g.y,g.z),d.set(-N*R,w,N*L),d.normalize(),l.push(d.x,d.y,d.z),c.push(U+A,p)}if(T>0){let X=(T-1)*v;for(let U=0;U<s;U++){let b=X+U,L=X+U+1,R=T*v+U,F=T*v+U+1;a.push(b,L,R),a.push(L,F,R)}}}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ti=class i extends Ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new J,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fn=class i extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],_=0,v=[],d=n/2,g=0;T(),a===!1&&(t>0&&z(!0),e>0&&z(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(m,2));function T(){let E=new J,N=new J,w=0,p=(e-t)/n;for(let A=0;A<=r;A++){let X=[],U=A/r,b=U*(e-t)+t;for(let L=0;L<=s;L++){let R=L/s,F=R*l+o,Z=Math.sin(F),it=Math.cos(F);N.x=b*Z,N.y=-U*n+d,N.z=b*it,f.push(N.x,N.y,N.z),E.set(Z,p,it).normalize(),u.push(E.x,E.y,E.z),m.push(R,1-U),X.push(_++)}v.push(X)}for(let A=0;A<s;A++)for(let X=0;X<r;X++){let U=v[X][A],b=v[X+1][A],L=v[X+1][A+1],R=v[X][A+1];(t>0||X!==0)&&(h.push(U,b,R),w+=3),(e>0||X!==r-1)&&(h.push(b,L,R),w+=3)}c.addGroup(g,w,0),g+=w}function z(E){let N=_,w=new ee,p=new J,A=0,X=E===!0?t:e,U=E===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,d*U,0),u.push(0,U,0),m.push(.5,.5),_++;let b=_;for(let L=0;L<=s;L++){let F=L/s*l+o,Z=Math.cos(F),it=Math.sin(F);p.x=X*it,p.y=d*U,p.z=X*Z,f.push(p.x,p.y,p.z),u.push(0,U,0),w.x=Z*.5+.5,w.y=it*.5*U+.5,m.push(w.x,w.y),_++}for(let L=0;L<s;L++){let R=N+L,F=b+L;E===!0?h.push(F,F+1,R):h.push(F+1,F,R),A+=3}c.addGroup(g,A,E===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class i extends fn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pa=new J,ma=new J,Xl=new J,ga=new Ns,mr=class extends Ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ba*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:v,b:d,c:g}=ga;if(v.fromBufferAttribute(o,c[0]),d.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ga.getNormal(Xl),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let T=0;T<3;T++){let z=(T+1)%3,E=f[T],N=f[z],w=ga[h[T]],p=ga[h[z]],A=`${E}_${N}`,X=`${N}_${E}`,U=u.get(X);U?(Xl.dot(U.normal)<=r&&(m.push(w.x,w.y,w.z),m.push(p.x,p.y,p.z)),u.set(X,null)):u.has(A)||u.set(A,{index0:c[T],index1:c[z],normal:Xl.clone()})}}for(let _ of u.values())if(_){let{index0:v,index1:d}=_;pa.fromBufferAttribute(o,v),ma.fromBufferAttribute(o,d),m.push(pa.x,pa.y,pa.z),m.push(ma.x,ma.y,ma.z)}this.setAttribute("position",new we(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ee:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],a=[],o=new J,l=new Ge;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new J)}r[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(be(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(be(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ee){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*f+this.aX,c=u*f+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends gr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Eh=new J,Rh=new J,ql=new Lc,Yl=new Lc,Zl=new Lc,Us=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rh.subVectors(s[0],s[1]).add(s[0]),c=Rh);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(h),m);v<1e-4&&(v=1),_<1e-4&&(_=v),d<1e-4&&(d=v),ql.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,v,d),Yl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,v,d),Zl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,v,d)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Yl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Zl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(ql.calc(l),Yl.calc(l),Zl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ch(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Qf(i,t){let e=1-i;return e*e*t}function jf(i,t){return 2*(1-i)*i*t}function td(i,t){return i*i*t}function er(i,t,e,n){return Qf(i,t)+jf(i,e)+td(i,n)}function ed(i,t){let e=1-i;return e*e*e*t}function nd(i,t){let e=1-i;return 3*e*e*i*t}function id(i,t){return 3*(1-i)*i*i*t}function sd(i,t){return i*i*i*t}function nr(i,t,e,n,s){return ed(i,t)+nd(i,e)+id(i,n)+sd(i,s)}var Ga=class extends On{constructor(t=new ee,e=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ee){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends On{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y),nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends On{constructor(t=new ee,e=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ee){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ee){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends On{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends On{constructor(t=new ee,e=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ee){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends On{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y),er(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ee){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ch(o,l.x,c.x,h.x,f.x),Ch(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ee().fromArray(s))}return this}},rd=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:Us,CubicBezierCurve:Ga,CubicBezierCurve3:Va,EllipseCurve:gr,LineCurve:Ha,LineCurve3:Wa,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:_r,SplineCurve:qa});var Bn=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],_=[],v=[],d=[];for(let g=0;g<h;g++){let T=g*u-a;for(let z=0;z<c;z++){let E=z*f-r;_.push(E,-T,0),v.push(0,0,1),d.push(z/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let T=0;T<o;T++){let z=T+c*g,E=T+c*(g+1),N=T+1+c*(g+1),w=T+1+c*g;m.push(z,E,w),m.push(E,N,w)}this.setIndex(m),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xr=class i extends Ke{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,m=new J,_=new ee;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let g=r+d/n*a;m.x=f*Math.cos(g),m.y=f*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}f+=u}for(let v=0;v<s;v++){let d=v*(n+1);for(let g=0;g<n;g++){let T=g+d,z=T,E=T+n+1,N=T+n+2,w=T+1;o.push(z,E,w),o.push(E,N,w)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var zn=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new J,u=new J,m=[],_=[],v=[],d=[];for(let g=0;g<=n;g++){let T=[],z=g/n,E=a+z*o,N=t*Math.cos(E),w=Math.sqrt(t*t-N*N),p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let A=0;A<=e;A++){let X=A/e,U=s+X*r;f.x=-w*Math.cos(U),f.y=N,f.z=w*Math.sin(U),_.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),d.push(X+p,1-z),T.push(c++)}h.push(T)}for(let g=0;g<n;g++)for(let T=0;T<e;T++){let z=h[g][T+1],E=h[g][T],N=h[g+1][T],w=h[g+1][T+1];(g!==0||a>0)&&m.push(z,E,w),(g!==n-1||l<Math.PI)&&m.push(E,N,w)}this.setIndex(m),this.setAttribute("position",new we(_,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kn=class i extends Ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new J,m=new J,_=new J;for(let v=0;v<=n;v++){let d=a+v/n*o;for(let g=0;g<=s;g++){let T=g/s*r;m.x=(t+e*Math.cos(d))*Math.cos(T),m.y=(t+e*Math.cos(d))*Math.sin(T),m.z=e*Math.sin(d),c.push(m.x,m.y,m.z),u.x=t*Math.cos(T),u.y=t*Math.sin(T),_.subVectors(m,u).normalize(),h.push(_.x,_.y,_.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let g=(s+1)*v+d-1,T=(s+1)*(v-1)+d-1,z=(s+1)*(v-1)+d,E=(s+1)*v+d;l.push(g,T,E),l.push(T,z,E)}this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vr=class i extends Ke{constructor(t=new _r(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,l=new J,c=new ee,h=new J,f=[],u=[],m=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(m,2));function v(){for(let z=0;z<e;z++)d(z);d(r===!1?e:0),T(),g()}function d(z){h=t.getPointAt(z/e,h);let E=a.normals[z],N=a.binormals[z];for(let w=0;w<=s;w++){let p=w/s*Math.PI*2,A=Math.sin(p),X=-Math.cos(p);l.x=X*E.x+A*N.x,l.y=X*E.y+A*N.y,l.z=X*E.z+A*N.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let z=1;z<=e;z++)for(let E=1;E<=s;E++){let N=(s+1)*(z-1)+(E-1),w=(s+1)*z+(E-1),p=(s+1)*z+E,A=(s+1)*(z-1)+E;_.push(N,w,A),_.push(w,p,A)}}function T(){for(let z=0;z<=e;z++)for(let E=0;E<=s;E++)c.x=z/e,c.y=E/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ih(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ih(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function Ih(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Mu={clone:us,merge:xn},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ya=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yr=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Za=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:r=t,o=2*e-n;break;case jl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:a=t,l=2*n-e;break;case jl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),v=_*_,d=v*_,g=-u*d+2*u*v-u*_,T=(1+u)*d+(-1.5-2*u)*v+(-.5+u)*_+1,z=(-1-m)*d+(1.5+m)*v+.5*_,E=m*d-m*v;for(let N=0;N!==o;++N)r[N]=g*a[h+N]+T*a[c+N]+z*a[l+N]+E*a[f+N];return r}},Ka=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Qa=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),v=1-_;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*_;return r}let u=o*2,m=t-1;for(let _=0;_!==o;++_){let v=a[c+_],d=a[l+_],g=m*u+_*2,T=f[g],z=f[g+1],E=t*u+_*2,N=h[E],w=h[E+1],p=hd(n,e,T,N,s);r[_]=Su(p,v,z,w,d)}return r}};function Su(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Su(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_a(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break;case $l:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_a(this.settings)&&(Ph(this.settings.inTangents,t),Ph(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_a(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){fe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let _=0;_!==n;++_){let v=e[f+_];if(v!==e[u+_]||v!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=La;var Gi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=ir;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="color";var eo=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="number";var no=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mr=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=ir;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="vector";var so=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bu=new so,ro=class{constructor(t){this.manager=t!==void 0?t:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},br=class extends Sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jl=new Ge,Dh=new J,Nh=new J,ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Is||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xa=new J,va=new si,jn=new J,Tr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xa,va,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xa,va,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new J,Uh=new ee,Fh=new ee,yn=class extends Tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Fh),e.subVectors(Fh,Uh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ar=class extends Tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ec=class extends ao{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new ec}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=-90,ws=1,Fs=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(As,ws,t,e);s.layers=this.layers,this.add(s);let r=new yn(As,ws,t,e);r.layers=this.layers,this.add(r);let a=new yn(As,ws,t,e);a.layers=this.layers,this.add(a);let o=new yn(As,ws,t,e);o.layers=this.layers,this.add(o);let l=new yn(As,ws,t,e);l.layers=this.layers,this.add(l);let c=new yn(As,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},oo=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nc="\\[\\]\\.:\\/",ud=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",fd="[^"+Nc.replace("\\.","")+"]",dd=/((?:WC+[\/:])*)/.source.replace("WC",Uc),pd=/(WCOD+)?/.source.replace("WCOD",fd),md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),_d=new RegExp("^"+dd+pd+md+gd+"$"),xd=["material","materials","bones","map"],ya=["__proto__","constructor","prototype"],nc=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ud,"")}static parseTrackName(t){let e=_d.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(ya.includes(n)||ya.includes(e.objectIndex)||ya.includes(s)||ya.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=nc;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var Gc=class Gc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gc.prototype.isMatrix2=!0;var ic=Gc;function Fc(i,t,e,n){let s=vd(n);switch(e){case bc:return i*t;case Ac:return i*t/s.components*s.byteLength;case mo:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case go:return i*t*2/s.components*s.byteLength;case Tc:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case _o:return i*t*4/s.components*s.byteLength;case Cr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case Mo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case yo:return Math.max(i,8)*Math.max(t,8)/2;case So:case bo:case Ao:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Dr:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nr:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vd(i){switch(i){case Tn:case vc:return{byteLength:1,components:1};case zs:case yc:case Jn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Zn:case uo:case An:return{byteLength:4,components:1};case Mc:case Sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rd(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let _=1;_<u.length;_++){let v=u[m],d=u[_];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++m,u[m]=d)}u.length=m+1;for(let _=0,v=u.length;_<v;_++){let d=u[_];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ud=`#ifdef USE_AOMAP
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
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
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
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Hd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yp=`#ifdef USE_ANISOTROPY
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,wp=`uniform sampler2D dfgLUT;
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
}`,Ep=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform float backgroundBlurriness;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,t0=`#define TOON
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
}`,e0=`#define TOON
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
}`,n0=`uniform float size;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 color;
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
}`,a0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Cd,alphahash_pars_fragment:Id,alphamap_fragment:Pd,alphamap_pars_fragment:Ld,alphatest_fragment:Dd,alphatest_pars_fragment:Nd,aomap_fragment:Ud,aomap_pars_fragment:Fd,batching_pars_vertex:Od,batching_vertex:Bd,begin_vertex:zd,beginnormal_vertex:kd,bsdfs:Gd,iridescence_fragment:Vd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Yd,color_fragment:Zd,color_pars_fragment:Jd,color_pars_vertex:$d,color_vertex:Kd,common:Qd,defaultnormal_vertex:jd,displacementmap_pars_vertex:tp,displacementmap_vertex:ep,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:yp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:fp,fog_fragment:dp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:xp,lights_pars_begin:vp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:bp,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ap,lights_physical_pars_fragment:wp,lights_fragment_begin:Ep,lights_fragment_maps:Rp,lights_fragment_end:Cp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Gp,morphcolor_vertex:Vp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:$p,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:tm,iridescence_pars_fragment:em,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:am,dithering_pars_fragment:om,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:fm,shadowmask_pars_fragment:dm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:_m,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:bm,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:wm,worldpos_vertex:Em,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Im,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:Dm,depth_vert:Nm,depth_frag:Um,distance_vert:Fm,distance_frag:Om,equirect_vert:Bm,equirect_frag:zm,linedashed_vert:km,linedashed_frag:Gm,meshbasic_vert:Vm,meshbasic_frag:Hm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:$m,meshphong_frag:Km,meshphysical_vert:Qm,meshphysical_frag:jm,meshtoon_vert:t0,meshtoon_frag:e0,points_vert:n0,points_frag:i0,shadow_vert:s0,shadow_frag:r0,sprite_vert:a0,sprite_frag:o0},Br=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:os});r.uniforms.tEquirect.value=e;let a=new Ze(s,r),o=e.minFilter;return e.minFilter===cs&&(e.minFilter=Mn),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Ze(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ai||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jo(i,t,e){return new Br(i,{minFilter:cs,generateMipmaps:t,type:Jn,colorSpace:sr,depthBuffer:e})}function Gs(i,t,e){return new Gn({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:rn,blending:os,depthTest:!1,depthWrite:!1})}function Tu(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l0=256,wu=256,c0=512,Wc=class{constructor(t){this._cubeMapGenerator=new Qo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),l0),o=Math.min(2*a,wu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jo(a,!1,!1),n.texture.minFilter=Mn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=h0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ai||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(s),wu),c0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function h0(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},li={basic:{uniforms:xn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:xn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:xn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:xn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:xn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new _e(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:xn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:xn([Wt.points,Wt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:xn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:xn([Wt.common,Wt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:xn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:xn([Wt.sprite,Wt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:xn([Wt.common,Wt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:xn([Wt.lights,Wt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};li.physical={uniforms:xn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var $o={r:0,b:0,g:0},u0=new Ge,qu=new ge;qu.set(-1,0,0,0,1,0,0,0,1);function f0(i,t,e,n,s,r){let a=new _e(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,_=null;function v(N){let w=N.isScene===!0?N.background:null;if(w&&w.isTexture){let p=w.mapping;(p===Ai||p===Wi||p===Er||p===Rr)&&N.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=d(N):w=t.get(w)}return w}function d(N){let w=N.background,p=m.get(N);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(N,p));let A=N.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==A){let X=w.image;if(!(X&&(w.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;_===null&&(_=new Wc(i)),p.renderTarget=_.fromTexture(w,A,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=A}return p.renderTarget.texture}function g(N){let w=!1,p=v(N);p===null?z(a,o):p&&p.isColor&&(z(p,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(N,w){let p=v(w);p&&p.isCubeTexture?(c===void 0&&(c=new Ze(new Pn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:us(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,X,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qu),c.material.toneMapped=Ae.getTransfer(p.colorSpace)!==Oe,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),N.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ze(new Bn(2,2),new Gn({name:"BackgroundMaterial",uniforms:us(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(p.colorSpace)!==Oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null))}function z(N,w){N.getRGB($o,Dc(i)),e.buffers.color.setClear($o.r,$o.g,$o.b,w,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(N,w=1){a.set(N),o=w,z(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(N){o=N,z(a,o)},render:g,addToRenderList:T,dispose:E}}function d0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(b,L,R,F,Z){let it=!1,Q=f(b,F,R,L);r!==Q&&(r=Q,c(r.object)),it=m(b,F,R,Z),it&&_(b,F,R,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,E(b,L,R,F),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,L,R,F){let Z=F.wireframe===!0,it=n[L.id];it===void 0&&(it={},n[L.id]=it);let Q=b.isInstancedMesh===!0?b.id:0,ot=it[Q];ot===void 0&&(ot={},it[Q]=ot);let tt=ot[R.id];tt===void 0&&(tt={},ot[R.id]=tt);let lt=tt[Z];return lt===void 0&&(lt=u(l()),tt[Z]=lt),lt}function u(b){let L=[],R=[],F=[];for(let Z=0;Z<e;Z++)L[Z]=0,R[Z]=0,F[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:F,object:b,attributes:{},index:null}}function m(b,L,R,F){let Z=r.attributes,it=L.attributes,Q=0,ot=R.getAttributes();for(let tt in ot)if(ot[tt].location>=0){let bt=Z[tt],_t=it[tt];if(_t===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),bt===void 0||bt.attribute!==_t||_t&&bt.data!==_t.data)return!0;Q++}return r.attributesNum!==Q||r.index!==F}function _(b,L,R,F){let Z={},it=L.attributes,Q=0,ot=R.getAttributes();for(let tt in ot)if(ot[tt].location>=0){let bt=it[tt];bt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor));let _t={};_t.attribute=bt,bt&&bt.data&&(_t.data=bt.data),Z[tt]=_t,Q++}r.attributes=Z,r.attributesNum=Q,r.index=F}function v(){let b=r.newAttributes;for(let L=0,R=b.length;L<R;L++)b[L]=0}function d(b){g(b,0)}function g(b,L){let R=r.newAttributes,F=r.enabledAttributes,Z=r.attributeDivisors;R[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),Z[b]!==L&&(i.vertexAttribDivisor(b,L),Z[b]=L)}function T(){let b=r.newAttributes,L=r.enabledAttributes;for(let R=0,F=L.length;R<F;R++)L[R]!==b[R]&&(i.disableVertexAttribArray(R),L[R]=0)}function z(b,L,R,F,Z,it,Q){Q===!0?i.vertexAttribIPointer(b,L,R,Z,it):i.vertexAttribPointer(b,L,R,F,Z,it)}function E(b,L,R,F){v();let Z=F.attributes,it=R.getAttributes(),Q=L.defaultAttributeValues;for(let ot in it){let tt=it[ot];if(tt.location>=0){let lt=Z[ot];if(lt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),lt!==void 0){let bt=lt.normalized,_t=lt.itemSize,ct=t.get(lt);if(ct===void 0)continue;let H=ct.buffer,K=ct.type,dt=ct.bytesPerElement,Et=K===i.INT||K===i.UNSIGNED_INT||lt.gpuType===uo;if(lt.isInterleavedBufferAttribute){let yt=lt.data,Vt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,jt=lt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Xt=0;Xt<tt.locationSize;Xt++)g(tt.location+Xt,yt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Xt=0;Xt<tt.locationSize;Xt++)d(tt.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Xt=0;Xt<tt.locationSize;Xt++)z(tt.location+Xt,_t/tt.locationSize,K,bt,Vt*dt,(jt+_t/tt.locationSize*Xt)*dt,Et)}else{if(lt.isInstancedBufferAttribute){for(let yt=0;yt<tt.locationSize;yt++)g(tt.location+yt,lt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let yt=0;yt<tt.locationSize;yt++)d(tt.location+yt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let yt=0;yt<tt.locationSize;yt++)z(tt.location+yt,_t/tt.locationSize,K,bt,_t*dt,_t/tt.locationSize*yt*dt,Et)}}else if(Q!==void 0){let bt=Q[ot];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(tt.location,bt);break;case 3:i.vertexAttrib3fv(tt.location,bt);break;case 4:i.vertexAttrib4fv(tt.location,bt);break;default:i.vertexAttrib1fv(tt.location,bt)}}}}T()}function N(){X();for(let b in n){let L=n[b];for(let R in L){let F=L[R];for(let Z in F){let it=F[Z];for(let Q in it)h(it[Q].object),delete it[Q];delete F[Z]}}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let R in L){let F=L[R];for(let Z in F){let it=F[Z];for(let Q in it)h(it[Q].object),delete it[Q];delete F[Z]}}delete n[b.id]}function p(b){for(let L in n){let R=n[L];for(let F in R){let Z=R[F];if(Z[b.id]===void 0)continue;let it=Z[b.id];for(let Q in it)h(it[Q].object),delete it[Q];delete Z[b.id]}}}function A(b){for(let L in n){let R=n[L],F=b.isInstancedMesh===!0?b.id:0,Z=R[F];if(Z!==void 0){for(let it in Z){let Q=Z[it];for(let ot in Q)h(Q[ot].object),delete Q[ot];delete Z[it]}delete R[F],Object.keys(R).length===0&&delete n[L]}}}function X(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:U,dispose:N,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:d,disableUnusedAttributes:T}}function p0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function m0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==$n&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let A=p===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Tn&&p!==An&&!A&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:T,maxVaryings:z,maxFragmentUniforms:E,maxSamples:N,samples:w}}function g0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let _=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,g=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?h(null):c();else{let T=r?0:n,z=T*4,E=g.clippingState||null;l.value=E,E=h(_,u,z,m);for(let N=0;N!==z;++N)E[N]=e[N];g.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,_){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,_!==!0||d===null){let g=m+v*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(d===null||d.length<g)&&(d=new Float32Array(g));for(let z=0,E=m;z!==v;++z,E+=4)a.copy(f[z]).applyMatrix4(T,o),a.normal.toArray(d,E),d[E+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Eu=256,_0=3,x0=20,Yu=256,Zu=16,v0=3,y0=new J,M0=new _e,tl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=y0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(M0));let d=new Fs(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=_,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Eu,Jo(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Wi?this._setSize(t.image.length===0?Eu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jo(t,!1,!1),n=Math.log2(t)-_0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=S0(),this._integrationMaterial=b0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-v0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=T0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function S0(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yu}u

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
	`)}function b0(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zu}},`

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
	`)}function T0(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x0}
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
	`)}function A0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Er||m===Rr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new Br(_.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===Er||m===Rr,v=m===Ai||m===Wi;if(_||v){let d=e.get(u),g=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new tl(i)),d=_?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let T=u.image;return _&&T&&T.height>0||v&&T&&l(T)?(n===null&&(n=new tl(i)),d=_?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===Er?u.mapping=Ai:m===Rr&&(u.mapping=Wi),u}function l(u){let m=0,_=6;for(let v=0;v<_;v++)u[v]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function w0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function E0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(_){let v=_.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function f(_){let v=_.index,d=_.attributes.position,g=0;if(d===void 0)return;let T=v!==null?v.count:d.count-1,z=d.count>=65535?ss:is,E=new z(Math.ceil(T/3)*6,1),N=E.array;if(v!==null){let p=v.array;g=v.version;for(let A=0,X=0;A<T;A+=3){let U=p[A+0],b=p[A+1],L=p[A+2];N[X++]=U,N[X++]=b,N[X++]=b,N[X++]=L,N[X++]=L,N[X++]=U}}else{g=d.version;for(let p=0,A=0;p<T;p+=3){let X=p+0,U=p+1,b=p+2;N[A++]=X,N[A++]=U,N[A++]=U,N[A++]=b,N[A++]=b,N[A++]=X}}E.version=g;let w=r.get(_);w&&t.remove(w),r.set(_,E)}function u(_){let v=r.get(_);if(v){let d=_.index;d!==null&&v.version<d.version&&f(_)}else f(_);return r.get(_)}function m(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function R0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let v=0;for(let d=0;d<m;d++)v+=u[d];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function C0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I0(i,t,e){let n=new WeakMap,s=new Ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let X=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",X)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],z=0;m===!0&&(z=1),_===!0&&(z=2),v===!0&&(z=3);let E=o.attributes.position.count*z,N=1;E>t.maxTextureSize&&(N=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let w=new Float32Array(E*N*4*f),p=new or(w,E,N,f);p.type=An,p.needsUpdate=!0;let A=z*4;for(let U=0;U<f;U++){let b=d[U],L=g[U],R=T[U],F=E*N*4*U;for(let Z=0;Z<b.count;Z++){let it=Z*A;m===!0&&(s.fromBufferAttribute(b,Z),w[F+it+0]=s.x,w[F+it+1]=s.y,w[F+it+2]=s.z,w[F+it+3]=0),_===!0&&(s.fromBufferAttribute(L,Z),w[F+it+4]=s.x,w[F+it+5]=s.y,w[F+it+6]=s.z,w[F+it+7]=0),v===!0&&(s.fromBufferAttribute(R,Z),w[F+it+8]=s.x,w[F+it+9]=s.y,w[F+it+10]=s.z,w[F+it+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new ee(E,N)},n.set(o,u),o.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function P0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var L0={[hc]:"LINEAR_TONE_MAPPING",[uc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[dc]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[pc]:"CUSTOM_TONE_MAPPING"};function D0(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ke;h.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new we([0,2,0,0,2,0],2));let f=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ze(h,f),m=new Ar(-1,1,1,-1,0,1),_=null,v=null,d=!1,g,T=null,z=[],E=!1,N=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let A=0;A<z.length;A++){let X=z[A];X.setSize&&X.setSize(w,p)}},this.setEffects=function(w){z=w,E=z.length>0&&z[0].isRenderPass===!0;let p=a.width,A=a.height;z.length>0&&o===null&&(o=new Cn(p,A,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(p,A,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let X=s===!0&&z.some(U=>U.needsDepthTexture===!0);X!==(a.depthTexture!==null)&&(X===!0&&c===null&&(c=new Si(p,A),r===!0&&(c.format=ai,c.type=hs)),a.dispose(),a.depthTexture=X?c:null,a.resolveDepthBuffer=X,a.storeMultisampledDepthBuffer=X);for(let U=0;U<z.length;U++){let b=z[U];b.setSize&&b.setSize(p,A),X&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(w,p){if(d||w.toneMapping===ri&&z.length===0)return!1;if(T=p,p!==null){let A=p.width,X=p.height;(a.width!==A||a.height!==X)&&this.setSize(A,X)}return E===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=ri,!0},this.hasRenderPass=function(){return E},this.end=function(w){w.toneMapping=g,d=!0;let p=performance.now(),A=(p-N)/1e3;N=p;let X=a,U=o;for(let b=0;b<z.length;b++){let L=z[b];L.enabled!==!1&&(L.render(w,U,X,A),L.needsSwap!==!1&&(X=U,U=U===o?l:o))}if(_!==w.outputColorSpace||v!==w.toneMapping){_=w.outputColorSpace,v=w.toneMapping,f.defines={},Ae.getTransfer(_)===Oe&&(f.defines.SRGB_TRANSFER="");let b=L0[v];b&&(f.defines[b]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=X.texture,w.setRenderTarget(T),w.render(u,m),T=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ju=new Sn,$u=new Si(1,1),Ku=new dr(1),Qu=new or,ju=new Fa,tf=new fr,Ru=[],Cu=[],Iu=new Float32Array(16),Pu=new Float32Array(9),Lu=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),on(e,n)}}function z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Pu.set(n),i.uniformMatrix3fv(this.addr,!1,Pu),on(e,n)}}function k0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),on(e,n)}}function G0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function X0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function il(i){return i.version===0&&(i.compareFunction=Rc,i.needsUpdate=!0),i}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=il($u):r=Ju,e.setTexture2D(t||r,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ju,s)}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=il(Ku):r=tf,e.setTextureCube(t||r,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qu,s)}function j0(i){switch(i){case 5126:return N0;case 35664:return U0;case 35665:return F0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return k0;case 5124:case 35670:return G0;case 35667:case 35671:return V0;case 35668:case 35672:return H0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Q0}}function tg(i,t){i.uniform1fv(this.addr,t)}function eg(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function ng(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function ig(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function sg(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ag(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function lg(i,t){i.uniform2iv(this.addr,t)}function cg(i,t){i.uniform3iv(this.addr,t)}function hg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function dg(i,t){i.uniform3uiv(this.addr,t)}function pg(i,t){i.uniform4uiv(this.addr,t)}function mg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=il($u):a=Ju;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ju,r[a])}function _g(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=il(Ku):a=tf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function xg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qu,r[a])}function vg(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function yg(i,t,e){let n=i.name,s=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Du(e,c===void 0?new Xc(o,i,t):new qc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Yc(o),Du(e,f)),e=f}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mg=37297,Sg=0;function bg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Uu=new ge;function Tg(i){Ae._getMatrix(Uu,Ae.workingColorSpace,i);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bg(i.getShaderSource(t),o)}else return r}function Ag(i,t){let e=Tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wg={[hc]:"Linear",[uc]:"Reinhard",[fc]:"Cineon",[dc]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[pc]:"Custom"};function Eg(i,t){let e=wg[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ko=new J;function Rg(){Ae.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Or(i){return i!==""}function Ou(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(Lg,Dg)}function Dg(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(i){return i.replace(Ng,Ug)}function Ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Fg={[as]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Og(i){return Fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bg={[Wi]:"ENVMAP_MODE_REFRACTION"};function zg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kg={[co]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function Gg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kg[i.combine]||"ENVMAP_BLENDING_NONE"}function Vg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Og(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zg(e),f=Gg(e),u=Cg(e),m=Ig(r),_=s.createProgram(),v,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),d.length>0&&(d+=`
`)):(v=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),d=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Me.tonemapping_pars_fragment:"",e.toneMapping!==ri?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=Zc(a),a=Ou(a,e),a=Bu(a,e),o=Zc(o),o=Ou(o,e),o=Bu(o,e),a=zu(a),o=zu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=g+v+a,z=g+d+o,E=Nu(s,s.VERTEX_SHADER,T),N=Nu(s,s.FRAGMENT_SHADER,z);s.attachShader(_,E),s.attachShader(_,N),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(U){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(E)||"",R=s.getShaderInfoLog(N)||"",F=b.trim(),Z=L.trim(),it=R.trim(),Q=!0,ot=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,N);else{let tt=Fu(s,E,"vertex"),lt=Fu(s,N,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+tt+`
`+lt)}else F!==""?de("WebGLProgram: Program Info Log:",F):(Z===""||it==="")&&(ot=!1);ot&&(U.diagnostics={runnable:Q,programLog:F,vertexShader:{log:Z,prefix:v},fragmentShader:{log:it,prefix:d}})}s.deleteShader(E),s.deleteShader(N),p=new ks(s,_),A=Pg(s,_)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(_,Mg)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=N,this}var Hg=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=Hg++,this.code=t,this.usedTimes=0}};function Wg(i){return i===Xi||i===Dr||i===Nr}function Xg(i,t,e,n,s,r){let a=new lr,o=new Jc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,A,X,U,b,L){let R=U.fog,F=b.geometry,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?U.environment:null,it=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Q=t.get(p.envMap||Z,it),ot=u[p.type],tt=n.precision;p.precision!==null&&(tt=n.getMaxPrecision(p.precision),tt!==p.precision&&de("WebGLProgram.getParameters:",p.precision,"not supported, using",tt,"instead."));let lt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,bt=lt!==void 0?lt.length:0,_t=0;F.morphAttributes.position!==void 0&&(_t=1),F.morphAttributes.normal!==void 0&&(_t=2),F.morphAttributes.color!==void 0&&(_t=3);let ct,H,K,dt;if(ot){let Gt=li[ot];ct=Gt.vertexShader,H=Gt.fragmentShader}else{ct=p.vertexShader,H=p.fragmentShader;let Gt=o.getVertexShaderStage(p),Kt=o.getFragmentShaderStage(p);o.update(p,Gt,Kt),K=Gt.id,dt=Kt.id}let Et=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Vt=b.isInstancedMesh===!0,jt=b.isBatchedMesh===!0,Xt=!!p.map,ie=!!p.matcap,ye=!!Q,ce=ye&&Q.isPMREMTexture===!0,De=!!p.aoMap,te=!!p.lightMap,pe=!!p.bumpMap&&p.wireframe===!1,Re=!!p.normalMap,He=!!p.displacementMap,qe=!!p.emissiveMap,Qe=!!p.metalnessMap,cn=!!p.roughnessMap,pn=p.anisotropy>0,$=p.clearcoat>0,nn=p.diffuseRoughness>0,Pe=p.dispersion>0,Te=p.retroreflectivity>0,Ft=p.iridescence>0,Se=p.sheen>0,$t=p.transmission>0,ne=pn&&!!p.anisotropyMap,P=$&&!!p.clearcoatMap,y=$&&!!p.clearcoatNormalMap,rt=$&&!!p.clearcoatRoughnessMap,Tt=nn&&!!p.diffuseRoughnessMap,vt=Ft&&!!p.iridescenceMap,Dt=Ft&&!!p.iridescenceThicknessMap,Ut=Se&&!!p.sheenColorMap,pt=Se&&!!p.sheenRoughnessMap,gt=!!p.specularMap,Ot=!!p.specularColorMap,Zt=!!p.specularIntensityMap,V=$t&&!!p.transmissionMap,ft=$t&&!!p.thicknessMap,At=!!p.gradientMap,Nt=!!p.alphaMap,zt=p.alphaTest>0,kt=!!p.alphaHash,ae=!!p.extensions,wt=ri;p.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(wt=i.toneMapping);let oe=ce?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Jt={shaderID:ot,shaderType:p.type,shaderName:p.name,vertexShader:ct,fragmentShader:H,defines:p.defines,customVertexShaderID:K,customFragmentShaderID:dt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:tt,batching:jt,batchingColor:jt&&b._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&b.instanceColor!==null,instancingMorph:Vt&&b.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Xt,matcap:ie,envMap:ye,envMapMode:ye&&Q.mapping,envMapPMREM:ce,envMapMaxLod:ce?oe.length-1:null,envMapSize:ce?oe[0].width:null,aoMap:De,lightMap:te,bumpMap:pe,normalMap:Re,displacementMap:He,emissiveMap:qe,normalMapObjectSpace:Re&&p.normalMapType===lu,normalMapTangentSpace:Re&&p.normalMapType===Zo,packedNormalMap:Re&&p.normalMapType===Zo&&Wg(p.normalMap.format),metalnessMap:Qe,roughnessMap:cn,anisotropy:pn,anisotropyMap:ne,clearcoat:$,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:rt,diffuseRoughness:nn,diffuseRoughnessMap:Tt,dispersion:Pe,retroreflection:Te,iridescence:Ft,iridescenceMap:vt,iridescenceThicknessMap:Dt,sheen:Se,sheenColorMap:Ut,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Ot,specularIntensityMap:Zt,transmission:$t,transmissionMap:V,thicknessMap:ft,gradientMap:At,opaque:p.transparent===!1&&p.blending===Bs&&p.alphaToCoverage===!1,alphaMap:Nt,alphaTest:zt,alphaHash:kt,combine:p.combine,mapUv:Xt&&m(p.map.channel),aoMapUv:De&&m(p.aoMap.channel),lightMapUv:te&&m(p.lightMap.channel),bumpMapUv:pe&&m(p.bumpMap.channel),normalMapUv:Re&&m(p.normalMap.channel),displacementMapUv:He&&m(p.displacementMap.channel),emissiveMapUv:qe&&m(p.emissiveMap.channel),metalnessMapUv:Qe&&m(p.metalnessMap.channel),roughnessMapUv:cn&&m(p.roughnessMap.channel),anisotropyMapUv:ne&&m(p.anisotropyMap.channel),clearcoatMapUv:P&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:pt&&m(p.sheenRoughnessMap.channel),specularMapUv:gt&&m(p.specularMap.channel),specularColorMapUv:Ot&&m(p.specularColorMap.channel),specularIntensityMapUv:Zt&&m(p.specularIntensityMap.channel),transmissionMapUv:V&&m(p.transmissionMap.channel),thicknessMapUv:ft&&m(p.thicknessMap.channel),alphaMapUv:Nt&&m(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Re||pn),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!F.attributes.uv&&(Xt||Nt),fog:!!R,useFog:p.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&Re===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:_t,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Xt&&p.map.isVideoTexture===!0&&Ae.getTransfer(p.map.colorSpace)===Oe,decodeVideoTextureEmissive:qe&&p.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(p.emissiveMap.colorSpace)===Oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===_n,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ae&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&p.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function v(p){let A=[];if(p.shaderID?A.push(p.shaderID):(A.push(p.customVertexShaderID),A.push(p.customFragmentShaderID)),p.defines!==void 0)for(let X in p.defines)A.push(X),A.push(p.defines[X]);return p.isRawShaderMaterial===!1&&(d(A,p),g(A,p)),A.push(p.customProgramCacheKey),A.join()}function d(p,A){p.push(A.precision),p.push(A.outputColorSpace),p.push(A.envMapMode),p.push(A.envMapPMREM),p.push(A.envMapMaxLod),p.push(A.envMapSize),p.push(A.mapUv),p.push(A.alphaMapUv),p.push(A.lightMapUv),p.push(A.aoMapUv),p.push(A.bumpMapUv),p.push(A.normalMapUv),p.push(A.displacementMapUv),p.push(A.emissiveMapUv),p.push(A.metalnessMapUv),p.push(A.roughnessMapUv),p.push(A.anisotropyMapUv),p.push(A.clearcoatMapUv),p.push(A.clearcoatNormalMapUv),p.push(A.clearcoatRoughnessMapUv),p.push(A.diffuseRoughnessMapUv),p.push(A.iridescenceMapUv),p.push(A.iridescenceThicknessMapUv),p.push(A.sheenColorMapUv),p.push(A.sheenRoughnessMapUv),p.push(A.specularMapUv),p.push(A.specularColorMapUv),p.push(A.specularIntensityMapUv),p.push(A.transmissionMapUv),p.push(A.thicknessMapUv),p.push(A.combine),p.push(A.fogExp2),p.push(A.sizeAttenuation),p.push(A.morphTargetsCount),p.push(A.numSunLights),p.push(A.numDirLights),p.push(A.numPointLights),p.push(A.numSpotLights),p.push(A.numSpotLightMaps),p.push(A.numHemiLights),p.push(A.numRectAreaLights),p.push(A.numSunLightShadows),p.push(A.numDirLightShadows),p.push(A.numPointLightShadows),p.push(A.numSpotLightShadows),p.push(A.numSpotLightShadowsWithMaps),p.push(A.numLightProbeGrids),p.push(A.shadowMapType),p.push(A.toneMapping),p.push(A.numClippingPlanes),p.push(A.numClipIntersection),p.push(A.depthPacking)}function g(p,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function T(p){let A=u[p.type],X;if(A){let U=li[A];X=Mu.clone(U.uniforms)}else X=p.uniforms;return X}function z(p,A){let X=h.get(A);return X!==void 0?++X.usedTimes:(X=new Vg(i,A,p,s),c.push(X),h.set(A,X)),X}function E(p){if(--p.usedTimes===0){let A=c.indexOf(p);c[A]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function N(p){o.remove(p)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:T,acquireProgram:z,releaseProgram:E,releaseShaderCache:N,programs:c,dispose:w}}function qg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,v,d,g){let T=i[t];return T===void 0?(T={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:d,group:g},i[t]=T):(T.id=u.id,T.object=u,T.geometry=m,T.material=_,T.materialVariant=a(u),T.groupOrder=v,T.renderOrder=u.renderOrder,T.z=d,T.group=g),t++,T}function l(u,m,_,v,d,g,T){T.reversedDepth===!0&&(d=-d);let z=o(u,m,_,v,d,g);_.transmission>0?n.push(z):_.transparent===!0?s.push(z):e.push(z)}function c(u,m,_,v,d,g){let T=o(u,m,_,v,d,g);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,m){e.length>1&&e.sort(u||Yg),n.length>1&&n.sort(m||Gu),s.length>1&&s.sort(m||Gu)}function f(){for(let u=t,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vu,i.set(n,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new _e};break;case"SpotLight":e={position:new J,direction:new J,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kg=0;function Qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jg(i){let t=new Jg,e=$g(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new Ge,a=new Ge;function o(c){let h=0,f=0,u=0,m=0,_=0,v=0,d=0,g=0,T=0,z=0,E=0,N=0,w=0,p=0,A=0,X=0;c.sort(Qg);for(let b=0,L=c.length;b<L;b++){let R=c[b],F=R.color,Z=R.intensity,it=R.distance,Q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Xi?Q=R.shadow.map.texture:Q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*Z,f+=F.g*Z,u+=F.b*Z;else if(R.isSunLight){let ot=t.get(R);if(ot.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,lt=e.get(R);lt.shadowIntensity=tt.intensity,lt.shadowBias=tt.bias,lt.shadowNormalBias=tt.normalBias,lt.shadowRadius=tt.radius,lt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[_]=lt,n.sunShadowMap[_]=Q;let bt=tt.getViewportCount();for(let _t=0;_t<bt;_t++)n.sunShadowMatrix[v+_t]=tt.getMatrix(_t),n.sunShadowCascade[v+_t]=tt._cascadeData[_t];v+=bt,_++}n.sun[m]=ot,m++}else if(R.isDirectionalLight){let ot=t.get(R);if(ot.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,lt=e.get(R);lt.shadowIntensity=tt.intensity,lt.shadowBias=tt.bias,lt.shadowNormalBias=tt.normalBias,lt.shadowRadius=tt.radius,lt.shadowMapSize=tt.mapSize,n.directionalShadow[d]=lt,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=R.shadow.matrix,N++}n.directional[d]=ot,d++}else if(R.isSpotLight){let ot=t.get(R);ot.position.setFromMatrixPosition(R.matrixWorld),ot.color.copy(F).multiplyScalar(Z),ot.distance=it,ot.coneCos=Math.cos(R.angle),ot.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),ot.decay=R.decay,n.spot[T]=ot;let tt=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,tt.updateMatrices(R),R.castShadow&&X++),n.spotLightMatrix[T]=tt.matrix,R.castShadow){let lt=e.get(R);lt.shadowIntensity=tt.intensity,lt.shadowBias=tt.bias,lt.shadowNormalBias=tt.normalBias,lt.shadowRadius=tt.radius,lt.shadowMapSize=tt.mapSize,n.spotShadow[T]=lt,n.spotShadowMap[T]=Q,p++}T++}else if(R.isRectAreaLight){let ot=t.get(R);ot.color.copy(F).multiplyScalar(Z),ot.halfWidth.set(R.width*.5,0,0),ot.halfHeight.set(0,R.height*.5,0),n.rectArea[z]=ot,z++}else if(R.isPointLight){let ot=t.get(R);if(ot.color.copy(R.color).multiplyScalar(R.intensity),ot.distance=R.distance,ot.decay=R.decay,R.castShadow){let tt=R.shadow,lt=e.get(R);lt.shadowIntensity=tt.intensity,lt.shadowBias=tt.bias,lt.shadowNormalBias=tt.normalBias,lt.shadowRadius=tt.radius,lt.shadowMapSize=tt.mapSize,lt.shadowCameraNear=tt.camera.near,lt.shadowCameraFar=tt.camera.far,n.pointShadow[g]=lt,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=ot,g++}else if(R.isHemisphereLight){let ot=t.get(R);ot.skyColor.copy(R.color).multiplyScalar(Z),ot.groundColor.copy(R.groundColor).multiplyScalar(Z),n.hemi[E]=ot,E++}}z>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==m||U.directionalLength!==d||U.pointLength!==g||U.spotLength!==T||U.rectAreaLength!==z||U.hemiLength!==E||U.numSunShadows!==_||U.numDirectionalShadows!==N||U.numPointShadows!==w||U.numSpotShadows!==p||U.numSpotMaps!==A)&&(n.sun.length=m,n.directional.length=d,n.spot.length=T,n.rectArea.length=z,n.point.length=g,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+A-X,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=X,U.sunLength=m,U.directionalLength=d,U.pointLength=g,U.spotLength=T,U.rectAreaLength=z,U.hemiLength=E,U.numSunShadows=_,U.numDirectionalShadows=N,U.numPointShadows=w,U.numSpotShadows=p,U.numSpotMaps=A,n.version=Kg++)}function l(c,h){let f=0,u=0,m=0,_=0,v=0,d=0,g=h.matrixWorldInverse;for(let T=0,z=c.length;T<z;T++){let E=c[T];if(E.isSunLight){let N=n.sun[f];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let N=n.directional[u];N.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(g),u++}else if(E.isSpotLight){let N=n.spot[_];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(g),N.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(g),_++}else if(E.isRectAreaLight){let N=n.rectArea[v];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let N=n.point[m];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(g),m++}else if(E.isHemisphereLight){let N=n.hemi[d];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:n}}function Hu(i){let t=new jg(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hu(i),t.set(s,[o])):r>=a.length?(o=new Hu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`,i_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],s_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Wu=new Ge,Fr=new J,Hc=new J;function r_(i,t,e){let n=new Oi,s=new ee,r=new ee,a=new Ve,o=new Za,l=new Ja,c={},h=e.maxTextureSize,f={[Hi]:rn,[rn]:Hi,[_n]:_n},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ke;_.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(_,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let g=this.type;this.render=function(w,p,A){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===zh&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let X=i.getRenderTarget(),U=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),L=i.state;L.setBlending(os),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=g!==this.type;R&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Z=>Z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Z=w.length;F<Z;F++){let it=w[F],Q=it.shadow;if(Q===void 0){de("WebGLShadowMap:",it,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ot=Q.getFrameExtents();s.multiply(ot),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,Q.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=tt,Q.map===null||R===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Os){if(it.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Cn(s.x,s.y,{format:Xi,type:Jn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),Q.map.texture.name=it.name+".shadowMap",Q.map.depthTexture=new Si(s.x,s.y,An),Q.map.depthTexture.name=it.name+".shadowMapDepth",Q.map.depthTexture.format=ni,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=$e,Q.map.depthTexture.magFilter=$e}else it.isPointLight?(Q.map=new Br(s.x),Q.map.depthTexture=new dr(s.x,Zn)):(Q.map=new Cn(s.x,s.y),Q.map.depthTexture=new Si(s.x,s.y,Zn)),Q.map.depthTexture.name=it.name+".shadowMap",Q.map.depthTexture.format=ni,this.type===as?(Q.map.depthTexture.compareFunction=tt?Ec:wc,Q.map.depthTexture.minFilter=Mn,Q.map.depthTexture.magFilter=Mn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=$e,Q.map.depthTexture.magFilter=$e);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let lt=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();it.isPointLight!==!0&&Q.updateMatrices(it,A);let bt=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:A.layers;for(let _t=0;_t<lt;_t++){let ct=Q.getCamera(_t);if(it.isPointLight){let H=Q.camera,K=Q.matrix,dt=it.distance||H.far;dt!==H.far&&(H.far=dt,H.updateProjectionMatrix()),Fr.setFromMatrixPosition(it.matrixWorld),H.position.copy(Fr),Hc.copy(H.position),Hc.add(i_[_t]),H.up.copy(s_[_t]),H.lookAt(Hc),H.updateMatrixWorld(),K.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Wu.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Wu,H.coordinateSystem,H.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(Q.map),i.clear());let H=Q.getViewport(_t);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),L.viewport(a)}n=Q.getFrustum(_t),E(p,A,ct,it,bt,this.type)}Q.isPointLightShadow!==!0&&this.type===Os&&T(Q,A),Q.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(X,U,b)};function T(w,p){let A=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Cn(s.x,s.y,{format:Xi,type:Jn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,A,u,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,A,m,v,null)}function z(w,p,A,X){let U=null,b=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)U=b;else if(U=A.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let L=U.uuid,R=p.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let Z=F[R];Z===void 0&&(Z=U.clone(),F[R]=Z,p.addEventListener("dispose",N)),U=Z}if(U.visible=p.visible,U.wireframe=p.wireframe,X===Os?U.side=p.shadowSide!==null?p.shadowSide:p.side:U.side=p.shadowSide!==null?p.shadowSide:f[p.side],U.alphaMap=p.alphaMap,U.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,U.map=p.map,U.clipShadows=p.clipShadows,U.clippingPlanes=p.clippingPlanes,U.clipIntersection=p.clipIntersection,U.displacementMap=p.displacementMap,U.displacementScale=p.displacementScale,U.displacementBias=p.displacementBias,U.wireframeLinewidth=p.wireframeLinewidth,U.linewidth=p.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let L=i.properties.get(U);L.light=A}return U}function E(w,p,A,X,U,b){if(w.visible===!1)return;if(w.layers.test(U)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Os)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let F=t.update(w),Z=w.material;if(Array.isArray(Z)){let it=F.groups;for(let Q=0,ot=it.length;Q<ot;Q++){let tt=it[Q],lt=Z[tt.materialIndex];if(lt&&lt.visible){let bt=z(w,lt,X,b);w.onBeforeShadow(i,w,p,A,F,bt,tt),i.renderBufferDirect(A,null,F,bt,w,tt),w.onAfterShadow(i,w,p,A,F,bt,tt)}}}else if(Z.visible){let it=z(w,Z,X,b);w.onBeforeShadow(i,w,p,A,F,it,null),i.renderBufferDirect(A,null,F,it,w,null),w.onAfterShadow(i,w,p,A,F,it,null)}}let R=w.children;for(let F=0,Z=R.length;F<Z;F++)E(R[F],p,A,X,U,b)}function N(w){w.target.removeEventListener("dispose",N);for(let A in c){let X=c[A],U=w.target.uuid;U in X&&(X[U].dispose(),delete X[U])}}}function a_(i,t){function e(){let V=!1,ft=new Ve,At=null,Nt=new Ve(0,0,0,0);return{setMask:function(zt){At!==zt&&!V&&(i.colorMask(zt,zt,zt,zt),At=zt)},setLocked:function(zt){V=zt},setClear:function(zt,kt,ae,wt,oe){oe===!0&&(zt*=wt,kt*=wt,ae*=wt),ft.set(zt,kt,ae,wt),Nt.equals(ft)===!1&&(i.clearColor(zt,kt,ae,wt),Nt.copy(ft))},reset:function(){V=!1,At=null,Nt.set(-1,0,0,0)}}}function n(){let V=!1,ft=!1,At=null,Nt=null,zt=null;return{setReversed:function(kt){if(ft!==kt){let ae=t.get("EXT_clip_control");kt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),ft=kt;let wt=zt;zt=null,this.setClear(wt)}},getReversed:function(){return ft},setTest:function(kt){kt?yt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(kt){At!==kt&&!V&&(i.depthMask(kt),At=kt)},setFunc:function(kt){if(ft&&(kt=vu[kt]),Nt!==kt){switch(kt){case Ta:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=kt}},setLocked:function(kt){V=kt},setClear:function(kt){zt!==kt&&(zt=kt,ft&&(kt=1-kt),i.clearDepth(kt))},reset:function(){V=!1,At=null,Nt=null,zt=null,ft=!1}}}function s(){let V=!1,ft=null,At=null,Nt=null,zt=null,kt=null,ae=null,wt=null,oe=null;return{setTest:function(Jt){V||(Jt?yt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Jt){ft!==Jt&&!V&&(i.stencilMask(Jt),ft=Jt)},setFunc:function(Jt,Gt,Kt){(At!==Jt||Nt!==Gt||zt!==Kt)&&(i.stencilFunc(Jt,Gt,Kt),At=Jt,Nt=Gt,zt=Kt)},setOp:function(Jt,Gt,Kt){(kt!==Jt||ae!==Gt||wt!==Kt)&&(i.stencilOp(Jt,Gt,Kt),kt=Jt,ae=Gt,wt=Kt)},setLocked:function(Jt){V=Jt},setClear:function(Jt){oe!==Jt&&(i.clearStencil(Jt),oe=Jt)},reset:function(){V=!1,ft=null,At=null,Nt=null,zt=null,kt=null,ae=null,wt=null,oe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,_=[],v=null,d=!1,g=null,T=null,z=null,E=null,N=null,w=null,p=null,A=new _e(0,0,0),X=0,U=!1,b=null,L=null,R=null,F=null,Z=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ot=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Q=ot>=1):tt.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Q=ot>=2);let lt=null,bt={},_t=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),H=new Ve().fromArray(_t),K=new Ve().fromArray(ct);function dt(V,ft,At,Nt){let zt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(V,kt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<At;ae++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(ft+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return kt}let Et={};Et[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(Rs),Re(!1),He(sc),yt(i.CULL_FACE),te(os);function yt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Vt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function jt(V,ft){return V===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ft&&u[i.READ_FRAMEBUFFER]===ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ft),u[i.DRAW_FRAMEBUFFER]=ft,u[i.READ_FRAMEBUFFER]=ft,!0):u[V]===ft?!1:(i.bindFramebuffer(V,ft),u[V]=ft,!0)}function Xt(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),u[V]||null}function ie(V,ft){let At=_,Nt=!1;if(V){At=m.get(ft),At===void 0&&(At=[],m.set(ft,At));let zt=V.textures;if(At.length!==zt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,ae=zt.length;kt<ae;kt++)At[kt]=i.COLOR_ATTACHMENT0+kt;At.length=zt.length,Nt=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(At)}function ye(V){return v!==V?(i.useProgram(V),v=V,!0):!1}let ce={[ls]:i.FUNC_ADD,[Gh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};ce[Hh]=i.MIN,ce[Wh]=i.MAX;let De={[Xh]:i.ZERO,[qh]:i.ONE,[Yh]:i.SRC_COLOR,[lc]:i.SRC_ALPHA,[jh]:i.SRC_ALPHA_SATURATE,[Kh]:i.DST_COLOR,[Jh]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[Qh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[tu]:i.CONSTANT_COLOR,[eu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function te(V,ft,At,Nt,zt,kt,ae,wt,oe,Jt){if(V===os){d===!0&&(Vt(i.BLEND),d=!1);return}if(d===!1&&(yt(i.BLEND),d=!0),V!==kh){if(V!==g||Jt!==U){if((T!==ls||N!==ls)&&(i.blendEquation(i.FUNC_ADD),T=ls,N=ls),Jt)switch(V){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",V);break}else switch(V){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",V);break}z=null,E=null,w=null,p=null,A.set(0,0,0),X=0,g=V,U=Jt}return}zt=zt||ft,kt=kt||At,ae=ae||Nt,(ft!==T||zt!==N)&&(i.blendEquationSeparate(ce[ft],ce[zt]),T=ft,N=zt),(At!==z||Nt!==E||kt!==w||ae!==p)&&(i.blendFuncSeparate(De[At],De[Nt],De[kt],De[ae]),z=At,E=Nt,w=kt,p=ae),(wt.equals(A)===!1||oe!==X)&&(i.blendColor(wt.r,wt.g,wt.b,oe),A.copy(wt),X=oe),g=V,U=!1}function pe(V,ft){V.side===_n?Vt(i.CULL_FACE):yt(i.CULL_FACE);let At=V.side===rn;ft&&(At=!At),Re(At),V.blending===Bs&&V.transparent===!1?te(os):te(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Nt=V.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Qe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function He(V){V!==Oh?(yt(i.CULL_FACE),V!==L&&(V===sc?i.cullFace(i.BACK):V===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),L=V}function qe(V){V!==R&&(Q&&i.lineWidth(V),R=V)}function Qe(V,ft,At){V?(yt(i.POLYGON_OFFSET_FILL),(F!==ft||Z!==At)&&(F=ft,Z=At,a.getReversed()&&(ft=-ft,At=-At),i.polygonOffset(ft,At))):Vt(i.POLYGON_OFFSET_FILL)}function cn(V){V?yt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function pn(V){V===void 0&&(V=i.TEXTURE0+it-1),lt!==V&&(i.activeTexture(V),lt=V)}function $(V,ft,At){At===void 0&&(lt===null?At=i.TEXTURE0+it-1:At=lt);let Nt=bt[At];Nt===void 0&&(Nt={type:void 0,texture:void 0},bt[At]=Nt),(Nt.type!==V||Nt.texture!==ft)&&(lt!==At&&(i.activeTexture(At),lt=At),i.bindTexture(V,ft||Et[V]),Nt.type=V,Nt.texture=ft)}function nn(){let V=bt[lt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(V){fe("WebGLState:",V)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(V){fe("WebGLState:",V)}}function Ft(){try{i.texSubImage2D(...arguments)}catch(V){fe("WebGLState:",V)}}function Se(){try{i.texSubImage3D(...arguments)}catch(V){fe("WebGLState:",V)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(V){fe("WebGLState:",V)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(V){fe("WebGLState:",V)}}function P(){try{i.texStorage2D(...arguments)}catch(V){fe("WebGLState:",V)}}function y(){try{i.texStorage3D(...arguments)}catch(V){fe("WebGLState:",V)}}function rt(){try{i.texImage2D(...arguments)}catch(V){fe("WebGLState:",V)}}function Tt(){try{i.texImage3D(...arguments)}catch(V){fe("WebGLState:",V)}}function vt(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function Dt(V,ft){f[V]!==ft&&(i.pixelStorei(V,ft),f[V]=ft)}function Ut(V){H.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),H.copy(V))}function pt(V){K.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function gt(V,ft){let At=c.get(ft);At===void 0&&(At=new WeakMap,c.set(ft,At));let Nt=At.get(V);Nt===void 0&&(Nt=i.getUniformBlockIndex(ft,V.name),i.uniformBlockBinding(ft,Nt,Nt),At.set(V,Nt))}function Ot(V,ft,At){let zt=c.get(ft).get(V);l[zt]!==At&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,At),l[zt]=At)}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},lt=null,bt={},u={},l={},m=new WeakMap,_=[],v=null,d=!1,g=null,T=null,z=null,E=null,N=null,w=null,p=null,A=new _e(0,0,0),X=0,U=!1,b=null,L=null,R=null,F=null,Z=null,H.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Vt,bindFramebuffer:jt,getBoundFramebuffer:Xt,drawBuffers:ie,useProgram:ye,setBlending:te,setMaterial:pe,setFlipSided:Re,setCullFace:He,setLineWidth:qe,setPolygonOffset:Qe,setScissorTest:cn,activeTexture:pn,bindTexture:$,unbindTexture:nn,compressedTexImage2D:Pe,compressedTexImage3D:Te,texImage2D:rt,texImage3D:Tt,pixelStorei:Dt,getParameter:vt,updateUBOMapping:gt,uniformBlockBinding:Ot,texStorage2D:P,texStorage3D:y,texSubImage2D:Ft,texSubImage3D:Se,compressedTexSubImage2D:$t,compressedTexSubImage3D:ne,scissor:Ut,viewport:pt,reset:Zt}}function o_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,f=new Set,u,m=new WeakMap,_=new Set,v=new FinalizationRegistry(P=>_.delete(P)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return d?new OffscreenCanvas(P,y):ar("canvas")}function T(P,y,rt){let Tt=1,vt=ne(P);if((vt.width>rt||vt.height>rt)&&(Tt=rt/Math.max(vt.width,vt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Dt=Math.floor(Tt*vt.width),Ut=Math.floor(Tt*vt.height);u===void 0&&(u=g(Dt,Ut));let pt=y?g(Dt,Ut):u;return pt.width=Dt,pt.height=Ut,pt.getContext("2d").drawImage(P,0,0,Dt,Ut),de("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Dt+"x"+Ut+")."),pt}else return"data"in P&&de("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),P;return P}function z(P){return P.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function E(P){i.generateMipmap(P)}function N(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,y,rt,Tt,vt,Dt=!1){if(P!==null){if(i[P]!==void 0)return i[P];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ut;Tt&&(Ut=t.get("EXT_texture_norm16"),Ut||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=y;if(y===i.RED&&(rt===i.FLOAT&&(pt=i.R32F),rt===i.HALF_FLOAT&&(pt=i.R16F),rt===i.UNSIGNED_BYTE&&(pt=i.R8),rt===i.UNSIGNED_SHORT&&Ut&&(pt=Ut.R16_EXT),rt===i.SHORT&&Ut&&(pt=Ut.R16_SNORM_EXT)),y===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(pt=i.R8UI),rt===i.UNSIGNED_SHORT&&(pt=i.R16UI),rt===i.UNSIGNED_INT&&(pt=i.R32UI),rt===i.BYTE&&(pt=i.R8I),rt===i.SHORT&&(pt=i.R16I),rt===i.INT&&(pt=i.R32I)),y===i.RG&&(rt===i.FLOAT&&(pt=i.RG32F),rt===i.HALF_FLOAT&&(pt=i.RG16F),rt===i.UNSIGNED_BYTE&&(pt=i.RG8),rt===i.UNSIGNED_SHORT&&Ut&&(pt=Ut.RG16_EXT),rt===i.SHORT&&Ut&&(pt=Ut.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(pt=i.RG8UI),rt===i.UNSIGNED_SHORT&&(pt=i.RG16UI),rt===i.UNSIGNED_INT&&(pt=i.RG32UI),rt===i.BYTE&&(pt=i.RG8I),rt===i.SHORT&&(pt=i.RG16I),rt===i.INT&&(pt=i.RG32I)),y===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),rt===i.UNSIGNED_INT&&(pt=i.RGB32UI),rt===i.BYTE&&(pt=i.RGB8I),rt===i.SHORT&&(pt=i.RGB16I),rt===i.INT&&(pt=i.RGB32I)),y===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),rt===i.UNSIGNED_INT&&(pt=i.RGBA32UI),rt===i.BYTE&&(pt=i.RGBA8I),rt===i.SHORT&&(pt=i.RGBA16I),rt===i.INT&&(pt=i.RGBA32I)),y===i.RGB&&(rt===i.UNSIGNED_SHORT&&Ut&&(pt=Ut.RGB16_EXT),rt===i.SHORT&&Ut&&(pt=Ut.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),y===i.RGBA){let gt=Dt?rr:Ae.getTransfer(vt);rt===i.FLOAT&&(pt=i.RGBA32F),rt===i.HALF_FLOAT&&(pt=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(pt=gt===Oe?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&Ut&&(pt=Ut.RGBA16_EXT),rt===i.SHORT&&Ut&&(pt=Ut.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function p(P,y){let rt;return P?y===null||y===Zn||y===hs?rt=i.DEPTH24_STENCIL8:y===An?rt=i.DEPTH32F_STENCIL8:y===zs&&(rt=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Zn||y===hs?rt=i.DEPTH_COMPONENT24:y===An?rt=i.DEPTH_COMPONENT32F:y===zs&&(rt=i.DEPTH_COMPONENT16),rt}function A(P,y){return z(P)===!0||P.isFramebufferTexture&&P.minFilter!==$e&&P.minFilter!==Mn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function X(P){let y=new WeakRef(P);n.get(P).__ref=y,_.add(y),v.register(P,y,y)}function U(P){let y=n.get(P).__ref;y!==void 0&&(_.delete(y),v.unregister(y))}function b(P){R(P.target)}function L(P){F(P.target)}function R(P){P.removeEventListener("dispose",b),U(P),it(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function F(P){P.removeEventListener("dispose",L),U(P),ot(P)}function Z(){for(let P of _){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):R(y))}_.clear(),f.clear()}function it(P){let y=n.get(P);if(y.__webglInit===void 0)return;let rt=P.source,Tt=m.get(rt);if(Tt){let vt=Tt[y.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&Q(P),Object.keys(Tt).length===0&&m.delete(rt)}n.remove(P)}function Q(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let rt=P.source,Tt=m.get(rt);delete Tt[y.__cacheKey],a.memory.textures--}function ot(P){let y=n.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let rt=P.depthTexture;if(rt&&rt.renderTarget===P&&R(rt),P.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(y.__webglFramebuffer[vt]))for(let Dt=0;Dt<y.__webglFramebuffer[vt].length;Dt++)i.deleteFramebuffer(y.__webglFramebuffer[vt][Dt]);else i.deleteFramebuffer(y.__webglFramebuffer[vt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[vt])}else{if(Array.isArray(y.__webglFramebuffer))for(let vt=0;vt<y.__webglFramebuffer.length;vt++)i.deleteFramebuffer(y.__webglFramebuffer[vt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let vt=0;vt<y.__webglColorRenderbuffer.length;vt++)y.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[vt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Tt=P.textures;for(let vt=0,Dt=Tt.length;vt<Dt;vt++){let Ut=n.get(Tt[vt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(Tt[vt])}n.remove(P)}let tt=0;function lt(){tt=0}function bt(){return tt}function _t(P){tt=P}function ct(){let P=tt;return P>=s.maxTextures&&de("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,P}function H(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function K(P,y){let rt=n.get(P);if(P.isVideoTexture&&Se(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&rt.__version!==P.version){let Tt=P.image;if(Tt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{te(rt,P,y);return}}else P.isExternalTexture&&(rt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+y)}function dt(P,y){let rt=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&rt.__version!==P.version){te(rt,P,y);return}else P.isExternalTexture&&(rt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+y)}function Et(P,y){let rt=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&rt.__version!==P.version){te(rt,P,y);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+y)}function yt(P,y){let rt=n.get(P);if(P.version>0&&rt.__version!==P.version){pe(rt,P,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+y)}let Vt={[Cs]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},jt={[$e]:i.NEAREST,[ho]:i.NEAREST_MIPMAP_NEAREST,[xc]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[au]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Xt={[hu]:i.NEVER,[Rc]:i.ALWAYS,[uu]:i.LESS,[wc]:i.LEQUAL,[fu]:i.EQUAL,[Ec]:i.GEQUAL,[du]:i.GREATER,[pu]:i.NOTEQUAL};function ie(P,y){let rt=y.magFilter,Tt=y.minFilter;if(y.type===An&&y.format!==ni&&y.format!==ai&&t.has("OES_texture_float_linear")===!1&&((rt!==$e||Tt!==$e&&Tt!==ho)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=$e,Tt=Tt!==$e&&Tt!==Mn&&y.mipmaps.length>0?ho:$e),i.texParameteri(P,i.TEXTURE_WRAP_S,Vt[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Vt[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Vt[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,jt[rt]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,jt[Tt]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$e||y.minFilter!==xc&&y.minFilter!==cs||y.type===An&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let vt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ye(P,y){let rt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",b),X(y));let Tt=y.source,vt=m.get(Tt);vt===void 0&&(vt={},m.set(Tt,vt));let Dt=H(y);if(Dt!==P.__cacheKey){vt[Dt]===void 0&&(vt[Dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,rt=!0),vt[Dt].usedTimes++;let Ut=vt[P.__cacheKey];Ut!==void 0&&(vt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&Q(y)),P.__cacheKey=Dt,P.__webglTexture=vt[Dt].texture}return rt}function ce(P,y,rt){return Math.floor(Math.floor(P/rt)/y)}function De(P,y,rt,Tt){let Dt=P.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,rt,Tt,y.data);else{Dt.sort((Zt,V)=>Zt.start-V.start);let Ut=0;for(let Zt=1;Zt<Dt.length;Zt++){let V=Dt[Ut],ft=Dt[Zt],At=V.start+V.count,Nt=ce(ft.start,y.width,4),zt=ce(V.start,y.width,4);ft.start<=At+1&&Nt===zt&&ce(ft.start+ft.count-1,y.width,4)===Nt?V.count=Math.max(V.count,ft.start+ft.count-V.start):(++Ut,Dt[Ut]=ft)}Dt.length=Ut+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Zt=0,V=Dt.length;Zt<V;Zt++){let ft=Dt[Zt],At=Math.floor(ft.start/4),Nt=Math.ceil(ft.count/4),zt=At%y.width,kt=Math.floor(At/y.width),ae=Nt,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,zt,kt,ae,wt,rt,Tt,y.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function te(P,y,rt){let Tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Tt=i.TEXTURE_3D);let vt=ye(P,y),Dt=y.source;e.bindTexture(Tt,P.__webglTexture,i.TEXTURE0+rt);let Ut=n.get(Dt);if(Dt.version!==Ut.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let wt=Ae.getPrimaries(Ae.workingColorSpace),oe=y.colorSpace===wi?null:Ae.getPrimaries(y.colorSpace),Jt=y.colorSpace===wi||wt===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let gt=T(y.image,!1,s.maxTextureSize);gt=$t(y,gt);let Ot=r.convert(y.format,y.colorSpace),Zt=r.convert(y.type),V=w(y.internalFormat,Ot,Zt,y.normalized,y.colorSpace,y.isVideoTexture);ie(Tt,y);let ft,At=y.mipmaps,Nt=y.isVideoTexture!==!0,zt=Ut.__version===void 0||vt===!0,kt=Dt.dataReady,ae=A(y,gt);if(y.isDepthTexture)V=p(y.format===ai,y.type),zt&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,V,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,V,gt.width,gt.height,0,Ot,Zt,null));else if(y.isDataTexture)if(At.length>0){Nt&&zt&&e.texStorage2D(i.TEXTURE_2D,ae,V,At[0].width,At[0].height);for(let wt=0,oe=At.length;wt<oe;wt++)ft=At[wt],Nt?kt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ft.width,ft.height,Ot,Zt,ft.data):e.texImage2D(i.TEXTURE_2D,wt,V,ft.width,ft.height,0,Ot,Zt,ft.data);y.generateMipmaps=!1}else Nt?(zt&&e.texStorage2D(i.TEXTURE_2D,ae,V,gt.width,gt.height),kt&&De(y,gt,Ot,Zt)):e.texImage2D(i.TEXTURE_2D,0,V,gt.width,gt.height,0,Ot,Zt,gt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Nt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,V,At[0].width,At[0].height,gt.depth);for(let wt=0,oe=At.length;wt<oe;wt++)if(ft=At[wt],y.format!==$n)if(Ot!==null)if(Nt){if(kt)if(y.layerUpdates.size>0){let Jt=Fc(ft.width,ft.height,y.format,y.type);for(let Gt of y.layerUpdates){let Kt=ft.data.subarray(Gt*Jt/ft.data.BYTES_PER_ELEMENT,(Gt+1)*Jt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Gt,ft.width,ft.height,1,Ot,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ft.width,ft.height,gt.depth,Ot,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,V,ft.width,ft.height,gt.depth,0,ft.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ft.width,ft.height,gt.depth,Ot,Zt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,V,ft.width,ft.height,gt.depth,0,Ot,Zt,ft.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Nt&&zt&&e.texStorage2D(i.TEXTURE_2D,ae,V,At[0].width,At[0].height);for(let wt=0,oe=At.length;wt<oe;wt++)ft=At[wt],y.format!==$n?Ot!==null?Nt?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,ft.width,ft.height,Ot,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,V,ft.width,ft.height,0,ft.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?kt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ft.width,ft.height,Ot,Zt,ft.data):e.texImage2D(i.TEXTURE_2D,wt,V,ft.width,ft.height,0,Ot,Zt,ft.data)}else if(y.isDataArrayTexture)if(Nt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,V,gt.width,gt.height,gt.depth),kt)if(y.layerUpdates.size>0){let wt=Fc(gt.width,gt.height,y.format,y.type);for(let oe of y.layerUpdates){let Jt=gt.data.subarray(oe*wt/gt.data.BYTES_PER_ELEMENT,(oe+1)*wt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,gt.width,gt.height,1,Ot,Zt,Jt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ot,Zt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,gt.width,gt.height,gt.depth,0,Ot,Zt,gt.data);else if(y.isData3DTexture)Nt?(zt&&e.texStorage3D(i.TEXTURE_3D,ae,V,gt.width,gt.height,gt.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ot,Zt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,V,gt.width,gt.height,gt.depth,0,Ot,Zt,gt.data);else if(y.isFramebufferTexture){if(zt)if(Nt)e.texStorage2D(i.TEXTURE_2D,ae,V,gt.width,gt.height);else{let wt=gt.width,oe=gt.height;for(let Jt=0;Jt<ae;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,V,wt,oe,0,Ot,Zt,null),wt>>=1,oe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let wt=i.canvas;if(wt.getAttribute("content")!=="drawable"&&wt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==wt){wt.appendChild(gt),f.add(y),wt.onpaint=Kt=>{let Ne=Kt.changedElements;for(let me of f)Ne.includes(me.image)&&(me.needsUpdate=!0)},wt.requestPaint();return}let oe;try{oe=wt.getElementImageDefaultSize(gt)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;wt.requestPaint();return}let Jt=Math.ceil(oe.width),Gt=Math.ceil(oe.height);if(Jt===0||Gt===0)return;(zt||P.__width!==Jt||P.__height!==Gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Gt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Jt,P.__height=Gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Jt,height:Gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(Nt&&zt){let wt=ne(At[0]);e.texStorage2D(i.TEXTURE_2D,ae,V,wt.width,wt.height)}for(let wt=0,oe=At.length;wt<oe;wt++)ft=At[wt],Nt?kt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Ot,Zt,ft):e.texImage2D(i.TEXTURE_2D,wt,V,Ot,Zt,ft);y.generateMipmaps=!1}else if(Nt){if(zt){let wt=ne(gt);e.texStorage2D(i.TEXTURE_2D,ae,V,wt.width,wt.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Zt,gt)}else e.texImage2D(i.TEXTURE_2D,0,V,Ot,Zt,gt);z(y)&&y.mipmapsAutoUpdate===!0&&E(Tt),Ut.__version=Dt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function pe(P,y,rt){if(y.image.length!==6)return;let Tt=ye(P,y),vt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+rt);let Dt=n.get(vt);if(vt.version!==Dt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+rt);let Ut=Ae.getPrimaries(Ae.workingColorSpace),pt=y.colorSpace===wi?null:Ae.getPrimaries(y.colorSpace),gt=y.colorSpace===wi||Ut===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ot=y.isCompressedTexture||y.image[0].isCompressedTexture,Zt=y.image[0]&&y.image[0].isDataTexture,V=[];for(let Gt=0;Gt<6;Gt++)!Ot&&!Zt?V[Gt]=T(y.image[Gt],!0,s.maxCubemapSize):V[Gt]=Zt?y.image[Gt].image:y.image[Gt],V[Gt]=$t(y,V[Gt]);let ft=V[0],At=r.convert(y.format,y.colorSpace),Nt=r.convert(y.type),zt=w(y.internalFormat,At,Nt,y.normalized,y.colorSpace),kt=y.isVideoTexture!==!0,ae=Dt.__version===void 0||Tt===!0,wt=vt.dataReady,oe=A(y,ft);ie(i.TEXTURE_CUBE_MAP,y);let Jt;if(y.isDepthTexture){if(zt=p(y.format===ai,y.type),ae)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,zt,ft.width,ft.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,zt,ft.width,ft.height,0,At,Nt,null)}else if(Ot){kt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,zt,ft.width,ft.height);for(let Gt=0;Gt<6;Gt++){Jt=V[Gt].mipmaps;for(let Kt=0;Kt<Jt.length;Kt++){let Ne=Jt[Kt];y.format!==$n?At!==null?kt?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Kt,0,0,Ne.width,Ne.height,At,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Kt,zt,Ne.width,Ne.height,0,Ne.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Kt,0,0,Ne.width,Ne.height,At,Nt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Kt,zt,Ne.width,Ne.height,0,At,Nt,Ne.data)}}}else{if(Jt=y.mipmaps,kt&&ae){Jt.length>0&&oe++;let Gt=ne(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,zt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(Zt){kt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,V[Gt].width,V[Gt].height,At,Nt,V[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,zt,V[Gt].width,V[Gt].height,0,At,Nt,V[Gt].data);for(let Kt=0;Kt<Jt.length;Kt++){let me=Jt[Kt].image[Gt].image;kt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Kt+1,0,0,me.width,me.height,At,Nt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Kt+1,zt,me.width,me.height,0,At,Nt,me.data)}}else{kt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,At,Nt,V[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,zt,At,Nt,V[Gt]);for(let Kt=0;Kt<Jt.length;Kt++){let Ne=Jt[Kt];kt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Kt+1,0,0,At,Nt,Ne.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Kt+1,zt,At,Nt,Ne.image[Gt])}}}z(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Dt.__version=vt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Re(P,y,rt,Tt,vt,Dt){let Ut=r.convert(rt.format,rt.colorSpace),pt=r.convert(rt.type),gt=w(rt.internalFormat,Ut,pt,rt.normalized,rt.colorSpace),Ot=n.get(y),Zt=n.get(rt);if(Zt.__renderTarget=y,!Ot.__hasExternalTextures){let V=Math.max(1,y.width>>Dt),ft=Math.max(1,y.height>>Dt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Dt,gt,V,ft,y.depth,0,Ut,pt,null):e.texImage2D(vt,Dt,gt,V,ft,0,Ut,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,vt,Zt.__webglTexture,0,Te(y)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,vt,Zt.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(P,y,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let Tt=y.depthTexture,vt=Tt&&Tt.isDepthTexture?Tt.type:null,Dt=p(y.stencilBuffer,vt),Ut=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ft(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(y),Dt,y.width,y.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(y),Dt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let Tt=y.textures;for(let vt=0;vt<Tt.length;vt++){let Dt=Tt[vt],Ut=r.convert(Dt.format,Dt.colorSpace),pt=r.convert(Dt.type),gt=w(Dt.internalFormat,Ut,pt,Dt.normalized,Dt.colorSpace);Ft(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(y),gt,y.width,y.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(y),gt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,gt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(P,y,rt){let Tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(y.depthTexture);vt.__renderTarget=y;let Dt=Tt?y.depthTexture.image[0]:y.depthTexture.image;(!vt.__webglTexture||Dt.width!==y.width||Dt.height!==y.height)&&(Dt.width=y.width,Dt.height=y.height,y.depthTexture.needsUpdate=!0),Tt?yt(y.depthTexture,0):K(y.depthTexture,0);let Ut=vt.__webglTexture,pt=Te(y),gt=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,Ot=y.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ni)Ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,gt,Ut,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,gt,Ut,0);else if(y.depthTexture.format===ai)Ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,gt,Ut,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,gt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(P){let y=n.get(P),rt=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let Tt=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Tt){let vt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Tt.removeEventListener("dispose",vt)};Tt.addEventListener("dispose",vt),y.__depthDisposeCallback=vt}y.__boundDepthTexture=Tt}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(rt)for(let Tt=0;Tt<6;Tt++)qe(y.__webglFramebuffer[Tt],P,Tt);else P.texture.mipmaps.length>0?qe(y.__webglFramebuffer[0],P,0):qe(y.__webglFramebuffer,P,0);else if(rt){y.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Tt]),y.__webglDepthbuffer[Tt]===void 0)y.__webglDepthbuffer[Tt]=i.createRenderbuffer(),He(y.__webglDepthbuffer[Tt],P,!1);else{let vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=y.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Dt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),He(y.__webglDepthbuffer,P,!1);else{let vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(P,y,rt){let Tt=n.get(P);y!==void 0&&Re(Tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&Qe(P)}function pn(P){let y=P.texture,rt=n.get(P),Tt=n.get(y);P.addEventListener("dispose",L),X(P);let vt=P.textures,Dt=P.isWebGLCubeRenderTarget===!0,Ut=vt.length>1;if(Ut||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=y.version,a.memory.textures++),Dt){rt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0){rt.__webglFramebuffer[pt]=[];for(let gt=0;gt<y.mipmaps.length;gt++)rt.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else rt.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){rt.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)rt.__webglFramebuffer[pt]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let pt=0,gt=vt.length;pt<gt;pt++){let Ot=n.get(vt[pt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ft(P)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let pt=0;pt<vt.length;pt++){let gt=vt[pt];rt.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[pt]);let Ot=r.convert(gt.format,gt.colorSpace),Zt=r.convert(gt.type),V=w(gt.internalFormat,Ot,Zt,gt.normalized,gt.colorSpace,P.isXRRenderTarget===!0),ft=Te(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,V,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),He(rt.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)Re(rt.__webglFramebuffer[pt][gt],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else Re(rt.__webglFramebuffer[pt],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);z(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let pt=0,gt=vt.length;pt<gt;pt++){let Ot=vt[pt],Zt=n.get(Ot),V=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(V=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Zt.__webglTexture),ie(V,Ot),Re(rt.__webglFramebuffer,P,Ot,i.COLOR_ATTACHMENT0+pt,V,0),z(Ot)&&E(V)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Tt.__webglTexture),ie(pt,y),y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)Re(rt.__webglFramebuffer[gt],P,y,i.COLOR_ATTACHMENT0,pt,gt);else Re(rt.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,pt,0);z(y)?E(pt):y.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Qe(P)}function $(P){let y=P.textures;for(let rt=0,Tt=y.length;rt<Tt;rt++){let vt=y[rt];if(z(vt)&&vt.mipmapsAutoUpdate===!0){let Dt=N(P),Ut=n.get(vt).__webglTexture;e.bindTexture(Dt,Ut),E(Dt),e.unbindTexture()}}}let nn=[];function Pe(P){if(P.samples>0){if(Ft(P)===!1){let y=P.textures,rt=P.width,Tt=P.height,vt=i.COLOR_BUFFER_BIT,Dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),pt=y.length>1;if(pt)for(let Ot=0;Ot<y.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ot=0;Ot<y.length;Ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);let Zt=n.get(y[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,rt,Tt,0,0,rt,Tt,vt,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+Ot),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&nn.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Ot=0;Ot<y.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);let Zt=n.get(y[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Te(P){return Math.min(s.maxSamples,P.samples)}function Ft(P){let y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Se(P){let y=a.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function $t(P,y){let rt=P.colorSpace,Tt=P.format,vt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||rt!==sr&&rt!==wi&&(Ae.getTransfer(rt)===Oe?(Tt!==$n||vt!==Tn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",rt)),y}function ne(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=lt,this.getTextureUnits=bt,this.setTextureUnits=_t,this.setTexture2D=K,this.setTexture2DArray=dt,this.setTexture3D=Et,this.setTextureCube=yt,this.rebindTextures=cn,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ft,this.dispose=Z}function l_(i,t){function e(n,s=wi){let r,a=Ae.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vc)return i.BYTE;if(n===yc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===Tc)return i.RGB;if(n===$n)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===go)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===Cr||n===Ir||n===Pr||n===Lr)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===vo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===To||n===Ao||n===wo||n===Dr||n===Eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ao)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Dr)return r.COMPRESSED_RG11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Ho||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===qo||n===Nr||n===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Gn({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,_=null,v=typeof XRWebGLBinding<"u",d=new Kc,g={},T=e.getContextAttributes(),z=null,E=null,N=[],w=[],p=new ee,A=null,X=null,U=new yn;U.viewport=new Ve;let b=new yn;b.viewport=new Ve;let L=[U,b],R=new oo,F=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=N[H];return K===void 0&&(K=new Ds,N[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=N[H];return K===void 0&&(K=new Ds,N[H]=K),K.getGripSpace()},this.getHand=function(H){let K=N[H];return K===void 0&&(K=new Ds,N[H]=K),K.getHandSpace()};function it(H){let K=w.indexOf(H.inputSource);if(K===-1)return;let dt=N[K];dt!==void 0&&(dt.update(H.inputSource,H.frame,c||a),dt.dispatchEvent({type:H.type,data:H.inputSource}))}function Q(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ot);for(let H=0;H<N.length;H++){let K=w[H];K!==null&&(w[H]=null,N[H].disconnect(K))}F=null,Z=null,d.reset();for(let H in g)delete g[H];if(t.setRenderTarget(z),m=null,u=null,f=null,s=null,E=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(p.width,p.height,!1),X!==null){let H=X.camera;H.fov=X.fov,H.zoom=X.zoom,H.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(z=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ot),T.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Et=null,yt=null;T.depth&&(yt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=T.stencil?ai:ni,Et=T.stencil?hs:Zn);let Vt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Cn(u.textureWidth,u.textureHeight,{format:$n,type:Tn,depthTexture:new Si(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let dt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Cn(m.framebufferWidth,m.framebufferHeight,{format:$n,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ot(H){for(let K=0;K<H.removed.length;K++){let dt=H.removed[K],Et=w.indexOf(dt);Et>=0&&(w[Et]=null,N[Et].disconnect(dt))}for(let K=0;K<H.added.length;K++){let dt=H.added[K],Et=w.indexOf(dt);if(Et===-1){for(let Vt=0;Vt<N.length;Vt++)if(Vt>=w.length){w.push(dt),Et=Vt;break}else if(w[Vt]===null){w[Vt]=dt,Et=Vt;break}if(Et===-1)break}let yt=N[Et];yt&&yt.connect(dt)}}function tt(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let K=H.near,dt=H.far;d.texture!==null&&(d.depthNear>0&&(K=d.depthNear),d.depthFar>0&&(dt=d.depthFar)),R.near=b.near=U.near=K,R.far=b.far=U.far=dt,(F!==R.near||Z!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,Z=R.far),R.layers.mask=H.layers.mask|6,U.layers.mask=R.layers.mask&-5,b.layers.mask=R.layers.mask&-3;let Et=H.parent,yt=R.cameras;tt(R,Et);for(let Vt=0;Vt<yt.length;Vt++)tt(yt[Vt],Et);R.projectionMatrix.copy(U.projectionMatrix),R.projectionMatrixInverse.copy(U.projectionMatrixInverse),X===null&&H.isPerspectiveCamera&&(X={camera:H,fov:H.fov,zoom:H.zoom}),lt(H,R,Et)};function lt(H,K,dt){dt===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(dt.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Da*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(R)},this.getCameraTexture=function(H){return g[H]};let bt=null;function _t(H,K){if(h=K.getViewerPose(c||a),_=K,h!==null){let dt=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let Et=!1;dt.length!==R.cameras.length&&(R.cameras.length=0,Et=!0);for(let Xt=0;Xt<dt.length;Xt++){let ie=dt[Xt],ye=null;if(m!==null)ye=m.getViewport(ie);else{let De=f.getViewSubImage(u,ie);ye=De.viewport,Xt===0&&(t.setRenderTargetTextures(E,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(E))}let ce=L[Xt];ce===void 0&&(ce=new yn,ce.layers.enable(Xt),ce.viewport=new Ve,L[Xt]=ce),ce.matrix.fromArray(ie.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ie.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ye.x,ye.y,ye.width,ye.height),Xt===0&&(R.matrix.copy(ce.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Et===!0&&R.cameras.push(ce)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Xt=f.getDepthInformation(dt[0]);Xt&&Xt.isValid&&Xt.texture&&d.init(Xt,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Xt=0;Xt<dt.length;Xt++){let ie=dt[Xt].camera;if(ie){let ye=g[ie];ye||(ye=new pr,g[ie]=ye);let ce=f.getCameraImage(ie);ye.sourceTexture=ce}}}}for(let dt=0;dt<N.length;dt++){let Et=w[dt],yt=N[dt];Et!==null&&yt!==void 0&&yt.update(Et,K,c||a)}bt&&bt(H,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),_=null}let ct=new Xu;ct.setAnimationLoop(_t),this.setAnimationLoop=function(H){bt=H},this.dispose=function(){}}},u_=new Ge,ef=new ge;ef.set(-1,0,0,0,1,0,0,0,1);function f_(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Dc(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,T,z,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),f(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),u(d,g),g.isMeshPhysicalMaterial&&m(d,g,E)):g.isMeshMatcapMaterial?(r(d,g),_(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),v(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,T,z):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===rn&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===rn&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let T=t.get(g),z=T.envMap,E=T.envMapRotation;z&&(d.envMap.value=z,d.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(E)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ef),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,T,z){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*T,d.scale.value=z*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function f(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,T){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=T.texture,d.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,g){g.matcap&&(d.matcap.value=g.matcap)}function v(d,g){let T=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(T.matrixWorld),d.nearDistance.value=T.shadow.camera.near,d.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,t,e,n){let s={},r={};function a(T,z){let E=z.program;n.uniformBlockBinding(T,E,s[T.id])}function o(T,z){let E=s[T.id];E===void 0&&(_(T),E=l(T),s[T.id]=E,T.addEventListener("dispose",d));let N=z.program;n.updateUBOMapping(T,N);let w=t.render.frame;r[T.id]!==w&&(c(T),r[T.id]=w)}function l(T){let z=i.createBuffer(),E=T.__size,N=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,z),i.bufferData(i.UNIFORM_BUFFER,E,N),i.bindBuffer(i.UNIFORM_BUFFER,null),z}function c(T){let z=s[T.id],E=T.uniforms,N=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,z);for(let w=0,p=E.length;w<p;w++){let A=E[w];if(Array.isArray(A))for(let X=0,U=A.length;X<U;X++)h(A[X],w,X,N);else h(A,w,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,z,E,N){if(u(T,z,E,N)===!0){let w=T.__offset,p=T.value;if(Array.isArray(p)){let A=0;for(let X=0;X<p.length;X++){let U=p[X],b=v(U,!0);f(U,T.__data,A),A+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,T.__data)}}function f(T,z,E){typeof T=="number"||typeof T=="boolean"?z[E]=T:T.isMatrix3?(z[E]=T.elements[0],z[E+1]=T.elements[1],z[E+2]=T.elements[2],z[E+3]=0,z[E+4]=T.elements[3],z[E+5]=T.elements[4],z[E+6]=T.elements[5],z[E+7]=0,z[E+8]=T.elements[6],z[E+9]=T.elements[7],z[E+10]=T.elements[8],z[E+11]=0):ArrayBuffer.isView(T)?z.set(T.subarray(0,z.length-E),E):T.toArray(z,E)}function u(T,z,E,N){let w=T.value,p=z+"_"+E;if(Array.isArray(w)){N[p]===void 0&&(N[p]=[]);let A=N[p],X=!1;for(let U=0;U<w.length;U++)m(w[U],A,U)===!0&&(X=!0);return X}return m(w,N,p)}function m(T,z,E){if(z[E]===void 0)return typeof T=="number"||typeof T=="boolean"?z[E]=T:ArrayBuffer.isView(T)?z[E]=T.slice():z[E]=T.clone(),!0;{let N=z[E];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return z[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(N.equals(T)===!1)return N.copy(T),!0}}return!1}function _(T){let z=T.uniforms,E=0,N=16;for(let p=0,A=z.length;p<A;p++){let X=Array.isArray(z[p])?z[p]:[z[p]];for(let U=0,b=X.length;U<b;U++){let L=X[U],R=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(z[p])||Array.isArray(L.value),Z=E;for(let Q=0,ot=R.length;Q<ot;Q++){let tt=R[Q],lt=v(tt,F),bt=E%N,_t=bt%lt.boundary,ct=bt+_t;E+=_t,ct!==0&&N-ct<lt.storage&&(E+=N-ct),Q===0&&(Z=E),E+=lt.storage}let it=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new it((E-Z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=Z}}let w=E%N;return w>0&&(E+=N-w),T.__size=E,T.__cache={},this}function v(T,z){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):de("WebGLRenderer: Unsupported uniform value type.",T),z===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function d(T){let z=T.target;z.removeEventListener("dispose",d),i.deleteBuffer(s[z.id]),delete s[z.id],delete r[z.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function m_(){return oi===null&&(oi=new Oa(p_,16,16,Xi,Jn),oi.name="DFG_LUT",oi.minFilter=Mn,oi.magFilter=Mn,oi.wrapS=ti,oi.wrapT=ti,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var el=class{constructor(t={}){let{canvas:e=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Tn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=m,d=new Set([_o,go,mo]),g=new Set([Tn,Zn,zs,hs,fo,po]),T=new Uint32Array(4),z=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,w=null,p=[],A=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,b=!1,L=null,R=null,F=null,Z=null;this._outputColorSpace=je;let it=0,Q=0,ot=null,tt=-1,lt=null,bt=new Ve,_t=new Ve,ct=null,H=new _e(0),K=0,dt=e.width,Et=e.height,yt=1,Vt=null,jt=null,Xt=new Ve(0,0,dt,Et),ie=new Ve(0,0,dt,Et),ye=!1,ce=new Oi,De=new Ba,te=!1,pe=!1,Re=new Ge,He=new J,qe=new Ve,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function pn(){return ot===null?yt:1}let $=n;function nn(x,D){return e.getContext(x,D)}let Pe,Te,Ft,Se,$t,ne,P,y,rt,Tt,vt,Dt,Ut,pt,gt,Ot,Zt,V,ft,At,Nt,zt,kt;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),$===null){let D="webgl2";if($=nn(D,x),$===null)throw nn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(x){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),fe("WebGLRenderer: "+x.message),x}function ae(){Pe=new w0($),Pe.init(),Nt=new l_($,Pe),Te=new m0($,Pe,t,Nt),Ft=new a_($,Pe),Te.reversedDepthBuffer&&u&&Ft.buffers.depth.setReversed(!0),R=$.createFramebuffer(),F=$.createFramebuffer(),Z=$.createFramebuffer(),Se=new C0($),$t=new qg,ne=new o_($,Pe,Ft,$t,Te,Nt,Se),P=new A0(U),y=new Rd($),zt=new d0($,y),rt=new E0($,y,Se,zt),Tt=new P0($,rt,y,zt,Se),V=new I0($,Te,ne),gt=new g0($t),vt=new Xg(U,P,Pe,Te,zt,gt),Dt=new f_(U,$t),Ut=new Zg,pt=new t_(Pe),Zt=new f0(U,P,Ft,Tt,_,l),Ot=new r_(U,Tt,Te),kt=new d_($,Se,Te,Ft),ft=new p0($,Pe,Se),At=new R0($,Pe,Se),Se.programs=vt.programs,U.capabilities=Te,U.extensions=Pe,U.properties=$t,U.renderLists=Ut,U.shadowMap=Ot,U.state=Ft,U.info=Se}v!==Tn&&(X=new D0(v,e.width,e.height,o,s,r));let wt=new Qc(U,$);this.xr=wt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let x=Pe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Pe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(x){x===void 0||x===yt||(yt=x,this.setSize(dt,Et,!1))},this.getSize=function(x){return x.set(dt,Et)},this.setSize=function(x,D,j=!0){if(wt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=x,Et=D,e.width=Math.floor(x*yt),e.height=Math.floor(D*yt),j===!0&&(e.style.width=x+"px",e.style.height=D+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,x,D)},this.getDrawingBufferSize=function(x){return x.set(dt*yt,Et*yt).floor()},this.setDrawingBufferSize=function(x,D,j){dt=x,Et=D,yt=j,e.width=Math.floor(x*j),e.height=Math.floor(D*j),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,x,D)},this.setEffects=function(x){if(v===Tn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let D=0;D<x.length;D++)if(x[D].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(bt)},this.getViewport=function(x){return x.copy(Xt)},this.setViewport=function(x,D,j,Y){x.isVector4?Xt.set(x.x,x.y,x.z,x.w):Xt.set(x,D,j,Y),Ft.viewport(bt.copy(Xt).multiplyScalar(pn()).round())},this.getScissor=function(x){return x.copy(ie)},this.setScissor=function(x,D,j,Y){x.isVector4?ie.set(x.x,x.y,x.z,x.w):ie.set(x,D,j,Y),Ft.scissor(_t.copy(ie).multiplyScalar(pn()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(x){Ft.setScissorTest(ye=x)},this.setOpaqueSort=function(x){Vt=x},this.setTransparentSort=function(x){jt=x},this.getClearColor=function(x){return x.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(x=!0,D=!0,j=!0){let Y=0;if(x){let q=!1;if(ot!==null){let ht=ot.texture.format;q=d.has(ht)}if(q){let ht=ot.texture.type,Rt=g.has(ht),mt=Zt.getClearColor(),Mt=Zt.getClearAlpha(),Ct=mt.r,Bt=mt.g,Qt=mt.b;Rt?(T[0]=Ct,T[1]=Bt,T[2]=Qt,T[3]=Mt,$.clearBufferuiv($.COLOR,0,T)):(z[0]=Ct,z[1]=Bt,z[2]=Qt,z[3]=Mt,$.clearBufferiv($.COLOR,0,z))}else Y|=$.COLOR_BUFFER_BIT}D&&(Y|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&$.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),L=x},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),X!==null&&X.dispose(),Zt.dispose(),Ut.dispose(),pt.dispose(),ne.dispose(),$t.dispose(),P.dispose(),Tt.dispose(),rt.dispose(),zt.dispose(),kt.dispose(),vt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",ze),wt.removeEventListener("sessionend",bn),ke.stop()};function oe(x){x.preventDefault(),Ic("WebGLRenderer: Context Lost."),b=!0}function Jt(){Ic("WebGLRenderer: Context Restored."),b=!1;let x=Se.autoReset,D=Ot.enabled,j=Ot.autoUpdate,Y=Ot.needsUpdate,q=Ot.type;ae(),Se.autoReset=x,Ot.enabled=D,Ot.autoUpdate=j,Ot.needsUpdate=Y,Ot.type=q}function Gt(x){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Kt(x){let D=x.target;D.removeEventListener("dispose",Kt),Ne(D)}function Ne(x){me(x),$t.remove(x)}function me(x){let D=$t.get(x).programs;D!==void 0&&(D.forEach(function(j){vt.releaseProgram(j)}),(x.isShaderMaterial||x.isNodeMaterial)&&vt.releaseShaderCache(x))}this.renderBufferDirect=function(x,D,j,Y,q,ht){D===null&&(D=Qe);let Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,mt=st(x,D,j,Y,q);Ft.setMaterial(Y,Rt);let Mt=j.index,Ct=1;if(Y.wireframe===!0){if(Mt=rt.getWireframeAttribute(j),Mt===void 0)return;Ct=2}let Bt=j.drawRange,Qt=j.attributes.position,Ht=Bt.start*Ct,S=(Bt.start+Bt.count)*Ct;ht!==null&&(Ht=Math.max(Ht,ht.start*Ct),S=Math.min(S,(ht.start+ht.count)*Ct)),Mt!==null?(Ht=Math.max(Ht,0),S=Math.min(S,Mt.count)):Qt!=null&&(Ht=Math.max(Ht,0),S=Math.min(S,Qt.count));let B=S-Ht;if(B<0||B===1/0)return;zt.setup(q,Y,mt,j,Mt);let O,W=ft;if(Mt!==null&&(O=y.get(Mt),W=At,W.setIndex(O)),q.isMesh)Y.wireframe===!0?(Ft.setLineWidth(Y.wireframeLinewidth*pn()),W.setMode($.LINES)):W.setMode($.TRIANGLES);else if(q.isLine){let at=Y.linewidth;at===void 0&&(at=1),Ft.setLineWidth(at*pn()),q.isLineSegments?W.setMode($.LINES):q.isLineLoop?W.setMode($.LINE_LOOP):W.setMode($.LINE_STRIP)}else q.isPoints?W.setMode($.POINTS):q.isSprite&&W.setMode($.TRIANGLES);if(q.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))W.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let at=q._multiDrawStarts,G=q._multiDrawCounts,xt=q._multiDrawCount,ut=Mt?y.get(Mt).bytesPerElement:1,Pt=$t.get(Y).currentProgram.getUniforms();for(let qt=0;qt<xt;qt++)Pt.setValue($,"_gl_DrawID",qt),W.render(at[qt]/ut,G[qt])}else if(q.isInstancedMesh)W.renderInstances(Ht,B,q.count);else if(j.isInstancedBufferGeometry){let at=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,G=Math.min(j.instanceCount,at);W.renderInstances(Ht,B,G)}else W.render(Ht,B)};function hi(x,D,j,Y){L!==null&&x.isNodeMaterial&&L.setObject(Y,x),te===!0&&gt.setState(x,j,!1),x.transparent===!0&&x.side===_n&&x.forceSinglePass===!1?(x.side=rn,x.needsUpdate=!0,I(x,D,Y),x.side=Hi,x.needsUpdate=!0,I(x,D,Y),x.side=_n):I(x,D,Y)}this.compile=function(x,D,j=null){j===null&&(j=x),L!==null&&L.renderStart(x,D,j),w=pt.get(j),w.init(D),A.push(w),j.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),x!==j&&x.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),pe=this.localClippingEnabled,te=gt.init(this.clippingPlanes,pe),te===!0&&gt.setGlobalState(this.clippingPlanes,D),L!==null&&Ot.render(w.state.shadowsArray,j,D);let Y=new Set;return x.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ht=q.material;if(ht)if(Array.isArray(ht))for(let Rt=0;Rt<ht.length;Rt++){let mt=ht[Rt];hi(mt,j,D,q),Y.add(mt)}else hi(ht,j,D,q),Y.add(ht)}),w=A.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(x,D,j=null){let Y=this.compile(x,D,j);return new Promise(q=>{function ht(){if(Y.forEach(function(Rt){let Mt=$t.get(Rt).currentProgram;(Mt===void 0||Mt.isReady())&&Y.delete(Rt)}),Y.size===0){q(x);return}setTimeout(ht,10)}Pe.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let We=null;function Be(x){We&&We(x)}function ze(){ke.stop()}function bn(){ke.start()}let ke=new Xu;ke.setAnimationLoop(Be),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(x){We=x,wt.setAnimationLoop(x),x===null?ke.stop():ke.start()},wt.addEventListener("sessionstart",ze),wt.addEventListener("sessionend",bn),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;L!==null&&L.renderStart(x,D);let j=wt.enabled===!0&&wt.isPresenting===!0,Y=X!==null&&(ot===null||j)&&X.begin(U,ot);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(D),D=wt.getCamera()),x.isScene===!0&&x.onBeforeRender(U,x,D,ot),w=pt.get(x,A.length),w.init(D),w.state.textureUnits=ne.getTextureUnits(),A.push(w),Re.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?De.setFromArrayCamera(D):ce.setFromProjectionMatrix(Re,Fn,D.reversedDepth),pe=this.localClippingEnabled,te=gt.init(this.clippingPlanes,pe),N=Ut.get(x,p.length),N.init(),p.push(N),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Rt=U.xr.getDepthSensingMesh();Rt!==null&&Ii(Rt,D,-1/0,U.sortObjects)}Ii(x,D,0,U.sortObjects),N.finish(),L!==null&&L.updateLights(w.state.lightsArray),U.sortObjects===!0&&N.sort(Vt,jt),cn=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,cn&&Zt.addToRenderList(N,x),this.info.autoReset===!0&&this.info.reset(),te===!0&&gt.beginShadows();let q=w.state.shadowsArray;if(Ot.render(q,x,D),te===!0&&gt.endShadows(),(Y&&X.hasRenderPass())===!1){let Rt=N.opaque,mt=N.transmissive;if(w.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(mt.length>0)for(let Ct=0,Bt=Mt.length;Ct<Bt;Ct++){let Qt=Mt[Ct];ui(Rt,mt,x,Qt)}cn&&Zt.render(x);for(let Ct=0,Bt=Mt.length;Ct<Bt;Ct++){let Qt=Mt[Ct];Pi(N,x,Qt,Qt.viewport)}}else mt.length>0&&ui(Rt,mt,x,D),cn&&Zt.render(x),Pi(N,x,D)}ot!==null&&Q===0&&(ne.updateMultisampleRenderTarget(ot),ne.updateRenderTargetMipmap(ot)),Y&&X.end(U),x.isScene===!0&&x.onAfterRender(U,x,D),zt.resetDefaultState(),tt=-1,lt=null,A.pop(),A.length>0?(w=A[A.length-1],ne.setTextureUnits(w.state.textureUnits),te===!0&&gt.setGlobalState(U.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?N=p[p.length-1]:N=null,L!==null&&L.renderEnd()};function Ii(x,D,j,Y){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)j=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){let Rt=D.isArrayCamera?De:ce;if(!x.frustumCulled||x.intersectsFrustum(Rt)){Y&&qe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Re);let mt=Tt.update(x),Mt=x.material;Mt.visible&&N.push(x,mt,Mt,j,qe.z,null,D)}}else if(x.isMesh||x.isLine||x.isPoints){let Rt=D.isArrayCamera?De:ce;if(!x.frustumCulled||x.intersectsFrustum(Rt)){let mt=Tt.update(x),Mt=x.material;if(Y&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),qe.copy(x.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),qe.copy(mt.boundingSphere.center)),qe.applyMatrix4(x.matrixWorld).applyMatrix4(Re)),Array.isArray(Mt)){let Ct=mt.groups;for(let Bt=0,Qt=Ct.length;Bt<Qt;Bt++){let Ht=Ct[Bt],S=Mt[Ht.materialIndex];S&&S.visible&&N.push(x,mt,S,j,qe.z,Ht,D)}}else Mt.visible&&N.push(x,mt,Mt,j,qe.z,null,D)}}}let ht=x.children;for(let Rt=0,mt=ht.length;Rt<mt;Rt++)Ii(ht[Rt],D,j,Y)}function Pi(x,D,j,Y){let{opaque:q,transmissive:ht,transparent:Rt}=x;w.setupLightsView(j),te===!0&&gt.setGlobalState(U.clippingPlanes,j),Y&&Ft.viewport(bt.copy(Y)),q.length>0&&fi(q,D,j),ht.length>0&&fi(ht,D,j),Rt.length>0&&fi(Rt,D,j),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function ui(x,D,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Ht=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Cn(1,1,{generateMipmaps:!0,type:Ht?Jn:Tn,minFilter:cs,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let ht=w.state.transmissionRenderTarget[Y.id],Rt=Y.viewport||bt;ht.setSize(Rt.z*U.transmissionResolutionScale,Rt.w*U.transmissionResolutionScale);let mt=U.getRenderTarget(),Mt=U.getActiveCubeFace(),Ct=U.getActiveMipmapLevel();U.setRenderTarget(ht),U.getClearColor(H),K=U.getClearAlpha(),K<1&&U.setClearColor(16777215,.5),U.clear(),cn&&Zt.render(j);let Bt=U.toneMapping;U.toneMapping=ri;let Qt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),te===!0&&gt.setGlobalState(U.clippingPlanes,Y),fi(x,j,Y),ne.updateMultisampleRenderTarget(ht),ne.updateRenderTargetMipmap(ht),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let S=0,B=D.length;S<B;S++){let O=D[S],{object:W,geometry:at,material:G,group:xt}=O;if(G.side===_n&&W.layers.test(Y.layers)){let ut=G.side;G.side=rn,G.needsUpdate=!0,di(W,j,Y,at,G,xt),G.side=ut,G.needsUpdate=!0,Ht=!0}}Ht===!0&&(ne.updateMultisampleRenderTarget(ht),ne.updateRenderTargetMipmap(ht))}U.setRenderTarget(mt,Mt,Ct),U.setClearColor(H,K),Qt!==void 0&&(Y.viewport=Qt),U.toneMapping=Bt}function fi(x,D,j){let Y=D.isScene===!0?D.overrideMaterial:null;for(let q=0,ht=x.length;q<ht;q++){let Rt=x[q],{object:mt,geometry:Mt,group:Ct}=Rt,Bt=Rt.material;Bt.allowOverride===!0&&Y!==null&&(Bt=Y),mt.layers.test(j.layers)&&di(mt,D,j,Mt,Bt,Ct)}}function di(x,D,j,Y,q,ht){L!==null&&q.isNodeMaterial&&L.setObject(x,q),x.onBeforeRender(U,D,j,Y,q,ht),x.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),q.onBeforeRender(U,D,j,Y,x,ht),q.transparent===!0&&q.side===_n&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,U.renderBufferDirect(j,D,Y,q,x,ht),q.side=Hi,q.needsUpdate=!0,U.renderBufferDirect(j,D,Y,q,x,ht),q.side=_n):U.renderBufferDirect(j,D,Y,q,x,ht),x.onAfterRender(U,D,j,Y,q,ht)}function M(x){let D=0;for(let j of x)j.texture!==null&&D++;return D}function I(x,D,j){D.isScene!==!0&&(D=Qe);let Y=$t.get(x),q=w.state.lights,ht=w.state.shadowsArray,Rt=q.state.version,mt=vt.getParameters(x,q.state,ht,D,j,w.state.lightProbeGridArray),Mt=vt.getProgramCacheKey(mt),Ct=Y.programs;Y.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,Y.fog=D.fog;let Bt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;Y.envMap=P.get(x.envMap||Y.environment,Bt),Y.envMapRotation=Y.environment!==null&&x.envMap===null?D.environmentRotation:x.envMapRotation,Ct===void 0&&(x.addEventListener("dispose",Kt),Ct=new Map,Y.programs=Ct,Y.programVariants=new Map);let Qt=Ct.get(Mt);if(Qt!==void 0){if(Y.currentProgram===Qt&&Y.lightsStateVersion===Rt)return et(x,mt),Qt}else mt.uniforms=vt.getUniforms(x),L!==null&&x.isNodeMaterial&&L.build(x,j,mt),x.onBeforeCompile(mt,U),Qt=vt.acquireProgram(mt,Mt),Ct.set(Mt,Qt),Y.uniforms=mt.uniforms;let Ht=Y.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),et(x,mt),Y.needsLights=It(x),Y.lightsStateVersion=Rt,Y.needsLights&&(Ht.ambientLightColor.value=q.state.ambient,Ht.sunLights.value=q.state.sun,Ht.sunLightShadows.value=q.state.sunShadow,Ht.directionalLights.value=q.state.directional,Ht.directionalLightShadows.value=q.state.directionalShadow,Ht.spotLights.value=q.state.spot,Ht.spotLightShadows.value=q.state.spotShadow,Ht.rectAreaLights.value=q.state.rectArea,Ht.ltc_1.value=q.state.rectAreaLTC1,Ht.ltc_2.value=q.state.rectAreaLTC2,Ht.pointLights.value=q.state.point,Ht.pointLightShadows.value=q.state.pointShadow,Ht.hemisphereLights.value=q.state.hemi,Ht.sunShadowMatrix.value=q.state.sunShadowMatrix,Ht.sunShadowCascade.value=q.state.sunShadowCascade,Ht.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ht.spotLightMatrix.value=q.state.spotLightMatrix,Ht.spotLightMap.value=q.state.spotLightMap,Ht.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=M(w.state.lightProbeGridArray),Y.currentProgram=Qt,Y.uniformsList=null,Qt}function C(x,D,j,Y,q){let ht=$t.get(x),Rt=ht.currentProgram.id+","+Y+","+q,mt=ht.programVariants.get(Rt);return mt===void 0?(mt=I(x,D,j),ht.programVariants.set(Rt,mt)):(ht.currentProgram=mt,ht.uniformsList=null,ht.outputColorSpace=Y,ht.toneMapping=q),mt}function nt(x){if(x.uniformsList===null){let D=x.currentProgram.getUniforms();x.uniformsList=ks.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function et(x,D){let j=$t.get(x);j.outputColorSpace=D.outputColorSpace,j.batching=D.batching,j.batchingColor=D.batchingColor,j.instancing=D.instancing,j.instancingColor=D.instancingColor,j.instancingMorph=D.instancingMorph,j.skinning=D.skinning,j.morphTargets=D.morphTargets,j.morphNormals=D.morphNormals,j.morphColors=D.morphColors,j.morphTargetsCount=D.morphTargetsCount,j.numClippingPlanes=D.numClippingPlanes,j.numIntersection=D.numClipIntersection,j.vertexAlphas=D.vertexAlphas,j.vertexTangents=D.vertexTangents,j.toneMapping=D.toneMapping}function st(x,D,j,Y,q){D.isScene!==!0&&(D=Qe),ne.resetTextureUnits();let ht=D.fog,Rt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?D.environment:null,mt=ot===null?U.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ae.workingColorSpace,Mt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ct=P.get(Y.envMap||Rt,Mt),Bt=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qt=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!j.morphAttributes.position,S=!!j.morphAttributes.normal,B=!!j.morphAttributes.color,O=ri;Y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(O=U.toneMapping);let W=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,at=W!==void 0?W.length:0,G=$t.get(Y),xt=w.state.lights;if(te===!0&&(pe===!0||x!==lt)){let ue=x===lt&&Y.id===tt;gt.setState(Y,x,ue)}let ut=!1,Pt=!1;Y.version===G.__version?G.needsLights&&G.lightsStateVersion!==xt.state.version||q.isBatchedMesh&&G.batching===!1||!q.isBatchedMesh&&G.batching===!0||q.isBatchedMesh&&G.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&G.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&G.instancing===!1||!q.isInstancedMesh&&G.instancing===!0||q.isSkinnedMesh&&G.skinning===!1||!q.isSkinnedMesh&&G.skinning===!0||q.isInstancedMesh&&G.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&G.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&G.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&G.instancingMorph===!1&&q.morphTexture!==null||G.envMap!==Ct||Y.fog===!0&&G.fog!==ht||G.numClippingPlanes!==void 0&&(G.numClippingPlanes!==gt.numPlanes||G.numIntersection!==gt.numIntersection)||G.vertexAlphas!==Bt||G.vertexTangents!==Qt||G.morphTargets!==Ht||G.morphNormals!==S||G.morphColors!==B||G.morphTargetsCount!==at||G.numLightProbeGrids!==M(w.state.lightProbeGridArray)?ut=!0:(G.outputColorSpace!==mt||G.toneMapping!==O)&&(Pt=!0):(ut=!0,G.__version=Y.version);let qt=G.currentProgram;(ut===!0||Pt===!0)&&(qt=Pt===!0?C(Y,D,q,mt,O):I(Y,D,q),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,qt,G));let se=!1,he=!1,re=!1,Yt=qt.getUniforms(),le=G.uniforms;if(Ft.useProgram(qt.program)&&(se=!0,he=!0,re=!0),Y.id!==tt&&(tt=Y.id,he=!0),se||lt!==x){Ft.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Yt.setValue($,"projectionMatrix",x.projectionMatrix),Yt.setValue($,"viewMatrix",x.matrixWorldInverse);let Ie=Yt.map.cameraPosition;Ie!==void 0&&Ie.setValue($,He.setFromMatrixPosition(x.matrixWorld)),Te.logarithmicDepthBuffer&&Yt.setValue($,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Yt.setValue($,"isOrthographic",x.isOrthographicCamera===!0),lt!==x&&(lt=x,he=!0,re=!0)}if(G.needsLights&&(xt.state.sunShadowMap.length>0&&Yt.setValue($,"sunShadowMap",xt.state.sunShadowMap,ne),xt.state.directionalShadowMap.length>0&&Yt.setValue($,"directionalShadowMap",xt.state.directionalShadowMap,ne),xt.state.spotShadowMap.length>0&&Yt.setValue($,"spotShadowMap",xt.state.spotShadowMap,ne),xt.state.pointShadowMap.length>0&&Yt.setValue($,"pointShadowMap",xt.state.pointShadowMap,ne)),q.isSkinnedMesh){Yt.setOptional($,q,"bindMatrix"),Yt.setOptional($,q,"bindMatrixInverse");let ue=q.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),Yt.setValue($,"boneTexture",ue.boneTexture,ne))}q.isBatchedMesh&&(Yt.setOptional($,q,"batchingTexture"),Yt.setValue($,"batchingTexture",q._matricesTexture,ne),Yt.setOptional($,q,"batchingIdTexture"),Yt.setValue($,"batchingIdTexture",q._indirectTexture,ne),Yt.setOptional($,q,"batchingColorTexture"),q._colorsTexture!==null&&Yt.setValue($,"batchingColorTexture",q._colorsTexture,ne));let Ue=j.morphAttributes;if((Ue.position!==void 0||Ue.normal!==void 0||Ue.color!==void 0)&&V.update(q,j,qt),(he||G.receiveShadow!==q.receiveShadow)&&(G.receiveShadow=q.receiveShadow,Yt.setValue($,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&D.environment!==null&&(le.envMapIntensity.value=D.environmentIntensity),le.dfgLUT!==void 0&&(le.dfgLUT.value=m_()),he){if(Yt.setValue($,"toneMappingExposure",U.toneMappingExposure),G.needsLights&&k(le,re),ht&&Y.fog===!0&&Dt.refreshFogUniforms(le,ht),Dt.refreshMaterialUniforms(le,Y,yt,Et,w.state.transmissionRenderTarget[x.id]),G.needsLights&&G.numLightProbeGrids>0){let ue=E,Ie=0;for(let tn of w.state.lightProbeGridArray)tn.texture!==null&&(ue.textures[Ie]=tn.texture,ue.min[Ie]=tn.boundingBox.min,ue.max[Ie]=tn.boundingBox.max,ue.resolution[Ie]=tn.resolution,ue.intensity[Ie]=tn.intensity,Ie++);for(let tn in ue)ue[tn].length=Ie;le.probesSH.value=ue.textures,le.probesMin.value=ue.min,le.probesMax.value=ue.max,le.probesResolution.value=ue.resolution,le.probesIntensity.value=ue.intensity}ks.upload($,nt(G),le,ne)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ks.upload($,nt(G),le,ne),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Yt.setValue($,"center",q.center),Yt.setValue($,"modelViewMatrix",q.modelViewMatrix),Yt.setValue($,"normalMatrix",q.normalMatrix),Yt.setValue($,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){let ue=Y.uniformsGroups;for(let Ie=0,tn=ue.length;Ie<tn;Ie++){let Kn=ue[Ie];kt.update(Kn,qt),kt.bind(Kn,qt)}}return qt}function k(x,D){x.ambientLightColor.needsUpdate=D,x.sunLights.needsUpdate=D,x.sunLightShadows.needsUpdate=D,x.directionalLights.needsUpdate=D,x.directionalLightShadows.needsUpdate=D,x.pointLights.needsUpdate=D,x.pointLightShadows.needsUpdate=D,x.spotLights.needsUpdate=D,x.spotLightShadows.needsUpdate=D,x.rectAreaLights.needsUpdate=D,x.hemisphereLights.needsUpdate=D}function It(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(x,D,j){let Y=$t.get(x);Y.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),$t.get(x.texture).__webglTexture=D,$t.get(x.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,D){let j=$t.get(x);j.__webglFramebuffer=D,j.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(x,D=0,j=0){ot=x,it=D,Q=j;let Y=null,q=!1,ht=!1;if(x){let mt=$t.get(x);if(mt.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer($.FRAMEBUFFER,mt.__webglFramebuffer),bt.copy(x.viewport),_t.copy(x.scissor),ct=x.scissorTest,Ft.viewport(bt),Ft.scissor(_t),Ft.setScissorTest(ct),tt=-1;return}else if(mt.__webglFramebuffer===void 0)ne.setupRenderTarget(x);else if(mt.__hasExternalTextures)ne.rebindTextures(x,$t.get(x.texture).__webglTexture,$t.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Bt=x.depthTexture;if(mt.__boundDepthTexture!==Bt){if(Bt!==null&&$t.has(Bt)&&(x.width!==Bt.image.width||x.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(x)}}let Mt=x.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ht=!0);let Ct=$t.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ct[D])?Y=Ct[D][j]:Y=Ct[D],q=!0):x.samples>0&&ne.useMultisampledRTT(x)===!1?Y=$t.get(x).__webglMultisampledFramebuffer:Array.isArray(Ct)?Y=Ct[j]:Y=Ct,bt.copy(x.viewport),_t.copy(x.scissor),ct=x.scissorTest}else bt.copy(Xt).multiplyScalar(yt).round(),_t.copy(ie).multiplyScalar(yt).round(),ct=ye;if(j!==0&&(Y=R),Ft.bindFramebuffer($.FRAMEBUFFER,Y)&&Ft.drawBuffers(x,Y),Ft.viewport(bt),Ft.scissor(_t),Ft.setScissorTest(ct),q){let mt=$t.get(x.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,j)}else if(ht){let mt=D;for(let Mt=0;Mt<x.textures.length;Mt++){let Ct=$t.get(x.textures[Mt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Mt,Ct.__webglTexture,j,mt)}}else if(x!==null&&j!==0){let mt=$t.get(x.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,mt.__webglTexture,j)}tt=-1};function Lt(x){let D=$t.get(x);return(D.__readFormat!==x.format||D.__readType!==x.type)&&(D.__readFormat=x.format,D.__readType=x.type,D.__formatReadable=Te.textureFormatReadable(x.format),D.__typeReadable=Te.textureTypeReadable(x.type)),D}this.readRenderTargetPixels=function(x,D,j,Y,q,ht,Rt,mt=0){if(!(x&&x.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=$t.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Ct=Ft.getBoundFramebuffer($.READ_FRAMEBUFFER);Ft.bindFramebuffer($.READ_FRAMEBUFFER,Mt);try{let Bt=x.textures[mt],Qt=Bt.format,Ht=Bt.type;x.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+mt);let S=Lt(Bt);if(S.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(S.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=x.width-Y&&j>=0&&j<=x.height-q&&$.readPixels(D,j,Y,q,Nt.convert(Qt),Nt.convert(Ht),ht)}finally{Ft.bindFramebuffer($.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(x,D,j,Y,q,ht,Rt,mt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=$t.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(D>=0&&D<=x.width-Y&&j>=0&&j<=x.height-q){let Ct=Ft.getBoundFramebuffer($.READ_FRAMEBUFFER);Ft.bindFramebuffer($.READ_FRAMEBUFFER,Mt);let Bt=x.textures[mt],Qt=Bt.format,Ht=Bt.type;x.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+mt);let S=Lt(Bt);if(S.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(S.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let B=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,B),$.bufferData($.PIXEL_PACK_BUFFER,ht.byteLength,$.STREAM_READ),$.readPixels(D,j,Y,q,Nt.convert(Qt),Nt.convert(Ht),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),Ft.bindFramebuffer($.READ_FRAMEBUFFER,Ct);let O=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await xu($,O,4),$.bindBuffer($.PIXEL_PACK_BUFFER,B),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ht),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(B),$.deleteSync(O),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,D=null,j=0){let Y=Math.pow(2,-j),q=Math.floor(x.image.width*Y),ht=Math.floor(x.image.height*Y),Rt=D!==null?D.x:0,mt=D!==null?D.y:0;ne.setTexture2D(x,0),Ft.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,j,0,0,Rt,mt,q,ht),Ft.unbindTexture()},this.copyTextureToTexture=function(x,D,j=null,Y=null,q=0,ht=0){let Rt,mt,Mt,Ct,Bt,Qt,Ht,S,B,O=x.isCompressedTexture?x.mipmaps[ht]:x.image;if(j!==null)Rt=j.max.x-j.min.x,mt=j.max.y-j.min.y,Mt=j.isBox3?j.max.z-j.min.z:1,Ct=j.min.x,Bt=j.min.y,Qt=j.isBox3?j.min.z:0;else{let Yt=Math.pow(2,-q);Rt=Math.floor(x.width*Yt),mt=Math.floor(x.height*Yt),x.isDataArrayTexture?Mt=O.depth:x.isData3DTexture?Mt=Math.floor(O.depth*Yt):Mt=1,Ct=0,Bt=0,Qt=0}Y!==null?(Ht=Y.x,S=Y.y,B=Y.z):(Ht=0,S=0,B=0);let W=Nt.convert(D.format),at=Nt.convert(D.type),G;D.isData3DTexture?(ne.setTexture3D(D,0),G=$.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ne.setTexture2DArray(D,0),G=$.TEXTURE_2D_ARRAY):(ne.setTexture2D(D,0),G=$.TEXTURE_2D),Ft.activeTexture($.TEXTURE0),Ft.pixelStorei($.UNPACK_FLIP_Y_WEBGL,D.flipY),Ft.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Ft.pixelStorei($.UNPACK_ALIGNMENT,D.unpackAlignment);let xt=Ft.getParameter($.UNPACK_ROW_LENGTH),ut=Ft.getParameter($.UNPACK_IMAGE_HEIGHT),Pt=Ft.getParameter($.UNPACK_SKIP_PIXELS),qt=Ft.getParameter($.UNPACK_SKIP_ROWS),se=Ft.getParameter($.UNPACK_SKIP_IMAGES);Ft.pixelStorei($.UNPACK_ROW_LENGTH,O.width),Ft.pixelStorei($.UNPACK_IMAGE_HEIGHT,O.height),Ft.pixelStorei($.UNPACK_SKIP_PIXELS,Ct),Ft.pixelStorei($.UNPACK_SKIP_ROWS,Bt),Ft.pixelStorei($.UNPACK_SKIP_IMAGES,Qt);let he=x.isDataArrayTexture||x.isData3DTexture,re=D.isDataArrayTexture||D.isData3DTexture;if(x.isDepthTexture){let Yt=$t.get(x),le=$t.get(D),Ue=$t.get(Yt.__renderTarget),ue=$t.get(le.__renderTarget);Ft.bindFramebuffer($.READ_FRAMEBUFFER,Ue.__webglFramebuffer),Ft.bindFramebuffer($.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Ie=0;Ie<Mt;Ie++)he&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$t.get(x).__webglTexture,q,Qt+Ie),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$t.get(D).__webglTexture,ht,B+Ie)),$.blitFramebuffer(Ct,Bt,Ct+Rt,Bt+mt,Ht,S,Ht+Rt,S+mt,$.DEPTH_BUFFER_BIT,$.NEAREST);Ft.bindFramebuffer($.READ_FRAMEBUFFER,null),Ft.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(q!==0||x.isRenderTargetTexture||$t.has(x)){let Yt=$t.get(x),le=$t.get(D);Ft.bindFramebuffer($.READ_FRAMEBUFFER,F),Ft.bindFramebuffer($.DRAW_FRAMEBUFFER,Z);for(let Ue=0;Ue<Mt;Ue++)he?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Yt.__webglTexture,q,Qt+Ue):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Yt.__webglTexture,q),re?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,le.__webglTexture,ht,B+Ue):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,le.__webglTexture,ht),q!==0?$.blitFramebuffer(Ct,Bt,Ct+Rt,Bt+mt,Ht,S,Ht+Rt,S+mt,$.COLOR_BUFFER_BIT,$.NEAREST):re?$.copyTexSubImage3D(G,ht,Ht,S,B+Ue,Ct,Bt,Rt,mt):$.copyTexSubImage2D(G,ht,Ht,S,Ct,Bt,Rt,mt);Ft.bindFramebuffer($.READ_FRAMEBUFFER,null),Ft.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else re?x.isDataTexture||x.isData3DTexture?$.texSubImage3D(G,ht,Ht,S,B,Rt,mt,Mt,W,at,O.data):D.isCompressedArrayTexture?$.compressedTexSubImage3D(G,ht,Ht,S,B,O.width,O.height,Mt,W,O.data):$.texSubImage3D(G,ht,Ht,S,B,Rt,mt,Mt,W,at,O):x.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ht,Ht,S,Rt,mt,W,at,O.data):x.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ht,Ht,S,O.width,O.height,W,O.data):$.texSubImage2D($.TEXTURE_2D,ht,Ht,S,Rt,mt,W,at,O);Ft.pixelStorei($.UNPACK_ROW_LENGTH,xt),Ft.pixelStorei($.UNPACK_IMAGE_HEIGHT,ut),Ft.pixelStorei($.UNPACK_SKIP_PIXELS,Pt),Ft.pixelStorei($.UNPACK_SKIP_ROWS,qt),Ft.pixelStorei($.UNPACK_SKIP_IMAGES,se),ht===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&$.generateMipmap(G),Ft.unbindTexture()},this.initRenderTarget=function(x){$t.get(x).__webglFramebuffer===void 0&&ne.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ne.setTextureCube(x,0):x.isData3DTexture?ne.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ne.setTexture2DArray(x,0):ne.setTexture2D(x,0),Ft.unbindTexture()},this.resetState=function(){it=0,Q=0,ot=null,Ft.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};function Hs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ke;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.attributes[_]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in f.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(f.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=sf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let m=[];for(let v=0;v<a[h].length;++v)m.push(a[h][v][u]);let _=sf(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function sf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new en(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,m=h.count;u<m;u++)for(let _=0;_<e;_++){let v=h.getComponent(u,_);o.setComponent(u+f,_,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var of=new Float64Array(1),rf=new Int32Array(of.buffer);function lf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),f=0;for(let w of n){let p=w.itemSize;for(let A=0;A<r;A++)for(let X=0;X<p;X++){let U=Math.trunc(w.getComponent(A,X)*l+c)+0;h[A*s+f+X]=U===U?U:.5}f+=p}let u=1;for(;u<r*2;)u<<=1;let m=u-1,_=new Uint32Array(u).fill(4294967295),v=new Uint32Array(r).fill(4294967295),d=new Uint32Array(r),g=new Uint32Array(a),T=0;for(let w=0;w<a;w++){let p=e?e.getX(w):w,A=v[p];if(A===4294967295){let X=p*s,U=-2128831035;for(let L=0;L<s;L++)of[0]=h[X+L],U^=rf[0]^rf[1],U=Math.imul(U,2654435761),U^=U>>>16;U=Math.imul(U,2246822507),U^=U>>>13,U=Math.imul(U,3266489909),U^=U>>>16;let b=U&m;for(;;){let L=_[b];if(L===4294967295){d[T]=p,A=T++,_[b]=p;break}let R=L*s,F=!0;for(let Z=0;Z<s;Z++)if(h[R+Z]!==h[X+Z]){F=!1;break}if(F){A=v[L];break}b=b+1&m}v[p]=A}g[w]=A}let z=d.subarray(0,T),E=new Map,N=i.clone();for(let w in i.attributes)N.setAttribute(w,af(i.attributes[w],z,E));for(let w in i.morphAttributes)N.morphAttributes[w]=i.morphAttributes[w].map(p=>af(p,z,E));return N.setIndex(T>65535?new ss(g.buffer,1):new is(g,1)),N}function af(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var sl=(i=0,t=0,e=0)=>[i,t,e],St=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Xe=(i,t)=>St(i,t,-1),Ri=i=>Math.hypot(...i),Ci=(i,t)=>Ri(Xe(i,t)),qi=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],ln=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ve=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Le=(i,t,e)=>i+(t-i)*e,Ee=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),vn=i=>(i=Ee(i),i*i*(3-2*i)),xe=i=>{let t=Ri(i)||1;return i.map(e=>e/t)},dn=(i,t)=>xe(St(i,t,-qi(i,t))),g_=(i,t,e,n,s,r=1)=>St(St(St(i,t,s[0]*r),e,s[1]*r),n,s[2]*r);var __=[.05,.036,.024],x_=[.94,1.06,1,.8],Ei=(i,t,e)=>[...i.length===4?i.flat():[i,i,i,i].flat(),t,...e],Vn={relax:Ei([[.25,.4,.25],[.3,.5,.3],[.36,.58,.35],[.42,.66,.4]],.04,[.5,0,.45,.3,.25]),open:Ei([.1,.3,.15],.12,[.95,0,.3,.15,.1]),flat:Ei([.02,.06,.02],.16,[1.05,0,.06,.05,.02]),jug:Ei([.62,.8,.55],.03,[.35,0,.75,.5,.45]),pinch:Ei([[.48,.2,.12],[.6,.32,.12],[.72,.44,.12],[.84,.56,.12]],0,[.44,.43,.82,.69,.02]),sloper:Ei([[.2,.2,.16],[.22,.2,.16],[.22,.2,.16],[.2,.2,.16]],.17,[1,0,.28,.1,.1]),crimp:Ei([[.42,1.62,-.3],[.36,1.68,-.32],[.38,1.66,-.32],[.52,1.5,-.25]],.015,[-.5,.5,1,.5,.35]),mono:Ei([[1.35,1.65,.9],[.5,1.05,.25],[1.4,1.65,.9],[1.45,1.6,.9]],.01,[-.2,.3,1.15,.75,.6]),fist:Ei([1.45,1.65,1],.01,[-.1,.2,1.2,.8,.7])};function rl(i){let t=[];for(let u=0;u<4;u++){let m=(u-1.5)*-i[12],_=Math.cos(m),v=Math.sin(m),d=[(u-1.5)*.029,.112-Math.abs(u-1.3)*.006,0],g=0;for(let T=0;T<3;T++){g+=i[u*3+T];let z=[-v*Math.cos(g),_*Math.cos(g),-Math.sin(g)],E=__[T]*x_[u];t.push({a:d,t:z,x:[_,v,0],l:E,r:.0168*(1-T*.09),n:T,f:u}),d=St(d,z,E)}}let[e,n,s,r,a]=i.slice(13),o=Math.cos(e),l=Math.sin(e),c=u=>{let m=[u[0]*Math.cos(n)+u[2]*Math.sin(n),u[1],u[2]*Math.cos(n)-u[0]*Math.sin(n)];return[m[0]*o-m[1]*l,m[0]*l+m[1]*o,m[2]]},h=[-.046,.022,-.012],f=s;return[.05,.036].forEach((u,m)=>{f+=[r,a][m];let _=c([0,Math.cos(f),-Math.sin(f)]);t.push({a:h,t:_,x:c([1,0,0]),l:u,r:.02*(1-m*.09),n:m+1,f:4}),h=St(h,_,u)}),t}var v_=(i,t)=>{let e=rl(i).filter(n=>n.f===t).pop();return St(e.a,e.t,e.l)},y_=["relax","jug","pinch","sloper","crimp","mono"],M_=[0,.07,-.03],S_=[null,{y:[0,.78,-.62],z:[0,.62,.78],part:[0,.118,-.017],at:[0,.012,.452]},{y:[.738,.62,-.265],z:[.301,.048,.952],part:[0,0,0],at:[-.013,-.092,.438]},{y:[0,.78,-.62],z:[0,.62,.78],part:M_,at:[0,.2,.262]},{y:[0,.98,-.2],z:[0,.2,.98],part:1,at:[0,.092,.255]},{y:[0,.97,-.24],z:[0,.24,.97],part:1,at:[0,-.022,.15]}],b_=[null,{p:[0,.012,.39],n:[0,1,.04]},{p:[0,.345,.26],n:[0,.8,.6]},{p:[0,.292,.18],n:[0,.84,.54]},{p:[0,.088,.245],n:[0,1,.1]},{p:[0,-.052,.25],n:[0,1,0],out:.12}],Ws=(i,t)=>{let e=Math.cos(i.a),n=Math.sin(i.a),s=t[0]*e-t[1]*n,r=t[0]*n+t[1]*e,a=Math.cos(i.b),o=Math.sin(i.b);return[s,r*a-t[2]*o,r*o+t[2]*a]},cf=i=>[i[0]*1.05,i[1]*1.05,i[2]];function Yi(i,t,e=0){let n=Vn[y_[i.t]],s=S_[i.t],r=f=>[f[0]*t,f[1],f[2]],a=xe(s.y),o=dn(s.z,a),l=ln(a,o),c=typeof s.part=="number"?v_(n,s.part):s.part,h=g_(cf(s.at),l,a,o,c,-1.16);return{w:St(i.p,Ws(i,St(r(h),[e,0,0]))),y:Ws(i,r(a)),z:Ws(i,r(o)),g:n}}function al(i,t){let e=b_[i.t],n=xe(e.n);return{p:St(i.p,Ws(i,cf(e.p))),n:Ws(i,n),f:Ws(i,dn([t*(e.out??.5),0,-1],n)),flex:0}}var ol=(i,t,e,n,s)=>{let r=xe([0,-n,1]);return{p:[i,t,e+.004],n:r,f:dn([s*.32,1,n],r),flex:.8}},ll=(i,t,e)=>({p:[i,.012,t],n:[0,1,0],f:xe([e*.28,0,-1]),flex:0}),hf=(i,t,e,n=.2)=>{let s=xe([t*n,Math.sin(e),-Math.cos(e)]);return{p:i,f:s,n:dn([0,Math.cos(e),Math.sin(e)],s),flex:0}},Xs=(i,t=i.flex)=>{let e=Math.cos(t),n=Math.sin(t),s=St(i.f.map(a=>a*e),i.n,-n),r=St(i.n.map(a=>a*e),i.f,n);return[s,r,St(St(St(i.p,i.f,-.07),s,-.09),r,.093)]},zr=[.56,.55],qs=[.63,.62],uf=.74;function cl(i,t,e,n,s,r=1){let a=St(St(i,t,.135),e,n*.232*r),o=Xe(s,a),l=Ri(o)||1,c=o.map(u=>u/l),h=Ee(qi(c,t)),f=Ee((l-.75)/.4);return St(St(St(a,t,.065*h+.05*h*f),e,-n*.035*h),c,.05*f)}var Ys=(i,t,e,n,s=1)=>St(St(i,e,n*.112*s),t,-.08);function kr(i,t,e,n,s){let r=Xe(t,i),a=Ee(Ri(r),.05,e+n-.004),o=xe(r),l=(e*e-n*n+a*a)/(2*a),c=Math.sqrt(Math.max(0,e*e-l*l));return{mid:St(St(i,o,l),dn(s,o),c),end:St(i,o,a)}}var T_=[.55,.6,.75,.8,1,1.35];function A_(i,t){let e=t*7919+13,n=()=>(e=e*16807%2147483647)/2147483647;return n(),Array.from({length:i},(s,r)=>[(r%2?1:-1)*(.42+n()*.24),3.12+r*.9+(n()-.5)*.16,Math.round((n()-.5)*28)])}var hl=1.2,Gr=zr[0]+zr[1]-.025,ul=qs[0]+qs[1]-.02;function ff(i,t={}){let e={t:0,on:t,spots:[]},n=b=>[e.spots[b][0],e.spots[b][1],i(e.spots[b][0],e.spots[b][1])],s=[],r=(b,L)=>s.push([e.t+b,L]),a=(b,L,R,F,Z)=>{for(let it=0;it<b.p.length;it++)b.v[it]+=((L[it]-b.p[it])*R-b.v[it]*F)*Z,b.p[it]+=b.v[it]*Z},o=b=>({p:[b],v:[0]}),l=(b,L=e.tiers[b])=>({p:n(b),a:e.spots[b][2]*.017,b:e.spots[b][1]>3.3?.168:0,t:L}),c=(b,L)=>(i(b,L+.05)-i(b,L-.05))*10,h=(b,L,R)=>{let F=c(b,L);return{w:[b,L,i(b,L)+.055],y:xe([-R*.12,1,F]),z:xe([0,-F,1]),g:Vn.flat,k:null}},f=(b,L)=>({...al(l(b),L),pole:[L*1.1,.55,.1],on:"hold"}),u=(b,L,R)=>({...ol(b,L,i(b,L),c(b,L),R),pole:[R*.8,.3,.5],on:"wall"}),m=(b,L,R)=>({...ll(b,L,R),pole:[R*.3,0,-1],on:"mat"}),_=(b,L,R)=>({...hf(b,L,R),pole:[L*.45,.1,-.8],on:null}),v=(b,L,R,F,Z,it)=>{let Q=xe(Xe(b,L)),ot=R[1].w[1]-R[0].w[1],tt=F[1].p[1]-F[0].p[1],lt=xe([1,Ee(tt*.16,-.22,.22),Math.tan(Z)]),bt=xe([1,Ee(ot*.2,-.3,.3)-Ee(Q[0],-.4,.4)*.3,Math.tan(it)]);return{up:Q,hs:lt,ss:bt,ah:dn(lt,Q),s1:dn(ve(lt,bt,.8),Q)}};function d(b,L,R,F,Z,it,Q,ot,tt){for(;tt--;){let lt=v(b,L,R,F,Z,it),bt=(K,dt,Et,yt,Vt)=>{for(let jt=0;jt<3;jt++)K[jt]+=dt[jt]*(1-yt/Et)*Vt};F.forEach((K,dt)=>{if(!ot[dt])return;let Et=Xe(Xs(K)[2],Ys(L,lt.up,lt.ah,dt?1:-1)),yt=Ri(Et);yt>ul+.04&&F===e.foot?(ot[dt]=0,w(K)):yt>ul?bt(L,Et,yt,ul,.6*ot[dt]):yt<.36&&bt(L,Et,yt,.36,.5*ot[dt])}),R.forEach((K,dt)=>{if(!Q[dt])return;let Et=Xe(K.w,cl(b,lt.up,lt.s1,dt?1:-1,K.w)),yt=Ri(Et);yt>Gr?(bt(b,Et,yt,Gr,Q[dt]),bt(L,Et,yt,Gr,.5*Q[dt])):yt<.3&&bt(b,Et,yt,.3,.5*Q[dt])});let _t=Xe(b,L),ct=Ri(_t),H=(ct-uf)/ct;for(let K=0;K<3;K++)b[K]-=_t[K]*H*.3,L[K]+=_t[K]*H*.7;b[2]=Math.max(b[2],i(b[0],b[1])+.4),L[2]=Math.max(L[2],i(L[0],L[1])+.3)}}function g(b){let L=[null,null];for(let K=b;K>=0&&b-K<4;K--)e.tiers[K]&&L[K%2]===null&&(L[K%2]=K);if(b<2&&L[0]===null&&L[1]===null)return{c:[0,2.13,.6],hip:[0,1.4,.56],yaw:0,hand:[{w:[-.45,1.32,.52],y:xe([-.06,-1,-.12]),z:xe([-1,0,.35]),g:Vn.relax,k:null},h(.42,2.2,1)],foot:[m(-.19,.5,-1),m(.21,.42,1)]};let R=Math.max(...L.map(K=>K??-1)),F=R%2?1:-1,Z=Math.max(e.spots[b][1]-2.1,1.88),it=L.filter(K=>K!==null).map(K=>n(K)[0]),Q=it.reduce((K,dt)=>K+dt,0)/it.length*(it.length>1?.5:.62)||0,ot=[Q,Z,0];if(R>=0){let K=Yi(l(R),F).w,dt=K[0]-Q-F*.2;ot[1]=Math.max(Z,K[1]-Math.sqrt(1-Math.min(.6,dt*dt))-.26)}e.spots[b][3]&&([ot[0],ot[1]]=e.spots[b][3]),ot[2]=i(ot[0],ot[1])+.5;let tt=[ot[0]*.7,ot[1]-.73,0];tt[2]=i(tt[0],tt[1])+.4;let lt=(K,dt)=>K.w[1]>ot[1]-.05&&Ci(K.w,[ot[0]+dt*.23,ot[1]+.2,ot[2]])<Gr-.02,bt=[-1,1].map((K,dt)=>{let Et=L[dt]!==null&&Yi(l(L[dt]),K);return Et&&(L[dt]===b||lt(Et,K))?{...Et,k:L[dt]}:null}),_t=bt.map((K,dt)=>{let Et=dt?1:-1,yt=bt[1-dt],Vt=yt&&l(yt.k),jt=Vt&&[0,.17,0,.2,.2,0][Vt.t];return K||(jt&&yt.w[1]>ot[1]+.8?{...Yi(Vt,Et,Et*jt),k:yt.k}:h(ot[0]+Et*.46,ot[1]+.34,Et))});if(_t[0].k!==null&&_t[0].k===_t[1].k){let K=_t[0].k%2,dt=l(_t[0].k),Et=K?1:-1;_t[K]={...Yi(dt,Et,Et*[0,.17,0,.2,.2][dt.t]),k:_t[0].k}}let ct=[-1,1].map((K,dt)=>{let Et=Ys(tt,[0,1,0],[1,0,0],K),yt=null,Vt=9;for(let ie=Math.max(0,b-5);ie<b;ie++)if(e.tiers[ie]&&!_t.some(ye=>ye.k===ie)){let ye=f(ie,K),ce=Xs(ye)[2],De=Ci(ce,Et);De<ul-.03&&ce[1]<Et[1]-.2&&(ce[0]-tt[0])*K>.05&&Math.abs(De-.7)<Vt&&(Vt=Math.abs(De-.7),yt=ye)}if(yt)return yt;let jt=tt[0]+K*.36,Xt=Math.max(.3,tt[1]-(dt===R%2?.98:.88));for(let ie=0;ie<=b;ie++)e.tiers[ie]&&Math.abs(n(ie)[0]-jt)<.5&&Math.abs(n(ie)[1]-Xt)<.5&&(Xt=n(ie)[1]+.5);return u(jt,Xt,K)});ct.forEach(K=>{K.on==="hold"&&(tt[0]+=(K.p[0]-tt[0])*.22)});let H=-F*.16;return d(ot,tt,_t,ct,H,H*.5,[1,1],[1,1],14),{c:ot,hip:tt,yaw:H,hand:_t,foot:ct}}function T(b,L,R,F){let Z=b%2?1:-1,it=L[0]*.34,Q=L[0]-it-Z*.2,ot=[it,Math.max(F,L[1]-Math.sqrt(.92-Math.min(.5,Q*Q))-.26),0],tt=[Le(it,R.p[0],.3),ot[1]-.74,0];return ot[2]=i(ot[0],ot[1])+.43,tt[2]=i(tt[0],tt[1])+.31,{c:ot,hip:tt,yaw:-Z*.42}}e.load=(b,L,R)=>{e.spots=Array.isArray(R)?R:A_(b,R),e.i=L.length-1,e.tiers=[...L],e.holds=e.tiers.map(()=>({wob:0,spin:o(0),size:o(1)})),s.length=0,e.fly=null,e.shake=0,e.kick=o(0),e.slow=1,e.slowTo=1,e.dim=0,e.dimTo=0,e.zoom=0,e.zoomTo=0,e.cheer=0,e.dog=0,e.tremble=0,e.smile=0,e.pump=0,e.dangle=0,e.flash=0,e.flashT=1,e.busy=!1,e.glow=0,e.lastHit=null;let F=g(e.i);e.P=e.go=F,e.view=F.c,e.chest={p:[...F.c],v:sl()},e.hip={p:[...F.hip],v:sl()},e.hand=F.hand.map(Z=>({...Z,tw:null})),e.foot=F.foot.map(Z=>({...Z,tw:null})),e.turn=F.yaw,e.shakeAt=e.t+6+Math.random()*5,e.firm=0,e.hair=Array.from({length:5},(Z,it)=>({p:St(F.c,[0,.3-it*.12,.4]),o:St(F.c,[0,.3-it*.12,.4])})),e.lookTo=n(Math.min(e.i+1,b-1)),e.lookHold=e.t+2,[e.yaw,e.pit]=z(),e.twist=F.yaw*.5,e.blink=0,e.blinkAt=e.t+2,e.cam={p:[.2,F.c[1],0],v:sl()},e.bag=o(0)};let z=()=>{let b=e.lookTo;if(b==="cam")return[-1.5,.06];if(b==="crowd")return[1.4,-.05];if(b==="down")return[-.45,-.6];let L=xe(Xe(b,St(e.chest.p,[0,.55,0])));return[Ee(Math.atan2(L[0],Math.max(.3,-L[2])),-hl,hl),Ee(L[1],-.55,.5)]},E=(b,L,R,F={})=>{b.tw={a:{w:[...b.w],y:b.y,z:b.z,g:b.g},b:L,t0:e.t,dur:R,out:.2,over:.06,...F},b.k=b.off=null},N=(b,L,R=.28,F={})=>{let Z=()=>{b.on=L.on,t.step&&L.on&&t.step(L.p)},it=(Q,ot,tt)=>{b.tw={a:{p:[...b.p],n:b.n,f:b.f,flex:b.flex,pole:b.pole},b:Q,t0:e.t,dur:ot,lift:.16,...tt}};b.on=null,b.off=0,L.on==="wall"?it({...L,p:St(L.p,[0,.04,0])},R,{...F,done:()=>{Z(),it(L,.16,{lift:0})}}):it(L,R,{done:Z,...F})},w=b=>{b.tw=null,b.on=null,b.off=1},p=b=>{e.cheer=Math.max(e.cheer,b)},A=b=>{let L=b?1:-1;return{w:St(e.P.c,[L*.5,.92,.42]),y:xe([L*.1,1,0]),z:[0,0,1],g:Vn.fist}},X=(b,L,R)=>{let F=L?1:-1,Z=[b.w[0]-F*.16,b.w[1]-1.24,0];Z[2]=i(Z[0],Z[1])+.6,e.dangle=1,e.foot.forEach(w),e.go={c:Z,hip:St(Z,[-F*.12,-.72,.16]),yaw:R}};e.answer=(b,L,R)=>{if(e.busy||e.i>=e.spots.length-1)return!1;e.busy=!0;let F=e.i+1,Z=F%2,it=1-Z,Q=Z?1:-1,ot=n(F),tt=T_[b],lt=e.hand[Z],bt=e.hand[it],_t=e.P,ct=b?b===5?.72:.56:.5;e.lookTo=ot,e.lookHold=e.t+2.2,e.tiers[F]=b;let H=g(F);e.tiers.length=F,e.view=H.c;let K=b?Yi(l(F,b),Q):h(ot[0],Math.min(ot[1]-.1,_t.c[1]+1.6),Q),dt=H.foot[it],Et=T(F,K.w,dt,_t.c[1]+.06),yt=_t.foot[0].on==="mat",Vt=bt.k===null?lt.k!==null:bt.w[1]<Et.c[1]-.2||Ci(bt.w,St(Et.c,[-Q*.23,.2,0]))>Gr;e.go={c:St(_t.c,[0,-.07,.05]),hip:St(_t.hip,[-Q*.05,-.09,.06]),yaw:_t.yaw},e.firm=1,r(.13,()=>{e.go={c:ve(_t.c,Et.c,Vt?.12:.42),hip:ve(_t.hip,Et.hip,Vt?.16:.6),yaw:Et.yaw*.6}}),dt.on!=="mat"&&!Vt&&r(yt?.3:.2,()=>N(e.foot[it],dt,.3));let jt=()=>{e.go=Et,Vt&&E(bt,H.hand[it],.34,{done:()=>{bt.k=H.hand[it].k}})};return b?(e.fly={k:F,t:b,t0:e.t+.1,dur:ct-.1,from:[ot[0]+(Z?2.4:-2.4)*.7,ot[1]-2.6,9],to:ot},b>=4&&(e.dimTo=b===5?1:.45),r(ct,()=>{e.fly=null,e.tiers[F]=b,e.holds[F]={wob:0,spin:{p:[b===5?-7:-3.2],v:[0]},size:{p:[1.45],v:[-4]}},e.shake=tt,e.kick.v[0]-=2.6*tt,e.flash=1,e.flashT=b,e.lastHit={p:ot,at:e.t,t:b},e.holds.forEach((Xt,ie)=>{ie!==F&&(Xt.wob=.5*tt)}),e.dog=1,b===5?(e.slow=.3,r(.16,()=>{e.slowTo=1}),e.zoomTo=1):b===4&&(e.zoomTo=.5),t.hit&&t.hit(F,b,tt,ot),L&&L()}),r(ct+.04,()=>{e.i=F,e.P=H,jt(),E(lt,K,.32,{done:()=>{lt.k=F,e.go=H,e.firm=0,e.chest.v=St(e.chest.v,[Q*.3,-.5,.25],tt),e.hip.v=St(e.hip.v,[Q*.7,-.5,.5],tt),e.holds[F].size.v[0]-=2.4,e.glow=tt,p(tt),b===4&&(e.tremble=1),t.grab&&t.grab(F,b,tt,K.w),R&&R(),b===5?(X(lt,Z,Q*.3),e.hip.v=St(e.hip.v,[Q*2.4,-.4,3]),r(.62,()=>{e.dangle=0,e.go=H,N(e.foot[it],dt),r(.2,()=>N(e.foot[Z],H.foot[Z]))})):(Vt&&N(e.foot[it],dt,.24),r(Vt?.2:.08,()=>N(e.foot[Z],H.foot[Z]))),!Vt&&Ci(H.hand[it].w,bt.w)>.04&&r(.2,()=>E(bt,H.hand[it],.28,{done:()=>{bt.k=H.hand[it].k}}))}}),r(.16,()=>{w(e.foot[Z]),Vt&&w(e.foot[it])})}),b===3&&r(ct+.95,()=>{let Xt={w:[...lt.w],y:lt.y,z:lt.z,g:lt.g},ie={...Xt,w:St(Xt.w,[0,-.13,.05])};E(lt,ie,.4,{slide:1,done:()=>E(lt,Xt,.16,{slide:1,out:.05,done:()=>{lt.k=F,e.chest.v[1]+=.8,t.grab&&t.grab(F,1,.5,Xt.w)}})}),e.dog=.6}),b===5&&r(ct+1.25,()=>{let Xt=H.hand[it];e.lookTo="cam",e.lookHold=e.t+1.7,E(bt,A(it),.3,{free:1,done:()=>{e.pump=1,r(.75,()=>{e.pump=0,E(bt,Xt,.32,{done:()=>{bt.k=Xt.k}})})}})}),(b===4||b===3)&&r(ct+1.45,()=>{e.lookTo="cam",e.lookHold=e.t+1}),r(ct+1.5,()=>{e.dimTo=0,e.zoomTo=0}),r(ct+(b===5?2.75:1.6),()=>{e.busy=!1})):(r(ct-.26,()=>{jt(),E(lt,K,.26,{over:.02,done:()=>{e.shake=.5,e.kick.v[0]-=1.4,e.dog=.8,e.tiers[F]=0,e.holds[F]={wob:0,spin:o(0),size:o(1)},e.i=F,e.P=H,e.firm=0,t.miss&&t.miss(F,K.w),L&&L(),R&&R(),e.lookTo="down",e.lookHold=e.t+.9;let Xt=bt.k!==null;E(lt,{...K,w:St(K.w,[0,-.22,.01])},.13,{slide:1,done:()=>{lt.off=Xt?[Q*.62,-.5,.5]:[Q*.6,.02,.28],Xt?(X(bt,it,Q*.75),e.chest.v=St(e.chest.v,[Q*.6,-2.2,1.6]),e.hip.v=St(e.hip.v,[Q*2,-1.6,2.6])):e.go={...e.go,c:St(_t.c,[0,-.1,.16]),hip:St(_t.hip,[0,-.12,.1])}}}),r(Xt?.85:.5,()=>{e.dangle=0,e.go=H,E(lt,H.hand[Z],.3,{done:()=>{lt.k=H.hand[Z].k,t.grab&&t.grab(F,1,.4,lt.w)}}),Ci(H.hand[it].w,bt.w)>.04&&r(.3,()=>E(bt,H.hand[it],.28,{done:()=>{bt.k=H.hand[it].k}})),[it,Z].forEach((ie,ye)=>{(Ci(e.foot[ie].p,H.foot[ie].p)>.03||!e.foot[ie].on)&&r(.06+ye*.2,()=>N(e.foot[ie],H.foot[ie]))})})}})}),r(2.1,()=>{e.busy=!1})),!0},e.top=()=>{if(e.busy)return;e.busy=!0;let b=e.i<0?1:1-e.i%2,L=e.hand[b],R=e.P.hand[b];e.cheer=1.4,e.dog=1,e.smile=1,e.lookTo="cam",e.lookHold=e.t+2.6,E(L,A(b),.35,{free:1,done:()=>{e.pump=1,r(1.8,()=>{e.pump=0,E(L,R,.35,{done:()=>{L.k=R.k,e.busy=!1}})})}})};let U=b=>{if(e.busy)return!1;e.busy=!0;let L=e.i<0?1:1-e.i%2,R=L?1:-1,F=e.hand[L],Z=e.P.hand[L],it=St(e.hip.p,[R*.06,.16,.42]),Q=b?{w:it,y:xe([-R*.15,-1,-.1]),z:xe([R*.3,0,1]),g:Vn.relax}:{w:St(e.hip.p,[R*.52,.1,.22]),y:xe([R*.1,-1,.05]),z:xe([R,0,.3]),g:Vn.relax},ot=b?4:8;return e.go={...e.P,c:St(e.P.c,[-R*.05,-.03,.05])},E(F,Q,.42,{free:1,out:.25,over:0,done:()=>{for(let tt=0;tt<ot;tt++)r(tt*.12,()=>{E(F,{...Q,w:St(Q.w,b?[0,tt%2?0:-.08,0]:[tt%2?.035:-.035,tt%2?.02:-.03,0]),y:xe(St(Q.y,[tt%2?.3:-.3,0,0],b?.3:1))},.12,{slide:1,out:0,over:0}),b&&tt<3&&t.chalk&&t.chalk(it)});r(ot*.12+.06,()=>{e.go=e.P,E(F,Z,.42,{done:()=>{F.k=Z.k,e.busy=!1}})})}}),e.lookTo="down",e.lookHold=e.t+.9,!0};return e.chalk=()=>U(1),e.step=b=>{e.slow=Le(e.slow,e.slowTo,1-Math.exp(-b*5));let L=b*e.slow;e.t+=L;let R=e.t;for(let ct=0;ct<s.length;ct++)if(s[ct][0]<=R){let H=s[ct][1];s.splice(ct--,1),H()}let F=(ct,H,K)=>{e[ct]=Le(e[ct],H,1-Math.exp(-L*K))};F("shake",0,6),F("dim",e.dimTo,7),F("zoom",e.zoomTo,4),F("cheer",0,1.1),F("dog",0,.8),F("tremble",0,.9),F("smile",e.t<e.lookHold&&e.lookTo==="cam"?1:.15,3),F("flash",0,6),F("glow",0,3),a(e.kick,[0],420,11,L);for(let ct of e.holds)ct.wob*=Math.exp(-L*5),a(ct.spin,[0],150,15,L),a(ct.size,[1],320,17,L);for(let ct of e.hand)if(ct.tw){let H=ct.tw,K=Ee((R-H.t0)/H.dur),dt=Math.sin(Math.PI*K),Et=ct===e.hand[1]?1:-1,yt=vn(K*1.2),Vt=Vn.open;ct.w=St(ve(H.a.w,H.b.w,vn(K)),[0,Math.sin(Math.PI*K**1.7)*H.over,dt*H.out*(H.slide?.2:1)]);let jt=ve(H.a.y,H.b.y,yt);qi(H.a.y,H.b.y)<0&&(jt[0]+=Et*Math.sin(Math.PI*yt)*1.2,jt[2]+=Math.sin(Math.PI*yt)*.3),ct.y=xe(jt),ct.z=dn(ve(H.a.z,H.b.z,yt),ct.y),ct.g=H.slide?ve(H.a.g,H.b.g,K):K<.3?ve(H.a.g,Vt,K/.3):K<.72?Vt:ve(Vt,H.b.g,(K-.72)/.28),K>=1&&(ct.tw=null,Object.assign(ct,{w:[...H.b.w],y:H.b.y,z:H.b.z,g:H.b.g}),H.done&&H.done())}e.hand.forEach((ct,H)=>{if(!ct.off)return;let K=H?1:-1,dt=1-Math.exp(-L*9),Et=St(e.chest.p,[K*.23,.15,0]);ct.w=ve(ct.w,St(St(e.chest.p,ct.off),[Math.sin(R*9)*.1,Math.cos(R*7)*.12,0]),dt),ct.y=xe(ve(ct.y,xe(Xe(ct.w,Et)),dt)),ct.z=dn(ve(ct.z,[K*.5,.5,.6],dt),ct.y),ct.g=ve(ct.g,Vn.relax,dt)});for(let ct of e.foot)if(ct.tw){let H=ct.tw,K=Ee((R-H.t0)/H.dur),dt=vn(K);ct.p=St(ve(H.a.p,H.b.p,dt),[0,H.b.on==="hold"?Math.sin(Math.PI*K**1.6)*.12:0,Math.sin(Math.PI*K)*H.lift]),ct.n=xe(ve(H.a.n,H.b.n,dt)),ct.f=dn(ve(H.a.f,H.b.f,dt),ct.n),ct.flex=H.lift?K<.65?Le(H.a.flex,.1,Ee(K*4)):Le(.1,H.b.flex,(K-.65)/.35):Le(H.a.flex,H.b.flex,K),ct.pole=ve(H.a.pole,H.b.pole,dt),K>=1&&(ct.tw=null,Object.assign(ct,{p:[...H.b.p],n:H.b.n,f:H.b.f,flex:H.b.flex}),H.done&&H.done())}let Z=Math.sin(R*2.1),it=e.tremble*.012,Q=e.busy?.3:1,ot=St(e.go.c,[Math.sin(R*.7)*.035*Q,Z*.012*Q,0]),tt=St(e.go.hip,[Math.sin(R*.7-.8)*.06*Q+e.dangle*Math.sin(R*5)*.1,Z*.008*Q,0]);if(it&&(ot[0]+=Math.sin(R*61)*it,ot[1]+=Math.sin(R*73)*it),e.pump){let ct=e.hand[1-e.i%2];ct.tw||(ct.w[1]+=Math.sin(R*15)*L*1.4),ot[1]+=.05}let lt=e.firm>.5?1.9:1;a(e.chest,ot,62*lt,9.5*Math.sqrt(lt),L),a(e.hip,tt,52*lt,8*Math.sqrt(lt),L),a(e.bag,[-e.hip.v[0]*.28+Math.sin(R*.9)*.05],70,5,L),e.turn+=Ee((e.go.yaw-e.turn)*(1-Math.exp(-L*7)),-3*L,3*L),e.foot.forEach((ct,H)=>{if(!ct.off)return;let K=H?1:-1,dt=e.dangle,Et=St(e.hip.p,[K*(dt?.16:.4)+dt*Math.sin(R*7+H*2)*.13-e.hip.v[0]*.06,-1.25+H*.08*dt,.1+dt*Math.cos(R*6+H*2.4)*.16-e.hip.v[2]*.05]),yt=_(Et,K,dt?-1:-.7),Vt=1-Math.exp(-L*11);Et[1]=Math.max(.07,Et[1]),ct.p=ve(ct.p,Et,Vt),ct.p[2]=Math.max(ct.p[2],i(ct.p[0],ct.p[1])+.09),ct.n=xe(ve(ct.n,yt.n,Vt)),ct.f=dn(ve(ct.f,yt.f,Vt),ct.n),ct.flex*=1-Vt,ct.pole=ve(ct.pole,yt.pole,Vt)});{let ct=[...e.chest.p],H=[...e.hip.p];d(e.chest.p,e.hip.p,e.hand,e.foot,e.turn,e.twist,e.hand.map(K=>K.tw?K.tw.free||K.tw.slide?0:Ee((R-K.tw.t0)/K.tw.dur)**3:K.k!==null?1:0),e.foot.map(K=>K.on&&!K.tw?1:0),5),e.chest.v=St(e.chest.v,Xe(e.chest.p,ct),7),e.hip.v=St(e.hip.v,Xe(e.hip.p,H),7)}if(!e.busy&&e.i>=0&&R>e.shakeAt&&(e.shakeAt=R+9+Math.random()*7,e.hand.every(ct=>ct.k!==null)&&U(0)),R>e.lookHold){let ct=Math.min(e.i+1,e.spots.length-1),H=Math.random();e.lookTo=H<.55?n(ct):H<.7?"cam":H<.85?"crowd":n(Math.max(0,e.i)),e.lookHold=R+1.4+Math.random()*2}{let[ct,H]=z(),K=(dt,Et,yt)=>dt+Ee((Et-dt)*(1-Math.exp(-L*8)),-yt*L,yt*L);e.twist=K(e.twist,Ee(ct*(e.pump?.45:.2)+e.turn*.55,-.7,.7),2.5),e.yaw=Ee(K(e.yaw,ct,6),e.twist-hl,e.twist+hl),e.pit=K(e.pit,H,4)}R>e.blinkAt&&(e.blink=1,e.blinkAt=R+1.6+Math.random()*3),e.blink=Math.max(0,e.blink-L*7);let bt=e.fly,_t=[e.chest.p[0]*.3+.12,e.view[1],0];if((bt||e.lastHit&&R-e.lastHit.at<.7)&&(_t[1]+=.25),a(e.cam,_t,26,10,L),e.hairRoot){let ct=e.hair;ct[0].p=[...e.hairRoot];for(let H=1;H<ct.length;H++){let K=ct[H],dt=Xe(K.p,K.o);K.o=[...K.p],K.p=St(St(K.p,dt,.93),[Math.sin(R*1.3+H)*.02,-9,0],L*L);let Et=Xe(K.p,ct[H-1].p),yt=Ri(Et)||1;K.p=St(ct[H-1].p,Et,.125/yt)}}return L},e.rest=()=>{e.hairRoot&&e.hair.forEach((b,L)=>{b.p=St(e.hairRoot,[0,-.125*L,0]),b.o=[...b.p]})},e.body=()=>{let b=e.chest.p,L=e.hip.p,R=v(b,L,e.hand,e.foot,e.turn,e.twist),F=Math.cos(e.turn),Z=Math.sin(e.turn);return{C:b,H:L,hs:R.hs,ss:R.ss,hands:e.hand.map((it,Q)=>({...it,pole:e.tiers[it.k]===4?[Q?1.2:-1.2,-.25,.7]:null})),feet:e.foot.map((it,Q)=>{let ot=Xs(it)[2],tt=Ys(L,R.up,R.ah,Q?1:-1),lt=it.pole,bt=[lt[0]*F-lt[2]*Z,lt[1],lt[2]*F+lt[0]*Z];for(let _t=0;_t<4;_t++){let ct=kr(tt,ot,...qs,bt).mid,H=ct[2]-i(ct[0],ct[1])-.18;H<0&&(bt[2]-=H*3)}return{...it,pole:bt}})}},e.at=n,e}var xf=(i=Math.random)=>Object.fromEntries(Object.keys(LOOK).map(t=>[t,Math.floor(i()*LOOK[t].length)])),df=[{s:1,c:1,w:1,h:1,l:1},{s:1.13,c:1.1,w:1.09,h:1,l:1.13},{s:.93,c:.94,w:.92,h:1.07,l:.94},{s:1.07,c:1.2,w:1.32,h:1.18,l:1.17}],Je="#1c1340",w_=Math.PI*2,wn=i=>t=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=vn((t-n[0])/(s[0]-n[0]))*.5+Ee((t-n[0])/(s[0]-n[0]))*.5;return n.slice(1).map((a,o)=>a+(s[o+1]-a)*r)},pl=i=>{let t=parseInt(i.slice(1),16);return[t>>16,t>>8&255,t&255]},E_=i=>"#"+i.map(t=>Math.round(Ee(t,0,255)).toString(16).padStart(2,"0")).join(""),Dn=(i,t,e)=>E_(ve(pl(i),pl(t),e)),Js=i=>{let t=pl(i);return(t[0]*.3+t[1]*.59+t[2]*.11)/255},pf=i=>Js(i)<.16?Dn(i,"#6d62d8",.38):i,Zs=i=>Js(i)<.3?Dn(i,"#ffffff",.42):Je,Vr=i=>Js(i)>.62?"#2c4a7c":"#fff3d6",mf=wn([[0,.086,.084,.082],[.1,.092,.09,.088],[.28,.075,.073,.088],[.44,.058,.064,.057],[.5,.057,.07,.054],[.62,.075,.068,.073],[.76,.062,.055,.058],[.92,.043,.036,.037],[1,.04,.032,.033]]),gf=wn([[0,.124,.12,.14],[.12,.122,.124,.132],[.3,.102,.11,.105],[.45,.078,.09,.077],[.5,.076,.094,.072],[.57,.075,.078,.083],[.68,.078,.066,.098],[.82,.058,.052,.064],[.95,.043,.048,.046],[1,.045,.05,.05]]),R_=wn([[0,.2,.12,.13],[.2,.182,.11,.116],[.45,.205,.134,.134],[.7,.238,.145,.156],[.81,.243,.13,.15],[.9,.2,.104,.13],[.96,.125,.082,.104],[1,.072,.068,.08]]),dl=wn([[0,.25,.172,.2],[.13,.236,.156,.182],[.3,.206,.133,.142],[.5,.222,.149,.152],[.71,.251,.157,.168],[.81,.256,.143,.162],[.89,.234,.122,.15],[.95,.165,.1,.126],[1,.094,.085,.096]]),C_=wn([[0,.05,.045,.05],[.14,.16,.09,.13],[.4,.226,.124,.182],[.7,.222,.124,.166],[1,.202,.12,.134]]),I_=wn([[0,.008,.012,.01,0],[.05,.034,.05,.034,0],[.17,.046,.1,.042,0],[.33,.049,.1,.04,0],[.48,.051,.066,.038,0],[.68,.057,.046,.035,-.004],[.86,.05,.03,.029,-.014],[.96,.03,.018,.018,-.022],[1,.005,.004,.004,-.024]]),P_=wn([[-1,.02,.1,0],[-.94,.062,.146,.02],[-.8,.098,.163,.06],[-.55,.133,.168,.11],[-.25,.156,.172,.165],[.1,.167,.178,.2],[.4,.165,.178,.206],[.68,.137,.148,.172],[.88,.085,.092,.108],[1,.001,.001,.001]]),L_=i=>i>0?i*.215:i*.225,_f=(i,t,e,n=.16)=>s=>{let r=Math.abs(s-.5)<n?(s-.5+n)/(2*n):-1;if(r<0)return s<.5?ve(i,t,s*2):ve(t,e,s*2-1);let a=ve(i,t,1-2*n),o=ve(t,e,2*n);return ve(ve(a,t,r),ve(t,o,r),r)};function jc(i,t,e=!1){let{mat:n}=i,s=df[t.build]||df[0],r=new Ce,a=[],o=M=>e?Math.max(5,Math.round(M*.5)):M,l=M=>LOOK[M][t[M]]||LOOK[M][0],c=l("skin"),h=l("hairc"),f=pf(l("top")[1]),u=pf(l("legs")[1]),m=l("shoes")[1],_=l("hat")[1]||"#ffffff",v=t.cut,d=t.fit,g=t.hair===6,T=M=>(a.push(M),M),z=(M,I)=>I?T(i.line(M,I)):i.line(M);function E(M,I,C,nt){if(e)return null;let et=document.createElement("canvas");et.width=M,et.height=I;let st=et.getContext("2d");C&&(st.fillStyle=C,st.fillRect(0,0,M,I)),st.lineCap=st.lineJoin="round",nt(st,M,I);let k=T(new Bi(et));return k.colorSpace=je,k.anisotropy=8,k}let N=(M,I,C,nt,et=1)=>{M.globalAlpha=et,M.strokeStyle=nt,M.lineWidth=C,M.beginPath(),M.moveTo(I[0],I[1]),I.length===4?M.lineTo(I[2],I[3]):M.quadraticCurveTo(I[2],I[3],I[4],I[5]),M.stroke(),M.globalAlpha=1},w=(M,I,C,nt,et,st)=>{M.beginPath(),M.moveTo(I+st,C),M.arcTo(I+nt,C,I+nt,C+et,st),M.arcTo(I+nt,C+et,I,C+et,st),M.arcTo(I,C+et,I,C,st),M.arcTo(I,C,I+nt,C,st),M.closePath()},p=(M,I,C,nt,et,st,k,It,Lt,x=1)=>{M.globalAlpha=x,M.fillStyle=Lt,M.beginPath();let D=12,j=[],Y=[];for(let q=0;q<=D;q++){let ht=q/D,Rt=(1-ht)**2*I+2*ht*(1-ht)*nt+ht*ht*st,mt=(1-ht)**2*C+2*ht*(1-ht)*et+ht*ht*k,Mt=2*(1-ht)*(nt-I)+2*ht*(st-nt),Ct=2*(1-ht)*(et-C)+2*ht*(k-et),Bt=Math.hypot(Mt,Ct)||1,Qt=It*.5*Math.sin(Math.PI*(ht*.86+.07));j.push([Rt-Ct/Bt*Qt,mt+Mt/Bt*Qt]),Y.unshift([Rt+Ct/Bt*Qt,mt-Mt/Bt*Qt])}[...j,...Y].forEach((q,ht)=>ht?M.lineTo(...q):M.moveTo(...q)),M.fill(),M.globalAlpha=1},A=(M,I,C,nt=.8)=>{M.setLineDash([7,6]),N(M,I,2.4,C,nt),M.setLineDash([])},X=(M,I,C,nt,et,st)=>{M.globalAlpha=st,M.strokeStyle=nt,M.lineWidth=1.6,M.beginPath();for(let k=-C;k<I;k+=et)M.moveTo(k,C),M.lineTo(k+C,0);M.stroke(),M.globalAlpha=1},U=(M,I,C,nt,et,st,k=9,It=.55)=>{M.globalAlpha=It,M.strokeStyle=st,M.lineWidth=2.4,M.beginPath();for(let Lt=I;Lt<I+nt;Lt+=k)M.moveTo(Lt,C),M.lineTo(Lt,C+et);M.stroke(),M.globalAlpha=1};function b(M,I,C,nt={}){M=nt.exact?M:o(M),I=nt.exact?I:o(I);let et=(M+1)*(I+1),st=new Float32Array(et*3),k=new Float32Array(et*2),It=[],Lt=T(new Ke),[x,D]=nt.arc||[0,w_],j=[],Y=[],q=[],ht=nt.sq||1;for(let mt=0;mt<=I;mt++){let Mt=x+(D-x)*mt/I,Ct=Math.cos(Mt),Bt=Math.sin(Mt);q.push(Mt),j.push(Math.sign(Ct)*Math.abs(Ct)**ht),Y.push(Math.sign(Bt)*Math.abs(Bt)**ht)}for(let mt=0;mt<=M;mt++)for(let Mt=0;Mt<=I;Mt++){let Ct=mt*(I+1)+Mt,Bt=Ct+I+1;k[Ct*2]=Mt/I,k[Ct*2+1]=mt/M,mt<M&&Mt<I&&It.push(Ct,Ct+1,Bt,Bt,Ct+1,Bt+1)}Lt.setAttribute("position",new en(st,3)),Lt.setAttribute("uv",new en(k,2)),Lt.setIndex(It);let Rt=new Ze(Lt,C);if(Rt.castShadow=nt.cast!==!1,Rt.receiveShadow=!0,Rt.frustumCulled=!1,(nt.par||r).add(Rt),nt.line!==0){let mt=new Ze(Lt,z(nt.line||.014,nt.lmap));mt.frustumCulled=!1,Rt.add(mt)}return Rt.n=M,Rt.k=I,Rt.an=q,Rt.ring=(mt,Mt,Ct,Bt,Qt,Ht,S,B)=>{let O=mt*(I+1)*3;for(let W=0;W<=I;W++){let at=B?1+B(mt/M,q[W]):1,G=j[W]*Qt*at,xt=Y[W]*(Y[W]>0?Ht:S)*at;st[O++]=Mt[0]+Ct[0]*G+Bt[0]*xt,st[O++]=Mt[1]+Ct[1]*G+Bt[1]*xt,st[O++]=Mt[2]+Ct[2]*G+Bt[2]*xt}},Rt.all=mt=>{for(let Mt=0;Mt<=M;Mt++)for(let Ct=0;Ct<=I;Ct++){let Bt=mt(Mt/M,q[Ct],Ct/I),Qt=(Mt*(I+1)+Ct)*3;st[Qt]=Bt[0],st[Qt+1]=Bt[1],st[Qt+2]=Bt[2]}return Rt.done()},Rt.done=()=>{if(Lt.attributes.position.needsUpdate=!0,Lt.computeVertexNormals(),D-x>6.28){let mt=Lt.attributes.normal;for(let Mt=0;Mt<=M;Mt++){let Ct=Mt*(I+1),Bt=Ct+I,Qt=mt.getX(Ct)+mt.getX(Bt),Ht=mt.getY(Ct)+mt.getY(Bt),S=mt.getZ(Ct)+mt.getZ(Bt),B=Math.hypot(Qt,Ht,S)||1;mt.setXYZ(Ct,Qt/B,Ht/B,S/B),mt.setXYZ(Bt,Qt/B,Ht/B,S/B)}}return Rt},Rt}let L=(M,I,C,nt,et,st,k)=>{let It=Xe(I(1),I(0)),Lt=xe(ln(It,C));for(let x=0;x<=M.n;x++){let D=Le(et,st,x/M.n),j=xe(Xe(I(Math.min(1,D+.02)),I(Math.max(0,D-.02)))),Y=xe(ln(Lt,j)),q=nt(D,x/M.n);M.ring(x,I(D),ln(Y,j),Y,q[0],q[1],q[2],k)}M.done()},R=(M,I,C={})=>{let nt=T(n(I?"#ffffff":M,{map:I,...C}));return nt.userData.base=M,nt},F=(M,I,C,nt,et=.01)=>{let st=new Ze(T(M),I);return st.position.set(...C),st.castShadow=!0,st.receiveShadow=!0,et&&st.add(new Ze(M,z(et))),nt.add(st),st},Z=Dn(c,Je,Js(c)<.3?.62:.7),it=E(256,512,c,(M,I,C)=>{let nt=I*.25;p(M,nt-26,C*.5,nt,C*.478,nt+26,C*.5,5,Z),p(M,nt-16,C*.522,nt,C*.535,nt+18,C*.52,4,Z),p(M,I*.75-34,C*.5,I*.75,C*.512,I*.75+34,C*.497,5,Z),p(M,I*.75-20,C*.53,I*.75+4,C*.54,I*.75+26,C*.525,3,Z),p(M,I*.5,C*.46,I*.44,C*.34,I*.52,C*.22,5,Z,.9),p(M,I*.95,C*.47,I*1,C*.36,I*.94,C*.25,5,Z,.9),p(M,I*.55,C*.82,I*.6,C*.66,I*.54,C*.56,5,Z,.9),p(M,I*.1,C*.8,I*.04,C*.68,I*.08,C*.57,4,Z,.8);for(let et=0;et<4;et++)N(M,[I*(.32+et*.035),C*(.62+et*.012),I*(.32+et*.035),C*(.655+et*.012)],2.4,Z,.7)}),Q=E(256,512,c,(M,I,C)=>{let nt=I*.25;p(M,nt-34,C*.47,nt,C*.44,nt+34,C*.47,5,Z),p(M,nt-28,C*.52,nt,C*.55,nt+28,C*.52,5,Z),p(M,I*.75-30,C*.5,I*.75,C*.51,I*.75+30,C*.5,4,Z),p(M,I*.75,C*.8,I*.7,C*.7,I*.74,C*.58,6,Z),p(M,I*.55,C*.9,I*.5,C*.78,I*.53,C*.62,5,Z,.9),p(M,I*.97,C*.9,I*1,C*.78,I*.96,C*.64,5,Z,.9)}),ot={opacity:.5},tt=R(c,null,ot),lt=R(c,it,ot),bt=R(c,Q,ot),_t=Zs(f),ct=Vr(f),H=v===3,K=v>=2,dt=E(1024,1024,f,(M,I,C)=>{let nt=(st,k)=>[st*I,(1-k)*C];if(t.print===1){M.fillStyle=ct;for(let st=0;st<7;st++)M.fillRect(0,C*(.24+st*.105),I,C*.045)}if(t.print===2&&(M.fillStyle=ct,M.beginPath(),M.moveTo(0,0),M.lineTo(I,0),M.lineTo(I,C*.34),M.quadraticCurveTo(I*.75,C*.47,I*.5,C*.34),M.quadraticCurveTo(I*.25,C*.47,0,C*.34),M.fill(),N(M,[I*.5,C*.34,I*.75,C*.47,I,C*.34],5,_t),N(M,[0,C*.34,I*.25,C*.47,I*.5,C*.34],5,_t)),X(M,I,C,_t,11,H?.1:.055),t.print===3)for(let[st,k,It]of[[.75,1,[[-104,104,0],[-104,44,1],[-104,84,2]]],[.25,.62,[[-70,70,0]]]])It.forEach(([Lt,x,D],j)=>{let Y=C*.36+j*62*k,q=25*k,ht=[0,9,3,12,5,10,2];M.fillStyle=[ct,"#a9dcf0","#f58d6c"][D],M.beginPath(),ht.forEach((Rt,mt)=>M[mt?"lineTo":"moveTo"](I*st+Lt*k+Rt,Y-q+mt*q/3)),ht.forEach((Rt,mt)=>M.lineTo(I*st+x*k-ht[(mt*3+j)%7],Y+q-mt*q/3)),M.closePath(),M.fill(),M.lineWidth=5,M.strokeStyle=_t,M.stroke();for(let Rt=0;Rt<3+j%2;Rt++)N(M,[I*st+(Lt+26+Rt*34)*k,Y+9*k,I*st+(Lt+40+Rt*34)*k,Y-12*k],6*k,Je)});for(let st of[0,.5,1])N(M,[I*st,C*.2,I*st,C],5,_t,.8);A(M,[0,C*.955,I,C*.955],_t),A(M,[0,C*.968,I,C*.968],_t,.5),U(M,0,C*.012,I,C*.03,_t),N(M,[0,C*.046,I,C*.046],4,_t);let et=(st,k,It,Lt,x,D,j,Y)=>p(M,...nt(st,k),...nt(It,Lt),...nt(x,D),j,_t,Y);et(.655,.74,.672,.64,.7,.575,12),et(.845,.74,.828,.64,.8,.575,12),et(.75,.5,.746,.42,.752,.3,8,.9),et(.56,.73,.6,.69,.64,.705,10),et(.545,.67,.59,.62,.635,.63,9),et(.94,.73,.9,.69,.86,.705,10),et(.955,.67,.91,.62,.865,.63,9),et(.6,.33,.66,.28,.71,.3,11),et(.9,.35,.84,.295,.79,.31,11),et(.63,.25,.7,.205,.77,.23,10),et(.88,.245,.83,.2,.79,.2,9),et(.57,.22,.6,.17,.655,.165,9),et(.94,.2,.9,.14,.84,.14,9),et(.54,.44,.57,.39,.61,.4,8),et(.96,.46,.93,.4,.89,.41,8),et(.06,.72,.1,.67,.16,.69,10),et(.44,.72,.4,.67,.34,.69,10),et(.08,.34,.15,.28,.22,.3,11),et(.42,.36,.35,.29,.28,.3,11),et(.12,.22,.2,.17,.3,.2,10),et(.4,.22,.37,.17,.32,.15,9);for(let st=0;st<6;st++)N(M,[...nt(.665+st*.008,.55-st*.012),...nt(.678+st*.008,.5-st*.012)],4,_t,.75),N(M,[...nt(.835-st*.008,.55-st*.012),...nt(.822-st*.008,.5-st*.012)],4,_t,.75);if(H&&(U(M,0,C*.9,I,C*.1,_t,12),N(M,[0,C*.9,I,C*.9],6,_t),M.fillStyle=f,M.strokeStyle=_t,M.lineWidth=6,M.beginPath(),M.moveTo(I*.12,C*.86),M.lineTo(I*.16,C*.66),M.lineTo(I*.34,C*.66),M.lineTo(I*.38,C*.86),M.closePath(),M.stroke(),A(M,[I*.135,C*.85,I*.172,C*.675],_t),A(M,[I*.365,C*.85,I*.328,C*.675],_t)),v===1){M.globalCompositeOperation="destination-out";let st=(k,It,Lt,x)=>{M.beginPath(),M.ellipse(I*k,C*x,I*It,C*Lt,0,0,7),M.fill()};for(let k of[0,.5,1])st(k,.105,.17,.17);st(.25,.1,.1,0),st(.75,.085,.06,0),M.globalCompositeOperation="source-atop",M.lineWidth=16,M.strokeStyle=_t;for(let k of[0,.5,1])M.beginPath(),M.ellipse(I*k,C*.17,I*.105,C*.17,0,0,7),M.stroke();for(let[k,It,Lt]of[[.25,.1,.1],[.75,.085,.06]])M.beginPath(),M.ellipse(I*k,0,I*It,C*Lt,0,0,7),M.stroke()}}),Et=E(256,512,t.print===2?ct:f,(M,I,C)=>{let nt=t.print===2?Zs(ct):_t;if(t.print===1){M.fillStyle=ct;for(let et=0;et<7;et++)M.fillRect(0,C*(.06+et*.15),I,C*.06)}if(X(M,I,C,nt,9,H?.12:.06),N(M,[I*.75,0,I*.75,C],4,nt,.7),K){U(M,0,0,I,C*.07,nt),N(M,[0,C*.07,I,C*.07],5,nt);for(let[et,st]of[[.75,.5],[.7,.44],[.8,.56],[.25,.47],[.3,.54],[.7,.16],[.3,.13],[.72,.8]])p(M,I*(et-.16),C*st,I*et,C*(st+.03),I*(et+.16),C*(st-.01),8,nt)}else{A(M,[0,C*.1,I,C*.1],nt);for(let[et,st]of[[.2,.55],[.7,.4],[.45,.7],[.85,.75]])p(M,I*(et-.13),C*(st+.05),I*et,C*st,I*(et+.13),C*(st+.1),9,nt)}}),yt=R(f,dt,v===1&&!e?{alphaTest:.5,side:_n}:{}),Vt=R(f,Et),jt=Zs(u),Xt=d===0,ie=E(512,256,u,(M,I,C)=>{if(X(M,I,C,jt,7,Xt?.16:.07),N(M,[I*.75,C*.3,I*.75,C],4,jt),N(M,[0,C*.16,I,C*.16],4,jt),d===0||d===3)for(let nt of[.655,.845])M.lineWidth=4,M.strokeStyle=jt,M.beginPath(),M.moveTo(I*nt-27,C*.34),M.lineTo(I*nt+27,C*.34),M.lineTo(I*nt+25,C*.6),M.lineTo(I*nt,C*.68),M.lineTo(I*nt-25,C*.6),M.closePath(),M.stroke(),A(M,[I*nt-22,C*.4,I*nt+22,C*.4],jt);for(let nt of[.6,.9])p(M,I*nt-16,C*.86,I*nt,C*.78,I*nt+20,C*.82,7,jt)}),ye=E(256,1024,u,(M,I,C)=>{let nt=I*.25,et=I*.75,st=(k,It,Lt,x,D=9)=>p(M,k-Lt,C*It+x,k,C*It-x,k+Lt,C*It+x*.4,D,jt);X(M,I,C,jt,7,Xt?.16:.07);for(let k of[0,.5,1])N(M,[I*k,0,I*k,C],4,jt,.8),Xt&&k&&A(M,[I*k-7,0,I*k-7,C],jt,.7);if(d===1)A(M,[0,C*.95,I,C*.95],jt),st(et,.5,40,10),st(et-14,.3,34,12),st(nt,.4,36,-12),st(nt+10,.7,40,10),st(et+16,.72,30,12);else if(d===2)st(et,.5,30,5,6),st(et,.53,24,-5,5),st(nt,.47,26,7,5),M.fillStyle=Vr(u),M.fillRect(I*.5-9,0,18,C),N(M,[I*.5-9,0,I*.5-9,C],3,jt),N(M,[I*.5+9,0,I*.5+9,C],3,jt);else{st(et,.485,46,10,12),st(et-8,.52,40,-10,11),st(et+12,.455,34,10,9),st(et,.56,34,12,8),st(nt-20,.43,30,10),st(nt+24,.54,30,-10),st(et-10,.13,44,14,11),st(et+14,.19,36,12,9),st(nt,.1,40,14,10),st(nt+14,.17,30,12,8);for(let[k,It]of[[.25,.83],[.6,.86],[.85,.82],[.1,.9],[.45,.93],[.75,.92]])st(I*k,It,34,9,9);Xt?(M.fillStyle=Dn(u,"#ffffff",.22),M.strokeStyle=jt,M.lineWidth=4,M.beginPath(),M.moveTo(nt-38,C*.435),M.lineTo(nt+38,C*.43),M.lineTo(nt+40,C*.565),M.lineTo(nt-36,C*.57),M.closePath(),M.fill(),M.stroke(),X(M,1,1,jt,9,.1),M.setLineDash([7,6]),M.lineWidth=2.4,M.strokeRect(nt-30,C*.443,61,C*.114),M.setLineDash([])):(U(M,0,C*.94,I,C*.06,jt),N(M,[0,C*.94,I,C*.94],5,jt))}});ye&&(ye.flipY=!1),Q&&(Q.flipY=!1),it&&(it.flipY=!1);let ce=R(u,ie),De=R(u,ye),te={shirt:b(22,32,yt,{sq:.9,lmap:v===1?dt:null}),sleeve:v===1?null:[0,1].map(()=>b(K?22:9,16,Vt)),arm:[0,1].map(()=>b(24,16,lt,{line:.011})),leg:[0,1].map(()=>b(24,16,bt,{line:.011})),fit:[0,1].map(()=>b(d===1?12:28,18,De)),seat:b(9,28,ce,{sq:.92}),neck:b(5,14,tt,{line:.01}),body:v===1?b(16,26,tt,{sq:.9,line:.01}):null};te.arm.forEach(M=>{M.visible=!K});let pe=new Ce;pe.scale.setScalar(1.1),r.add(pe);let Re=(M,I,C=0,nt=C)=>{let[et,st,k]=P_(M),It=Math.sin(I);return[-Math.cos(I)*(et+C),L_(M)+Math.max(0,M)*nt,It*((It>0?st:k)+C)]},He=(M,I,C,nt,et,st={})=>b(M,I,C,{par:pe,line:.012,...st}).all((k,It)=>{let Lt=Math.abs(Math.atan2(Math.cos(It),Math.sin(It))),x=nt(Lt,It),D=x+(1-x)*k**.8,j=k<1?et*Math.min(1,k*(st.edge||7)):0;return Re(D,It,j*(st.f?st.f(k,It):1),st.top??et)});b(26,30,tt,{par:pe,line:.012}).all((M,I)=>Re(M*2-1,I));let qe=b(6,10,tt,{par:pe,line:.008});{let M=wn([[0,.004,.004,0],[.16,.03,.03,.02],[.4,.027,.034,.016],[.75,.015,.02,.012],[1,.008,.004,.01]]);for(let I=0;I<=qe.n;I++){let C=I/qe.n,nt=M(C);qe.ring(I,[0,-.078+C*.1,.172+(1-C)*.012],[-1,0,0],[0,0,1],...nt)}qe.done()}if(!g)for(let M of[-1,1]){let I=F(new zn(1,12,10),tt,[M*.168,-.018,-.012],pe,0);I.scale.set(.018,.046,.03),I.rotation.y=M*.35;let C=new Ze(I.geometry,z(.3));I.add(C);let nt=F(new kn(.014,.0035,5,10,4),R(Z),[M*.186,-.014,-.008],pe,0);nt.rotation.y=M*1.7}let Qe=(M,I)=>E(512,256,M,(C,nt,et)=>{let st=Js(M)<.2?Dn(M,"#8d83ff",.42):Dn(M,Je,.5);for(let k=0;k<46;k++){let It=(k+.3*Math.sin(k*7))*nt/45;p(C,It,et*(I?.02:.1+.1*Math.sin(k*3)),It+9*Math.sin(k),et*.5,It+14*Math.sin(k*1.7),et*(.98-.22*Math.abs(Math.sin(k*5))),3.4,st,.85)}}),[cn,,pn]=pl(h),$=cn>pn+40?ot:{},nn=()=>R(h,Qe(h,1),$),Pe=R(h,t.hair===5?E(512,256,Dn(h,c,.3),(M,I,C)=>{M.fillStyle=h;for(let nt=0;nt<900;nt++)M.beginPath(),M.arc(nt*97.3%I,nt*53.7%C,2.3,0,7),M.fill()}):Qe(h),$),Te=t.hat&&t.hat!==5,Ft=wn([[0,.56],[.55,.52],[.85,.34],[1.05,-.12],[1.25,-.16],[1.42,.2],[1.75,.18],[2.05,-.5],[2.5,-.66],[3.15,-.7]]),Se=t.hair,$t=null,ne=null,P=null;if(g){let M=R(h,E(512,256,h,(C,nt,et)=>{let st=Zs(h);for(let[k,It,Lt,x,D,j]of[[.75,.1,.6,.4,.62,.9],[.8,.1,.9,.4,.93,.9],[.7,.2,.55,.5,.5,.8],[.84,.2,1,.5,1,.8],[.76,.4,.74,.6,.78,.95],[.1,.15,.02,.4,.03,.9],[.4,.15,.48,.4,.47,.9]])p(C,nt*k,et*It,nt*Lt,et*x,nt*D,et*j,8,st)})),I=wn([[0,.5],[.45,.42],[.7,.05],[.84,-.6],[.95,-1],[3.2,-1]]);He(18,40,M,C=>I(C)[0],.028,{edge:12}),te.drape=b(9,28,M)}else{let M=Se===0?(C,nt)=>Ft(C)[0]-(C<1?.17+.07*Math.sin(nt*17):0)+.025*Math.sin(nt*23):C=>Ft(C)[0],I=[.034,.02,.02,.024,.028,.007][Se]*(Te?.5:1);if(He(16,40,Pe,M,I,{top:Te?.012:[.05,.022,.022,.03,.032,.007][Se],...Se===0&&!Te&&{f:(C,nt)=>1+.5*Math.sin(nt*9+C*7)*Math.sin(C*3.1)}}),Se===3){let C=[],nt=e?34:92;for(let et=0;et<nt;et++){let st=et*2.39996,k=1-(et+.5)/nt*1.62,It=Math.abs(Math.atan2(Math.cos(st),Math.sin(st)));if(k<Ft(It)[0]+.06||Te&&k>.12)continue;let Lt=Re(k,st,.03+.02*Math.sin(et*5),.04),x=new zn(.046+.013*Math.sin(et*3),e?6:10,e?5:8);x.translate(...Lt),C.push(x)}F(Hs(C),R(h,null,$),[0,0,0],pe,.011)}if(Se===2){let C=b(9,16,nn(),{par:pe,line:.012});for(let nt=0;nt<=C.n;nt++){let et=nt/C.n,st=(et-.5)*Math.PI,k=Math.cos(st)*(Te?.085:.112)+.001,It=Te?[0,.125+et*.06,-.2-et*.12]:[0,.235+et*.18,-.03-et*.03];C.ring(nt,It,[1,0,0],xe(ln(xe(Te?[0,.06,-.12]:[0,.13,-.05]),[1,0,0])),k,k,k,(Lt,x)=>.07*Math.sin(x*3+Lt*9))}C.done()}(Se===1||Se===4)&&($t=b(Se===1?20:12,Se===1?12:20,nn()),ne=Se===1?F(new kn(.034,.014,8,14),R("#f0438f"),[0,.088,-.222],pe,.008):null,ne&&(ne.rotation.x=-.35),Se===4&&(P=[0,1].map(()=>b(10,12,nn()))))}if(t.face===2&&!g&&b(9,26,Pe,{par:pe,line:.01,arc:[Math.PI/2-1.62,Math.PI/2+1.62]}).all((M,I)=>{let C=Math.abs(I-Math.PI/2),nt=Le(C<.34?-.76:-.62+(C-.34)*.42,0,0),et=Le(-1,Math.min(-.02,nt),M);return Re(et,I,.017*Math.min(1,(1-M)*6+.15),0).map((st,k)=>k===1?st-.012*(1-M):st)}),t.face===3){let M=R(Je);for(let C of[-1,1]){let nt=F(new kn(.05,.0075,6,24),M,[C*.067,.002,.182],pe,0);nt.rotation.y=C*.32,nt.scale.y=.86,F(new fn(.005,.005,.17,5),M,[C*.15,.014,.085],pe,0).rotation.set(1.57,0,C*-.36)}let I=F(new fn(.006,.006,.04,5),M,[0,.012,.196],pe,0);I.rotation.z=1.57}let y=Zs(_),rt=M=>R(_,E(512,256,_,M));if(t.hat===1&&He(14,36,rt((M,I,C)=>{U(M,0,0,I,C,y,13,.7),M.fillStyle=Dn(_,Je,.12),M.fillRect(0,C*.66,I,C*.34),U(M,0,C*.66,I,C*.34,y,13,.8),N(M,[0,C*.655,I,C*.655],7,y)}),M=>M<1?.3:.3-(M-1)*.2,.042,{top:.075,edge:30,f:M=>M<.32?1.25:1}),t.hat===2){He(14,36,rt((I,C,nt)=>{for(let et=0;et<6;et++)N(I,[C*et/6,0,C*et/6,nt],4,y,.8),A(I,[C*et/6+7,0,C*et/6+7,nt],y,.6)}),I=>I<.4?.42:.3-(I>1.2?.22:0),.034,{top:.04,edge:20});let M=b(6,14,R(Dn(_,Je,.1)),{par:pe,arc:[Math.PI*1.16,Math.PI*1.84]}).all((I,C)=>{let nt=Re(.06,C,.03+I*.14),et=(I<.5,1);return[nt[0]*(1-I*.12),nt[1]-I*.05*et,nt[2]]});M.material.side=_n}if(t.hat===3){He(12,36,rt((M,I,C)=>{M.fillStyle=Vr(_);for(let nt=0;nt<60;nt++)M.beginPath(),M.arc(nt%12*I/12+(nt/12|0)%2*20,C*(.12+(nt/12|0)*.19),7,0,7),M.fill();A(M,[0,C*.93,I,C*.93],y)}),M=>M<.8?.44:.44-(M-.8)*.24,.027,{top:.03,edge:20});for(let M of[-1,1]){let I=b(5,8,R(_),{par:pe,line:.01});for(let C=0;C<=I.n;C++){let nt=C/I.n,et=.012+.022*Math.sin(nt*2.6);I.ring(C,[M*nt*.07,-.03-nt*.13,-.232-nt*.02],[0,0,1],[1,0,0],et*.35,et,et)}I.done()}F(new zn(.026,10,8),R(_),[0,-.02,-.232],pe,.009)}if(t.hat===4&&(He(14,36,rt((M,I,C)=>{M.fillStyle=Dn(_,Je,.82);for(let nt of[.14,.25,.36,.64,.75,.86])w(M,I*nt-11,C*.26,22,C*.34,11),M.fill();M.fillStyle="#ff7a2f",M.fillRect(0,C*.86,I,C*.07),N(M,[0,C*.86,I,C*.86],4,y),N(M,[0,C*.93,I,C*.93],4,y)}),M=>M<1?.38:.38-(M-1)*.24,.06,{top:.07,edge:24,f:(M,I)=>1+.1*Math.cos(I*6)*Math.sin(M*3.1)}),!g))for(let M of[-1,1])F(new fn(.007,.007,.26,5),R(Je),[M*.15,-.12,.045],pe,0).rotation.set(-.42,0,M*-.36);if(t.hat===5){let M=F(new zi(.095,.27,20,1),rt((I,C,nt)=>{I.fillStyle="#f7c51e";for(let et=0;et<26;et++)I.beginPath(),I.arc(et*83%C,nt*(.2+et*37%100/130),11,0,7),I.fill()}),[.03,.325,-.01],pe,.012);M.rotation.z=-.14,F(new zn(.03,10,8),R("#f7c51e"),[.05,.46,-.01],pe,.01)}let Tt=document.createElement("canvas");Tt.width=Tt.height=e?128:384;let vt=Tt.getContext("2d"),Dt=T(new Bi(Tt));Dt.colorSpace=je,Dt.anisotropy=4;let Ut=R("#ffffff",Dt,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),pt=1.32,gt=b(14,18,Ut,{par:pe,line:0,cast:!1,exact:!0,arc:[Math.PI/2-pt,Math.PI/2+pt]}).all((M,I)=>Re(-.96+M*1.46,I,.003));gt.renderOrder=2;let Ot="",Zt=Js(h)>.7||g?Dn(g?"#3a241c":h,Je,.45):h;function V({blink:M=0,mouth:I="calm",brow:C=0,gx:nt=0,gy:et=0}){let st=[M>.5,I,C.toFixed(1),nt.toFixed(1),et.toFixed(1)].join();if(st===Ot)return;Ot=st;let k=vt,It=Tt.width/300;k.setTransform(It,0,0,It,0,0),k.clearRect(0,0,300,300),k.lineCap=k.lineJoin="round";let Lt=I==="oh",x=I==="grin";k.fillStyle="rgba(224,62,58,.3)";for(let Y of[-1,1])k.beginPath(),k.ellipse(150+Y*74,152,21,14,0,0,7),k.fill();if(t.face===1){k.fillStyle=Z;for(let Y of[-1,1])for(let[q,ht]of[[44,138],[58,146],[72,139],[50,156],[66,158],[82,150]])k.beginPath(),k.arc(150+Y*q,ht,2.7,0,7),k.fill()}for(let Y of[-1,1]){let q=150+Y*49,ht=104,Rt=M>.5?0:Lt?27:x?19:22,mt=28;if(!Rt)k.strokeStyle=Je,k.lineWidth=7,k.beginPath(),k.moveTo(q-mt,ht+2),k.quadraticCurveTo(q,ht+13,q+mt,ht+2),k.stroke();else{let Bt=()=>{k.beginPath(),k.moveTo(q-mt,ht+(Y<0?-1:3)),k.quadraticCurveTo(q-4,ht-Rt*1.35,q+mt,ht+(Y<0?3:-1)),k.quadraticCurveTo(q,ht+Rt*1.15,q-mt,ht+(Y<0?-1:3))};k.fillStyle="#fff",Bt(),k.fill(),k.save(),Bt(),k.clip();let Qt=q+nt*10,Ht=ht-1-et*7;k.fillStyle="#5a3420",k.beginPath(),k.arc(Qt,Ht,16,0,7),k.fill(),k.fillStyle=Je,k.beginPath(),k.arc(Qt,Ht,9.5,0,7),k.fill(),k.fillStyle="#fff",k.beginPath(),k.arc(Qt-5,Ht-6,4,0,7),k.fill(),k.restore(),k.strokeStyle=Je,k.lineWidth=3,Bt(),k.stroke(),k.lineWidth=7.5,k.beginPath(),k.moveTo(q-mt,ht+(Y<0?-1:3)),k.quadraticCurveTo(q-4,ht-Rt*1.35,q+mt,ht+(Y<0?3:-1)),k.stroke(),Se!==0&&Se!==5&&t.face!==2&&(k.lineWidth=5,k.beginPath(),k.moveTo(q+Y*mt,ht),k.lineTo(q+Y*(mt+9),ht-9),k.moveTo(q+Y*(mt-7),ht-6),k.lineTo(q+Y*(mt+1),ht-16),k.stroke())}let Mt=62-C*10-(Lt?8:0),Ct=I==="grit"?9:Lt?-7:0;k.fillStyle=Zt,k.beginPath(),k.moveTo(q-Y*27,Mt+4+Ct),k.quadraticCurveTo(q,Mt-13,q+Y*30,Mt+5-Ct*.4),k.quadraticCurveTo(q,Mt-1,q-Y*26,Mt+14+Ct),k.closePath(),k.fill()}k.strokeStyle=Z,k.lineWidth=4;for(let Y of[-1,1])k.beginPath(),k.arc(150+Y*20,170,7,Y<0?1.2:-.4,Y<0?3.6:2),k.stroke();let D=222,j=Dn(c,"#a3203a",.5);if(k.strokeStyle=Je,k.lineWidth=6.5,I==="grin")k.fillStyle="#7a1230",k.beginPath(),k.moveTo(106,D-13),k.quadraticCurveTo(150,D+2,194,D-13),k.quadraticCurveTo(182,D+34,150,D+34),k.quadraticCurveTo(118,D+34,106,D-13),k.fill(),k.save(),k.clip(),k.fillStyle="#fff",k.fillRect(100,D-16,100,21),k.fillStyle="#ff6f7d",k.beginPath(),k.ellipse(150,D+33,24,13,0,0,7),k.fill(),k.restore(),k.stroke();else if(I==="grit"){k.fillStyle="#fff",w(k,114,D-14,72,25,10),k.fill(),k.stroke(),k.lineWidth=3,k.beginPath(),k.moveTo(114,D-1),k.lineTo(186,D-1);for(let Y=128;Y<180;Y+=14)k.moveTo(Y,D-13),k.lineTo(Y,D+10);k.stroke()}else I==="oh"?(k.fillStyle="#7a1230",k.beginPath(),k.ellipse(150,D+2,17,22,0,0,7),k.fill(),k.stroke()):(k.fillStyle=j,k.beginPath(),k.moveTo(122,D-2),k.quadraticCurveTo(150,D+24,178,D-2),k.fill(),k.beginPath(),k.moveTo(114,D-7),k.quadraticCurveTo(150,D+13,186,D-8),k.stroke());Dt.needsUpdate=!0}let ft=e?0:.8,At=rl(Vn.relax),Nt=T(n("#ffffff",{vertexColors:!0})),zt=()=>{let M=new _e(c),I=new _e("#ffffff"),C=(k,It)=>new bi(k,It,3,e?6:9).translate(0,It/2,0),nt=[new zn(1,14,10).scale(.058,.075,.027).translate(0,.058,0),new bi(.034,.05,3,10).scale(1.12,1,.86).translate(0,-.015,0),...At.map(k=>C(k.r,k.l))];nt.forEach((k,It)=>{let Lt=k.attributes.position.count,x=new Float32Array(Lt*4),D=M.clone().lerp(I,It<2?0:ft*[0,.4,1][At[It-2].n]);for(let j=0;j<Lt;j++)x.set([D.r,D.g,D.b,.5],j*4);k.setAttribute("color",new en(x,4))});let et=T(Hs(nt)),st=[];return nt.forEach(k=>st.push((st[st.length-1]||0)+k.attributes.position.count)),{g:et,ends:st,p:et.attributes.position.array.slice(),n:et.attributes.normal.array.slice()}},kt=[0,1].map(M=>{let I=new Ce,C=zt(),nt=new Ze(C.g,Nt);I.scale.set(M?1.16:-1.16,1.16,1.16),nt.castShadow=nt.receiveShadow=!0,nt.frustumCulled=!1,nt.add(new Ze(C.g,z(.0085))),nt.children[0].frustumCulled=!1,I.add(nt),r.add(I);let et=null;return{g:I,pose(st){if(et&&st.every((D,j)=>Math.abs(D-et[j])<.002))return;et=st;let k=C.g.attributes.position,It=C.g.attributes.normal,Lt=k.array,x=It.array;rl(st).forEach((D,j)=>{let Y=ln(D.x,D.t);for(let q=C.ends[j+1]*3;q<C.ends[j+2]*3;q+=3)for(let ht=0;ht<3;ht++)Lt[q+ht]=D.a[ht]+D.x[ht]*C.p[q]+D.t[ht]*C.p[q+1]+Y[ht]*C.p[q+2],x[q+ht]=D.x[ht]*C.n[q]+D.t[ht]*C.n[q+1]+Y[ht]*C.n[q+2]}),k.needsUpdate=It.needsUpdate=!0}}}),ae="#2b2352",wt=Zs(m),oe=E(256,512,m,(M,I,C)=>{M.fillStyle=Dn(m,Je,.8),M.beginPath(),M.ellipse(I*.25,C*.265,I*.15,C*.075,0,0,7),M.fill();for(let[nt,et]of[[.43,Vr(m)],[.555,Vr(m)]])M.fillStyle=et,M.strokeStyle=wt,M.lineWidth=5,w(M,I*.02,C*nt,I*.46,C*.075,6),M.fill(),M.stroke(),A(M,[I*.07,C*(nt+.037),I*.43,C*(nt+.037)],et==="#fff3d6"?Je:"#fff");M.fillStyle=ae,M.beginPath(),M.moveTo(I*.53,0),M.lineTo(I*.55,C*.7),M.quadraticCurveTo(I*.46,C*.82,I*.25,C*.79),M.quadraticCurveTo(I*.04,C*.82,0,C*.7),M.lineTo(0,C),M.lineTo(I,C),M.lineTo(I,0),M.fill(),M.fillRect(0,0,I,C*.11),M.strokeStyle="#7a6fd0",M.lineWidth=4,M.beginPath(),M.moveTo(I*.08,C*.85),M.lineTo(I*.42,C*.85),M.moveTo(I*.12,C*.89),M.lineTo(I*.38,C*.89),M.stroke()});oe&&(oe.flipY=!1);let Jt=R(m,oe),Gt=[0,1].map(M=>{let I=new Ce;r.add(I);let C=b(18,18,Jt,{par:I,line:.012,sq:.9}),nt=-9;return{g:I,bend(et){if(!(Math.abs(et-nt)<.004)){nt=et;for(let st=0;st<=C.n;st++){let k=st/C.n,It=I_(k),Lt=-.19+k*.33,x=et*vn((Lt+.06)/.1),D=Math.cos(x),j=Math.sin(x),Y=.041+It[3];C.ring(st,[(M?-1:1)*.012*k*k,-.093+Lt*j+Y*D,.09+Lt*D-Y*j],[1,0,0],[0,D,-j],It[0],It[1],It[2])}C.done()}}}}),Kt=new Ce;r.add(Kt);{let M="#f58d6c",I=R(M,E(256,128,M,(k,It,Lt)=>{X(k,It,Lt,Je,9,.14),k.fillStyle=Je,k.fillRect(0,Lt*.3,It,Lt*.07),A(k,[0,Lt*.1,It,Lt*.1],Je),N(k,[It*.5,0,It*.5,Lt],4,Je)})),C=b(9,20,I,{par:Kt,line:.012}),nt=wn([[0,.02],[.03,.082],[.08,.092],[.5,.094],[1,.1]]);for(let k=0;k<=C.n;k++){let It=k/C.n,Lt=nt(It)[0];C.ring(k,[0,-.27+It*.235,0],[1,0,0],[0,0,-1],Lt,Lt*.82,Lt*.92,(x,D)=>.018*Math.sin(D*4+x*3)*x)}C.done();let et=b(4,24,R("#ffe9c9",E(256,64,"#ffe9c9",(k,It,Lt)=>{for(let x=0;x<150;x++)k.strokeStyle=Je,k.globalAlpha=.4,k.lineWidth=2,k.beginPath(),k.arc(x*61.7%It,x*23.3%Lt,4,x,x+2.6),k.stroke();k.globalAlpha=1})),{par:Kt,line:.01});for(let k=0;k<=et.n;k++){let It=k/et.n,Lt=[.103,.113,.115,.111,.088][Math.round(It*4)];et.ring(k,[0,-.075+It*.052,0],[1,0,0],[0,0,-1],Lt,Lt*.84,Lt*.94)}et.done(),F(new Ti(.09,18),R(Je),[0,-.026,0],Kt,0).rotation.x=-1.57;for(let[k,It]of[[-.014,.1],[.016,.075]]){let Lt=F(new bi(.006,It,3,6),R(Je),[k,-.1-It/2,.112],Kt,0);Lt.rotation.z=k*6}F(new Pn(.036,.03,.026),R("#ffffff"),[0,-.105,.113],Kt,.007);let st=new Ce;st.position.set(.112,-.16,.01),st.rotation.z=-.05,Kt.add(st),F(new Pn(.02,.17,.032),R("#e0a45c"),[0,0,0],st,.007),F(new Pn(.03,.06,.03),R(Je),[.02,-.05,0],st,.006),F(new Pn(.042,.024,.046),R("#2c4a7c"),[-.006,.035,0],st,.006)}let Ne=b(2,28,R("#2c4a7c"),{sq:.92,exact:!e,line:.008}),me=H&&b(10,20,Vt,{}),hi=H&&[0,1].map(()=>b(5,6,R("#ffffff"),{line:.006})),We=new un,Be=new Ge,ze=(M,I)=>M.set(I[0],I[1],I[2]),bn=new J,ke=new J,Ii=new J,Pi=!0;function ui(M,I=1){let{H:C,C:nt}=M,et=xe(Xe(nt,C)),st=St(nt,et,.3),k=M.arch??.03,It=St(C,et,-.1),Lt=St(st,It,-1),x=O=>{let W=St(It,Lt,O),at=Math.sin(Math.PI*Ee(O));return[W[0],W[1],W[2]-k*at]},D=O=>dn(ve(M.hs,M.ss,O),et),j=O=>ln(et,O),Y=(O,W)=>(1-O)*.035*Math.sin(W*5+O*8)+.012*Math.sin(W*3-O*21)*Math.sin(O*3.14),q=O=>(O>.6?Le(s.c,s.s,vn((O-.6)/.2)):Le(s.h*.4+s.w*.6,s.c,vn((O-.15)/.4)))*(H?1.07:1),ht=O=>Le(s.w*.7+.3,Le(1,s.c,.6),vn(O*2))*(H?1.09:1),Rt=M.lift||0,mt=d===2&&v===1;for(let O=0;O<=te.shirt.n;O++){let W=O/te.shirt.n,at=W*(1-Rt*.05)+Rt*.05,G=D(at),xt=dl(at),ut=at>.92?Le(q(at),1,(at-.92)/.08):q(at),Pt=at>.92?1:ht(at);te.shirt.ring(O,x(at),G,j(G),xt[0]*ut,xt[1]*Pt,xt[2]*Pt,Y)}if(te.shirt.done(),te.body){for(let O=0;O<=te.body.n;O++){let W=O/te.body.n,at=Le(.3,1,W),G=D(at),xt=R_(Le(.2,1,W)),ut=Le(q(at),1,vn((at-.88)/.12));te.body.ring(O,x(at),G,j(G),xt[0]*ut,xt[1]*ht(at),xt[2]*ht(at))}te.body.done()}let Mt=D(0),Ct=j(Mt);for(let O=0;O<=te.seat.n;O++){let W=O/te.seat.n,at=C_(W),G=W>.5?Le(s.h,s.w,(W-.5)*2):s.h;te.seat.ring(O,St(C,et,-.22+W*.32),Mt,Ct,at[0]*G,at[1]*G,at[2]*G)}te.seat.done();for(let O=0;O<=Ne.n;O++){let W=dl(.1),at=q(.1),G=ht(.1);Ne.ring(O,St(x(.12),et,(O/Ne.n-.5)*.036),Mt,Ct,W[0]*at+.012,W[1]*G+.012,W[2]*G+.012)}Ne.done();{let O=St(x(.12),Ct,-(dl(.1)[2]*ht(.1)+.085));ze(Kt.position,St(O,et,.02)),Be.makeBasis(ze(bn,Mt),ze(ke,et),ze(Ii,Ct.map(W=>-W))),Kt.quaternion.setFromRotationMatrix(Be),Kt.rotateZ((M.bag||0)*1.4),Kt.rotateX(.1)}let Bt=St(St(st,et,.17),[M.look[0]*.02,.07,-.035+M.look[2]*.015]);ze(pe.position,Bt),ze(We.position,Bt),We.up.set(et[0]*.5,1,0),We.lookAt(...St(Bt,M.look)),Pi?pe.quaternion.copy(We.quaternion):pe.quaternion.slerp(We.quaternion,I),pe.updateMatrix();let Qt=ze(bn,[0,-.13,-.045]).applyMatrix4(pe.matrix).toArray(),Ht=D(1),S=j(Ht);for(let O=0;O<=te.neck.n;O++){let W=O/te.neck.n,at=Le(.074,.062,W)*Le(1,s.l,.5);te.neck.ring(O,ve(St(st,et,-.07),Qt,W),Ht,S,at,at*.95,at)}if(te.neck.done(),V(M.face||{}),di.hairRoot=ze(bn,Se===4?[0,.03,-.19]:[0,.088,-.215]).applyMatrix4(pe.matrix).toArray(),$t){let O=Se===4,W=di.hairRoot,at=ze(bn,[0,.25,-1]).applyQuaternion(pe.quaternion).toArray(),G=(re,Yt,le)=>{let Ue=D(re),ue=dl(re),Ie=Ee((re-.92)/.08),tn=le+(H?.035:0);return St(St(x(re),Ue,-Math.cos(Yt)*(ue[0]*Le(q(re),1,Ie)+tn)),j(Ue),Math.sin(Yt)*(ue[1]*Le(ht(re),1,Ie)+tn))},xt=M.hair&&.2*Math.min(1,.08/(Ci(W,M.hair[0])||1)),ut=M.hair?M.hair.map((re,Yt)=>St(re,Xe(W,M.hair[0]),1-Yt*xt)):O?[W,St(W,et,-.13),G(1,-1.57,.1),G(.92,-1.57,.06),G(.82,-1.57,.04)]:[W,St(St(W,D(1),-.085),et,-.13),G(1,-.1,.06),G(.95,.55,.045),G(.86,.85,.035),G(.75,.95,.03),G(.63,1,.02)];if(M.hair&&!O){let re=j(D(.8)).map(Yt=>-Yt);ut=ut.map((Yt,le)=>{if(!le)return Yt;if(le===1)return St(W,xe(St(Xe(Yt,W),at,.16)),.12);let Ue=qi(Xe(Yt,nt),re);return Ue<.26?St(Yt,re,.26-Ue):Yt})}let Pt=re=>{let Yt=re*(ut.length-1),le=Math.min(ut.length-2,Math.floor(Yt));return ve(ut[le],ut[le+1],Yt-le)},qt=ze(bn,[-1,0,0]).applyQuaternion(pe.quaternion).toArray(),se=re=>St(at.map(Yt=>Yt*-.07*(1-vn(re*4))),[0,.05*(1-vn(re*4)),.02]),he=wn(O?[[0,.15],[.2,.215],[.7,.19],[.92,.12],[1,.02]]:M.hair?[[0,.026],[.14,.05],[.4,.066],[.75,.05],[1,.008]]:[[0,.026],[.15,.042],[.45,.044],[.75,.032],[1,.004]]);for(let re=0;re<=$t.n;re++){let Yt=re/$t.n,le=xe(Xe(Pt(Math.min(1,Yt+.06)),Pt(Math.max(0,Yt-.06)))),Ue=dn(O?ve(qt,M.ss,vn(Yt*1.6)):M.ss,le),ue=he(Yt)[0];$t.ring(re,O?St(Pt(Yt),se(Yt)):Pt(Yt),ln(ln(le,Ue),le),ln(le,Ue),ue,ue*(O?.36:.9),ue*.9,(Ie,tn)=>.06*Math.sin(tn*4+Ie*5))}$t.done()}if(P){let O=D(1),W=j(O);P.forEach((at,G)=>{let xt=G?1:-1,ut=(re,Yt,le)=>ze(bn,[re,Yt,le]).applyMatrix4(pe.matrix).toArray(),Pt=qi(Xe(ut(1,0,0),ut(0,0,0)),O)>0?xt:-xt,qt=(re,Yt,le)=>St(St(St(st,O,re),et,Yt),W,le),se=[ut(Pt*.165,.06,0),ut(Pt*.195,-.12,.02),qt(xt*.185,.05,.1),qt(xt*.165,-.16,.175),qt(xt*.15,-.36,.19)],he=wn([[0,.03],[.25,.055],[.6,.066],[.88,.045],[1,.006]]);for(let re=0;re<=at.n;re++){let Yt=re/at.n*4,le=Math.min(3,Math.floor(Yt)),Ue=ds=>{let Ji=Ee(ds)*4,$s=Math.min(3,Math.floor(Ji));return ve(se[$s],se[$s+1],Ji-$s)},ue=re/at.n,Ie=xe(Xe(Ue(ue+.08),Ue(ue-.08))),tn=dn(O,Ie),Kn=he(ue)[0];at.ring(re,ve(se[le],se[le+1],Yt-le),ln(ln(Ie,tn),Ie),ln(Ie,tn),Kn,Kn*.6,Kn*.6,(ds,Ji)=>.07*Math.sin(Ji*4+ds*5))}at.done()})}if(te.drape){for(let O=0;O<=te.drape.n;O++){let W=1-O/te.drape.n,at=Le(.115,.235,vn(W*1.1)),G=D(1);te.drape.ring(O,St(ve(St(Qt,et,.06),St(st,et,-.13),W),[0,0,0]),G,j(G),at*Le(1,1.12,W),at*Le(1.05,.82,W),at*Le(1.1,.86,W),(xt,ut)=>.05*W*Math.sin(ut*7)+.02*Math.sin(ut*3+xt*9))}te.drape.done()}if(me){for(let O=0;O<=me.n;O++){let W=O/me.n,at=Math.PI*(W*1.5-.25),G=D(1),xt=j(G),ut=St(St(St(st,G,Math.cos(at)*.135),xt,-Math.sin(at)*.13+.02),et,.02+Math.max(0,Math.sin(at))*-.015),Pt=xe(St(G.map(he=>-he*Math.sin(at)),xt,-Math.cos(at))),qt=.03+.05*Math.max(0,Math.sin(at)),se=xe(ln(et,Pt));me.ring(O,ut,se,ln(Pt,se),qt,qt*1.05,qt*1.15)}me.done(),hi.forEach((O,W)=>{let at=D(.9),G=j(at);for(let xt=0;xt<=O.n;xt++){let ut=xt/O.n;O.ring(xt,St(St(St(st,et,-.03-ut*.2),at,(W?1:-1)*.05),G,.115+ut*.05),at,ln(et.map(Pt=>-Pt),at),.008,.008,.008)}O.done()})}let B=D(.8);[-1,1].forEach((O,W)=>{let at=M.hands[W],G=s.l,xt=at.w||St(at.p,at.dir,-.15),ut=cl(nt,et,B,O,xt,s.s),Pt=xe(Xe(xt,ut)),qt=Ee(qi(Pt,et)),se=at.pole||St(St(B.map(Fe=>Fe*O*.85),et,-.8),j(B),-.5),he=kr(ut,xt,...zr,se),re=_f(ut,he.mid,he.end),Yt=St(ut,B,-O*.045),le=Fe=>Fe<.12?ve(Yt,re(.12),Fe/.12):re(Fe),Ue=Fe=>Math.sqrt(Ee(Fe/.11+.02));K||L(te.arm[W],te.sleeve?re:le,se,Fe=>{let hn=te.sleeve?1:Ue(Fe);return mf(Fe).map($i=>$i*G*hn)},te.sleeve?.2:0,1),te.sleeve&&L(te.sleeve[W],le,se,(Fe,hn)=>{let $i=mf(Fe),yl=K?(H?.024:.013)+(hn>.93?-.006:.008*Math.sin(Fe*30)):.014+.024*hn,Ml=Ue(Fe);return hn>.985?$i.map(Ki=>Ki*G*.8):$i.map(Ki=>(Ki*G+yl)*Ml)},0,K?.97:.33+.02*(1-qt),(Fe,hn)=>(H?.05:.03)*Math.sin(hn*3+Fe*(K?34:9)));let ue=kt[W];ue.pose(at.g||Vn[at.grip||"relax"]);let Ie=at.y||xe(ve(xe(Xe(he.end,he.mid)),at.dir,.5)),tn=dn(at.z||at.back,Ie);Be.makeBasis(ze(bn,ln(Ie,tn)),ze(ke,Ie),ze(Ii,tn)),ue.g.quaternion.setFromRotationMatrix(Be),ze(ue.g.position,he.end);let Kn=M.feet[W],[ds,Ji,$s]=Xs(Kn),ih=Ys(C,et,Mt,O,s.h),gl=Kn.pole||St(St(Mt.map(Fe=>Fe*O*1.05),et,.3),Ct,.8),_l=kr(ih,$s,...qs,gl),sh=_f(ih,_l.mid,_l.end);L(te.leg[W],sh,gl,Fe=>gf(Fe).map(hn=>hn*G),d===1?.2:.75,1);let xl=[.02,.03,.006,.03][d],rh=[.95,.4,.97,.93][d];L(te.fit[W],sh,gl,(Fe,hn)=>{let $i=gf(Fe),yl=d===1?.012+.03*hn:d===3?hn>.94?.012:xl+.012*Math.sin(Fe*40):d===0?xl+(Fe>.75?.012:0)+.005*Math.sin(Fe*44):xl,Ml=Le(.8,1,vn(hn*9));return hn>.985?$i.map(Ki=>Ki*G*.85):$i.map(Ki=>(Ki*G+yl)*Ml)},0,rh,d===2?null:(Fe,hn)=>.032*Math.sin(hn*3+Fe*27)*Math.exp(-(((Fe*rh-.5)/.16)**2))+.035*Math.sin(hn*2-Fe*38)*Ee(Fe*4-3));let vl=Gt[W];vl.bend(Kn.flex),Be.makeBasis(ze(bn,ln(Ji,ds)),ze(ke,Ji),ze(Ii,ds)),vl.g.quaternion.setFromRotationMatrix(Be),ze(vl.g.position,_l.end)}),Pi=!1}function fi(){r.updateMatrixWorld(!0);let M=r.matrixWorld.clone().invert(),I=[];r.traverse(st=>{if(!st.isMesh||st===gt||st.material.side===rn)return;for(let It=st;It;It=It.parent)if(!It.visible)return;let k=st.geometry.index?st.geometry.toNonIndexed():st.geometry.clone();if(k.applyMatrix4(M.clone().multiply(st.matrixWorld)),st.matrixWorld.determinant()<0)for(let It of["position","normal","color"]){let Lt=k.attributes[It];if(Lt)for(let x=0;x<Lt.count;x+=3){let D=[Lt.getX(x),Lt.getY(x),Lt.getZ(x)];Lt.setXYZ(x,Lt.getX(x+1),Lt.getY(x+1),Lt.getZ(x+1)),Lt.setXYZ(x+1,...D)}}if(k.deleteAttribute("uv"),!k.attributes.color){let It=new _e(st.material.userData.base),Lt=k.attributes.position.count,x=new Float32Array(Lt*4);for(let D=0;D<Lt;D++)x.set([It.r,It.g,It.b,st.material.opacity],D*4);k.setAttribute("color",new en(x,4))}I.push(k)});let C=Hs(I),nt=new Ze(C,i.vc||(i.vc=n("#ffffff",{vertexColors:!0}))),et=gt.clone();return et.geometry=gt.geometry.clone().applyMatrix4(pe.matrix),nt.add(new Ze(C,z(.02)),et),nt.castShadow=!0,nt.receiveShadow=!0,nt}let di={root:r,head:pe,tail:$t,bunch:ne,update:ui,bake:fi,hairRoot:[0,2.5,0],look:t,dispose(){r.removeFromParent(),a.forEach(M=>{M.dispose(),M.isTexture&&(M.image.width=M.image.height=0)})}};return di}function fs(i="down",t=0,e={}){let n=Math.sin(t*.9)*.025,s=Math.sin(t*2.1)*.006,r=[n+.02,1.425,0],a=[n*.4,2.165+s,.01],o=e.a||0,l=(c,h)=>({down:{p:[c*.47,1.22,-.06],dir:[c*.05,-1,-.18],back:[c,0,.2]},hip:h?{p:[.36,1.5,-.1],dir:[-.75,-.35,-.35],back:[.1,.3,-1],pole:[1,-.1,.5],grip:"relax"}:{p:[-.46,1.2,-.08],dir:[-.05,-1,-.18],back:[-1,0,.2]},clap:{p:[c*(o>0?.05:.3),2.2,-.5],dir:[-c*.25,.8,-.5],back:[c,0,.1],pole:[c*.8,-1,0],grip:"flat"},point:h?{p:[.62,2.62+o*.08,-.72],dir:[.45,.45,-.75],back:[.2,1,0],pole:[.6,-.8,0],grip:"mono"}:{p:[-.36,1.5,-.1],dir:[.75,-.35,-.35],back:[-.1,.3,-1],pole:[-1,-.1,.5]},shout:{p:[c*.2,2.72+o*.02,-.27],dir:[-c*.15,1,-.25],back:[c,0,0],pole:[c,-.7,-.1],grip:"open"},fist:h?{p:[.44,o>0?3.1:2.6,-.2],dir:[.05,1,-.1],back:[.3,0,1],pole:[1,-.3,0],grip:"fist"}:{p:[-.47,1.22,-.06],dir:[-.05,-1,-.18],back:[-1,0,.2]},head:{p:[c*.13,3.02,.04+o*.03],dir:[-c*.8,.5,.1],back:[0,.8,.4],pole:[c,.25,.1],grip:"flat"},up:{p:[c*.44,3.1+o*.07*c,-.1],dir:[c*.1,1,-.05],back:[0,0,1],pole:[c,-.2,.1],grip:h?"fist":"sloper"},rail:{p:[c*.32,1.5,-.5],dir:[-c*.2,-.1,-1],back:[0,1,0],grip:"jug"},belay:{p:[c*.1+.05,h?1.75:1.35,-.45],dir:[-c*.3,.5,-1],back:[c*.8,.5,.3],grip:"fist"}})[i];return{H:r,C:a,hs:[1,.03,0],ss:[1,-.03,0],arch:-.02,hands:[-1,1].map(l),feet:[-1,1].map(c=>({...ll(c*.19,-.13,c),pole:[c*.2,0,-1]})),look:xe(e.look||[0,0,-1]),face:{mouth:e.mouth||"calm",blink:e.blink||0,brow:e.brow||0},lift:/up|head/.test(i)?1:0}}var th=[0,16171548,16742955,2078872,15745679,6040543],Zi=1839936,ml=1.32,D_="#a9dcf0",Hr=16771529,eh=16092524,N_=2902652,vf=[.5,.55,.65,.75,.95,1.4],ci=(i,t)=>{let e=t-3.3;return e<-.4?0:e>.4?e*.17:.17*(e+.4)*(e+.4)/1.6},nh=7,yf=()=>(nh=nh*16807%2147483647)/2147483647,Nn=(i,t)=>i+yf()*(t-i),Wr=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Bi(n);return s.wrapS=s.wrapT=Cs,s.anisotropy=4,s},U_=15.5,F_=10;function O_(i,t,e={}){nh=7;let n=new el({canvas:i,antialias:!0}),r=Math.min(devicePixelRatio||1,2);n.setPixelRatio(r),n.shadowMap.enabled=!0,n.shadowMap.type=as;let a=new cr,o=new yn(33,1,.5,60);a.background=new _e(Hr);let l={value:4.6*r},c=(S,B)=>{S.uniforms.uS={value:B},S.vertexShader=S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
gl_Position = projectionMatrix * vec4(mvPosition.xyz * (1. + uS / length(mvPosition.xyz)), 1.);`).replace("void main",`uniform float uS;
void main`)};function h(S,B={}){let{map:O,sink:W=0,...at}=B,G=new yr({color:S,...O&&{map:O},...at});return G.onBeforeCompile=xt=>{xt.uniforms.uDot=l,c(xt,W),xt.fragmentShader=`uniform float uDot;
`+xt.fragmentShader.replace("#include <opaque_fragment>",`
        float lum = dot(outgoingLight, vec3(.333)) / max(.02, dot(diffuseColor.rgb, vec3(.333)));
        vec2 g = mat2(.7071, -.7071, .7071, .7071) * gl_FragCoord.xy / uDot; float d = length(fract(g) - .5);
        float ink = clamp((.86 - lum) * 1.25, 0., .74); float k = smoothstep(ink + .07, ink - .07, d);
        vec3 sh = diffuseColor.rgb * (diffuseColor.a < .9 ? vec3(.62, .4, .36) : vec3(.42, .36, .62)); // skin (marked by its alpha, which is never seen) darkens to a warmer brown, because violet would turn it green
         outgoingLight = mix(diffuseColor.rgb, sh, k) + totalEmissiveRadiance;
        #include <opaque_fragment>`)},G}let f={};function u(S,B){if(!B&&f[S])return f[S];let O=new In({color:B?16777215:Zi,side:rn,...B&&{map:B,alphaTest:.5}});return O.onBeforeCompile=W=>{W.uniforms.uW={value:S},W.vertexShader=W.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * uW;").replace("void main",`uniform float uW;
void main`),B&&(W.fragmentShader=W.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = vec3(.0116, .0065, .0513);
#include <opaque_fragment>`))},O.customProgramCacheKey=()=>"line"+!!B,B||(f[S]=O),O}let m={mat:h,line:u},_=S=>{let B=S.clone();B.deleteAttribute("normal"),B.deleteAttribute("uv");let O=lf(B);return O.computeVertexNormals(),O},v=(S,B,O,W=a,at={})=>{let G=new Ze(S,B);return O&&G.position.set(...O),G.castShadow=at.cast!==!1,G.receiveShadow=!0,at.line!==!1&&G.add(new Ze(at.w?_(S):S,u(at.w||.02))),W.add(G),G},d=(S,B=20)=>new zn(S,B,Math.round(B*.75)),g=(S,B,O)=>new Pn(S,B,O),T=(S,B)=>new bi(S,B,5,12),z=new br(16777215,16777215,1.35),E=new wr(16777215,2.5);Object.assign(E.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:1,far:24}),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),E.shadow.bias=-6e-4,E.shadow.normalBias=.02,a.add(z,E,E.target);let N=1.65,w=Wr(512,512,(S,B)=>{S.fillStyle=D_,S.fillRect(0,0,B,B);for(let O=0;O<9;O++){S.strokeStyle="rgba(28,19,64,.13)",S.lineWidth=Nn(3,7),S.lineCap="round";let W=Nn(40,B-60),at=Nn(40,B-40);S.beginPath(),S.moveTo(W,at),S.lineTo(W+Nn(8,34),at+Nn(-14,14)),S.stroke()}for(let O=0;O<6;O++)for(let W=0;W<6;W++){let at=(O+.5)*B/6,G=(W+.5)*B/6;S.fillStyle="rgba(28,19,64,.42)",S.beginPath(),S.arc(at,G,5,0,7),S.fill(),S.fillStyle="rgba(255,255,255,.35)",S.beginPath(),S.arc(at,G+5,3,0,7),S.fill()}S.strokeStyle="rgba(28,19,64,.3)",S.lineWidth=5,S.strokeRect(0,0,B,B);for(let[O,W]of[[18,18],[B-18,18],[18,B-18],[B-18,B-18]])S.fillStyle="rgba(28,19,64,.45)",S.beginPath(),S.arc(O,W,4.5,0,7),S.fill()});w.colorSpace=je;let p=Wr(256,256,(S,B)=>{S.fillStyle="#fff",S.fillRect(0,0,B,B);for(let O=0;O<260;O++)S.fillStyle=yf()<.8?"rgba(28,19,64,.32)":"rgba(28,19,64,.6)",S.beginPath(),S.arc(Nn(0,B),Nn(0,B),Nn(.8,2.3),0,7),S.fill()});p.colorSpace=je;let A=46,X=84,U=-14,b=-.6,L=U_,R=new Bn(1,1,A,X),F=R.attributes.position,Z=R.attributes.uv;for(let S=0;S<F.count;S++){let B=Le(U,ml,Math.pow(F.getX(S)+.5,.5)),O=Le(b,L,F.getY(S)+.5);F.setXYZ(S,B,O,ci(B,O)),Z.setXY(S,(B-ml)/N,O/N)}R.computeVertexNormals();let it=Float32Array.from({length:F.count},(S,B)=>F.getZ(B));v(R,h(16777215,{map:w,side:_n,sink:.26}),null,a,{line:!1});let Q=h(Hr,{sink:.26}),ot=new Ce;a.add(ot);for(let S=0;S<32;S++){let B=b+S*.5+.25,O=v(g(.09,.52,.3),Q,[ml+.03,B,ci(0,B)-.12],ot,{line:!1});O.rotation.x=B>3.5?Math.atan(.17):0}{let S=[];for(let B=b;B<L;B+=.3)S.push(new J(ml+.08,B,ci(0,B)+.04));v(new vr(new Us(S),40,.025,5),new In({color:Zi}),null,a,{line:!1})}let tt=(S,B)=>{let O=S.attributes.position;for(let W=0;W<O.count;W++)O.setXYZ(W,...B(O.getX(W),O.getY(W),O.getZ(W)));return S.computeVertexNormals(),S},lt=S=>S>0?S/(1+S*4.2):S,bt={1:S=>[[tt(new zn(.34,S+4,S/2|0,0,6.2832,1.5,1.6416),(B,O,W)=>[B,O,-lt(-W)]),[1.16,1.2,.86],[0,.06,.14],[.42,0,0]],[tt(new kn(.33,.062,S/2.3|0,S+8),(B,O,W)=>{let at=O/Math.hypot(B,O)*.33;return[B,lt(at)+O-at,W]}),[1.16,.86,1],[0,.06,.14],[-1.15,0,0]]],2:S=>{let B=d(.3,S),O=B.attributes.position;for(let W=0;W<O.count;W++){let at=O.getY(W)/.3;O.setXYZ(W,O.getX(W)*(.36+.38*at*at),O.getY(W)*1.45,O.getZ(W)*(.95+.1*at))}return B.computeVertexNormals(),[[B,[1,1,1],[0,0,.12]]]},3:S=>[[d(.4,S),[1.12,.8,.62],[0,0,.06]]],4:S=>{let B=d(.34,S),O=B.attributes.position;for(let W=0;W<O.count;W++){let at=O.getY(W);O.setXYZ(W,O.getX(W)*1.3,at>0?at*.28:at*.55,O.getZ(W)*(at>0?.85:.6))}return B.computeVertexNormals(),[[B,[1,1,1],[0,0,.05]]]},5:S=>[[d(.31,S),[1,1,.7],[0,0,.04]],[new kn(.115,.055,12,24),[1,1,1],[0,0,.24]]]},_t={};function ct(S,B){var at;let O=new Ce;for(let[G,xt,ut,Pt]of _t[S]||(_t[S]=bt[S](28))){let qt=v(G,_t[at="m"+S]||(_t[at]=h(th[S],{map:p})),ut,O,{w:.02});qt.scale.set(...xt),Pt&&qt.rotation.set(...Pt)}let W=_t.dk||(_t.dk=h(Zi));if(S===5)v(new Ti(.095,20),W,[0,0,.262],O,{line:!1,cast:!1});else{let G=v(new fn(.05,.05,.03,14),W,S===1?[0,-.2,.392]:S===4?[0,-.05,.24]:S===2?[0,0,.4]:[0,.02,.31],O,{line:!1,cast:!1});G.rotation.x=1.57}if(S===1){let G=v(tt(new Ti(.31,28),(xt,ut,Pt)=>[xt,lt(ut),Pt]),_t.in1||(_t.in1=h(11565584)),[0,.05,.14],O,{line:!1,cast:!1});G.scale.set(1.16,.86,1),G.rotation.x=-1.15}return B.add(O),O}let H=S=>{S.updateMatrixWorld(!0);let B=S.matrixWorld.clone().invert(),O=new Map;S.traverse(W=>{if(!W.isMesh)return;let at=W.material.uuid+W.castShadow,G=O.get(at)||O.set(at,{m:W.material,c:W.castShadow,r:W.receiveShadow,l:[]}).get(at),xt=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();xt.applyMatrix4(B.clone().multiply(W.matrixWorld)),G.l.push(xt)}),S.clear();for(let W of O.values()){let at=new Ze(Hs(W.l),W.m);at.castShadow=W.c,at.receiveShadow=W.r,S.add(at),W.l.forEach(G=>G.dispose())}return S},K=[9423844,8174038,12904179].map(S=>h(S,{map:p})),dt=_t.dk||(_t.dk=h(Zi)),Et=[],yt=(S,B,O,W)=>(S.position.set(B,O,ci(B,O)),O>3.3&&(S.rotation.x=.168),a.add(S),H(S),Et.push({g:S,p:[B,O,ci(B,O)],r:W}),S),Vt=[[()=>tt(d(.3,18),(S,B,O)=>[S*(1.05-B*1.5),B*1.5,O*.6*(1.1-B)]),.5,[0,-.2,.27]],[()=>tt(T(.1,.95).rotateZ(1.57),(S,B,O)=>[S,B+S*S*.45-.06,O*1.15]),.62,[.33,-.03,.12]],[()=>d(.11,12).scale(1.15,.85,.8),.15,null],[()=>tt(d(.34,20),(S,B,O)=>[S*1.25,B>0?B*.4:B*.9,O*(B>0?1:.55)]),.42,[-.16,.03,.33]],[()=>tt(d(.28,20),(S,B,O)=>{let W=.72+.5*Math.abs(S/.28)**1.5;return[S*1.75,B*W,O*W*.75]}),.5,null],[()=>tt(d(.36,24),(S,B,O)=>{let W=1+.2*Math.cos(3*Math.atan2(B,S)+.5);return[S*W,B*W,O*.6]}),.44,[.1,.1,.2]],[()=>tt(d(.4,22),(S,B,O)=>[S*(1+.13*Math.sin(B*9)),B*(1+.1*Math.cos(S*8)),O*.42]),.46,[-.13,.15,.15]],[()=>tt(d(.3,18),(S,B,O)=>[S*.62+B*B*1.5-.05,B*1.35,O*.7]),.46,[.02,-.05,.2]]],jt=[];for(let[S,B,O,W,at,G]of[[1,0,-1.6,1.15,.3,.9],[2,0,-1.2,1.7,0,1],[7,0,-2.05,1.55,.4,.8],[2,0,1.08,1.5,0,1],[5,0,1.02,2.45,1.1,.6],[2,2,-1.52,3.95,0,1.1],[3,2,-2.2,4.1,-.25,1.05],[3,2,-2.35,4.85,.35,.7],[2,1,-1.5,5.75,0,1.2],[6,1,-2.25,6.15,.2,1],[2,1,-1.85,6.85,0,.9],[2,2,-1.52,7.55,0,1.1],[4,2,-2.3,7.75,-.7,1],[0,2,-3.2,7.5,2.4,.85],[2,1,-1.5,9.35,0,1.2],[5,1,-2.2,10.15,.3,1],[5,1,-2.9,10.5,1.3,.7],[1,0,-2.25,11.6,-.5,.85],[6,2,-2.1,12.8,.8,.8],[0,0,-3.3,1.3,1.9,1],[7,0,-4.1,1.75,.8,1],[2,0,-3.6,2.15,0,1.2],[4,0,-4.7,2.7,.5,.9],[1,2,-5.8,1.2,.2,1],[6,2,-6.9,1.6,0,1.1],[2,2,-6.15,1.95,0,1.2],[3,1,-3.7,5.9,.3,1],[2,1,-3.2,6.5,0,1.2],[0,1,-4.5,6.9,.7,.9],[5,1,-4.2,8.2,2,1],[4,2,-6.4,6.6,.9,1],[7,2,-7.3,7.3,.2,1.1],[6,0,-4.6,11.2,0,1.1],[1,0,-5.8,11.9,.6,1]]){let[xt,ut,Pt]=Vt[S],qt=new Ce,se=new Ce;v(jt[S]||(jt[S]=xt()),K[B],null,se),Pt&&(v(new fn(.045,.045,.06,12),dt,Pt,se,{line:!1,cast:!1}).rotation.x=1.57),se.rotation.z=at,se.scale.setScalar(G),se.position.z=.09*G,qt.add(se),yt(qt,O,W,ut*G)}let Xt=h(Hr),ie=new In({color:Zi});for(let[S,B,O,W]of[[-2.35,2.75,.7,.4],[-2.75,9,.85,1.5],[-5.1,4.5,1.05,2.2]]){let at=new Ce,G=new zi(O,O*.55,3).toNonIndexed().rotateX(1.57).rotateZ(W).translate(0,0,O*.275+.014);G.computeVertexNormals(),v(G,Xt,null,at,{line:!1});let xt=new mr(G).attributes.position;for(let ut=0;ut<xt.count;ut+=2){let Pt=new J().fromBufferAttribute(xt,ut),qt=new J().fromBufferAttribute(xt,ut+1),se=v(T(.02,Pt.distanceTo(qt)),ie,null,at,{line:!1,cast:!1});se.position.copy(Pt).lerp(qt,.5),se.quaternion.setFromUnitVectors(new J(0,1,0),qt.sub(Pt).normalize())}yt(at,S,B,O)}H(ot);let ye=Array.from({length:F_},()=>{let S=new Ce;a.add(S);let B=new Ce;return v(new Ti(.05,18),ie,[0,0,.014],B,{line:!1,cast:!1}),v(new xr(.05,.072,18),K[1],[0,0,.012],B,{line:!1,cast:!1}),S.add(B),{g:S,nut:B,t:0,h:null}}),ce={nut:new Ce,note:new Ce};{let S=h(14937329),B=ce.nut,O=ce.note;v(new fn(.1,.1,.03,20),S,[0,0,.02],B,{w:.024}).rotation.x=1.57,v(new fn(.034,.034,.26,12),dt,[0,0,.13],B,{line:!1}).rotation.x=1.57,v(new fn(.085,.085,.07,6),S,[.004,.006,.15],B,{w:.024}).rotation.set(1.3,0,.28);for(let ut=0;ut<3;ut++)v(new kn(.036,.007,5,14),S,[0,0,.2+ut*.024],B,{line:!1});let at=Wr(128,160,(ut,Pt,qt)=>{ut.fillStyle="#fff",ut.fillRect(0,0,Pt,qt),ut.fillStyle="#1c1340";for(let[se,he]of[[34,78],[58,92],[82,60],[106,84],[130,44]])ut.fillRect(16,se,he,7)});at.colorSpace=je;let G=new Ce;G.position.set(0,.3,0),G.rotation.z=-.07,O.add(G);let xt=(ut,Pt,qt,se,he)=>{v(g(ut,Pt,qt),se,he,G,{line:!1}),v(g(ut+.044,Pt+.044,qt),dt,[he[0],he[1],he[2]-.008],G,{line:!1})};xt(.46,.62,.035,h(eh),[0,-.36,.05]),v(new Bn(.38,.48),h(16777215,{map:at}),[0,-.4,.07],G,{line:!1,cast:!1}),xt(.2,.07,.05,S,[0,-.09,.08]),v(new kn(.045,.012,6,18),dt,[0,-.02,.06],G,{line:!1}),v(new fn(.016,.016,.14,8),dt,[0,.3,.06],O,{line:!1}).rotation.x=1.57,v(T(.016,.05),dt,[0,.325,.13],O,{line:!1});for(let ut of[B,O])a.add(ut),ut.visible=!1}let De=new Ce;a.add(De);let te=0,pe=S=>1.38+.27*vf[S],Re=Wr(256,256,S=>{S.translate(128,128),S.fillStyle="#fff",S.strokeStyle="#1c1340",S.lineWidth=7,S.lineJoin="round",S.beginPath();for(let B=0;B<26;B++){let O=B%2?68+B*7%11:98+B*37%25,W=(B+B*5%3*.13)/26*6.283;S.lineTo(Math.cos(W)*O,Math.sin(W)*O)}S.closePath(),S.fill(),S.stroke()});Re.colorSpace=je;let He=new Ze(new Bn(1,1,20,20),new In({map:Re,alphaTest:.5})),qe=He.geometry.attributes.position.clone();He.frustumCulled=!1,He.material.onBeforeCompile=S=>c(S,.26),a.add(He);let Qe=320,cn=Array.from({length:Qe},()=>({p:[0,-99,0],v:[0,0,0],a:2,l:1,s:0,c:[1,1,1]})),pn=0,$=new Ke,nn=new en(new Float32Array(Qe*3),3),Pe=new en(new Float32Array(Qe*4),4),Te=new en(new Float32Array(Qe*3),3);$.setAttribute("position",nn),$.setAttribute("b",Pe),$.setAttribute("c",Te);let Ft={value:800},Se=new ur($,new Gn({transparent:!0,depthWrite:!1,uniforms:{uH:Ft},vertexShader:"attribute vec4 b; attribute vec3 c; varying vec4 vb; varying vec3 vc; varying float px; uniform float uH; void main(){ vb=b; vc=c; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; px=gl_PointSize=b.x*uH*1.69/-m.z; if(px<9.) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:`varying vec4 vb; varying vec3 vc; varying float px; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); if(d>.5||vb.y<.02) discard; float w=.5-2.5/px; gl_FragColor=vec4(mix(vc,vec3(.0116,.0065,.0513),vb.z*smoothstep(w-.02,w,d)),1.);
#include <colorspace_fragment>
 }`}));Se.frustumCulled=!1,a.add(Se);let $t=new _e,ne=(S,B,O,W,at=16777215,G=.4,xt=.9,ut=[0,0,.1],Pt=0)=>{for(let qt=0;qt<B;qt++){let se=cn[pn++%Qe],he=Math.random()*6.283,re=Math.sqrt(Math.random())*O+Pt;se.p=St(S,[Math.cos(he),Math.sin(he),0],Pt),se.v=[Math.cos(he)*re+ut[0],Math.sin(he)*re+G+ut[1],Math.random()*ut[2]*O],se.a=0,se.l=xt*(.6+Math.random()*.8),se.s=W*(.5+Math.random()),$t.set(at),se.c=[$t.r,$t.g,$t.b]}},P=new Ce;a.add(P);let y=S=>({line:!1,cast:!1,...S});v(new Bn(60,30),h(Hr),[4,9,-11],P,y());let rt=Wr(256,256,(S,B)=>{S.fillStyle="#fff",S.fillRect(0,0,B,B),S.fillStyle="rgba(28,19,64,.42)";for(let O=0;O<16;O++)for(let W=0;W<7;W++)S.beginPath(),S.arc((O+W%2*.5+.25)*16,B-8-W*11,5.4-W*.75,0,7),S.fill();S.fillStyle="#1c1340",S.fillRect(0,0,B,5),S.fillRect(0,0,5,B)});rt.colorSpace=je,rt.repeat.set(24,16),rt.offset.x=.42;let Tt=v(new Bn(60,40),h(N_,{map:rt}),[0,0,7],P,y());Tt.rotation.x=-1.57,v(g(60,.07,.05),new In({color:Zi}),[0,.03,-10.95],P,y());let vt=new In({color:16777215}),Dt=new In({color:Zi});for(let S=0;S<3;S++)for(let B=0;B<5;B++)v(new Bn(1.5,1.7),vt,[2.6+S*3.6,4.6+B*2.1,-10.9],P,y()),v(g(1.7,.1,.12),Dt,[2.6+S*3.6,3.7+B*2.1,-10.85],P,y()),v(g(.08,1.8,.12),Dt,[2.6+S*3.6,4.6+B*2.1,-10.85],P,y());let Ut=new Ce;Ut.position.set(5.4,7.6,-7.2),Ut.rotation.set(.1,-.42,0),P.add(Ut);let pt=new Ce;Ut.add(pt),v(g(4.4,17,.6),h(eh),null,pt,{cast:!1});let gt=h(14182474);for(let S=0;S<26;S++){let B=v(d(Nn(.1,.2),10),gt,[Nn(-2,2),-7.5+S*.6,.34],pt,y());B.scale.set(Nn(.9,1.7),Nn(.5,.9),.6),B.rotation.z=Nn(-1,1)}let Ot=Dt,Zt=h(16777215),V=[2.81,7.41];for(let S of V){v(g(9,.22,2),Zt,[5.9,S-.11,-3.6],P,{cast:!1}),v(T(.045,8.6),Ot,[5.9,S+1.01,-2.72],P,{cast:!1}).rotation.z=1.57;for(let B=0;B<18;B++)v(new fn(.018,.018,1.1,6),Ot,[1.55+B*.5,S+.49,-2.72],P,y())}for(let S=0;S<3;S++){let B=1.95+S*2.6;v(new fn(.012,.012,4,5),Dt,[B,14.1,-2.4],P,y()),v(new zi(.42,.34,20,1,!0),h(S===1?16777215:eh,{side:_n}),[B,12.1,-2.4],P,y()),v(d(.14),new In({color:16774872}),[B,11.95,-2.4],P,y())}{let S=new Ce;for(let B of[...P.children])B!==Ut&&S.add(B);P.add(S),H(S),H(pt)}let ft=[],At={ink:h(Zi)},Nt=S=>({H:[0,1.5,.46],C:[S*.04,2.24,.5],hs:[1,S*.12,0],ss:[1,-S*.16,0],hands:[-1,1].map(B=>Yi({p:[B*.42,2.95+B*S*.3,-.2],a:0,b:0,t:1},B)),feet:[-1,1].map(B=>B===S?ol(B*.42,.62-B*S*.22,0,0,B):al({p:[B*.42,.5-B*S*.22,-.1],a:0,b:0,t:4},B)),look:xe([.2,.6,-.6]),face:{}});function zt(S,B,O,W,at=P,G=ft.length+3){let xt=0,ut=()=>{let le=Math.sin(++xt*127.1+G*311.7)*43758.5;return le-Math.floor(le)},Pt=xf(ut);Pt.hat=ut()<.55?0:1+Math.floor(ut()*3),Pt.cut===1&&(Pt.cut=0);let qt=kt[ft.length%kt.length],se=jc(m,Pt,!0),he=new Ce;he.position.set(S,B,O),he.scale.setScalar(.74),at.add(he);let re=W==="climb"?[Nt(1),Nt(-1)]:W==="walk"?[fs("down",0),fs("down",2)]:[fs(W,G),fs(qt,G,{a:1}),fs(qt,G+1,{a:-1})];W==="walk"&&re.forEach((le,Ue)=>{let ue=Ue?1:-1;le.feet[0].p[2]+=ue*.24,le.feet[1].p[2]-=ue*.24,le.hands[0].p=[-.4,1.2,ue*-.3],le.hands[1].p=[.4,1.2,ue*.3]});let Yt=re.map((le,Ue)=>{se.update({...le,face:{mouth:Ue&&re.length>2?/shout|head/.test(qt)?"oh":"grin":G%3?"calm":"grin"}});let ue=se.bake();return ue.castShadow=B<1&&W!=="climb",he.add(ue),ue});se.root.removeFromParent(),ft.push({g:he,pose:Yt,kind:W,act:qt,late:ut()*.55,rate:2.4+ut()*4,dull:.22+ut()*.3,ph:G*1.7,x:S,y:B})}let kt=["clap","up","point","shout","fist","head"],ae=[[1.95,V[0],-3.1,"rail"],[2.72,V[0],-3.2,"rail"],[2.5,0,-1.2,"belay"],[3.5,0,.1,"hip"],[-1.15,-1.9,.3,"climb",Ut],[.6,.4,.3,"climb",Ut],[3.6,V[0],-3.1,"rail"],[2.05,V[1],-3.1,"rail"],[3,V[1],-3.2,"rail"],[-1.2,4,.3,"climb",Ut],[5,0,-4,"walk"],[3,0,-5.5,"walk"],[4.6,V[0],-3.2,"rail"],[6.2,V[0],-3.1,"rail"],[4.3,V[1],-3.1,"rail"]],wt=()=>(ae.length&&zt(...ae.shift()),ae.length),oe=new Ce;oe.position.set(2.28,2.83,-2.98),P.add(oe);let Jt=h(15247452),Gt=h(16774112);v(T(.13,.26),Jt,[.12,.28,-.1],oe).rotation.set(1,0,0),[-.07,.07].forEach(S=>v(T(.04,.2),Gt,[.12+S,.13,.02],oe));let Kt=new Ce;Kt.position.set(.12,.5,.06),oe.add(Kt),v(d(.13,16),Jt,null,Kt),v(d(.08,14),Gt,[0,-.035,.1],Kt),v(d(.028,10),At.ink,[0,-.01,.175],Kt,{line:!1}),[-1,1].forEach(S=>{v(d(.018,8),At.ink,[S*.052,.035,.118],Kt,{line:!1,cast:!1});let B=v(T(.036,.08),h(12088378),[S*.115,.03,-.01],Kt);B.rotation.z=S*.35});let Ne=new Ce;Ne.position.set(.12,.24,-.28),oe.add(Ne),v(T(.03,.2),Jt,[0,.12,0],Ne);let me=ff(ci,{hit:(S,B,O,W)=>{let at=St(W,[0,0,.12]);ne(at,10+O*12,1+O,.1+O*.05,16777215,.2,.8,[0,0,.1],.72),ne(at,6+O*8,1.6+O,.05,th[B],.2,.7,[0,0,.1],.78)},grab:(S,B,O,W)=>ne(St(W,[0,-.24,.1]),5+O*5,.5,.08,16777215,-.5,.8),step:S=>ne(S,3,.4,.05,16777215,.1,.5),miss:(S,B)=>ne(B,16,1.2,.08,16777215,-.6,1),chalk:S=>{ne(S,7,.5,.11,16777215,.5,1.1),e.chalk&&e.chalk()}}),hi=-1.4,We=null,Be=!1,ze=0,bn=0,ke=0,Ii=[0,0];function Pi(){let S=me,B=S.t,{yaw:O,pit:W}=S,at=Math.sqrt(1-W*W),G=S.dangle>.4?"oh":S.tremble>.3?"grit":S.pump||S.smile>.6?"grin":S.fly&&S.fly.t>=4?"oh":"calm";return{...S.body(),arch:.035+S.dangle*.03,bag:S.bag.p[0],look:[Math.sin(O)*at,W,-Math.cos(O)*at],hair:S.hair.map(xt=>xt.p),face:{blink:S.blink,mouth:G,brow:S.flash+S.dangle-S.tremble*.6,gx:S.lookTo==="cam"?1:Ee(Math.sin(B*.8)*.5,-1,1),gy:0}}}let ui=0,fi=0,di=0,M=!1;function I(){let S=me,B=S.t;if(Be){We.root.position.set(hi,0,1.75),We.root.rotation.y=Math.PI+ze;let G=fs("hip",ke,{blink:S.blink,mouth:ke-ui<1.1?"grin":"calm",brow:ke-ui<1.1?.6:0,look:[Math.sin(ke*.5)*.16+Ee(Math.sin(ze),-.6,.6)*.9*Ee(Math.cos(ze)*2),.02,-1]});We.update(G)}else We.root.position.set(0,0,0),We.root.rotation.y=0,We.update(Pi()),S.hairRoot=We.hairRoot;if(ye.forEach((G,xt)=>{let ut=S.tiers[xt]||0,Pt=S.holds[xt];if(!(xt>=S.spots.length)&&(G.t!==ut&&(G.h&&G.g.remove(G.h),G.h=ut?ct(ut,G.g):null,G.t=ut),G.nut.visible=!ut&&!G.hid,G.h&&Pt)){let qt=Pt.size.p[0];G.h.scale.set(qt*1.05,qt*1.05,2-qt),G.h.rotation.set(Math.sin(B*34+xt)*Pt.wob*.14,Math.cos(B*29+xt)*Pt.wob*.12,Pt.spin.p[0]+S.spots[xt][2]*.017)}}),S.fly){let G=S.fly;te!==G.t&&(De.clear(),ct(G.t,De),te=G.t);let xt=Ee((B-G.t0)/G.dur),ut=xt*xt*(2-xt)*.4+xt*.6;De.visible=B>G.t0;let Pt=ve(G.from,G.to,ut);Pt[1]+=Math.sin(xt*3.14)*1.1,De.position.set(...Pt),De.rotation.set((1-xt)*5,(1-xt)*3,(1-xt)*9),Math.random()<.5&&ne(Pt,1,.1,.06,th[G.t],0,.4,[0,0,0])}else De.visible=!1,te=0;let O=S.lastHit,W=O?B-O.at:9,at=(G,xt)=>{let ut=Math.hypot(G-O.p[0],xt-O.p[1]);return ut<4?-.13*vf[O.t]*Math.exp(-W*4-ut*.7)*Math.cos(ut*3.4-W*17)*Ee(W*7-ut+1):0};if(W<1.1||nt){nt=W<1.1;for(let G=0;G<F.count;G++)F.setZ(G,it[G]+(nt?at(F.getX(G),F.getY(G)):0));F.needsUpdate=!0,R.computeVertexNormals()}if(He.visible=W<.5,He.visible){let G=Math.cos(O.at),xt=Math.sin(O.at),ut=pe(O.t)*(W<.1?.55+W*4.5:1),Pt=He.geometry.attributes.position;for(let qt=0;qt<Pt.count;qt++){let se=qe.getX(qt)*ut,he=qe.getY(qt)*ut,re=O.p[0]+se*G-he*xt,Yt=O.p[1]+se*xt+he*G;Pt.setXYZ(qt,re,Yt,ci(re,Yt)+at(re,Yt)+.035)}Pt.needsUpdate=!0}S.cheer>di+.05&&(fi=ke),di=S.cheer;for(let G of ft){let xt=G.kind==="climb"||G.kind==="walk"||!M&&ke-fi<G.late?0:Math.max(0,S.cheer-G.dull),ut=ke*1.2+G.ph,Pt=0;G.kind==="climb"?(Pt=Math.floor(ut*.45)%2,G.g.position.y=G.y+.16*Math.sin(ut*.5)):G.kind==="walk"?(Pt=Math.floor(ut*1.7)%2,G.g.position.x=G.x+Math.sin(ut*.12)*4,G.g.rotation.y=Math.cos(ut*.12)>0?-1.57:1.57,G.g.position.y=Math.abs(Math.sin(ut*1.7*3.14))*.03):(Pt=xt>.02?1+Math.floor(ke*G.rate+G.ph)%2:0,G.g.position.y=G.y+(/up|fist/.test(G.act)?Math.abs(Math.sin(ke*G.rate*1.6+G.ph))*xt*.25:0),G.g.rotation.set(0,Math.PI+.5+Math.sin(ut*.4)*.16,Math.sin(ut*.7)*.025)),G.pose.forEach((qt,se)=>{qt.visible=se===Pt})}{let G=We&&C()[1]>V[1]+.5;oe.position.y=(G?V[1]:V[0])+.02+Math.abs(Math.sin(ke*11))*Math.max(0,S.dog-.3)*.16}Ne.rotation.z=Math.sin(ke*(7+S.dog*12))*(.35+S.dog*.5),Ne.rotation.x=-.6,Kt.lookAt(C()[0],C()[1],3),Kt.rotateZ(Math.sin(ke*.8)*.14)}let C=()=>D==="dress"?[hi,2,0]:me.chest.p,nt=!1,et=0,st=0,k=null;function It(S=i.clientWidth,B=i.clientHeight){S===et&&B===st||!S||!B||(et=S,st=B,n.setSize(S,B,!1),o.aspect=S/B,Ft.value=B*r)}let Lt=[-.22,.015,1],x={home:()=>({at:[me.cam.p[0]+.2,me.cam.p[1]-.15,0],h:3.9,w:2.7,dir:Lt}),icon:()=>({at:[me.cam.p[0]-.2,me.cam.p[1]+.52,0],h:2.3,w:2.1,dir:Lt}),climb:()=>({at:[me.cam.p[0]+.1,me.cam.p[1]+.07,0],h:4.05,w:2.7,dir:Lt}),route:()=>{let S=me.spots.length,B=1.4,O=Math.max(me.spots[S-1][1]+1.2,6);return{at:[.1,(B+O)/2,.2],h:O-B,w:3,dir:Lt}},dress:()=>({at:[hi,1.47,1.75],h:3.25,w:1.18,dir:[-.05,.02,1]})},D="home",j=new J,Y=!1,q=[],ht=4;function Rt(){Y||It();let S=me,B=S.t,O=Math.tan(o.fov*Math.PI/360),W=x[D](),at=k||{x:0,y:0,w:et,h:st};ht=Math.max(W.h*st/at.h,W.w*st/at.w)*(D==="climb"?1-S.zoom*.06:1);let G=ht/(2*O),xt=Be?0:1,ut=S.shake*.05*xt,Pt=(Math.sin(B*71)+Math.sin(B*113))*ut,qt=(Math.cos(B*83)+Math.sin(B*97))*ut,se=W.at[0]+Pt,he=W.at[1]+qt;return o.position.set(se+W.dir[0]*G+Math.sin(B*.23)*.2*xt,he+W.dir[1]*G+Math.sin(B*.31)*.1*xt,W.at[2]+G),o.lookAt(se,he,W.at[2]),o.rotation.z+=S.kick.p[0]*.012*xt,o.setViewOffset(et,st,et/2-at.x-at.w/2,st/2-at.y-at.h/2,et,st),o.far=G+60,o.updateProjectionMatrix(),W}function mt(){if(Y||It(),!et||!me.cam)return;let S=me,B=S.cam.p;S.cam.p=[B[0],S.view[1],B[2]],Rt(),o.updateMatrixWorld();let O=(W,at)=>{let[G,xt]=Bt(W),ut=at*1.2*st/ht+5;return q.some(Pt=>G+ut>Pt.x&&G-ut<Pt.x+Pt.w&&xt+ut>Pt.y&&xt-ut<Pt.y+Pt.h)};for(let W of Et)W.g.visible=!Be&&!O(W.p,W.r);ye.forEach((W,at)=>{W.hid=at<S.spots.length&&O(S.at(at),.08)}),S.cam.p=B}function Mt(S){let B=me,O=Rt(),W=Be?1.4:O.at[1],at=Be?0:B.dim,G=Ee(ht/2+.8,4.2,9),xt=E.shadow.camera;Math.abs(xt.top-G)>.4&&(xt.left=xt.bottom=-G,xt.right=xt.top=G,xt.updateProjectionMatrix()),z.intensity=1.35*(1-at*.25),E.intensity=2.5*(1-at*.2);let ut=Be?hi:0;E.position.set(ut-4.5,W+7,Be?9.5:7.5),E.target.position.set(ut,W-.3,Be?1:0),a.background.set(Hr).multiplyScalar(1-at*.5),cn.forEach((Pt,qt)=>{if(Pt.a>1){Pe.setXYZW(qt,0,0,0,0);return}let se=S*B.slow;Pt.a+=se/Pt.l,Pt.v=Pt.v.map(re=>re*Math.exp(-se*2.6)),Pt.v[1]-=se*.5,Pt.p=St(Pt.p,Pt.v,se);let he=Ee(Pt.a);nn.setXYZ(qt,...Pt.p),Pe.setXYZW(qt,Pt.s*(he<.2?he*5:1)*(1-Math.max(0,he-.4)/.6),1-he+.03,1,qt),Te.setXYZ(qt,...Pt.c)}),nn.needsUpdate=Pe.needsUpdate=Te.needsUpdate=!0,n.render(a,o)}let Ct=S=>{r=S,n.setPixelRatio(r),l.value=4.6*r,Ft.value=st*r},Bt=S=>(j.set(...S==="climber"?St(C(),[0,-.35,0]):Array.isArray(S)?S:me.at(S)).project(o),[(j.x+1)/2*et,(1-j.y)/2*st]),Qt=(S=0)=>{M=!0,I(),We.tail&&!Be&&(me.rest(),We.update(Pi())),Mt(S),M=!1},Ht={sim:me,still:Qt,more:wt,items:Et,burst:pe,fig:()=>We,ready:()=>n.compileAsync?n.compileAsync(a,o):Promise.resolve(),load(S,B,O){if(me.load(S,B,O),ye.forEach((W,at)=>{let G=me.spots[at];W.g.visible=!!G&&!Be,G&&(W.g.position.set(G[0],G[1],ci(G[0],G[1])),W.g.rotation.x=G[1]>3.3?.168:0)}),cn.forEach(W=>{W.a=2}),mt(),We&&!Be)for(let W=0;W<48;W++)me.step(1/60),W%8===0&&I()},look(S,B,O=[]){D=S,k=B,q=O;let W=S==="dress";W!==Be&&(Be=W,ze=W?.35:0,ui=-9),ye.forEach((at,G)=>{at.g.visible=!W&&G<me.spots.length});for(let at in ce)ce[at].visible=!1;mt()},put(S,B,O,W){Rt(),o.updateMatrixWorld();let at=o.position,G=j.set(B/et*2-1,1-O/st*2,.5).unproject(o).sub(at),xt=-at.z/G.z;for(let qt=0;qt<4;qt++)xt=(ci(0,at.y+G.y*xt)-at.z)/G.z;let ut=ce[S],Pt=at.y+G.y*xt;ut.position.set(at.x+G.x*xt,Pt,ci(0,Pt)),ut.rotation.x=Pt>3.3?.168:0,ut.scale.setScalar(W*ht/st),ut.visible=!0},wear(S){let B=We;We=jc(m,S),a.add(We.root),B&&B.dispose(),Be&&B&&(ui=ke)},tick(S){me.step(Be?0:S),ke+=S,Be&&(me.blink=Math.max(0,me.blink-S*7),ke>bn&&(me.blink=1,bn=ke+2+Math.random()*3)),I(),Mt(S)},turn(S){ze+=S},chalk:()=>me.chalk(),jug(){me.holds[0]&&(me.holds[0].spin.v[0]=60)},where:Bt,softer(){return r<=1?!1:(Ct(Math.max(1,r*.72)),!0)},snap(S,B,O,W,at,G=[]){let xt=[et,st,D,k,r,Be,q];Ct(1),q=G,l.value=O/180,Y=!0;for(let ut in ce)ce[ut].visible=!1;for(Be=W==="dress",D=W,k=at,It(B,O);wt(););mt(),I(),Mt(0),S.drawImage(i,0,0,B,O),[,,D,k,,Be,q]=xt,Y=!1,Ct(xt[4]),et=0,It(xt[0],xt[1]),mt(),xt[0]&&Qt()},info:()=>({...n.info.render,...n.info.memory}),dispose(){We.dispose(),n.dispose(),n.forceContextLoss()}};return Ht.wear(t),Ht}return wf(B_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
