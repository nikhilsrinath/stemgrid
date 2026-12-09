var um=Object.defineProperty;var dm=(i,e)=>{for(var t in e)um(i,t,{get:e[t],enumerable:!0})};var qf=0,Fu=1,Yf=2;var Rr=1,Zf=2,So=3,ir=0,Nn=1,cn=2,Ar=0,Ls=1,An=2,Ou=3,Bu=4,$f=5;var Cr=100,Jf=101,Kf=102,jf=103,Qf=104,ep=200,tp=201,np=202,ip=203,Hu=204,zu=205,sp=206,rp=207,op=208,ap=209,lp=210,cp=211,hp=212,up=213,dp=214,ec=0,tc=1,nc=2,oo=3,ic=4,sc=5,rc=6,oc=7,Cc=0,fp=1,pp=2,cs=0,ku=1,Gu=2,Vu=3,Wu=4,Xu=5,qu=6,Oa=7,Eu="attached",mp="detached",Yu=300,Pr=301,bo=302,Pc=303,Ic=304,_r=1e3,ns=1001,ac=1002,Gn=1003,gp=1004;var Ba=1005;var Zn=1006,Lc=1007;var Ds=1008;var _i=1009,Zu=1010,$u=1011,To=1012,Dc=1013,$i=1014,Ci=1015,Ji=1016,Nc=1017,Uc=1018,Ir=1020,Ju=35902,Ku=35899,ju=1021,Qu=1022,zi=1023,bs=1026,Ns=1027,Fc=1028,Oc=1029,sr=1030,Bc=1031;var Hc=1033,Ha=33776,za=33777,ka=33778,Ga=33779,zc=35840,kc=35841,Gc=35842,Vc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37488,Zc=37489,Va=37490,$c=37491,Jc=37808,Kc=37809,jc=37810,Qc=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,oh=37818,ah=37819,lh=37820,ch=37821,hh=36492,uh=36494,dh=36495,fh=36283,ph=36284,Wa=36285,mh=36286;var aa=2300,lc=2301,jl=2302,Su=2303,bu=2400,Tu=2401,wu=2402,xp=2500;var yp=3200;var Xa=0,_p=1,Us="",nn="srgb",la="srgb-linear",ca="linear",Kt="srgb";var Ql=7680;var vp=519,Mp=512,Ep=513,Sp=514,ed=515,bp=516,Tp=517,td=518,nd=519,id=35044,wo=35048;var sd="300 es",Oi=2e3,ao=2001;function fm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=ha("canvas");return i.style.display="block",i}var ef={},lo=null;function ua(...i){let e="THREE."+i.shift();lo?lo("log",e,...i):console.log(e,...i)}function Rp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xt(...i){i=Rp(i);let e="THREE."+i.shift();if(lo)lo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Mt(...i){i=Rp(i);let e="THREE."+i.shift();if(lo)lo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yr(...i){let e=i.join(" ");e in ef||(ef[e]=!0,xt(...i))}function Ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cp={[ec]:ec,[nc]:rc,[ic]:ic,[oo]:sc,[tc]:tc,[rc]:nc,[oc]:oc,[sc]:oo},ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,ia=Math.PI/180,co=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function mm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gm(i,e,t){return i!==e?(t-i)/(e-i):0}function sa(i,e,t){return(1-t)*i+t*e}function xm(i,e,t,n){return sa(i,e,1-Math.exp(-t*n))}function ym(i,e=1){return e-Math.abs(rd(i,e*2)-e)}function _m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Em(i,e){return i+Math.random()*(e-i)}function Sm(i){return i*(.5-Math.random())}function bm(i){i!==void 0&&(tf=i);let e=tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tm(i){return i*ia}function wm(i){return i*co}function Rm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,e){if(e.constructor===Float32Array)return i;let t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ld(i,e){if(e.constructor===Float32Array)return i;let t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ro={DEG2RAD:ia,RAD2DEG:co,generateUUID:Ki,clamp:It,euclideanModulo:rd,mapLinear:mm,inverseLerp:gm,lerp:sa,damp:xm,pingpong:ym,smoothstep:_m,smootherstep:vm,randInt:Mm,randFloat:Em,randFloatSpread:Sm,seededRandom:bm,degToRad:Tm,radToDeg:wm,isPowerOfTwo:Rm,ceilPowerOfTwo:Am,floorPowerOfTwo:od,setQuaternionFromProperEuler:Cm,normalize:ld,denormalize:ad},Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),T=Math.sin(_);m=Math.sin(m*_)/T,a=Math.sin(a*_)/T,c=c*m+d*a,l=l*m+f*a,h=h*m+g*a,u=u*m+v*a}else{c=c*m+d*a,l=l*m+f*a,h=h*m+g*a,u=u*m+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new N,nf=new qt,Tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],T=s[4],S=s[7],A=s[2],b=s[5],x=s[8];return r[0]=o*v+a*_+c*A,r[3]=o*p+a*T+c*b,r[6]=o*m+a*S+c*x,r[1]=l*v+h*_+u*A,r[4]=l*p+h*T+u*b,r[7]=l*m+h*S+u*x,r[2]=d*v+f*_+g*A,r[5]=d*p+f*T+g*b,r[8]=d*m+f*S+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new Tt,sf=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let i={enabled:!0,workingColorSpace:la,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[la]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var zt=Pm();function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=ha("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jh(s[o].image)):r.push(jh(s[o]))}else r=jh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}var Lm=0,Qh=new N,$n=class i extends ss{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ns,s=ns,r=Zn,o=Ds,a=zi,c=_i,l=i.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ki(),this.name="",this.source=new ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Yu;$n.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,S=(f+1)/2,A=(m+1)/2,b=(h+d)/4,x=(u+v)/4,w=(g+p)/4;return T>S&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hc=class extends ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ho(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,p)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Nm)}lookAt(e,t,n){let s=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Ys.crossVectors(n,bi),Ys.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Ys.crossVectors(n,bi)),Ys.normalize(),bl.crossVectors(bi,Ys),s[0]=Ys.x,s[4]=bl.x,s[8]=bi.x,s[1]=Ys.y,s[5]=bl.y,s[9]=bi.y,s[2]=Ys.z,s[6]=bl.z,s[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],T=n[7],S=n[11],A=n[15],b=s[0],x=s[4],w=s[8],D=s[12],P=s[1],O=s[5],k=s[9],B=s[13],I=s[2],W=s[6],ce=s[10],Q=s[14],de=s[3],te=s[7],le=s[11],ye=s[15];return r[0]=o*b+a*P+c*I+l*de,r[4]=o*x+a*O+c*W+l*te,r[8]=o*w+a*k+c*ce+l*le,r[12]=o*D+a*B+c*Q+l*ye,r[1]=h*b+u*P+d*I+f*de,r[5]=h*x+u*O+d*W+f*te,r[9]=h*w+u*k+d*ce+f*le,r[13]=h*D+u*B+d*Q+f*ye,r[2]=g*b+v*P+p*I+m*de,r[6]=g*x+v*O+p*W+m*te,r[10]=g*w+v*k+p*ce+m*le,r[14]=g*D+v*B+p*Q+m*ye,r[3]=_*b+T*P+S*I+A*de,r[7]=_*x+T*O+S*W+A*te,r[11]=_*w+T*k+S*ce+A*le,r[15]=_*D+T*B+S*Q+A*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=c*f-l*d,T=a*f-l*u,S=a*d-c*u,A=o*f-l*h,b=o*d-c*h,x=o*u-a*h;return t*(v*_-p*T+m*S)-n*(g*_-p*A+m*b)+s*(g*T-v*A+m*x)-r*(g*S-v*b+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-n*o,T=t*c-s*o,S=t*l-r*o,A=n*c-s*a,b=n*l-r*a,x=s*l-r*c,w=h*v-u*g,D=h*p-d*g,P=h*m-f*g,O=u*p-d*v,k=u*m-f*v,B=d*m-f*p,I=_*B-T*k+S*O+A*P-b*D+x*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/I;return e[0]=(a*B-c*k+l*O)*W,e[1]=(s*k-n*B-r*O)*W,e[2]=(v*x-p*b+m*A)*W,e[3]=(d*b-u*x-f*A)*W,e[4]=(c*P-o*B-l*D)*W,e[5]=(t*B-s*P+r*D)*W,e[6]=(p*S-g*x-m*T)*W,e[7]=(h*x-d*S+f*T)*W,e[8]=(o*k-a*P+l*w)*W,e[9]=(n*P-t*k-r*w)*W,e[10]=(g*b-v*S+m*_)*W,e[11]=(u*S-h*b-f*_)*W,e[12]=(a*D-o*O-c*w)*W,e[13]=(t*O-n*D+s*w)*W,e[14]=(v*T-g*A-p*_)*W,e[15]=(h*A-u*T+d*_)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,p=o*u,m=a*u,_=c*l,T=c*h,S=c*u,A=n.x,b=n.y,x=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+S)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(d+m))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(g+T)*x,s[9]=(p-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),a=Vr.set(s[4],s[5],s[6]).length(),c=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qi.copy(this);let l=1/o,h=1/a,u=1/c;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,t.setFromRotationMatrix(qi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Oi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Oi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ao)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Oi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Oi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ao)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new N,qi=new bt,Dm=new N(0,0,0),Nm=new N(1,1,1),Ys=new N,bl=new N,bi=new N,of=new bt,af=new qt,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Um=0,lf=new N,Wr=new qt,xs=new bt,Tl=new N,Xo=new N,Fm=new N,Om=new qt,cf=new N(1,0,0),hf=new N(0,1,0),uf=new N(0,0,1),df={type:"added"},Bm={type:"removed"},Xr={type:"childadded",child:null},eu={type:"childremoved",child:null},Yt=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new gi,n=new qt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Tt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tl.copy(e):Tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Xo,Tl,this.up):xs.lookAt(Tl,Xo,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(xs),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,Om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new N(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},wl={h:0,s:0,l:0};function tu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=zt.workingColorSpace){if(e=rd(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tu(o,r,e+1/3),this.g=tu(o,r,e),this.b=tu(o,r,e-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return zt.workingToColorSpace(ei.copy(this),e),Math.round(It(ei.r*255,0,255))*65536+Math.round(It(ei.g*255,0,255))*256+Math.round(It(ei.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(ei.copy(this),t);let n=ei.r,s=ei.g,r=ei.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=nn){zt.workingToColorSpace(ei.copy(this),e);let t=ei.r,n=ei.g,s=ei.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zs),this.setHSL(Zs.h+e,Zs.s+t,Zs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zs),e.getHSL(wl);let n=sa(Zs.h,wl.h,t),s=sa(Zs.s,wl.s,t),r=sa(Zs.l,wl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Ue;Ue.NAMES=Pp;var wn=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yi=new N,ys=new N,nu=new N,_s=new N,qr=new N,Yr=new N,ff=new N,iu=new N,su=new N,ru=new N,ou=new en,au=new en,lu=new en,Es=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yi.subVectors(e,t),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yi.subVectors(s,t),ys.subVectors(n,t),nu.subVectors(e,t);let o=Yi.dot(Yi),a=Yi.dot(ys),c=Yi.dot(nu),l=ys.dot(ys),h=ys.dot(nu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,_s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_s.x),c.addScaledVector(o,_s.y),c.addScaledVector(a,_s.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ou.setScalar(0),au.setScalar(0),lu.setScalar(0),ou.fromBufferAttribute(e,t),au.fromBufferAttribute(e,n),lu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ou,r.x),o.addScaledVector(au,r.y),o.addScaledVector(lu,r.z),o}static isFrontFacing(e,t,n,s){return Yi.subVectors(n,t),ys.subVectors(e,t),Yi.cross(ys).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Yi.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Yr.subVectors(r,n),iu.subVectors(e,n);let c=qr.dot(iu),l=Yr.dot(iu);if(c<=0&&l<=0)return t.copy(n);su.subVectors(e,s);let h=qr.dot(su),u=Yr.dot(su);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(qr,o);ru.subVectors(e,r);let f=qr.dot(ru),g=Yr.dot(ru);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Yr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return ff.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(ff,a);let m=1/(p+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zi):Zi.fromBufferAttribute(r,o),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Al.subVectors(this.max,qo),Zr.subVectors(e.a,qo),$r.subVectors(e.b,qo),Jr.subVectors(e.c,qo),$s.subVectors($r,Zr),Js.subVectors(Jr,$r),pr.subVectors(Zr,Jr);let t=[0,-$s.z,$s.y,0,-Js.z,Js.y,0,-pr.z,pr.y,$s.z,0,-$s.x,Js.z,0,-Js.x,pr.z,0,-pr.x,-$s.y,$s.x,0,-Js.y,Js.x,0,-pr.y,pr.x,0];return!cu(t,Zr,$r,Jr,Al)||(t=[1,0,0,0,1,0,0,0,1],!cu(t,Zr,$r,Jr,Al))?!1:(Cl.crossVectors($s,Js),t=[Cl.x,Cl.y,Cl.z],cu(t,Zr,$r,Jr,Al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new N,new N,new N,new N,new N,new N,new N,new N],Zi=new N,Rl=new li,Zr=new N,$r=new N,Jr=new N,$s=new N,Js=new N,pr=new N,qo=new N,Al=new N,Cl=new N,mr=new N;function cu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mr.fromArray(i,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=e.dot(mr),l=t.dot(mr),h=n.dot(mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Tn=new N,Pl=new Ie,zm=0,Mn=class extends ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ld(e,this.array)}};var vr=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fa=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},km=new li,Yo=new N,hu=new N,Ai=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):km.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(hu)),this.expandByPoint(Yo.copy(e.center).sub(hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gm=0,Fi=new bt,uu=new Yt,Kr=new N,Ti=new li,Zo=new li,kn=new N,kt=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fm(e)?fa:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return uu.lookAt(e),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(kn.addVectors(Ti.min,Zo.min),Ti.expandByPoint(kn),kn.addVectors(Ti.max,Zo.max),Ti.expandByPoint(kn)):(Ti.expandByPoint(Zo.min),Ti.expandByPoint(Zo.max))}Ti.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)kn.fromBufferAttribute(a,l),c&&(Kr.fromBufferAttribute(e,l),kn.add(Kr)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new N,c[D]=new N;let h=new N,u=new N,d=new N,f=new Ie,g=new Ie,v=new Ie,p=new N,m=new N;function _(D,P,O){l[D]=l[P]=l[O]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,O),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(k),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(k),a[D].add(p),a[P].add(p),a[O].add(p),c[D].add(m),c[P].add(m),c[O].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,P=T.length;D<P;++D){let O=T[D],k=O.start,B=O.count;for(let I=k,W=k+B;I<W;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new N,A=new N,b=new N,x=new N;function w(D){b.fromBufferAttribute(s,D),x.copy(b);let P=a[D];S.copy(P),S.sub(b.multiplyScalar(b.dot(P))).normalize(),A.crossVectors(x,P);let k=A.dot(c[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,k)}for(let D=0,P=n.count;D<P;++D)l[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Mn(d,h,u)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=id,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ai=new N,pa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?gh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ld(e,this.data.array)}},du=new N,Vm=new N,Wm=new Tt,wi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wm.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xm=0,Bi=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Ls,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=zu,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ql,this.stencilZFail=Ql,this.stencilZPass=Ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ln=class extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jr,$o=new N,Qr=new N,eo=new N,to=new Ie,Jo=new Ie,Ip=new bt,Il=new N,Ko=new N,Ll=new N,mf=new Ie,fu=new Ie,gf=new Ie,Rn=class extends Yt{constructor(e=new Ln){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dc(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new pa(n,3,0,!1)),jr.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),Ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-eo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Dl(Il.set(-.5,-.5,0),eo,o,Qr,s,r),Dl(Ko.set(.5,-.5,0),eo,o,Qr,s,r),Dl(Ll.set(.5,.5,0),eo,o,Qr,s,r),mf.set(0,0),fu.set(1,0),gf.set(1,1);let a=e.ray.intersectTriangle(Il,Ko,Ll,!1,$o);if(a===null&&(Dl(Ko.set(-.5,.5,0),eo,o,Qr,s,r),fu.set(0,1),a=e.ray.intersectTriangle(Il,Ll,Ko,!1,$o),a===null))return;let c=e.ray.origin.distanceTo($o);c<e.near||c>e.far||t.push({distance:c,point:$o.clone(),uv:Es.getInterpolation($o,Il,Ko,Ll,mf,fu,gf,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Dl(i,e,t,n,s,r){to.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Jo.x=r*to.x-s*to.y,Jo.y=s*to.x+r*to.y):Jo.copy(to),i.copy(e),i.x+=Jo.x,i.y+=Jo.y,i.applyMatrix4(Ip)}var Ms=new N,pu=new N,Nl=new N,Ul=new N,Mr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pu.copy(e).add(t).multiplyScalar(.5),Nl.copy(t).sub(e).normalize(),Ul.copy(this.origin).sub(pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Nl),a=Ul.dot(this.direction),c=-Ul.dot(Nl),l=Ul.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pu).addScaledVector(Nl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let n=Ms.dot(this.direction),s=Ms.dot(Ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,_=n.y-o.y,T=n.z-o.z,S=Math.abs(c),A=Math.abs(l),b=Math.abs(h),x,w,D,P,O,k,B,I,W,ce,Q,de;if(S>=A&&S>=b?(D=c,k=u,W=g,de=m,c>=0?(x=l,w=h,P=d,O=f,B=v,I=p,ce=_,Q=T):(x=h,w=l,P=f,O=d,B=p,I=v,ce=T,Q=_)):A>=b?(D=l,k=d,W=v,de=_,l>=0?(x=h,w=c,P=f,O=u,B=p,I=g,ce=T,Q=m):(x=c,w=h,P=u,O=f,B=g,I=p,ce=m,Q=T)):(D=h,k=f,W=p,de=T,h>=0?(x=c,w=l,P=u,O=d,B=g,I=v,ce=m,Q=_):(x=l,w=c,P=d,O=u,B=v,I=g,ce=_,Q=m)),D===0)return null;let te=x/D,le=w/D,ye=1/D,ke=P-te*k,Qe=O-le*k,pe=B-te*W,Le=I-le*W,He=ce-te*de,Be=Q-le*de,Pe=He*Le-Be*pe,Je=ke*Be-Qe*He,St=pe*Qe-Le*ke;if(s){if(Pe<0||Je<0||St<0)return null}else if((Pe<0||Je<0||St<0)&&(Pe>0||Je>0||St>0))return null;let ze=Pe+Je+St;if(ze===0)return null;let Ne=ye*(Pe*k+Je*W+St*de);return(ze>0?Ne<0:Ne>0)?null:this.at(Ne/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xf=new bt,gr=new Mr,Fl=new Ai,yf=new N,Ol=new N,Bl=new N,Hl=new N,mu=new N,zl=new N,_f=new N,kl=new N,Me=class extends Yt{constructor(e=new kt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){zl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(mu.fromBufferAttribute(u,e),o?zl.addScaledVector(mu,h):zl.addScaledVector(mu.sub(t),h))}t.add(zl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(Fl.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Fl,yf)===null||gr.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(xf.copy(r).invert(),gr.copy(e.ray).applyMatrix4(xf),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=_,A=T;S<A;S+=3){let b=a.getX(S),x=a.getX(S+1),w=a.getX(S+2);s=Gl(this,m,e,n,l,h,u,b,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let _=a.getX(p),T=a.getX(p+1),S=a.getX(p+2);s=Gl(this,o,e,n,l,h,u,_,T,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let S=_,A=T;S<A;S+=3){let b=S,x=S+1,w=S+2;s=Gl(this,m,e,n,l,h,u,b,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let _=p,T=p+1,S=p+2;s=Gl(this,o,e,n,l,h,u,_,T,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function qm(i,e,t,n,s,r,o,a){let c;if(e.side===Nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ir,a),c===null)return null;kl.copy(a),kl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kl);return l<t.near||l>t.far?null:{distance:l,point:kl.clone(),object:i}}function Gl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ol),i.getVertexPosition(c,Bl),i.getVertexPosition(l,Hl);let h=qm(i,e,t,n,Ol,Bl,Hl,_f);if(h){let u=new N;Es.getBarycoord(_f,Ol,Bl,Hl,u),s&&(h.uv=Es.getInterpolatedAttribute(s,a,c,l,u,new Ie)),r&&(h.uv1=Es.getInterpolatedAttribute(r,a,c,l,u,new Ie)),o&&(h.normal=Es.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new N,materialIndex:0};Es.getNormal(Ol,Bl,Hl,d.normal),h.face=d,h.barycoord=u}return h}var jo=new en,vf=new en,Mf=new en,Ym=new en,Ef=new bt,Vl=new N,gu=new Ai,Sf=new bt,xu=new Mr,ma=class extends Me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingBox.expandByPoint(Vl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingSphere.expandByPoint(Vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(s),e.ray.intersectsSphere(gu)!==!1&&(Sf.copy(s).invert(),xu.copy(e.ray).applyMatrix4(Sf),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new en,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vf.fromBufferAttribute(s.attributes.skinIndex,e),Mf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(jo.copy(t),t.set(0,0,0,0)):(jo.set(t.x,t.y,t.z,1),t.set(0,0,0)),jo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Mf.getComponent(r);if(o!==0){let a=vf.getComponent(r);Ef.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ym.copy(jo).applyMatrix4(Ef),o)}}return t.isVector4&&(t.w=jo.w),t.applyMatrix4(this.bindMatrixInverse)}},po=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mo=class extends $n{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Gn,h=Gn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new bt,Zm=new bt,ga=class i{constructor(e=[],t=[]){this.uuid=Ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new bt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Zm;bf.multiplyMatrices(a,t[r]),bf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mo(t,e,e,zi,Ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(xt("Skeleton: No bone found with UUID:",r),o=new po),this.bones.push(o),this.boneInverses.push(new bt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Er=class extends Mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new bt,Tf=new bt,Wl=[],wf=new li,$m=new bt,Qo=new Me,ea=new Ai,Vn=class extends Me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),wf.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),ea.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),Tf.multiplyMatrices(n,no),Qo.matrixWorld=Tf,Qo.raycast(e,Wl);for(let o=0,a=Wl.length;o<a;o++){let c=Wl[o];c.instanceId=r,c.object=this,t.push(c)}Wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mo(new Float32Array(s*this.count),s,this.count,Fc,Ci));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xr=new Ai,Jm=new Ie(.5,.5),Xl=new N,Qs=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],T=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-o,f-h,m-g,A-_).normalize(),s[1].setComponents(l+o,f+h,m+g,A+_).normalize(),s[2].setComponents(l+a,f+u,m+v,A+T).normalize(),s[3].setComponents(l-a,f-u,m-v,A-T).normalize(),n)s[4].setComponents(c,d,p,S).normalize(),s[5].setComponents(l-c,f-d,m-p,A-S).normalize();else if(s[4].setComponents(l-c,f-d,m-p,A-S).normalize(),t===Oi)s[5].setComponents(l+c,f+d,m+p,A+S).normalize();else if(t===ao)s[5].setComponents(c,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=Jm.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xl.x=s.normal.x>0?e.max.x:e.min.x,Xl.y=s.normal.y>0?e.max.y:e.min.y,Xl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rf=new bt,fc=class i{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(Rf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rs=class extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Af=new bt,Ru=new Mr,ql=new Ai,Yl=new N,Ts=class extends Yt{constructor(e=new kt,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,e.ray.intersectsSphere(ql)===!1)return;Af.copy(s).invert(),Ru.copy(e.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let p=l.getX(g);Yl.fromBufferAttribute(u,p),Cf(Yl,p,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Yl.fromBufferAttribute(u,g),Cf(Yl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cf(i,e,t,n,s,r,o){let a=Ru.distanceSqToPoint(i);if(a<t){let c=new N;Ru.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xa=class extends $n{constructor(e=[],t=Pr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},En=class extends $n{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends $n{constructor(e,t,n=$i,s,r,o,a=Gn,c=Gn,l,h=bs,u=1){if(h!==bs&&h!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ya=class extends ws{constructor(e,t=$i,n=Pr,s,r,o=Gn,a=Gn,c,l=bs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_a=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vt=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(v,p,m,_,T,S,A,b,x,w,D){let P=S/x,O=A/w,k=S/2,B=A/2,I=b/2,W=x+1,ce=w+1,Q=0,de=0,te=new N;for(let le=0;le<ce;le++){let ye=le*O-B;for(let ke=0;ke<W;ke++){let Qe=ke*P-k;te[v]=Qe*_,te[p]=ye*T,te[m]=I,l.push(te.x,te.y,te.z),te[v]=0,te[p]=0,te[m]=b>0?1:-1,h.push(te.x,te.y,te.z),u.push(ke/x),u.push(1-le/w),Q+=1}}for(let le=0;le<w;le++)for(let ye=0;ye<x;ye++){let ke=d+ye+W*le,Qe=d+ye+W*(le+1),pe=d+(ye+1)+W*(le+1),Le=d+(ye+1)+W*le;c.push(ke,Qe,Le),c.push(Qe,pe,Le),de+=6}a.addGroup(f,de,D),f+=de,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},os=class i extends kt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,v=s+1,p=new N,m=new N;for(let _=0;_<=g;_++){let T=0,S=0,A=0,b=0;if(_<=n){let D=_/n,P=D*Math.PI/2;S=-h-e*Math.cos(P),A=e*Math.sin(P),b=-e*Math.cos(P),T=D*u}else if(_<=n+r){let D=(_-n)/r;S=-h+D*t,A=e,b=0,T=u+D*d}else{let D=(_-n-r)/n,P=D*Math.PI/2;S=h+e*Math.sin(P),A=e*Math.cos(P),b=e*Math.sin(P),T=u+d+D*u}let x=Math.max(0,Math.min(1,T/f)),w=0;_===0?w=.5/s:_===g&&(w=-.5/s);for(let D=0;D<=s;D++){let P=D/s,O=P*Math.PI*2,k=Math.sin(O),B=Math.cos(O);m.x=-A*B,m.y=S,m.z=A*k,a.push(m.x,m.y,m.z),p.set(-A*B,b,A*k),p.normalize(),c.push(p.x,p.y,p.z),l.push(P+w,x)}if(_>0){let D=(_-1)*v;for(let P=0;P<s;P++){let O=D+P,k=D+P+1,B=_*v+P,I=_*v+P+1;o.push(O,k,B),o.push(k,I,B)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Sr=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,h=new Ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ln=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],p=n/2,m=0;_(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function _(){let S=new N,A=new N,b=0,x=(t-e)/n;for(let w=0;w<=r;w++){let D=[],P=w/r,O=P*(t-e)+e;for(let k=0;k<=s;k++){let B=k/s,I=B*c+a,W=Math.sin(I),ce=Math.cos(I);A.x=O*W,A.y=-P*n+p,A.z=O*ce,u.push(A.x,A.y,A.z),S.set(W,x,ce).normalize(),d.push(S.x,S.y,S.z),f.push(B,1-P),D.push(g++)}v.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let P=v[D][w],O=v[D+1][w],k=v[D+1][w+1],B=v[D][w+1];(e>0||D!==0)&&(h.push(P,O,B),b+=3),(t>0||D!==r-1)&&(h.push(O,k,B),b+=3)}l.addGroup(m,b,0),m+=b}function T(S){let A=g,b=new Ie,x=new N,w=0,D=S===!0?e:t,P=S===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*P,0),d.push(0,P,0),f.push(.5,.5),g++;let O=g;for(let k=0;k<=s;k++){let I=k/s*c+a,W=Math.cos(I),ce=Math.sin(I);x.x=D*ce,x.y=p*P,x.z=D*W,u.push(x.x,x.y,x.z),d.push(0,P,0),b.x=W*.5+.5,b.y=ce*.5*P+.5,f.push(b.x,b.y),g++}for(let k=0;k<s;k++){let B=A+k,I=O+k;S===!0?h.push(I,I+1,B):h.push(I+1,I,B),w+=3}l.addGroup(m,w,S===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class i extends ln{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pc=class i extends kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let T=new N,S=new N,A=new N;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],S),f(t[b+2],A),c(T,S,A,_)}function c(_,T,S,A){let b=A+1,x=[];for(let w=0;w<=b;w++){x[w]=[];let D=_.clone().lerp(S,w/b),P=T.clone().lerp(S,w/b),O=b-w;for(let k=0;k<=O;k++)k===0&&w===b?x[w][k]=D:x[w][k]=D.clone().lerp(P,k/O)}for(let w=0;w<b;w++)for(let D=0;D<2*(b-w)-1;D++){let P=Math.floor(D/2);D%2===0?(d(x[w][P+1]),d(x[w+1][P]),d(x[w][P])):(d(x[w][P+1]),d(x[w+1][P+1]),d(x[w+1][P]))}}function l(_){let T=new N;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(_),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let _=new N;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let S=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(S,1-A)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let T=o[_+0],S=o[_+2],A=o[_+4],b=Math.max(T,S,A),x=Math.min(T,S,A);b>.9&&x<.1&&(T<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let S=_*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function g(){let _=new N,T=new N,S=new N,A=new N,b=new Ie,x=new Ie,w=new Ie;for(let D=0,P=0;D<r.length;D+=9,P+=6){_.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),S.set(r[D+6],r[D+7],r[D+8]),b.set(o[P+0],o[P+1]),x.set(o[P+2],o[P+3]),w.set(o[P+4],o[P+5]),A.copy(_).add(T).add(S).divideScalar(3);let O=p(A);v(b,P+0,_,O),v(x,P+2,T,O),v(w,P+4,S,O)}}function v(_,T,S,A){A<0&&_.x===1&&(o[T]=_.x-1),S.x===0&&S.z===0&&(o[T]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ie:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new bt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(It(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(It(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},go=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mc=class extends go{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pf=new N,If=new N,yu=new cd,_u=new cd,vu=new cd,Dn=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(If.subVectors(s[0],s[1]).add(s[0]),l=If);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),yu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,p),_u.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,p),vu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),_u.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),vu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(yu.calc(c),_u.calc(c),vu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Km(i,e){let t=1-i;return t*t*e}function jm(i,e){return 2*(1-i)*i*e}function Qm(i,e){return i*i*e}function ra(i,e,t,n){return Km(i,e)+jm(i,t)+Qm(i,n)}function eg(i,e){let t=1-i;return t*t*t*e}function tg(i,e){let t=1-i;return 3*t*t*i*e}function ng(i,e){return 3*(1-i)*i*i*e}function ig(i,e){return i*i*i*e}function oa(i,e,t,n,s){return eg(i,e)+tg(i,t)+ng(i,n)+ig(i,s)}var Ma=class extends ci{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(e,s.x,r.x,o.x,a.x),oa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends ci{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(e,s.x,r.x,o.x,a.x),oa(e,s.y,r.y,o.y,a.y),oa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends ci{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends ci{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ci{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,s.x,r.x,o.x),ra(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends ci{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,s.x,r.x,o.x),ra(e,s.y,r.y,o.y),ra(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Lf(a,c.x,l.x,h.x,u.x),Lf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},xc=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:Dn,CubicBezierCurve:Ma,CubicBezierCurve3:gc,EllipseCurve:go,LineCurve:Ea,LineCurve3:br,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Rs,SplineCurve:ba}),xo=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ta=class extends xo{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ea(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sa(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ma(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s),new Ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new go(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hi=class extends Ta{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ta().fromJSON(s))}return this}};function sg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=cg(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return wa(r,o,t,a,c,l,0),o}function Lp(i,e,t,n,s){let r;if(s===vg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Df(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Df(o/n|0,i[o],i[o+1],r);return r&&yo(r,r.next)&&(Aa(r),r=r.next),r}function Tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yo(t,t.next)||vn(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&pg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?og(i,n,s,r):rg(i)){e.push(c.i,i.i,l.i),Aa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ag(Tr(i),e),wa(i,e,t,n,s,r,2)):o===2&&lg(i,e,t,n,s,r):wa(Tr(i),e,t,n,s,r,1);break}}}function rg(i){let e=i.prev,t=i,n=i.next;if(vn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ta(s,a,r,c,o,l,g.x,g.y)&&vn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function og(i,e,t,n){let s=i.prev,r=i,o=i.next;if(vn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),v=Math.max(a,c,l),p=Math.max(h,u,d),m=Au(f,g,e,t,n),_=Au(v,p,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=m&&S&&S.z<=_;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&ta(a,h,c,u,l,d,T.x,T.y)&&vn(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=v&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&ta(a,h,c,u,l,d,S.x,S.y)&&vn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&ta(a,h,c,u,l,d,T.x,T.y)&&vn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=_;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&ta(a,h,c,u,l,d,S.x,S.y)&&vn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ag(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yo(n,s)&&Np(n,t,t.next,s)&&Ra(n,s)&&Ra(s,n)&&(e.push(n.i,t.i,s.i),Aa(t),Aa(t.next),t=i=s),t=t.next}while(t!==i);return Tr(t)}function lg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xg(o,a)){let c=Up(o,a);o=Tr(o,o.next),c=Tr(c,c.next),wa(o,e,t,n,s,r,0),wa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Lp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(gg(l))}s.sort(hg);for(let r=0;r<s.length;r++)t=ug(s[r],t);return t}function hg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ug(i,e){let t=dg(i,e);if(!t)return e;let n=Up(t,i);return Tr(n,n.next),Tr(t,t.next)}function dg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(yo(i,t))return t;do{if(yo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Dp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ra(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&fg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function fg(i,e){return vn(i.prev,i,e.prev)<0&&vn(e.next,i,i.next)<0}function pg(i,e,t,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mg(s)}function mg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Au(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Dp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ta(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Dp(i,e,t,n,s,r,o,a)}function xg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yg(i,e)&&(Ra(i,e)&&Ra(e,i)&&_g(i,e)&&(vn(i.prev,i,e.prev)||vn(i,e.prev,e))||yo(i,e)&&vn(i.prev,i,i.next)>0&&vn(e.prev,e,e.next)>0)}function vn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yo(i,e){return i.x===e.x&&i.y===e.y}function Np(i,e,t,n){let s=$l(vn(i,e,t)),r=$l(vn(i,e,n)),o=$l(vn(t,n,i)),a=$l(vn(t,n,e));return!!(s!==r&&o!==a||s===0&&Zl(i,t,e)||r===0&&Zl(i,n,e)||o===0&&Zl(t,i,n)||a===0&&Zl(t,e,n))}function Zl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $l(i){return i>0?1:i<0?-1:0}function yg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Np(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ra(i,e){return vn(i.prev,i,i.next)<0?vn(i,e,i.next)>=0&&vn(i,i.prev,e)>=0:vn(i,e,i.prev)<0||vn(i,i.next,e)<0}function _g(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Up(i,e){let t=Cu(i.i,i.x,i.y),n=Cu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Df(i,e,t,n){let s=Cu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Pu=class{static triangulate(e,t,n=2){return sg(e,t,n)}},is=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nf(e),Uf(n,e);let o=e.length;t.forEach(Nf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Uf(n,t[c]);let a=Pu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Nf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var as=class i extends kt{constructor(e=new hi([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Mg,T,S=!1,A,b,x,w;if(m){T=m.getSpacedPoints(h),S=!0,d=!1;let me=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,me),b=new N,x=new N,w=new N}d||(p=0,f=0,g=0,v=0);let D=a.extractPoints(l),P=D.shape,O=D.holes;if(!is.isClockWise(P)){P=P.reverse();for(let me=0,_e=O.length;me<_e;me++){let Re=O[me];is.isClockWise(Re)&&(O[me]=Re.reverse())}}function B(me){let Re=10000000000000001e-36,Fe=me[0];for(let Ae=1;Ae<=me.length;Ae++){let qe=Ae%me.length,We=me[qe],nt=We.x-Fe.x,ut=We.y-Fe.y,Ke=nt*nt+ut*ut,G=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Fe.x),Math.abs(Fe.y)),Nt=Re*G*G;if(Ke<=Nt){me.splice(qe,1),Ae--;continue}Fe=We}}B(P),O.forEach(B);let I=O.length,W=P;for(let me=0;me<I;me++){let _e=O[me];P=P.concat(_e)}function ce(me,_e,Re){return _e||Mt("ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(_e,Re)}let Q=P.length;function de(me,_e,Re){let Fe,Ae,qe,We=me.x-_e.x,nt=me.y-_e.y,ut=Re.x-me.x,Ke=Re.y-me.y,G=We*We+nt*nt,Nt=We*Ke-nt*ut;if(Math.abs(Nt)>Number.EPSILON){let ct=Math.sqrt(G),st=Math.sqrt(ut*ut+Ke*Ke),be=_e.x-nt/ct,V=_e.y+We/ct,q=Re.x-Ke/st,ee=Re.y+ut/st,E=((q-be)*Ke-(ee-V)*ut)/(We*Ke-nt*ut);Fe=be+We*E-me.x,Ae=V+nt*E-me.y;let M=Fe*Fe+Ae*Ae;if(M<=2)return new Ie(Fe,Ae);qe=Math.sqrt(M/2)}else{let ct=!1;We>Number.EPSILON?ut>Number.EPSILON&&(ct=!0):We<-Number.EPSILON?ut<-Number.EPSILON&&(ct=!0):Math.sign(nt)===Math.sign(Ke)&&(ct=!0),ct?(Fe=-nt,Ae=We,qe=Math.sqrt(G)):(Fe=We,Ae=nt,qe=Math.sqrt(G/2))}return new Ie(Fe/qe,Ae/qe)}let te=[];for(let me=0,_e=W.length,Re=_e-1,Fe=me+1;me<_e;me++,Re++,Fe++)Re===_e&&(Re=0),Fe===_e&&(Fe=0),te[me]=de(W[me],W[Re],W[Fe]);let le=[],ye,ke=te.concat();for(let me=0,_e=I;me<_e;me++){let Re=O[me];ye=[];for(let Fe=0,Ae=Re.length,qe=Ae-1,We=Fe+1;Fe<Ae;Fe++,qe++,We++)qe===Ae&&(qe=0),We===Ae&&(We=0),ye[Fe]=de(Re[Fe],Re[qe],Re[We]);le.push(ye),ke=ke.concat(ye)}let Qe;if(p===0)Qe=is.triangulateShape(W,O);else{let me=[],_e=[];for(let Re=0;Re<p;Re++){let Fe=Re/p,Ae=f*Math.cos(Fe*Math.PI/2),qe=g*Math.sin(Fe*Math.PI/2)+v;for(let We=0,nt=W.length;We<nt;We++){let ut=ce(W[We],te[We],qe);Je(ut.x,ut.y,-Ae),Fe===0&&me.push(ut)}for(let We=0,nt=I;We<nt;We++){let ut=O[We];ye=le[We];let Ke=[];for(let G=0,Nt=ut.length;G<Nt;G++){let ct=ce(ut[G],ye[G],qe);Je(ct.x,ct.y,-Ae),Fe===0&&Ke.push(ct)}Fe===0&&_e.push(Ke)}}Qe=is.triangulateShape(me,_e)}let pe=Qe.length,Le=g+v;for(let me=0;me<Q;me++){let _e=d?ce(P[me],ke[me],Le):P[me];S?(x.copy(A.normals[0]).multiplyScalar(_e.x),b.copy(A.binormals[0]).multiplyScalar(_e.y),w.copy(T[0]).add(x).add(b),Je(w.x,w.y,w.z)):Je(_e.x,_e.y,0)}for(let me=1;me<=h;me++)for(let _e=0;_e<Q;_e++){let Re=d?ce(P[_e],ke[_e],Le):P[_e];S?(x.copy(A.normals[me]).multiplyScalar(Re.x),b.copy(A.binormals[me]).multiplyScalar(Re.y),w.copy(T[me]).add(x).add(b),Je(w.x,w.y,w.z)):Je(Re.x,Re.y,u/h*me)}for(let me=p-1;me>=0;me--){let _e=me/p,Re=f*Math.cos(_e*Math.PI/2),Fe=g*Math.sin(_e*Math.PI/2)+v;for(let Ae=0,qe=W.length;Ae<qe;Ae++){let We=ce(W[Ae],te[Ae],Fe);Je(We.x,We.y,u+Re)}for(let Ae=0,qe=O.length;Ae<qe;Ae++){let We=O[Ae];ye=le[Ae];for(let nt=0,ut=We.length;nt<ut;nt++){let Ke=ce(We[nt],ye[nt],Fe);S?Je(Ke.x,Ke.y+T[h-1].y,T[h-1].x+Re):Je(Ke.x,Ke.y,u+Re)}}}He(),Be();function He(){let me=s.length/3;if(d){let _e=0,Re=Q*_e;for(let Fe=0;Fe<pe;Fe++){let Ae=Qe[Fe];St(Ae[2]+Re,Ae[1]+Re,Ae[0]+Re)}_e=h+p*2,Re=Q*_e;for(let Fe=0;Fe<pe;Fe++){let Ae=Qe[Fe];St(Ae[0]+Re,Ae[1]+Re,Ae[2]+Re)}}else{for(let _e=0;_e<pe;_e++){let Re=Qe[_e];St(Re[2],Re[1],Re[0])}for(let _e=0;_e<pe;_e++){let Re=Qe[_e];St(Re[0]+Q*h,Re[1]+Q*h,Re[2]+Q*h)}}n.addGroup(me,s.length/3-me,0)}function Be(){let me=s.length/3,_e=0;Pe(W,_e),_e+=W.length;for(let Re=0,Fe=O.length;Re<Fe;Re++){let Ae=O[Re];Pe(Ae,_e),_e+=Ae.length}n.addGroup(me,s.length/3-me,1)}function Pe(me,_e){let Re=me.length;for(;--Re>=0;){let Fe=Re,Ae=Re-1;Ae<0&&(Ae=me.length-1);for(let qe=0,We=h+p*2;qe<We;qe++){let nt=Q*qe,ut=Q*(qe+1),Ke=_e+Fe+nt,G=_e+Ae+nt,Nt=_e+Ae+ut,ct=_e+Fe+ut;ze(Ke,G,Nt,ct)}}}function Je(me,_e,Re){c.push(me),c.push(_e),c.push(Re)}function St(me,_e,Re){Ne(me),Ne(_e),Ne(Re);let Fe=s.length/3,Ae=_.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);Ye(Ae[0]),Ye(Ae[1]),Ye(Ae[2])}function ze(me,_e,Re,Fe){Ne(me),Ne(_e),Ne(Fe),Ne(_e),Ne(Re),Ne(Fe);let Ae=s.length/3,qe=_.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);Ye(qe[0]),Ye(qe[1]),Ye(qe[3]),Ye(qe[1]),Ye(qe[2]),Ye(qe[3])}function Ne(me){s.push(c[me*3+0]),s.push(c[me*3+1]),s.push(c[me*3+2])}function Ye(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Eg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xc[s.type]().fromJSON(s)),new i(n,e.options)}},Mg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ie(r,o),new Ie(a,c),new Ie(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ie(o,1-c),new Ie(l,1-u),new Ie(d,1-g),new Ie(v,1-m)]:[new Ie(a,1-c),new Ie(h,1-u),new Ie(f,1-g),new Ie(p,1-m)]}};function Eg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _o=class i extends pc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},As=class i extends kt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new N,d=new Ie,f=new N,g=new N,v=new N,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=t;_++){let T=n+_*h*s,S=Math.sin(T),A=Math.cos(T);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*S,u.y=e[b].y,u.z=e[b].x*A,o.push(u.x,u.y,u.z),d.x=_/t,d.y=b/(e.length-1),a.push(d.x,d.y);let x=c[3*b+0]*S,w=c[3*b+1],D=c[3*b+0]*A;l.push(x,w,D)}}for(let _=0;_<t;_++)for(let T=0;T<e.length-1;T++){let S=T+_*e.length,A=S,b=S+e.length,x=S+e.length+1,w=S+1;r.push(A,b,w),r.push(x,w,b)}this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var mn=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*d-o;for(let T=0;T<l;T++){let S=T*u-r;g.push(S,-_,0),v.push(0,0,1),p.push(T/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let T=_+l*m,S=_+l*(m+1),A=_+1+l*(m+1),b=_+1+l*m;f.push(T,S,b),f.push(S,A,b)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cs=class i extends kt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new N,g=new Ie;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let _=m+p,T=_,S=_+n+1,A=_+n+2,b=_+1;a.push(T,S,b),a.push(S,A,b)}}this.setIndex(a),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hi=class i extends kt{constructor(e=new hi([new Ie(0,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(r,3)),this.setAttribute("uv",new vt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;is.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];is.isClockWise(_)===!0&&(g[p]=_.reverse())}let v=is.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];f=f.concat(_)}for(let p=0,m=f.length;p<m;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=v.length;p<m;p++){let _=v[p],T=_[0]+u,S=_[1]+u,A=_[2]+u;n.push(T,S,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Sg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Sg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var gn=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,d=new N,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let _=[],T=m/n,S=o+T*a,A=e*Math.cos(S),b=Math.sqrt(e*e-A*A),x=0;m===0&&o===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let D=w/t,P=s+D*r;u.x=-b*Math.cos(P),u.y=A,u.z=b*Math.sin(P),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(D+x,1-T),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let T=h[m][_+1],S=h[m][_],A=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&f.push(T,S,b),(m!==n-1||c<Math.PI)&&f.push(S,A,b)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wn=class i extends kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new N,f=new N,g=new N;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,T=(s+1)*(v-1)+p,S=(s+1)*v+p;c.push(m,_,S),c.push(_,T,S)}this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ti=class i extends kt{constructor(e=new Rs(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Ie,h=new N,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function v(){for(let T=0;T<t;T++)p(T);p(r===!1?t:0),_(),m()}function p(T){h=e.getPointAt(T/t,h);let S=o.normals[T],A=o.binormals[T];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,w=Math.sin(x),D=-Math.cos(x);c.x=D*S.x+w*A.x,c.y=D*S.y+w*A.y,c.z=D*S.z+w*A.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let A=(s+1)*(T-1)+(S-1),b=(s+1)*T+(S-1),x=(s+1)*T+S,w=(s+1)*(T-1)+S;g.push(A,b,w),g.push(b,x,w)}}function _(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)l.x=T/t,l.y=S/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ca=class extends Bi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ff(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ni(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var Fp={clone:Lr,merge:ni},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yc=class extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},At=class extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pa=class extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_c=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Rg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Of(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Ag(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var er=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mc=class extends er{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,a=2*t-n;break;case wu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tu:o=e,c=2*n-t;break;case wu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,_=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-f)*p+(1.5+f)*v+.5*g,S=f*p-f*v;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+_*o[l+A]+T*o[c+A]+S*o[u+A];return r}},Ec=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Sc=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bc=class extends er{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],m=f*d+g*2,_=u[m],T=u[m+1],S=e*d+g*2,A=h[S],b=h[S+1],x=Pg(n,t,_,A,s);r[g]=Op(x,v,T,b,p)}return r}};function Op(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Op(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Cg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var yi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case lc:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break;case Su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return lc;case this.InterpolantFactoryMethodSmooth:return jl;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(Hf(this.settings.inTangents,e),Hf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Mt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Mt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&pm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Mt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=lc;var Ps=class extends yi{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=aa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";var vo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="number";var Tc=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},tr=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends yi{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=aa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}};nr.prototype.ValueTypeName="vector";var La=class{constructor(e="",t=-1,n=[],s=xp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ki(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(yi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Rg(c);c=Of(c,1,h),l=Of(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new vo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ig(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vo;case"vector":case"vector2":case"vector3":case"vector4":return nr;case"color":return Ia;case"quaternion":return tr;case"bool":case"boolean":return Ps;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ig(i.type);if(i.times===void 0){let n=[],s=[];Ag(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),na(i.settings)&&(t.settings={inTangents:js(i.settings.inTangents,Float32Array),outTangents:js(i.settings.outTangents,Float32Array)}),t}var wc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new wc,Rc=class{constructor(e){this.manager=e!==void 0?e:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xn=class extends Mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mu=new bt,zf=new N,kf=new N,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ao||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jl=new N,Kl=new qt,ts=new N,Na=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jl,Kl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Kl,ts.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Jl,Kl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Kl,ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new N,Gf=new Ie,Vf=new Ie,Zt=class extends Na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,Gf,Vf),t.subVectors(Vf,Gf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Iu=class extends Da{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},ls=class extends Mo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ua=class extends Na{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends Da{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xn=class extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fa=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var io=-90,so=1,Eo=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(io,so,e,t);s.layers=this.layers,this.add(s);let r=new Zt(io,so,e,t);r.layers=this.layers,this.add(r);let o=new Zt(io,so,e,t);o.layers=this.layers,this.add(o);let a=new Zt(io,so,e,t);a.layers=this.layers,this.add(a);let c=new Zt(io,so,e,t);c.layers=this.layers,this.add(c);let l=new Zt(io,so,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ac=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ud="\\[\\]\\.:\\/",Dg=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",Ng="[^"+ud.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",dd),Fg=/(WCOD+)?/.source.replace("WCOD",Ng),Og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),Hg=new RegExp("^"+Ug+Fg+Og+Bg+"$"),zg=["material","materials","bones","map"],Du=class{constructor(e,t,n){let s=n||fn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(e){let t=Hg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Mt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Du;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q1=new Float32Array(1);var Wf=new bt,wr=class{constructor(e,t,n=0,s=1/0){this.ray=new Mr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(e,t=!0,n=[]){return Nu(e,this,n,t),n.sort(Xf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,n,t);return n.sort(Xf),n}};function Xf(i,e){return i.distance-e.distance}function Nu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nu(r[o],e,t,!0)}}var Uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function fd(i,e,t,n){let s=kg(n);switch(t){case ju:return i*e;case Fc:return i*e/s.components*s.byteLength;case Oc:return i*e/s.components*s.byteLength;case sr:return i*e*2/s.components*s.byteLength;case Bc:return i*e*2/s.components*s.byteLength;case Qu:return i*e*3/s.components*s.byteLength;case zi:return i*e*4/s.components*s.byteLength;case Hc:return i*e*4/s.components*s.byteLength;case Ha:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case zc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Wc:case Xc:case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qc:case Va:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hh:case uh:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wa:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kg(i){switch(i){case _i:case Zu:return{byteLength:1,components:1};case To:case $u:case Ji:return{byteLength:2,components:1};case Nc:case Uc:return{byteLength:2,components:4};case $i:case Dc:case Ci:return{byteLength:4,components:1};case Ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function o0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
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
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,px=`vec3 transformedNormal = objectNormal;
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
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zx=`PhysicalMaterial material;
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
#endif`,kx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gx=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qx=`#if defined( USE_POINTS_UV )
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
#endif`,ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iy=`#if defined( USE_MORPHCOLORS )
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
#endif`,sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`#ifdef USE_MORPHTARGETS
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
#endif`,oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dy=`#ifdef USE_NORMALMAP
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
#endif`,fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,my=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,by=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,Cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wy=`uniform sampler2D t2D;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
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
}`,Jy=`#if DEPTH_PACKING == 3200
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
}`,Ky=`#define DISTANCE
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
}`,jy=`#define DISTANCE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`uniform float scale;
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#include <common>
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#define LAMBERT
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
}`,o_=`#define LAMBERT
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
}`,a_=`#define MATCAP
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
}`,l_=`#define MATCAP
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
}`,c_=`#define NORMAL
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
}`,h_=`#define NORMAL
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
}`,u_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,f_=`#define STANDARD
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
}`,p_=`#define STANDARD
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
}`,m_=`#define TOON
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
}`,g_=`#define TOON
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
}`,x_=`uniform float size;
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
}`,y_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,v_=`uniform vec3 color;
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
}`,M_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Wg,alphahash_pars_fragment:Xg,alphamap_fragment:qg,alphamap_pars_fragment:Yg,alphatest_fragment:Zg,alphatest_pars_fragment:$g,aomap_fragment:Jg,aomap_pars_fragment:Kg,batching_pars_vertex:jg,batching_vertex:Qg,begin_vertex:ex,beginnormal_vertex:tx,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:ax,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:dx,common:fx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:xx,emissivemap_pars_fragment:yx,colorspace_fragment:_x,colorspace_pars_fragment:vx,envmap_fragment:Mx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Sx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Ux,envmap_vertex:Tx,fog_vertex:wx,fog_pars_vertex:Rx,fog_fragment:Ax,fog_pars_fragment:Cx,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Ix,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Nx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:Hx,lights_physical_fragment:zx,lights_physical_pars_fragment:kx,lights_fragment_begin:Gx,lights_fragment_maps:Vx,lights_fragment_end:Wx,lightprobes_pars_fragment:Xx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:$x,map_fragment:Jx,map_pars_fragment:Kx,map_particle_fragment:jx,map_particle_pars_fragment:Qx,metalnessmap_fragment:ey,metalnessmap_pars_fragment:ty,morphinstance_vertex:ny,morphcolor_vertex:iy,morphnormal_vertex:sy,morphtarget_pars_vertex:ry,morphtarget_vertex:oy,normal_fragment_begin:ay,normal_fragment_maps:ly,normal_pars_fragment:cy,normal_pars_vertex:hy,normal_vertex:uy,normalmap_pars_fragment:dy,clearcoat_normal_fragment_begin:fy,clearcoat_normal_fragment_maps:py,clearcoat_pars_fragment:my,iridescence_pars_fragment:gy,opaque_fragment:xy,packing:yy,premultiplied_alpha_fragment:_y,project_vertex:vy,dithering_fragment:My,dithering_pars_fragment:Ey,roughnessmap_fragment:Sy,roughnessmap_pars_fragment:by,shadowmap_pars_fragment:Ty,shadowmap_pars_vertex:wy,shadowmap_vertex:Ry,shadowmask_pars_fragment:Ay,skinbase_vertex:Cy,skinning_pars_vertex:Py,skinning_vertex:Iy,skinnormal_vertex:Ly,specularmap_fragment:Dy,specularmap_pars_fragment:Ny,tonemapping_fragment:Uy,tonemapping_pars_fragment:Fy,transmission_fragment:Oy,transmission_pars_fragment:By,uv_pars_fragment:Hy,uv_pars_vertex:zy,uv_vertex:ky,worldpos_vertex:Gy,background_vert:Vy,background_frag:Wy,backgroundCube_vert:Xy,backgroundCube_frag:qy,cube_vert:Yy,cube_frag:Zy,depth_vert:$y,depth_frag:Jy,distance_vert:Ky,distance_frag:jy,equirect_vert:Qy,equirect_frag:e_,linedashed_vert:t_,linedashed_frag:n_,meshbasic_vert:i_,meshbasic_frag:s_,meshlambert_vert:r_,meshlambert_frag:o_,meshmatcap_vert:a_,meshmatcap_frag:l_,meshnormal_vert:c_,meshnormal_frag:h_,meshphong_vert:u_,meshphong_frag:d_,meshphysical_vert:f_,meshphysical_frag:p_,meshtoon_vert:m_,meshtoon_frag:g_,points_vert:x_,points_frag:y_,shadow_vert:__,shadow_frag:v_,sprite_vert:M_,sprite_frag:E_},et={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},us={basic:{uniforms:ni([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:ni([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:ni([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:ni([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:ni([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:ni([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:ni([et.points,et.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:ni([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:ni([et.common,et.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:ni([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:ni([et.sprite,et.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:ni([et.common,et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:ni([et.lights,et.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};us.physical={uniforms:ni([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var xh={r:0,b:0,g:0},S_=new bt,a0=new Tt;a0.set(-1,0,0,0,1,0,0,0,1);function b_(i,e,t,n,s,r){let o=new Ue(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function f(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let S=_.backgroundBlurriness>0;T=e.get(T,S)}return T}function g(_){let T=!1,S=f(_);S===null?p(o,a):S&&S.isColor&&(p(S,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,T){let S=f(T);S&&S.isCubeTexture?(l===void 0&&(l=new Me(new Vt(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Lr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(S_.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(a0),l.material.toneMapped=zt.getTransfer(S.colorSpace)!==Kt,(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Me(new mn(2,2),new xi({name:"BackgroundMaterial",uniforms:Lr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=zt.getTransfer(S.colorSpace)!==Kt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,T){_.getRGB(xh,hd(i)),t.buffers.color.setClear(xh.r,xh.g,xh.b,T,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,T=1){o.set(_),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:m}}function T_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(O,k,B,I,W){let ce=!1,Q=u(O,I,B,k);r!==Q&&(r=Q,l(r.object)),ce=f(O,I,B,W),ce&&g(O,I,B,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(ce||o)&&(o=!1,S(O,k,B,I),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,k,B,I){let W=I.wireframe===!0,ce=n[k.id];ce===void 0&&(ce={},n[k.id]=ce);let Q=O.isInstancedMesh===!0?O.id:0,de=ce[Q];de===void 0&&(de={},ce[Q]=de);let te=de[B.id];te===void 0&&(te={},de[B.id]=te);let le=te[W];return le===void 0&&(le=d(c()),te[W]=le),le}function d(O){let k=[],B=[],I=[];for(let W=0;W<t;W++)k[W]=0,B[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:I,object:O,attributes:{},index:null}}function f(O,k,B,I){let W=r.attributes,ce=k.attributes,Q=0,de=B.getAttributes();for(let te in de)if(de[te].location>=0){let ye=W[te],ke=ce[te];if(ke===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(ke=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(ke=O.instanceColor)),ye===void 0||ye.attribute!==ke||ke&&ye.data!==ke.data)return!0;Q++}return r.attributesNum!==Q||r.index!==I}function g(O,k,B,I){let W={},ce=k.attributes,Q=0,de=B.getAttributes();for(let te in de)if(de[te].location>=0){let ye=ce[te];ye===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(ye=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(ye=O.instanceColor));let ke={};ke.attribute=ye,ye&&ye.data&&(ke.data=ye.data),W[te]=ke,Q++}r.attributes=W,r.attributesNum=Q,r.index=I}function v(){let O=r.newAttributes;for(let k=0,B=O.length;k<B;k++)O[k]=0}function p(O){m(O,0)}function m(O,k){let B=r.newAttributes,I=r.enabledAttributes,W=r.attributeDivisors;B[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),W[O]!==k&&(i.vertexAttribDivisor(O,k),W[O]=k)}function _(){let O=r.newAttributes,k=r.enabledAttributes;for(let B=0,I=k.length;B<I;B++)k[B]!==O[B]&&(i.disableVertexAttribArray(B),k[B]=0)}function T(O,k,B,I,W,ce,Q){Q===!0?i.vertexAttribIPointer(O,k,B,W,ce):i.vertexAttribPointer(O,k,B,I,W,ce)}function S(O,k,B,I){v();let W=I.attributes,ce=B.getAttributes(),Q=k.defaultAttributeValues;for(let de in ce){let te=ce[de];if(te.location>=0){let le=W[de];if(le===void 0&&(de==="instanceMatrix"&&O.instanceMatrix&&(le=O.instanceMatrix),de==="instanceColor"&&O.instanceColor&&(le=O.instanceColor)),le!==void 0){let ye=le.normalized,ke=le.itemSize,Qe=e.get(le);if(Qe===void 0)continue;let pe=Qe.buffer,Le=Qe.type,He=Qe.bytesPerElement,Be=Le===i.INT||Le===i.UNSIGNED_INT||le.gpuType===Dc;if(le.isInterleavedBufferAttribute){let Pe=le.data,Je=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,St=le.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let ze=0;ze<te.locationSize;ze++)m(te.location+ze,Pe.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let ze=0;ze<te.locationSize;ze++)p(te.location+ze);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ze=0;ze<te.locationSize;ze++)T(te.location+ze,ke/te.locationSize,Le,ye,Je*He,(St+ke/te.locationSize*ze)*He,Be)}else{if(le.isInstancedBufferAttribute){for(let Pe=0;Pe<te.locationSize;Pe++)m(te.location+Pe,le.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<te.locationSize;Pe++)p(te.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Pe=0;Pe<te.locationSize;Pe++)T(te.location+Pe,ke/te.locationSize,Le,ye,ke*He,ke/te.locationSize*Pe*He,Be)}}else if(Q!==void 0){let ye=Q[de];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(te.location,ye);break;case 3:i.vertexAttrib3fv(te.location,ye);break;case 4:i.vertexAttrib4fv(te.location,ye);break;default:i.vertexAttrib1fv(te.location,ye)}}}}_()}function A(){D();for(let O in n){let k=n[O];for(let B in k){let I=k[B];for(let W in I){let ce=I[W];for(let Q in ce)h(ce[Q].object),delete ce[Q];delete I[W]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let k=n[O.id];for(let B in k){let I=k[B];for(let W in I){let ce=I[W];for(let Q in ce)h(ce[Q].object),delete ce[Q];delete I[W]}}delete n[O.id]}function x(O){for(let k in n){let B=n[k];for(let I in B){let W=B[I];if(W[O.id]===void 0)continue;let ce=W[O.id];for(let Q in ce)h(ce[Q].object),delete ce[Q];delete W[O.id]}}}function w(O){for(let k in n){let B=n[k],I=O.isInstancedMesh===!0?O.id:0,W=B[I];if(W!==void 0){for(let ce in W){let Q=W[ce];for(let de in Q)h(Q[de].object),delete Q[de];delete W[ce]}delete B[I],Object.keys(B).length===0&&delete n[k]}}}function D(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function w_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function R_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_i&&x!==Ci&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:S,maxSamples:A,samples:b}}function A_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wi,a=new Tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,T=_*4,S=m.clippingState||null;c.value=S,S=h(g,d,T,f);for(let A=0;A!==T;++A)S[A]=t[A];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,S=f;T!==v;++T,S+=4)o.copy(u[T]).applyMatrix4(_,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Za=class extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vt(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Ar});r.uniforms.tEquirect.value=t;let o=new Me(s,r),a=t.minFilter;return t.minFilter===Ds&&(t.minFilter=Zn),new Eo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Hp=256,C_=3,P_=20,l0=256,c0=16,I_=3,L_=new N,D_=new Ue,Co=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new Me(new Vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=L_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(D_));let p=new Eo(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hp,od(e))}_fromTexture(e,t){e.mapping===Pr||e.mapping===bo?this._setSize(e.image.length===0?Hp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zp(e,!1,!1),n=Math.log2(e)-C_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Pr||e.mapping===bo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N_(),this._integrationMaterial=U_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/c0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-I_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(l0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function zp(i,e,t){return new Za(i,{minFilter:Ds,generateMipmaps:e,type:Ji,colorSpace:la,depthBuffer:t})}function $a(i,e,t){return new xi({name:i,uniforms:e,vertexShader:Dt.cube_vert,fragmentShader:t,side:Nn,blending:Ar,depthTest:!1,depthWrite:!1})}function N_(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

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
	`)}function U_(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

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
	`)}function F_(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P_}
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
	`)}function kp(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gp(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Pc||f===Ic)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Za(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Pc||f===Ic,v=f===Pr||f===bo;if(g||v){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Co(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Co(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Pc?d.mapping=Pr:f===Ic&&(d.mapping=bo),d}function c(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function B_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yr("WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,T=p.count>=65535?fa:vr,S=new T(Math.ceil(_/3)*6,1),A=S.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,D=0;w<_;w+=3){let P=x[w+0],O=x[w+1],k=x[w+2];A[D++]=P,A[D++]=O,A[D++]=O,A[D++]=k,A[D++]=k,A[D++]=P}}else{m=p.version;for(let x=0,w=0;x<_;x+=3){let D=x+0,P=x+1,O=x+2;A[w++]=D,A[w++]=P,A[w++]=P,A[w++]=O,A[w++]=O,A[w++]=D}}S.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,S)}function d(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function z_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function k_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G_(i,e,t){let n=new WeakMap,s=new en;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let S=a.attributes.position.count*T,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*A*4*u),x=new da(b,S,A,u);x.type=Ci,x.needsUpdate=!0;let w=T*4;for(let P=0;P<u;P++){let O=p[P],k=m[P],B=_[P],I=S*A*4*P;for(let W=0;W<O.count;W++){let ce=W*w;f===!0&&(s.fromBufferAttribute(O,W),b[I+ce+0]=s.x,b[I+ce+1]=s.y,b[I+ce+2]=s.z,b[I+ce+3]=0),g===!0&&(s.fromBufferAttribute(k,W),b[I+ce+4]=s.x,b[I+ce+5]=s.y,b[I+ce+6]=s.z,b[I+ce+7]=0),v===!0&&(s.fromBufferAttribute(B,W),b[I+ce+8]=s.x,b[I+ce+9]=s.y,b[I+ce+10]=s.z,b[I+ce+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ie(S,A)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function V_(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var W_={[ku]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function X_(i,e,t,n,s,r){let o=new Ri(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new kt;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let u=new yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Me(h,u),f=new Ua(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,T=[],S=!1;this.setSize=function(A,b){o.setSize(A,b),a!==null&&a.setSize(A,b),c!==null&&c.setSize(A,b);for(let x=0;x<T.length;x++){let w=T[x];w.setSize&&w.setSize(A,b)}},this.setEffects=function(A){T=A,S=T.length>0&&T[0].isRenderPass===!0;let b=o.width,x=o.height;T.length>0&&a===null&&(a=new Ri(b,x,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),c=new Ri(b,x,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new ws(b,x),r===!0&&(l.format=Ns,l.type=Ir)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<T.length;D++){let P=T[D];P.setSize&&P.setSize(b,x),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(A,b){if(p||A.toneMapping===cs&&T.length===0)return!1;if(_=b,b!==null){let x=b.width,w=b.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return S===!1&&A.setRenderTarget(o),m=A.toneMapping,A.toneMapping=cs,!0},this.hasRenderPass=function(){return S},this.end=function(A,b){A.toneMapping=m,p=!0;let x=o,w=a;for(let D=0;D<T.length;D++){let P=T[D];P.enabled!==!1&&(P.render(A,w,x,b),P.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,u.defines={},zt.getTransfer(g)===Kt&&(u.defines.SRGB_TRANSFER="");let D=W_[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var h0=new $n,u0=new ws(1,1),d0=new ya(1),f0=new da,p0=new uc,m0=new xa,Vp=[],Wp=[],Xp=new Float32Array(16),qp=new Float32Array(9),Yp=new Float32Array(4);function Po(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vh(i,e){let t=Wp[e];t===void 0&&(t=new Int32Array(e),Wp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function J_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Yp.set(n),i.uniformMatrix2fv(this.addr,!1,Yp),Fn(t,n)}}function K_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;qp.set(n),i.uniformMatrix3fv(this.addr,!1,qp),Fn(t,n)}}function j_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Xp.set(n),i.uniformMatrix4fv(this.addr,!1,Xp),Fn(t,n)}}function Q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function Mh(i){return i.version===0&&(i.compareFunction=nd,i.needsUpdate=!0),i}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mh(u0):r=h0,t.setTexture2D(e||r,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||p0,s)}function cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mh(d0):r=m0,t.setTextureCube(e||r,s)}function hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||f0,s)}function uv(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return $_;case 35674:return J_;case 35675:return K_;case 35676:return j_;case 5124:case 35670:return Q_;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}function dv(i,e){i.uniform1fv(this.addr,e)}function fv(i,e){let t=Po(e,this.size,2);i.uniform2fv(this.addr,t)}function pv(i,e){let t=Po(e,this.size,3);i.uniform3fv(this.addr,t)}function mv(i,e){let t=Po(e,this.size,4);i.uniform4fv(this.addr,t)}function gv(i,e){let t=Po(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xv(i,e){let t=Po(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yv(i,e){let t=Po(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _v(i,e){i.uniform1iv(this.addr,e)}function vv(i,e){i.uniform2iv(this.addr,e)}function Mv(i,e){i.uniform3iv(this.addr,e)}function Ev(i,e){i.uniform4iv(this.addr,e)}function Sv(i,e){i.uniform1uiv(this.addr,e)}function bv(i,e){i.uniform2uiv(this.addr,e)}function Tv(i,e){i.uniform3uiv(this.addr,e)}function wv(i,e){i.uniform4uiv(this.addr,e)}function Rv(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Mh(u0):o=h0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Av(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||p0,r[o])}function Cv(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Mh(d0):o=m0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Pv(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||f0,r[o])}function Iv(i){switch(i){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return yv;case 5124:case 35670:return _v;case 35667:case 35671:return vv;case 35668:case 35672:return Mv;case 35669:case 35673:return Ev;case 5125:return Sv;case 36294:return bv;case 36295:return Tv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}var gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uv(t.type)}},xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iv(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function Zp(i,e){i.seq.push(e),i.map[e.id]=e}function Lv(i,e,t){let n=i.name,s=n.length;for(pd.lastIndex=0;;){let r=pd.exec(n),o=pd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zp(t,l===void 0?new gd(a,i,e):new xd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new yd(a),Zp(t,u)),t=u}}}var Ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Lv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $p(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dv=37297,Nv=0;function Uv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Jp=new Tt;function Fv(i){zt._getMatrix(Jp,zt.workingColorSpace,i);let e=`mat3( ${Jp.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Uv(i.getShaderSource(e),a)}else return r}function Ov(i,e){let t=Fv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bv={[ku]:"Linear",[Gu]:"Reinhard",[Vu]:"Cineon",[Wu]:"ACESFilmic",[qu]:"AgX",[Oa]:"Neutral",[Xu]:"Custom"};function Hv(i,e){let t=Bv[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yh=new N;function zv(){zt.getLuminanceCoefficients(yh);let i=yh.x.toFixed(4),e=yh.y.toFixed(4),t=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function Gv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ya(i){return i!==""}function jp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(i){return i.replace(Wv,Xv)}function Xv(i,e){let t=Dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _d(t)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(i){return i.replace(qv,Yv)}function Yv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zv={[Rr]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function $v(i){return Zv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jv={[bo]:"ENVMAP_MODE_REFRACTION"};function Kv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jv={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function Qv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jv[i.combine]||"ENVMAP_BLENDING_NONE"}function eM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=$v(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kv(t),u=Qv(t),d=kv(t),f=Gv(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ya).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(v=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?Dt.tonemapping_pars_fragment:"",t.toneMapping!==cs?Hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,Ov("linearToOutputTexel",t.outputColorSpace),zv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=_d(o),o=jp(o,t),o=Qp(o,t),a=_d(a),a=jp(a,t),a=Qp(a,t),o=e0(o),a=e0(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,T=m+p+a,S=$p(s,s.VERTEX_SHADER,_),A=$p(s,s.FRAGMENT_SHADER,T);s.attachShader(g,S),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(A)||"",I=O.trim(),W=k.trim(),ce=B.trim(),Q=!0,de=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,A);else{let te=Kp(s,S,"vertex"),le=Kp(s,A,"fragment");Mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+te+`
`+le)}else I!==""?xt("WebGLProgram: Program Info Log:",I):(W===""||ce==="")&&(de=!1);de&&(P.diagnostics={runnable:Q,programLog:I,vertexShader:{log:W,prefix:v},fragmentShader:{log:ce,prefix:p}})}s.deleteShader(S),s.deleteShader(A),x=new Ao(s,g),w=Vv(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Dv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var tM=0,vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Md(e),t.set(e,n)),n}},Md=class{constructor(e){this.id=tM++,this.code=e,this.usedTimes=0}};function nM(i){return i===sr||i===Va||i===Wa}function iM(i,e,t,n,s,r){let o=new uo,a=new vd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,D,P,O,k){let B=P.fog,I=O.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,ce=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Q=e.get(x.envMap||W,ce),de=d[x.type],te=n.precision;x.precision!==null&&(te=n.getMaxPrecision(x.precision),te!==x.precision&&xt("WebGLProgram.getParameters:",x.precision,"not supported, using",te,"instead."));let le=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ye=le!==void 0?le.length:0,ke=0;I.morphAttributes.position!==void 0&&(ke=1),I.morphAttributes.normal!==void 0&&(ke=2),I.morphAttributes.color!==void 0&&(ke=3);let Qe,pe,Le,He;if(de){let ne=us[de];Qe=ne.vertexShader,pe=ne.fragmentShader}else{Qe=x.vertexShader,pe=x.fragmentShader;let ne=a.getVertexShaderStage(x),Ge=a.getFragmentShaderStage(x);a.update(x,ne,Ge),Le=ne.id,He=Ge.id}let Be=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Je=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,ze=!!x.map,Ne=!!x.matcap,Ye=!!Q,me=Ye&&Q.isPMREMTexture===!0,_e=!!x.aoMap,Re=!!x.lightMap,Fe=!!x.bumpMap&&x.wireframe===!1,Ae=!!x.normalMap,qe=!!x.displacementMap,We=!!x.emissiveMap,nt=!!x.metalnessMap,ut=!!x.roughnessMap,Ke=x.anisotropy>0,G=x.clearcoat>0,Nt=x.diffuseRoughness>0,ct=x.dispersion>0,st=x.retroreflectivity>0,be=x.iridescence>0,V=x.sheen>0,q=x.transmission>0,ee=Ke&&!!x.anisotropyMap,E=G&&!!x.clearcoatMap,M=G&&!!x.clearcoatNormalMap,F=G&&!!x.clearcoatRoughnessMap,fe=Nt&&!!x.diffuseRoughnessMap,$=be&&!!x.iridescenceMap,ge=be&&!!x.iridescenceThicknessMap,he=V&&!!x.sheenColorMap,U=V&&!!x.sheenRoughnessMap,H=!!x.specularMap,J=!!x.specularColorMap,C=!!x.specularIntensityMap,ie=q&&!!x.transmissionMap,re=q&&!!x.thicknessMap,Ee=!!x.gradientMap,Se=!!x.alphaMap,we=x.alphaTest>0,Ze=!!x.alphaHash,ue=!!x.extensions,z=cs;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(z=i.toneMapping);let ae=me?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,K={shaderID:de,shaderType:x.type,shaderName:x.name,vertexShader:Qe,fragmentShader:pe,defines:x.defines,customVertexShaderID:Le,customFragmentShaderID:He,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:te,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:Je,instancingColor:Je&&O.instanceColor!==null,instancingMorph:Je&&O.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:Ne,envMap:Ye,envMapMode:Ye&&Q.mapping,envMapPMREM:me,envMapMaxLod:me?ae.length-1:null,envMapSize:me?ae[0].width:null,aoMap:_e,lightMap:Re,bumpMap:Fe,normalMap:Ae,displacementMap:qe,emissiveMap:We,normalMapObjectSpace:Ae&&x.normalMapType===_p,normalMapTangentSpace:Ae&&x.normalMapType===Xa,packedNormalMap:Ae&&x.normalMapType===Xa&&nM(x.normalMap.format),metalnessMap:nt,roughnessMap:ut,anisotropy:Ke,anisotropyMap:ee,clearcoat:G,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Nt,diffuseRoughnessMap:fe,dispersion:ct,retroreflection:st,iridescence:be,iridescenceMap:$,iridescenceThicknessMap:ge,sheen:V,sheenColorMap:he,sheenRoughnessMap:U,specularMap:H,specularColorMap:J,specularIntensityMap:C,transmission:q,transmissionMap:ie,thicknessMap:re,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===Ls&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:we,alphaHash:Ze,combine:x.combine,mapUv:ze&&f(x.map.channel),aoMapUv:_e&&f(x.aoMap.channel),lightMapUv:Re&&f(x.lightMap.channel),bumpMapUv:Fe&&f(x.bumpMap.channel),normalMapUv:Ae&&f(x.normalMap.channel),displacementMapUv:qe&&f(x.displacementMap.channel),emissiveMapUv:We&&f(x.emissiveMap.channel),metalnessMapUv:nt&&f(x.metalnessMap.channel),roughnessMapUv:ut&&f(x.roughnessMap.channel),anisotropyMapUv:ee&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:U&&f(x.sheenRoughnessMap.channel),specularMapUv:H&&f(x.specularMap.channel),specularColorMapUv:J&&f(x.specularColorMap.channel),specularIntensityMapUv:C&&f(x.specularIntensityMap.channel),transmissionMapUv:ie&&f(x.transmissionMap.channel),thicknessMapUv:re&&f(x.thicknessMap.channel),alphaMapUv:Se&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ae||Ke),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(ze||Se),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ke,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(ne=>ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:z,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&zt.getTransfer(x.map.colorSpace)===Kt,decodeVideoTextureEmissive:We&&x.emissiveMap.isVideoTexture===!0&&zt.getTransfer(x.emissiveMap.colorSpace)===Kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ue&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&x.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return K.vertexUv1s=c.has(1),K.vertexUv2s=c.has(2),K.vertexUv3s=c.has(3),c.clear(),K}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=d[x.type],D;if(w){let P=us[w];D=Fp.clone(P.uniforms)}else D=x.uniforms;return D}function T(x,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new eM(i,w,x,s),l.push(D),h.set(w,D)),D}function S(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:b}}function sM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function n0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function i0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,v,p,m){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=m),e++,_}function c(d,f,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let T=a(d,f,g,v,p,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function l(d,f,g,v,p,m){let _=a(d,f,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||rM),n.length>1&&n.sort(f||n0),s.length>1&&s.sort(f||n0)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function oM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new i0,i.set(n,[o])):s>=r.length?(o=new i0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function aM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ue};break;case"SpotLight":t={position:new N,direction:new N,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function lM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cM=0;function hM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uM(i){let e=new aM,t=lM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new bt,o=new bt;function a(l){let h=0,u=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,_=0,T=0,S=0,A=0,b=0,x=0,w=0,D=0,P=0;l.sort(hM);for(let k=0,B=l.length;k<B;k++){let I=l[k],W=I.color,ce=I.intensity,Q=I.distance,de=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===sr?de=I.shadow.map.texture:de=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=W.r*ce,u+=W.g*ce,d+=W.b*ce;else if(I.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(I.sh.coefficients[te],ce);P++}else if(I.isSunLight){let te=e.get(I);if(te.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let le=I.shadow,ye=t.get(I);ye.shadowIntensity=le.intensity,ye.shadowBias=le.bias,ye.shadowNormalBias=le.normalBias,ye.shadowRadius=le.radius,ye.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[g]=ye,n.sunShadowMap[g]=de;let ke=le.getViewportCount();for(let Qe=0;Qe<ke;Qe++)n.sunShadowMatrix[v+Qe]=le.getMatrix(Qe),n.sunShadowCascade[v+Qe]=le._cascadeData[Qe];v+=ke,g++}n.sun[f]=te,f++}else if(I.isDirectionalLight){let te=e.get(I);if(te.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let le=I.shadow,ye=t.get(I);ye.shadowIntensity=le.intensity,ye.shadowBias=le.bias,ye.shadowNormalBias=le.normalBias,ye.shadowRadius=le.radius,ye.shadowMapSize=le.mapSize,n.directionalShadow[p]=ye,n.directionalShadowMap[p]=de,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=te,p++}else if(I.isSpotLight){let te=e.get(I);te.position.setFromMatrixPosition(I.matrixWorld),te.color.copy(W).multiplyScalar(ce),te.distance=Q,te.coneCos=Math.cos(I.angle),te.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),te.decay=I.decay,n.spot[_]=te;let le=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,le.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[_]=le.matrix,I.castShadow){let ye=t.get(I);ye.shadowIntensity=le.intensity,ye.shadowBias=le.bias,ye.shadowNormalBias=le.normalBias,ye.shadowRadius=le.radius,ye.shadowMapSize=le.mapSize,n.spotShadow[_]=ye,n.spotShadowMap[_]=de,x++}_++}else if(I.isRectAreaLight){let te=e.get(I);te.color.copy(W).multiplyScalar(ce),te.halfWidth.set(I.width*.5,0,0),te.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=te,T++}else if(I.isPointLight){let te=e.get(I);if(te.color.copy(I.color).multiplyScalar(I.intensity),te.distance=I.distance,te.decay=I.decay,I.castShadow){let le=I.shadow,ye=t.get(I);ye.shadowIntensity=le.intensity,ye.shadowBias=le.bias,ye.shadowNormalBias=le.normalBias,ye.shadowRadius=le.radius,ye.shadowMapSize=le.mapSize,ye.shadowCameraNear=le.camera.near,ye.shadowCameraFar=le.camera.far,n.pointShadow[m]=ye,n.pointShadowMap[m]=de,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=te,m++}else if(I.isHemisphereLight){let te=e.get(I);te.skyColor.copy(I.color).multiplyScalar(ce),te.groundColor.copy(I.groundColor).multiplyScalar(ce),n.hemi[S]=te,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let O=n.hash;(O.sunLength!==f||O.directionalLength!==p||O.pointLength!==m||O.spotLength!==_||O.rectAreaLength!==T||O.hemiLength!==S||O.numSunShadows!==g||O.numDirectionalShadows!==A||O.numPointShadows!==b||O.numSpotShadows!==x||O.numSpotMaps!==w||O.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=T,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,O.sunLength=f,O.directionalLength=p,O.pointLength=m,O.spotLength=_,O.rectAreaLength=T,O.hemiLength=S,O.numSunShadows=g,O.numDirectionalShadows=A,O.numPointShadows=b,O.numSpotShadows=x,O.numSpotMaps=w,O.numLightProbes=P,n.version=cM++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,T=l.length;_<T;_++){let S=l[_];if(S.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(S.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function s0(i){let e=new uM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function dM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new s0(i),e.set(s,[a])):r>=o.length?(a=new s0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],gM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],r0=new bt,qa=new N,md=new N;function xM(i,e,t){let n=new Qs,s=new Ie,r=new Ie,o=new en,a=new _c,c=new vc,l={},h=t.maxTextureSize,u={[ir]:Nn,[Nn]:ir,[cn]:cn},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:fM,fragmentShader:pM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new kt;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let m=this.type;this.render=function(b,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Zf&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ar),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(W=>W.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,W=b.length;I<W;I++){let ce=b[I],Q=ce.shadow;if(Q===void 0){xt("WebGLShadowMap:",ce,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let de=Q.getFrameExtents();s.multiply(de),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,Q.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=te,Q.map===null||B===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===So){if(ce.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Ri(s.x,s.y,{format:sr,type:Ji,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),Q.map.texture.name=ce.name+".shadowMap",Q.map.depthTexture=new ws(s.x,s.y,Ci),Q.map.depthTexture.name=ce.name+".shadowMapDepth",Q.map.depthTexture.format=bs,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Gn,Q.map.depthTexture.magFilter=Gn}else ce.isPointLight?(Q.map=new Za(s.x),Q.map.depthTexture=new ya(s.x,$i)):(Q.map=new Ri(s.x,s.y),Q.map.depthTexture=new ws(s.x,s.y,$i)),Q.map.depthTexture.name=ce.name+".shadowMap",Q.map.depthTexture.format=bs,this.type===Rr?(Q.map.depthTexture.compareFunction=te?td:ed,Q.map.depthTexture.minFilter=Zn,Q.map.depthTexture.magFilter=Zn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Gn,Q.map.depthTexture.magFilter=Gn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let le=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ce.isPointLight!==!0&&Q.updateMatrices(ce,w);let ye=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:w.layers;for(let ke=0;ke<le;ke++){let Qe=Q.getCamera(ke);if(ce.isPointLight){let pe=Q.camera,Le=Q.matrix,He=ce.distance||pe.far;He!==pe.far&&(pe.far=He,pe.updateProjectionMatrix()),qa.setFromMatrixPosition(ce.matrixWorld),pe.position.copy(qa),md.copy(pe.position),md.add(mM[ke]),pe.up.copy(gM[ke]),pe.lookAt(md),pe.updateMatrixWorld(),Le.makeTranslation(-qa.x,-qa.y,-qa.z),r0.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(r0,pe.coordinateSystem,pe.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,ke),i.clear();else{ke===0&&(i.setRenderTarget(Q.map),i.clear());let pe=Q.getViewport(ke);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),k.viewport(o)}n=Q.getFrustum(ke),S(x,w,Qe,ce,ye,this.type)}Q.isPointLightShadow!==!0&&this.type===So&&_(Q,w),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,P,O)};function _(b,x){let w=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ri(s.x,s.y,{format:sr,type:Ji}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,w,f,v,null)}function T(b,x,w,D){let P=null,O=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)P=O;else if(P=w.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=P.uuid,B=x.uuid,I=l[k];I===void 0&&(I={},l[k]=I);let W=I[B];W===void 0&&(W=P.clone(),I[B]=W,x.addEventListener("dispose",A)),P=W}if(P.visible=x.visible,P.wireframe=x.wireframe,D===So?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=w}return P}function S(b,x,w,D,P,O){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===So)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let I=e.update(b),W=b.material;if(Array.isArray(W)){let ce=I.groups;for(let Q=0,de=ce.length;Q<de;Q++){let te=ce[Q],le=W[te.materialIndex];if(le&&le.visible){let ye=T(b,le,D,O);b.onBeforeShadow(i,b,x,w,I,ye,te),i.renderBufferDirect(w,null,I,ye,b,te),b.onAfterShadow(i,b,x,w,I,ye,te)}}}else if(W.visible){let ce=T(b,W,D,O);b.onBeforeShadow(i,b,x,w,I,ce,null),i.renderBufferDirect(w,null,I,ce,b,null),b.onAfterShadow(i,b,x,w,I,ce,null)}}let B=b.children;for(let I=0,W=B.length;I<W;I++)S(B[I],x,w,D,P,O)}function A(b){b.target.removeEventListener("dispose",A);for(let w in l){let D=l[w],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function yM(i,e){function t(){let C=!1,ie=new en,re=null,Ee=new en(0,0,0,0);return{setMask:function(Se){re!==Se&&!C&&(i.colorMask(Se,Se,Se,Se),re=Se)},setLocked:function(Se){C=Se},setClear:function(Se,we,Ze,ue,z){z===!0&&(Se*=ue,we*=ue,Ze*=ue),ie.set(Se,we,Ze,ue),Ee.equals(ie)===!1&&(i.clearColor(Se,we,Ze,ue),Ee.copy(ie))},reset:function(){C=!1,re=null,Ee.set(-1,0,0,0)}}}function n(){let C=!1,ie=!1,re=null,Ee=null,Se=null;return{setReversed:function(we){if(ie!==we){let Ze=e.get("EXT_clip_control");we?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ie=we;let ue=Se;Se=null,this.setClear(ue)}},getReversed:function(){return ie},setTest:function(we){we?Pe(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(we){re!==we&&!C&&(i.depthMask(we),re=we)},setFunc:function(we){if(ie&&(we=Cp[we]),Ee!==we){switch(we){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case oo:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=we}},setLocked:function(we){C=we},setClear:function(we){Se!==we&&(Se=we,ie&&(we=1-we),i.clearDepth(we))},reset:function(){C=!1,re=null,Ee=null,Se=null,ie=!1}}}function s(){let C=!1,ie=null,re=null,Ee=null,Se=null,we=null,Ze=null,ue=null,z=null;return{setTest:function(ae){C||(ae?Pe(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(ae){ie!==ae&&!C&&(i.stencilMask(ae),ie=ae)},setFunc:function(ae,K,ne){(re!==ae||Ee!==K||Se!==ne)&&(i.stencilFunc(ae,K,ne),re=ae,Ee=K,Se=ne)},setOp:function(ae,K,ne){(we!==ae||Ze!==K||ue!==ne)&&(i.stencilOp(ae,K,ne),we=ae,Ze=K,ue=ne)},setLocked:function(ae){C=ae},setClear:function(ae){z!==ae&&(i.clearStencil(ae),z=ae)},reset:function(){C=!1,ie=null,re=null,Ee=null,Se=null,we=null,Ze=null,ue=null,z=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,T=null,S=null,A=null,b=null,x=null,w=new Ue(0,0,0),D=0,P=!1,O=null,k=null,B=null,I=null,W=null,ce=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,de=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(te)[1]),Q=de>=1):te.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),Q=de>=2);let le=null,ye={},ke=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),pe=new en().fromArray(ke),Le=new en().fromArray(Qe);function He(C,ie,re,Ee){let Se=new Uint8Array(4),we=i.createTexture();i.bindTexture(C,we),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<re;Ze++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ie+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return we}let Be={};Be[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pe(i.DEPTH_TEST),o.setFunc(oo),Fe(!1),Ae(Fu),Pe(i.CULL_FACE),_e(Ar);function Pe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Je(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function St(C,ie){return d[C]!==ie?(i.bindFramebuffer(C,ie),d[C]=ie,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ie),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function ze(C,ie){let re=g,Ee=!1;if(C){re=f.get(ie),re===void 0&&(re=[],f.set(ie,re));let Se=C.textures;if(re.length!==Se.length||re[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Ze=Se.length;we<Ze;we++)re[we]=i.COLOR_ATTACHMENT0+we;re.length=Se.length,Ee=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(re)}function Ne(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let Ye={[Cr]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};Ye[jf]=i.MIN,Ye[Qf]=i.MAX;let me={[ep]:i.ZERO,[tp]:i.ONE,[np]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[ap]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(C,ie,re,Ee,Se,we,Ze,ue,z,ae){if(C===Ar){p===!0&&(Je(i.BLEND),p=!1);return}if(p===!1&&(Pe(i.BLEND),p=!0),C!==$f){if(C!==m||ae!==P){if((_!==Cr||A!==Cr)&&(i.blendEquation(i.FUNC_ADD),_=Cr,A=Cr),ae)switch(C){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case An:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Mt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case An:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ou:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",C);break}T=null,S=null,b=null,x=null,w.set(0,0,0),D=0,m=C,P=ae}return}Se=Se||ie,we=we||re,Ze=Ze||Ee,(ie!==_||Se!==A)&&(i.blendEquationSeparate(Ye[ie],Ye[Se]),_=ie,A=Se),(re!==T||Ee!==S||we!==b||Ze!==x)&&(i.blendFuncSeparate(me[re],me[Ee],me[we],me[Ze]),T=re,S=Ee,b=we,x=Ze),(ue.equals(w)===!1||z!==D)&&(i.blendColor(ue.r,ue.g,ue.b,z),w.copy(ue),D=z),m=C,P=!1}function Re(C,ie){C.side===cn?Je(i.CULL_FACE):Pe(i.CULL_FACE);let re=C.side===Nn;ie&&(re=!re),Fe(re),C.blending===Ls&&C.transparent===!1?_e(Ar):_e(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let Ee=C.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),We(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(C){O!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),O=C)}function Ae(C){C!==qf?(Pe(i.CULL_FACE),C!==k&&(C===Fu?i.cullFace(i.BACK):C===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),k=C}function qe(C){C!==B&&(Q&&i.lineWidth(C),B=C)}function We(C,ie,re){C?(Pe(i.POLYGON_OFFSET_FILL),(I!==ie||W!==re)&&(I=ie,W=re,o.getReversed()&&(ie=-ie,re=-re),i.polygonOffset(ie,re))):Je(i.POLYGON_OFFSET_FILL)}function nt(C){C?Pe(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function ut(C){C===void 0&&(C=i.TEXTURE0+ce-1),le!==C&&(i.activeTexture(C),le=C)}function Ke(C,ie,re){re===void 0&&(le===null?re=i.TEXTURE0+ce-1:re=le);let Ee=ye[re];Ee===void 0&&(Ee={type:void 0,texture:void 0},ye[re]=Ee),(Ee.type!==C||Ee.texture!==ie)&&(le!==re&&(i.activeTexture(re),le=re),i.bindTexture(C,ie||Be[C]),Ee.type=C,Ee.texture=ie)}function G(){let C=ye[le];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(C){Mt("WebGLState:",C)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(C){Mt("WebGLState:",C)}}function st(){try{i.texSubImage2D(...arguments)}catch(C){Mt("WebGLState:",C)}}function be(){try{i.texSubImage3D(...arguments)}catch(C){Mt("WebGLState:",C)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Mt("WebGLState:",C)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Mt("WebGLState:",C)}}function ee(){try{i.texStorage2D(...arguments)}catch(C){Mt("WebGLState:",C)}}function E(){try{i.texStorage3D(...arguments)}catch(C){Mt("WebGLState:",C)}}function M(){try{i.texImage2D(...arguments)}catch(C){Mt("WebGLState:",C)}}function F(){try{i.texImage3D(...arguments)}catch(C){Mt("WebGLState:",C)}}function fe(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function $(C,ie){u[C]!==ie&&(i.pixelStorei(C,ie),u[C]=ie)}function ge(C){pe.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),pe.copy(C))}function he(C){Le.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Le.copy(C))}function U(C,ie){let re=l.get(ie);re===void 0&&(re=new WeakMap,l.set(ie,re));let Ee=re.get(C);Ee===void 0&&(Ee=i.getUniformBlockIndex(ie,C.name),i.uniformBlockBinding(ie,Ee,Ee),re.set(C,Ee))}function H(C,ie,re){let Se=l.get(ie).get(C);c[Se]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,re),c[Se]=re)}function J(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},le=null,ye={},d={},c={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,T=null,S=null,A=null,b=null,x=null,w=new Ue(0,0,0),D=0,P=!1,O=null,k=null,B=null,I=null,W=null,pe.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pe,disable:Je,bindFramebuffer:St,drawBuffers:ze,useProgram:Ne,setBlending:_e,setMaterial:Re,setFlipSided:Fe,setCullFace:Ae,setLineWidth:qe,setPolygonOffset:We,setScissorTest:nt,activeTexture:ut,bindTexture:Ke,unbindTexture:G,compressedTexImage2D:Nt,compressedTexImage3D:ct,texImage2D:M,texImage3D:F,pixelStorei:$,getParameter:fe,updateUBOMapping:U,uniformBlockBinding:H,texStorage2D:ee,texStorage3D:E,texSubImage2D:st,texSubImage3D:be,compressedTexSubImage2D:V,compressedTexSubImage3D:q,scissor:ge,viewport:he,reset:J}}function _M(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return p?new OffscreenCanvas(E,M):ha("canvas")}function _(E,M,F){let fe=1,$=ee(E);if(($.width>F||$.height>F)&&(fe=F/Math.max($.width,$.height)),fe<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ge=Math.floor(fe*$.width),he=Math.floor(fe*$.height);d===void 0&&(d=m(ge,he));let U=M?m(ge,he):d;return U.width=ge,U.height=he,U.getContext("2d").drawImage(E,0,0,ge,he),xt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ge+"x"+he+")."),U}else return"data"in E&&xt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function T(E){return E.generateMipmaps}function S(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,M,F,fe,$,ge=!1){if(E!==null){if(i[E]!==void 0)return i[E];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let he;fe&&(he=e.get("EXT_texture_norm16"),he||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=M;if(M===i.RED&&(F===i.FLOAT&&(U=i.R32F),F===i.HALF_FLOAT&&(U=i.R16F),F===i.UNSIGNED_BYTE&&(U=i.R8),F===i.UNSIGNED_SHORT&&he&&(U=he.R16_EXT),F===i.SHORT&&he&&(U=he.R16_SNORM_EXT)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(U=i.R8UI),F===i.UNSIGNED_SHORT&&(U=i.R16UI),F===i.UNSIGNED_INT&&(U=i.R32UI),F===i.BYTE&&(U=i.R8I),F===i.SHORT&&(U=i.R16I),F===i.INT&&(U=i.R32I)),M===i.RG&&(F===i.FLOAT&&(U=i.RG32F),F===i.HALF_FLOAT&&(U=i.RG16F),F===i.UNSIGNED_BYTE&&(U=i.RG8),F===i.UNSIGNED_SHORT&&he&&(U=he.RG16_EXT),F===i.SHORT&&he&&(U=he.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(U=i.RG8UI),F===i.UNSIGNED_SHORT&&(U=i.RG16UI),F===i.UNSIGNED_INT&&(U=i.RG32UI),F===i.BYTE&&(U=i.RG8I),F===i.SHORT&&(U=i.RG16I),F===i.INT&&(U=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(U=i.RGB8UI),F===i.UNSIGNED_SHORT&&(U=i.RGB16UI),F===i.UNSIGNED_INT&&(U=i.RGB32UI),F===i.BYTE&&(U=i.RGB8I),F===i.SHORT&&(U=i.RGB16I),F===i.INT&&(U=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),F===i.UNSIGNED_INT&&(U=i.RGBA32UI),F===i.BYTE&&(U=i.RGBA8I),F===i.SHORT&&(U=i.RGBA16I),F===i.INT&&(U=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_SHORT&&he&&(U=he.RGB16_EXT),F===i.SHORT&&he&&(U=he.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),M===i.RGBA){let H=ge?ca:zt.getTransfer($);F===i.FLOAT&&(U=i.RGBA32F),F===i.HALF_FLOAT&&(U=i.RGBA16F),F===i.UNSIGNED_BYTE&&(U=H===Kt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&he&&(U=he.RGBA16_EXT),F===i.SHORT&&he&&(U=he.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function x(E,M){let F;return E?M===null||M===$i||M===Ir?F=i.DEPTH24_STENCIL8:M===Ci?F=i.DEPTH32F_STENCIL8:M===To&&(F=i.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$i||M===Ir?F=i.DEPTH_COMPONENT24:M===Ci?F=i.DEPTH_COMPONENT32F:M===To&&(F=i.DEPTH_COMPONENT16),F}function w(E,M){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Gn&&E.minFilter!==Zn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function D(E){let M=new WeakRef(E);n.get(E).__ref=M,g.add(M),v.register(E,M,M)}function P(E){let M=n.get(E).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function O(E){B(E.target)}function k(E){I(E.target)}function B(E){E.removeEventListener("dispose",O),P(E),ce(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function I(E){E.removeEventListener("dispose",k),P(E),de(E)}function W(){for(let E of g){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):B(M))}g.clear(),u.clear()}function ce(E){let M=n.get(E);if(M.__webglInit===void 0)return;let F=E.source,fe=f.get(F);if(fe){let $=fe[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&Q(E),Object.keys(fe).length===0&&f.delete(F)}n.remove(E)}function Q(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let F=E.source,fe=f.get(F);delete fe[M.__cacheKey],o.memory.textures--}function de(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&B(F),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ge=0;ge<M.__webglFramebuffer[$].length;ge++)i.deleteFramebuffer(M.__webglFramebuffer[$][ge]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let fe=E.textures;for(let $=0,ge=fe.length;$<ge;$++){let he=n.get(fe[$]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(fe[$])}n.remove(E)}let te=0;function le(){te=0}function ye(){return te}function ke(E){te=E}function Qe(){let E=te;return E>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,E}function pe(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Le(E,M){let F=n.get(E);if(E.isVideoTexture&&V(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let fe=E.image;if(fe===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(F,E,M);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function He(E,M){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Re(F,E,M);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function Be(E,M){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Re(F,E,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function Pe(E,M){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Fe(F,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}let Je={[_r]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[ac]:i.MIRRORED_REPEAT},St={[Gn]:i.NEAREST,[gp]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Lc]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},ze={[Mp]:i.NEVER,[nd]:i.ALWAYS,[Ep]:i.LESS,[ed]:i.LEQUAL,[Sp]:i.EQUAL,[td]:i.GEQUAL,[bp]:i.GREATER,[Tp]:i.NOTEQUAL};function Ne(E,M){if(M.type===Ci&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Zn||M.magFilter===Lc||M.magFilter===Ba||M.magFilter===Ds||M.minFilter===Zn||M.minFilter===Lc||M.minFilter===Ba||M.minFilter===Ds)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Je[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Je[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Je[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,St[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,St[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ze[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gn||M.minFilter!==Ba&&M.minFilter!==Ds||M.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ye(E,M){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",O),D(M));let fe=M.source,$=f.get(fe);$===void 0&&($={},f.set(fe,$));let ge=pe(M);if(ge!==E.__cacheKey){$[ge]===void 0&&($[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),$[ge].usedTimes++;let he=$[E.__cacheKey];he!==void 0&&($[E.__cacheKey].usedTimes--,he.usedTimes===0&&Q(M)),E.__cacheKey=ge,E.__webglTexture=$[ge].texture}return F}function me(E,M,F){return Math.floor(Math.floor(E/F)/M)}function _e(E,M,F,fe){let ge=E.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,fe,M.data);else{ge.sort((C,ie)=>C.start-ie.start);let he=0;for(let C=1;C<ge.length;C++){let ie=ge[he],re=ge[C],Ee=ie.start+ie.count,Se=me(re.start,M.width,4),we=me(ie.start,M.width,4);re.start<=Ee+1&&Se===we&&me(re.start+re.count-1,M.width,4)===Se?ie.count=Math.max(ie.count,re.start+re.count-ie.start):(++he,ge[he]=re)}ge.length=he+1;let U=t.getParameter(i.UNPACK_ROW_LENGTH),H=t.getParameter(i.UNPACK_SKIP_PIXELS),J=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let C=0,ie=ge.length;C<ie;C++){let re=ge[C],Ee=Math.floor(re.start/4),Se=Math.ceil(re.count/4),we=Ee%M.width,Ze=Math.floor(Ee/M.width),ue=Se,z=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,we,Ze,ue,z,F,fe,M.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,U),t.pixelStorei(i.UNPACK_SKIP_PIXELS,H),t.pixelStorei(i.UNPACK_SKIP_ROWS,J)}}function Re(E,M,F){let fe=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(fe=i.TEXTURE_3D);let $=Ye(E,M),ge=M.source;t.bindTexture(fe,E.__webglTexture,i.TEXTURE0+F);let he=n.get(ge);if(ge.version!==he.__version||$===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let z=zt.getPrimaries(zt.workingColorSpace),ae=M.colorSpace===Us?null:zt.getPrimaries(M.colorSpace),K=M.colorSpace===Us||z===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let H=_(M.image,!1,s.maxTextureSize);H=q(M,H);let J=r.convert(M.format,M.colorSpace),C=r.convert(M.type),ie=b(M.internalFormat,J,C,M.normalized,M.colorSpace,M.isVideoTexture);Ne(fe,M);let re,Ee=M.mipmaps,Se=M.isVideoTexture!==!0,we=he.__version===void 0||$===!0,Ze=ge.dataReady,ue=w(M,H);if(M.isDepthTexture)ie=x(M.format===Ns,M.type),we&&(Se?t.texStorage2D(i.TEXTURE_2D,1,ie,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,ie,H.width,H.height,0,J,C,null));else if(M.isDataTexture)if(Ee.length>0){Se&&we&&t.texStorage2D(i.TEXTURE_2D,ue,ie,Ee[0].width,Ee[0].height);for(let z=0,ae=Ee.length;z<ae;z++)re=Ee[z],Se?Ze&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,re.width,re.height,J,C,re.data):t.texImage2D(i.TEXTURE_2D,z,ie,re.width,re.height,0,J,C,re.data);M.generateMipmaps=!1}else Se?(we&&t.texStorage2D(i.TEXTURE_2D,ue,ie,H.width,H.height),Ze&&_e(M,H,J,C)):t.texImage2D(i.TEXTURE_2D,0,ie,H.width,H.height,0,J,C,H.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Se&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,ie,Ee[0].width,Ee[0].height,H.depth);for(let z=0,ae=Ee.length;z<ae;z++)if(re=Ee[z],M.format!==zi)if(J!==null)if(Se){if(Ze)if(M.layerUpdates.size>0){let K=fd(re.width,re.height,M.format,M.type);for(let ne of M.layerUpdates){let Ge=re.data.subarray(ne*K/re.data.BYTES_PER_ELEMENT,(ne+1)*K/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,ne,re.width,re.height,1,J,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,re.width,re.height,H.depth,J,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,ie,re.width,re.height,H.depth,0,re.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,re.width,re.height,H.depth,J,C,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,ie,re.width,re.height,H.depth,0,J,C,re.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Se&&we&&t.texStorage2D(i.TEXTURE_2D,ue,ie,Ee[0].width,Ee[0].height);for(let z=0,ae=Ee.length;z<ae;z++)re=Ee[z],M.format!==zi?J!==null?Se?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,re.width,re.height,J,re.data):t.compressedTexImage2D(i.TEXTURE_2D,z,ie,re.width,re.height,0,re.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ze&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,re.width,re.height,J,C,re.data):t.texImage2D(i.TEXTURE_2D,z,ie,re.width,re.height,0,J,C,re.data)}else if(M.isDataArrayTexture)if(Se){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,ie,H.width,H.height,H.depth),Ze)if(M.layerUpdates.size>0){let z=fd(H.width,H.height,M.format,M.type);for(let ae of M.layerUpdates){let K=H.data.subarray(ae*z/H.data.BYTES_PER_ELEMENT,(ae+1)*z/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,H.width,H.height,1,J,C,K)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,J,C,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,H.width,H.height,H.depth,0,J,C,H.data);else if(M.isData3DTexture)Se?(we&&t.texStorage3D(i.TEXTURE_3D,ue,ie,H.width,H.height,H.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,J,C,H.data)):t.texImage3D(i.TEXTURE_3D,0,ie,H.width,H.height,H.depth,0,J,C,H.data);else if(M.isFramebufferTexture){if(we)if(Se)t.texStorage2D(i.TEXTURE_2D,ue,ie,H.width,H.height);else{let z=H.width,ae=H.height;for(let K=0;K<ue;K++)t.texImage2D(i.TEXTURE_2D,K,ie,z,ae,0,J,C,null),z>>=1,ae>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let z=i.canvas;if(z.hasAttribute("layoutsubtree")||z.setAttribute("layoutsubtree","true"),H.parentNode!==z){z.appendChild(H),u.add(M),z.onpaint=ae=>{let K=ae.changedElements;for(let ne of u)K.includes(ne.image)&&(ne.needsUpdate=!0)},z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,H);else{let K=i.RGBA,ne=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,K,ne,Ge,H)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Se&&we){let z=ee(Ee[0]);t.texStorage2D(i.TEXTURE_2D,ue,ie,z.width,z.height)}for(let z=0,ae=Ee.length;z<ae;z++)re=Ee[z],Se?Ze&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,J,C,re):t.texImage2D(i.TEXTURE_2D,z,ie,J,C,re);M.generateMipmaps=!1}else if(Se){if(we){let z=ee(H);t.texStorage2D(i.TEXTURE_2D,ue,ie,z.width,z.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,C,H)}else t.texImage2D(i.TEXTURE_2D,0,ie,J,C,H);T(M)&&M.mipmapsAutoUpdate===!0&&S(fe),he.__version=ge.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Fe(E,M,F){if(M.image.length!==6)return;let fe=Ye(E,M),$=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let ge=n.get($);if($.version!==ge.__version||fe===!0){t.activeTexture(i.TEXTURE0+F);let he=zt.getPrimaries(zt.workingColorSpace),U=M.colorSpace===Us?null:zt.getPrimaries(M.colorSpace),H=M.colorSpace===Us||he===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let J=M.isCompressedTexture||M.image[0].isCompressedTexture,C=M.image[0]&&M.image[0].isDataTexture,ie=[];for(let ne=0;ne<6;ne++)!J&&!C?ie[ne]=_(M.image[ne],!0,s.maxCubemapSize):ie[ne]=C?M.image[ne].image:M.image[ne],ie[ne]=q(M,ie[ne]);let re=ie[0],Ee=r.convert(M.format,M.colorSpace),Se=r.convert(M.type),we=b(M.internalFormat,Ee,Se,M.normalized,M.colorSpace),Ze=M.isVideoTexture!==!0,ue=ge.__version===void 0||fe===!0,z=$.dataReady,ae=w(M,re);Ne(i.TEXTURE_CUBE_MAP,M);let K;if(M.isDepthTexture){if(we=x(M.format===Ns,M.type),ue)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,re.width,re.height);else for(let ne=0;ne<6;ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,we,re.width,re.height,0,Ee,Se,null)}else if(J){Ze&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,we,re.width,re.height);for(let ne=0;ne<6;ne++){K=ie[ne].mipmaps;for(let Ge=0;Ge<K.length;Ge++){let rt=K[Ge];M.format!==zi?Ee!==null?Ze?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge,0,0,rt.width,rt.height,Ee,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge,we,rt.width,rt.height,0,rt.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge,0,0,rt.width,rt.height,Ee,Se,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge,we,rt.width,rt.height,0,Ee,Se,rt.data)}}}else{if(K=M.mipmaps,Ze&&ue){K.length>0&&ae++;let ne=ee(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,we,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(C){Ze?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ie[ne].width,ie[ne].height,Ee,Se,ie[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,we,ie[ne].width,ie[ne].height,0,Ee,Se,ie[ne].data);for(let Ge=0;Ge<K.length;Ge++){let wt=K[Ge].image[ne].image;Ze?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge+1,0,0,wt.width,wt.height,Ee,Se,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge+1,we,wt.width,wt.height,0,Ee,Se,wt.data)}}else{Ze?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ee,Se,ie[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,we,Ee,Se,ie[ne]);for(let Ge=0;Ge<K.length;Ge++){let rt=K[Ge];Ze?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge+1,0,0,Ee,Se,rt.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge+1,we,Ee,Se,rt.image[ne])}}}T(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ge.__version=$.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Ae(E,M,F,fe,$,ge){let he=r.convert(F.format,F.colorSpace),U=r.convert(F.type),H=b(F.internalFormat,he,U,F.normalized,F.colorSpace),J=n.get(M),C=n.get(F);if(C.__renderTarget=M,!J.__hasExternalTextures){let ie=Math.max(1,M.width>>ge),re=Math.max(1,M.height>>ge);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ge,H,ie,re,M.depth,0,he,U,null):t.texImage2D($,ge,H,ie,re,0,he,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),be(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,C.__webglTexture,0,st(M)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,C.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(E,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let fe=M.depthTexture,$=fe&&fe.isDepthTexture?fe.type:null,ge=x(M.stencilBuffer,$),he=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(M),ge,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(M),ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,E)}else{let fe=M.textures;for(let $=0;$<fe.length;$++){let ge=fe[$],he=r.convert(ge.format,ge.colorSpace),U=r.convert(ge.type),H=b(ge.internalFormat,he,U,ge.normalized,ge.colorSpace);be(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(M),H,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(M),H,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,H,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(E,M,F){let fe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(M.depthTexture);$.__renderTarget=M;let ge=fe?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||ge.width!==M.width||ge.height!==M.height)&&(ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0),fe?Pe(M.depthTexture,0):Le(M.depthTexture,0);let he=$.__webglTexture,U=st(M),H=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,J=M.depthTexture.format===Ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===bs)be(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,H,he,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,J,H,he,0);else if(M.depthTexture.format===Ns)be(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,H,he,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,J,H,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(E){let M=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let fe=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),fe){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,fe.removeEventListener("dispose",$)};fe.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=fe}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let fe=0;fe<6;fe++)We(M.__webglFramebuffer[fe],E,fe);else E.texture.mipmaps.length>0?We(M.__webglFramebuffer[0],E,0):We(M.__webglFramebuffer,E,0);else if(F){M.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[fe]),M.__webglDepthbuffer[fe]===void 0)M.__webglDepthbuffer[fe]=i.createRenderbuffer(),qe(M.__webglDepthbuffer[fe],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ge)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),qe(M.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(E,M,F){let fe=n.get(E);M!==void 0&&Ae(fe.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&nt(E)}function Ke(E){let M=E.texture,F=n.get(E),fe=n.get(M);E.addEventListener("dispose",k),D(E);let $=E.textures,ge=E.isWebGLCubeRenderTarget===!0,he=$.length>1;if(he||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=M.version,o.memory.textures++),ge){F.__webglFramebuffer=[];for(let U=0;U<6;U++)if(M.mipmaps.length>0){F.__webglFramebuffer[U]=[];for(let H=0;H<M.mipmaps.length;H++)F.__webglFramebuffer[U][H]=i.createFramebuffer()}else F.__webglFramebuffer[U]=i.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let U=0;U<M.mipmaps.length;U++)F.__webglFramebuffer[U]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(he)for(let U=0,H=$.length;U<H;U++){let J=n.get($[U]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&be(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let U=0;U<$.length;U++){let H=$[U];F.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[U]);let J=r.convert(H.format,H.colorSpace),C=r.convert(H.type),ie=b(H.internalFormat,J,C,H.normalized,H.colorSpace,E.isXRRenderTarget===!0),re=st(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,F.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,M);for(let U=0;U<6;U++)if(M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)Ae(F.__webglFramebuffer[U][H],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,H);else Ae(F.__webglFramebuffer[U],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);T(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(he){for(let U=0,H=$.length;U<H;U++){let J=$[U],C=n.get(J),ie=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,C.__webglTexture),Ne(ie,J),Ae(F.__webglFramebuffer,E,J,i.COLOR_ATTACHMENT0+U,ie,0),T(J)&&S(ie)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(U=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,fe.__webglTexture),Ne(U,M),M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)Ae(F.__webglFramebuffer[H],E,M,i.COLOR_ATTACHMENT0,U,H);else Ae(F.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,U,0);T(M)?S(U):M.mipmaps.length>0&&i.texParameteri(U,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&nt(E)}function G(E){let M=E.textures;for(let F=0,fe=M.length;F<fe;F++){let $=M[F];if(T($)&&$.mipmapsAutoUpdate===!0){let ge=A(E),he=n.get($).__webglTexture;t.bindTexture(ge,he),S(ge),t.unbindTexture()}}}let Nt=[];function ct(E){if(E.samples>0){if(be(E)===!1){let M=E.textures,F=E.width,fe=E.height,$=i.COLOR_BUFFER_BIT,ge=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(E),U=M.length>1;if(U)for(let J=0;J<M.length;J++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let J=0;J<M.length;J++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[J]);let C=n.get(M[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,F,fe,0,0,F,fe,$,i.NEAREST),c===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+J),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Nt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let J=0;J<M.length;J++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,he.__webglColorRenderbuffer[J]);let C=n.get(M[J]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function st(E){return Math.min(s.maxSamples,E.samples)}function be(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function V(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function q(E,M){let F=E.colorSpace,fe=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==la&&F!==Us&&(zt.getTransfer(F)===Kt?(fe!==zi||$!==_i)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",F)),M}function ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Qe,this.resetTextureUnits=le,this.getTextureUnits=ye,this.setTextureUnits=ke,this.setTexture2D=Le,this.setTexture2DArray=He,this.setTexture3D=Be,this.setTextureCube=Pe,this.rebindTextures=ut,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=be,this.dispose=W}function vM(i,e){function t(n,s=Us){let r,o=zt.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return i.BYTE;if(n===$u)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===ju)return i.ALPHA;if(n===Qu)return i.RGB;if(n===zi)return i.RGBA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Ha||n===za||n===ka||n===Ga)if(o===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===kc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Va||n===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===Xc)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jc||n===Kc||n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===th)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nh)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ih)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sh)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rh)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oh)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lh)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ch)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hh||n===uh||n===dh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hh)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fh||n===ph||n===Wa||n===mh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xi({vertexShader:MM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends ss{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new Ed,m={},_=t.getContextAttributes(),T=null,S=null,A=[],b=[],x=new Ie,w=null,D=null,P=new Zt;P.viewport=new en;let O=new Zt;O.viewport=new en;let k=[P,O],B=new Ac,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pe){let Le=A[pe];return Le===void 0&&(Le=new fo,A[pe]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(pe){let Le=A[pe];return Le===void 0&&(Le=new fo,A[pe]=Le),Le.getGripSpace()},this.getHand=function(pe){let Le=A[pe];return Le===void 0&&(Le=new fo,A[pe]=Le),Le.getHandSpace()};function ce(pe){let Le=b.indexOf(pe.inputSource);if(Le===-1)return;let He=A[Le];He!==void 0&&(He.update(pe.inputSource,pe.frame,l||o),He.dispatchEvent({type:pe.type,data:pe.inputSource}))}function Q(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",de);for(let pe=0;pe<A.length;pe++){let Le=b[pe];Le!==null&&(b[pe]=null,A[pe].disconnect(Le))}I=null,W=null,p.reset();for(let pe in m)delete m[pe];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,S=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),D!==null){let pe=D.camera;pe.fov=D.fov,pe.zoom=D.zoom,pe.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pe){r=pe,n.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pe){a=pe,n.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(pe){l=pe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(pe){if(s=pe,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",de),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,Be=null,Pe=null;_.depth&&(Pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=_.stencil?Ns:bs,Be=_.stencil?Ir:$i);let Je={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ri(d.textureWidth,d.textureHeight,{format:zi,type:_i,depthTexture:new ws(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let He={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,He),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ri(f.framebufferWidth,f.framebufferHeight,{format:zi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function de(pe){for(let Le=0;Le<pe.removed.length;Le++){let He=pe.removed[Le],Be=b.indexOf(He);Be>=0&&(b[Be]=null,A[Be].disconnect(He))}for(let Le=0;Le<pe.added.length;Le++){let He=pe.added[Le],Be=b.indexOf(He);if(Be===-1){for(let Je=0;Je<A.length;Je++)if(Je>=b.length){b.push(He),Be=Je;break}else if(b[Je]===null){b[Je]=He,Be=Je;break}if(Be===-1)break}let Pe=A[Be];Pe&&Pe.connect(He)}}function te(pe,Le){Le===null?pe.matrixWorld.copy(pe.matrix):pe.matrixWorld.multiplyMatrices(Le.matrixWorld,pe.matrix),pe.matrixWorldInverse.copy(pe.matrixWorld).invert()}this.updateCamera=function(pe){if(s===null)return;let Le=pe.near,He=pe.far;p.texture!==null&&(p.depthNear>0&&(Le=p.depthNear),p.depthFar>0&&(He=p.depthFar)),B.near=O.near=P.near=Le,B.far=O.far=P.far=He,(I!==B.near||W!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,W=B.far),B.layers.mask=pe.layers.mask|6,P.layers.mask=B.layers.mask&-5,O.layers.mask=B.layers.mask&-3;let Be=pe.parent,Pe=B.cameras;te(B,Be);for(let Je=0;Je<Pe.length;Je++)te(Pe[Je],Be);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&pe.isPerspectiveCamera&&(D={camera:pe,fov:pe.fov,zoom:pe.zoom}),le(pe,B,Be)};function le(pe,Le,He){He===null?pe.matrix.copy(Le.matrixWorld):(pe.matrix.copy(He.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Le.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Le.projectionMatrix),pe.projectionMatrixInverse.copy(Le.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=co*2*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(pe){c=pe,d!==null&&(d.fixedFoveation=pe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=pe)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(pe){return m[pe]};let ye=null;function ke(pe,Le){if(h=Le.getViewerPose(l||o),g=Le,h!==null){let He=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Be=!1;He.length!==B.cameras.length&&(B.cameras.length=0,Be=!0);for(let ze=0;ze<He.length;ze++){let Ne=He[ze],Ye=null;if(f!==null)Ye=f.getViewport(Ne);else{let _e=u.getViewSubImage(d,Ne);Ye=_e.viewport,ze===0&&(e.setRenderTargetTextures(S,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(S))}let me=k[ze];me===void 0&&(me=new Zt,me.layers.enable(ze),me.viewport=new en,k[ze]=me),me.matrix.fromArray(Ne.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ne.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ze===0&&(B.matrix.copy(me.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Be===!0&&B.cameras.push(me)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ze=u.getDepthInformation(He[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(Pe&&Pe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ze=0;ze<He.length;ze++){let Ne=He[ze].camera;if(Ne){let Ye=m[Ne];Ye||(Ye=new _a,m[Ne]=Ye);let me=u.getCameraImage(Ne);Ye.sourceTexture=me}}}}for(let He=0;He<A.length;He++){let Be=b[He],Pe=A[He];Be!==null&&Pe!==void 0&&Pe.update(Be,Le,l||o)}ye&&ye(pe,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),g=null}let Qe=new o0;Qe.setAnimationLoop(ke),this.setAnimationLoop=function(pe){ye=pe},this.dispose=function(){}}},SM=new bt,g0=new Tt;g0.set(-1,0,0,0,1,0,0,0,1);function bM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,hd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,T,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),T=_.envMap,S=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(SM.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(g0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function TM(i,e,t,n){let s={},r={};function o(_,T){let S=T.program;n.uniformBlockBinding(_,S,s[_.id])}function a(_,T){let S=s[_.id];S===void 0&&(g(_),S=c(_),s[_.id]=S,_.addEventListener("dispose",p));let A=T.program;n.updateUBOMapping(_,A);let b=e.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let T=i.createBuffer(),S=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(_){let T=s[_.id],S=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=S.length;b<x;b++){let w=S[b];if(Array.isArray(w))for(let D=0,P=w.length;D<P;D++)h(w[D],b,D,A);else h(w,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,S,A){if(d(_,T,S,A)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){let P=x[D],O=v(P,!0);u(P,_.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,T,S){typeof _=="number"||typeof _=="boolean"?T[S]=_:_.isMatrix3?(T[S]=_.elements[0],T[S+1]=_.elements[1],T[S+2]=_.elements[2],T[S+3]=0,T[S+4]=_.elements[3],T[S+5]=_.elements[4],T[S+6]=_.elements[5],T[S+7]=0,T[S+8]=_.elements[6],T[S+9]=_.elements[7],T[S+10]=_.elements[8],T[S+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-S),S):_.toArray(T,S)}function d(_,T,S,A){let b=_.value,x=T+"_"+S;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let w=A[x],D=!1;for(let P=0;P<b.length;P++)f(b[P],w,P)===!0&&(D=!0);return D}return f(b,A,x)}function f(_,T,S){if(T[S]===void 0)return typeof _=="number"||typeof _=="boolean"?T[S]=_:ArrayBuffer.isView(_)?T[S]=_.slice():T[S]=_.clone(),!0;{let A=T[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return T[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let T=_.uniforms,S=0,A=16;for(let x=0,w=T.length;x<w;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,O=D.length;P<O;P++){let k=D[P],B=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(T[x])||Array.isArray(k.value),W=S;for(let Q=0,de=B.length;Q<de;Q++){let te=B[Q],le=v(te,I),ye=S%A,ke=ye%le.boundary,Qe=ye+ke;S+=ke,Qe!==0&&A-Qe<le.storage&&(S+=A-Qe),Q===0&&(W=S),S+=le.storage}let ce=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new ce((S-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let b=S%A;return b>0&&(S+=A-b),_.__size=S,_.__cache={},this}function v(_,T){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(_){let T=_.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function RM(){return hs===null&&(hs=new mo(wM,16,16,sr,Ji),hs.name="DFG_LUT",hs.minFilter=Zn,hs.magFilter=Zn,hs.wrapS=ns,hs.wrapT=ns,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var _h=class{constructor(e={}){let{canvas:t=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_i}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,p=new Set([Hc,Bc,Oc]),m=new Set([_i,$i,To,Ir,Nc,Uc]),_=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,b=null,x=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,k=null,B=null,I=null,W=null;this._outputColorSpace=nn;let ce=0,Q=0,de=null,te=-1,le=null,ye=new en,ke=new en,Qe=null,pe=new Ue(0),Le=0,He=t.width,Be=t.height,Pe=1,Je=null,St=null,ze=new en(0,0,He,Be),Ne=new en(0,0,He,Be),Ye=!1,me=new Qs,_e=new fc,Re=!1,Fe=!1,Ae=new bt,qe=new N,We=new en,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Ke(){return de===null?Pe:1}let G=n;function Nt(y,L){return t.getContext(y,L)}let ct,st,be,V,q,ee,E,M,F,fe,$,ge,he,U,H,J,C,ie,re,Ee,Se,we,Ze;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",ne,!1),G===null){let L="webgl2";if(G=Nt(L,y),G===null)throw Nt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(y){throw t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Mt("WebGLRenderer: "+y.message),y}function ue(){ct=new B_(G),ct.init(),Se=new vM(G,ct),st=new R_(G,ct,e,Se),be=new yM(G,ct),st.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),B=G.createFramebuffer(),I=G.createFramebuffer(),W=G.createFramebuffer(),V=new k_(G),q=new sM,ee=new _M(G,ct,be,q,st,Se,V),E=new O_(P),M=new Vg(G),we=new T_(G,M),F=new H_(G,M,V,we),fe=new V_(G,F,M,we,V),ie=new G_(G,st,ee),H=new A_(q),$=new iM(P,E,ct,st,we,H),ge=new bM(P,q),he=new oM,U=new dM(ct),C=new b_(P,E,be,fe,g,c),J=new xM(P,fe,st),Ze=new TM(G,V,st,be),re=new w_(G,ct,V),Ee=new z_(G,ct,V),V.programs=$.programs,P.capabilities=st,P.extensions=ct,P.properties=q,P.renderLists=he,P.shadowMap=J,P.state=be,P.info=V}v!==_i&&(D=new X_(v,t.width,t.height,a,s,r));let z=new Sd(P,G);this.xr=z,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let y=ct.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ct.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(y){y!==void 0&&(Pe=y,this.setSize(He,Be,!1))},this.getSize=function(y){return y.set(He,Be)},this.setSize=function(y,L,j=!0){if(z.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}He=y,Be=L,t.width=Math.floor(y*Pe),t.height=Math.floor(L*Pe),j===!0&&(t.style.width=y+"px",t.style.height=L+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(He*Pe,Be*Pe).floor()},this.setDrawingBufferSize=function(y,L,j){He=y,Be=L,Pe=j,t.width=Math.floor(y*j),t.height=Math.floor(L*j),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(v===_i){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ye)},this.getViewport=function(y){return y.copy(ze)},this.setViewport=function(y,L,j,Y){y.isVector4?ze.set(y.x,y.y,y.z,y.w):ze.set(y,L,j,Y),be.viewport(ye.copy(ze).multiplyScalar(Ke()).round())},this.getScissor=function(y){return y.copy(Ne)},this.setScissor=function(y,L,j,Y){y.isVector4?Ne.set(y.x,y.y,y.z,y.w):Ne.set(y,L,j,Y),be.scissor(ke.copy(Ne).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(y){be.setScissorTest(Ye=y)},this.setOpaqueSort=function(y){Je=y},this.setTransparentSort=function(y){St=y},this.getClearColor=function(y){return y.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,j=!0){let Y=0;if(y){let R=!1;if(de!==null){let X=de.texture.format;R=p.has(X)}if(R){let X=de.texture.type,xe=m.has(X),se=C.getClearColor(),ve=C.getClearAlpha(),Ce=se.r,Ve=se.g,De=se.b;xe?(_[0]=Ce,_[1]=Ve,_[2]=De,_[3]=ve,G.clearBufferuiv(G.COLOR,0,_)):(T[0]=Ce,T[1]=Ve,T[2]=De,T[3]=ve,G.clearBufferiv(G.COLOR,0,T))}else Y|=G.COLOR_BUFFER_BIT}L&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),C.dispose(),he.dispose(),U.dispose(),ee.dispose(),q.dispose(),E.dispose(),fe.dispose(),F.dispose(),we.dispose(),Ze.dispose(),$.dispose(),z.dispose(),z.removeEventListener("sessionstart",$t),z.removeEventListener("sessionend",rn),oe.stop()};function ae(y){y.preventDefault(),ua("WebGLRenderer: Context Lost."),O=!0}function K(){ua("WebGLRenderer: Context Restored."),O=!1;let y=V.autoReset,L=J.enabled,j=J.autoUpdate,Y=J.needsUpdate,R=J.type;ue(),V.autoReset=y,J.enabled=L,J.autoUpdate=j,J.needsUpdate=Y,J.type=R}function ne(y){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ge(y){let L=y.target;L.removeEventListener("dispose",Ge),rt(L)}function rt(y){wt(y),q.remove(y)}function wt(y){let L=q.get(y).programs;L!==void 0&&(L.forEach(function(j){$.releaseProgram(j)}),y.isShaderMaterial&&$.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,j,Y,R,X){L===null&&(L=nt);let xe=R.isMesh&&R.matrixWorld.determinantAffine()<0,se=Oe(y,L,j,Y,R);be.setMaterial(Y,xe);let ve=j.index,Ce=1;if(Y.wireframe===!0){if(ve=F.getWireframeAttribute(j),ve===void 0)return;Ce=2}let Ve=j.drawRange,De=j.attributes.position,$e=Ve.start*Ce,ft=(Ve.start+Ve.count)*Ce;X!==null&&($e=Math.max($e,X.start*Ce),ft=Math.min(ft,(X.start+X.count)*Ce)),ve!==null?($e=Math.max($e,0),ft=Math.min(ft,ve.count)):De!=null&&($e=Math.max($e,0),ft=Math.min(ft,De.count));let tt=ft-$e;if(tt<0||tt===1/0)return;we.setup(R,Y,se,j,ve);let pt,dt=re;if(ve!==null&&(pt=M.get(ve),dt=Ee,dt.setIndex(pt)),R.isMesh)Y.wireframe===!0?(be.setLineWidth(Y.wireframeLinewidth*Ke()),dt.setMode(G.LINES)):dt.setMode(G.TRIANGLES);else if(R.isLine){let Ut=Y.linewidth;Ut===void 0&&(Ut=1),be.setLineWidth(Ut*Ke()),R.isLineSegments?dt.setMode(G.LINES):R.isLineLoop?dt.setMode(G.LINE_LOOP):dt.setMode(G.LINE_STRIP)}else R.isPoints?dt.setMode(G.POINTS):R.isSprite&&dt.setMode(G.TRIANGLES);if(R.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))dt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Ut=R._multiDrawStarts,lt=R._multiDrawCounts,Hn=R._multiDrawCount,ht=ve?M.get(ve).bytesPerElement:1,un=q.get(Y).currentProgram.getUniforms();for(let dn=0;dn<Hn;dn++)un.setValue(G,"_gl_DrawID",dn),dt.render(Ut[dn]/ht,lt[dn])}else if(R.isInstancedMesh)dt.renderInstances($e,tt,R.count);else if(j.isInstancedBufferGeometry){let Ut=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,lt=Math.min(j.instanceCount,Ut);dt.renderInstances($e,tt,lt)}else dt.render($e,tt)};function Rt(y,L,j,Y){k!==null&&y.isNodeMaterial&&k.setObject(Y,y),Re===!0&&H.setState(y,j,!1),y.transparent===!0&&y.side===cn&&y.forceSinglePass===!1?(y.side=Nn,y.needsUpdate=!0,bn(y,L,Y),y.side=ir,y.needsUpdate=!0,bn(y,L,Y),y.side=cn):bn(y,L,Y)}this.compile=function(y,L,j=null){j===null&&(j=y),k!==null&&k.renderStart(y,L,j),b=U.get(j),b.init(L),w.push(b),j.traverseVisible(function(R){R.isLight&&R.layers.test(L.layers)&&(b.pushLight(R),R.castShadow&&b.pushShadow(R))}),y!==j&&y.traverseVisible(function(R){R.isLight&&R.layers.test(L.layers)&&(b.pushLight(R),R.castShadow&&b.pushShadow(R))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Fe=this.localClippingEnabled,Re=H.init(this.clippingPlanes,Fe),Re===!0&&H.setGlobalState(this.clippingPlanes,L),k!==null&&J.render(b.state.shadowsArray,j,L);let Y=new Set;return y.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let X=R.material;if(X)if(Array.isArray(X))for(let xe=0;xe<X.length;xe++){let se=X[xe];Rt(se,j,L,R),Y.add(se)}else Rt(X,j,L,R),Y.add(X)}),b=w.pop(),k!==null&&k.renderEnd(),Y},this.compileAsync=function(y,L,j=null){let Y=this.compile(y,L,j);return new Promise(R=>{function X(){if(Y.forEach(function(xe){let ve=q.get(xe).currentProgram;(ve===void 0||ve.isReady())&&Y.delete(xe)}),Y.size===0){R(y);return}setTimeout(X,10)}ct.get("KHR_parallel_shader_compile")!==null?X():setTimeout(X,10)})};let Ht=null;function Qt(y){Ht&&Ht(y)}function $t(){oe.stop()}function rn(){oe.start()}let oe=new o0;oe.setAnimationLoop(Qt),typeof self<"u"&&oe.setContext(self),this.setAnimationLoop=function(y){Ht=y,z.setAnimationLoop(y),y===null?oe.stop():oe.start()},z.addEventListener("sessionstart",$t),z.addEventListener("sessionend",rn),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(y,L);let j=z.enabled===!0&&z.isPresenting===!0,Y=D!==null&&(de===null||j)&&D.begin(P,de);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(L),L=z.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,L,de),b=U.get(y,w.length),b.init(L),b.state.textureUnits=ee.getTextureUnits(),w.push(b),Ae.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?_e.setFromArrayCamera(L):me.setFromProjectionMatrix(Ae,Oi,L.reversedDepth),Fe=this.localClippingEnabled,Re=H.init(this.clippingPlanes,Fe),A=he.get(y,x.length),A.init(),x.push(A),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let xe=P.xr.getDepthSensingMesh();xe!==null&&Te(xe,L,-1/0,P.sortObjects)}Te(y,L,0,P.sortObjects),A.finish(),k!==null&&k.updateLights(b.state.lightsArray),P.sortObjects===!0&&A.sort(Je,St),ut=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,ut&&C.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),Re===!0&&H.beginShadows();let R=b.state.shadowsArray;if(J.render(R,y,L),Re===!0&&H.endShadows(),(Y&&D.hasRenderPass())===!1){let xe=A.opaque,se=A.transmissive;if(b.setupLights(),L.isArrayCamera){let ve=L.cameras;if(se.length>0)for(let Ce=0,Ve=ve.length;Ce<Ve;Ce++){let De=ve[Ce];mt(xe,se,y,De)}ut&&C.render(y);for(let Ce=0,Ve=ve.length;Ce<Ve;Ce++){let De=ve[Ce];je(A,y,De,De.viewport)}}else se.length>0&&mt(xe,se,y,L),ut&&C.render(y),je(A,y,L)}de!==null&&Q===0&&(ee.updateMultisampleRenderTarget(de),ee.updateRenderTargetMipmap(de)),Y&&D.end(P),y.isScene===!0&&y.onAfterRender(P,y,L),we.resetDefaultState(),te=-1,le=null,w.pop(),w.length>0?(b=w[w.length-1],ee.setTextureUnits(b.state.textureUnits),Re===!0&&H.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,k!==null&&k.renderEnd()};function Te(y,L,j,Y){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)j=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let xe=L.isArrayCamera?_e:me;if(!y.frustumCulled||y.intersectsFrustum(xe)){Y&&We.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ae);let se=fe.update(y),ve=y.material;ve.visible&&A.push(y,se,ve,j,We.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let xe=L.isArrayCamera?_e:me;if(!y.frustumCulled||y.intersectsFrustum(xe)){let se=fe.update(y),ve=y.material;if(Y&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),We.copy(y.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),We.copy(se.boundingSphere.center)),We.applyMatrix4(y.matrixWorld).applyMatrix4(Ae)),Array.isArray(ve)){let Ce=se.groups;for(let Ve=0,De=Ce.length;Ve<De;Ve++){let $e=Ce[Ve],ft=ve[$e.materialIndex];ft&&ft.visible&&A.push(y,se,ft,j,We.z,$e,L)}}else ve.visible&&A.push(y,se,ve,j,We.z,null,L)}}}let X=y.children;for(let xe=0,se=X.length;xe<se;xe++)Te(X[xe],L,j,Y)}function je(y,L,j,Y){let{opaque:R,transmissive:X,transparent:xe}=y;b.setupLightsView(j),Re===!0&&H.setGlobalState(P.clippingPlanes,j),Y&&be.viewport(ye.copy(Y)),R.length>0&&gt(R,L,j),X.length>0&&gt(X,L,j),xe.length>0&&gt(xe,L,j),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function mt(y,L,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let $e=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new Ri(1,1,{generateMipmaps:!0,type:$e?Ji:_i,minFilter:Ds,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let X=b.state.transmissionRenderTarget[Y.id],xe=Y.viewport||ye;X.setSize(xe.z*P.transmissionResolutionScale,xe.w*P.transmissionResolutionScale);let se=P.getRenderTarget(),ve=P.getActiveCubeFace(),Ce=P.getActiveMipmapLevel();P.setRenderTarget(X),P.getClearColor(pe),Le=P.getClearAlpha(),Le<1&&P.setClearColor(16777215,.5),P.clear(),ut&&C.render(j);let Ve=P.toneMapping;P.toneMapping=cs;let De=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),Re===!0&&H.setGlobalState(P.clippingPlanes,Y),gt(y,j,Y),ee.updateMultisampleRenderTarget(X),ee.updateRenderTargetMipmap(X),ct.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ft=0,tt=L.length;ft<tt;ft++){let pt=L[ft],{object:dt,geometry:Ut,material:lt,group:Hn}=pt;if(lt.side===cn&&dt.layers.test(Y.layers)){let ht=lt.side;lt.side=Nn,lt.needsUpdate=!0,it(dt,j,Y,Ut,lt,Hn),lt.side=ht,lt.needsUpdate=!0,$e=!0}}$e===!0&&(ee.updateMultisampleRenderTarget(X),ee.updateRenderTargetMipmap(X))}P.setRenderTarget(se,ve,Ce),P.setClearColor(pe,Le),De!==void 0&&(Y.viewport=De),P.toneMapping=Ve}function gt(y,L,j){let Y=L.isScene===!0?L.overrideMaterial:null;for(let R=0,X=y.length;R<X;R++){let xe=y[R],{object:se,geometry:ve,group:Ce}=xe,Ve=xe.material;Ve.allowOverride===!0&&Y!==null&&(Ve=Y),se.layers.test(j.layers)&&it(se,L,j,ve,Ve,Ce)}}function it(y,L,j,Y,R,X){k!==null&&R.isNodeMaterial&&k.setObject(y,R),y.onBeforeRender(P,L,j,Y,R,X),y.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),R.onBeforeRender(P,L,j,Y,y,X),R.transparent===!0&&R.side===cn&&R.forceSinglePass===!1?(R.side=Nn,R.needsUpdate=!0,P.renderBufferDirect(j,L,Y,R,y,X),R.side=ir,R.needsUpdate=!0,P.renderBufferDirect(j,L,Y,R,y,X),R.side=cn):P.renderBufferDirect(j,L,Y,R,y,X),y.onAfterRender(P,L,j,Y,R,X)}function Xt(y){let L=0;for(let j of y)j.texture!==null&&L++;return L}function bn(y,L,j){L.isScene!==!0&&(L=nt);let Y=q.get(y),R=b.state.lights,X=b.state.shadowsArray,xe=R.state.version,se=$.getParameters(y,R.state,X,L,j,b.state.lightProbeGridArray),ve=$.getProgramCacheKey(se),Ce=Y.programs;Y.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,Y.fog=L.fog;let Ve=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Y.envMap=E.get(y.envMap||Y.environment,Ve),Y.envMapRotation=Y.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ce===void 0&&(y.addEventListener("dispose",Ge),Ce=new Map,Y.programs=Ce,Y.programVariants=new Map);let De=Ce.get(ve);if(De!==void 0){if(Y.currentProgram===De&&Y.lightsStateVersion===xe)return Di(y,se),De}else se.uniforms=$.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,j,se),y.onBeforeCompile(se,P),De=$.acquireProgram(se,ve),Ce.set(ve,De),Y.uniforms=se.uniforms;let $e=Y.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&($e.clippingPlanes=H.uniform),Di(y,se),Y.needsLights=_t(y),Y.lightsStateVersion=xe,Y.needsLights&&($e.ambientLightColor.value=R.state.ambient,$e.lightProbe.value=R.state.probe,$e.sunLights.value=R.state.sun,$e.sunLightShadows.value=R.state.sunShadow,$e.directionalLights.value=R.state.directional,$e.directionalLightShadows.value=R.state.directionalShadow,$e.spotLights.value=R.state.spot,$e.spotLightShadows.value=R.state.spotShadow,$e.rectAreaLights.value=R.state.rectArea,$e.ltc_1.value=R.state.rectAreaLTC1,$e.ltc_2.value=R.state.rectAreaLTC2,$e.pointLights.value=R.state.point,$e.pointLightShadows.value=R.state.pointShadow,$e.hemisphereLights.value=R.state.hemi,$e.sunShadowMatrix.value=R.state.sunShadowMatrix,$e.sunShadowCascade.value=R.state.sunShadowCascade,$e.directionalShadowMatrix.value=R.state.directionalShadowMatrix,$e.spotLightMatrix.value=R.state.spotLightMatrix,$e.spotLightMap.value=R.state.spotLightMap,$e.pointShadowMatrix.value=R.state.pointShadowMatrix),Y.numLightProbeGrids=Xt(b.state.lightProbeGridArray),Y.currentProgram=De,Y.uniformsList=null,De}function Bn(y,L,j,Y,R){let X=q.get(y),xe=X.currentProgram.id+","+Y+","+R,se=X.programVariants.get(xe);return se===void 0?(se=bn(y,L,j),X.programVariants.set(xe,se)):(X.currentProgram=se,X.uniformsList=null,X.outputColorSpace=Y,X.toneMapping=R),se}function Si(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Ao.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Di(y,L){let j=q.get(y);j.outputColorSpace=L.outputColorSpace,j.batching=L.batching,j.batchingColor=L.batchingColor,j.instancing=L.instancing,j.instancingColor=L.instancingColor,j.instancingMorph=L.instancingMorph,j.skinning=L.skinning,j.morphTargets=L.morphTargets,j.morphNormals=L.morphNormals,j.morphColors=L.morphColors,j.morphTargetsCount=L.morphTargetsCount,j.numClippingPlanes=L.numClippingPlanes,j.numIntersection=L.numClipIntersection,j.vertexAlphas=L.vertexAlphas,j.vertexTangents=L.vertexTangents,j.toneMapping=L.toneMapping}function Oe(y,L,j,Y,R){L.isScene!==!0&&(L=nt),ee.resetTextureUnits();let X=L.fog,xe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?L.environment:null,se=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:zt.workingColorSpace,ve=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ce=E.get(Y.envMap||xe,ve),Ve=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,De=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),$e=!!j.morphAttributes.position,ft=!!j.morphAttributes.normal,tt=!!j.morphAttributes.color,pt=cs;Y.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(pt=P.toneMapping);let dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ut=dt!==void 0?dt.length:0,lt=q.get(Y),Hn=b.state.lights;if(Re===!0&&(Fe===!0||y!==le)){let _n=y===le&&Y.id===te;H.setState(Y,y,_n)}let ht=!1,un=!1;Y.version===lt.__version?lt.needsLights&&lt.lightsStateVersion!==Hn.state.version||R.isBatchedMesh&&lt.batching===!1||!R.isBatchedMesh&&lt.batching===!0||R.isBatchedMesh&&lt.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&lt.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&lt.instancing===!1||!R.isInstancedMesh&&lt.instancing===!0||R.isSkinnedMesh&&lt.skinning===!1||!R.isSkinnedMesh&&lt.skinning===!0||R.isInstancedMesh&&lt.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&lt.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&lt.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&lt.instancingMorph===!1&&R.morphTexture!==null||lt.envMap!==Ce||Y.fog===!0&&lt.fog!==X||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==H.numPlanes||lt.numIntersection!==H.numIntersection)||lt.vertexAlphas!==Ve||lt.vertexTangents!==De||lt.morphTargets!==$e||lt.morphNormals!==ft||lt.morphColors!==tt||lt.morphTargetsCount!==Ut||lt.numLightProbeGrids!==Xt(b.state.lightProbeGridArray)?ht=!0:(lt.outputColorSpace!==se||lt.toneMapping!==pt)&&(un=!0):(ht=!0,lt.__version=Y.version);let dn=lt.currentProgram;(ht===!0||un===!0)&&(dn=un===!0?Bn(Y,L,R,se,pt):bn(Y,L,R),k&&Y.isNodeMaterial&&k.onUpdateProgram(Y,dn,lt));let Ni=!1,jn=!1,Ui=!1,Ft=dn.getUniforms(),yn=lt.uniforms;if(be.useProgram(dn.program)&&(Ni=!0,jn=!0,Ui=!0),Y.id!==te&&(te=Y.id,jn=!0),Ni||le!==y){be.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ft.setValue(G,"projectionMatrix",y.projectionMatrix),Ft.setValue(G,"viewMatrix",y.matrixWorldInverse);let zn=Ft.map.cameraPosition;zn!==void 0&&zn.setValue(G,qe.setFromMatrixPosition(y.matrixWorld)),st.logarithmicDepthBuffer&&Ft.setValue(G,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ft.setValue(G,"isOrthographic",y.isOrthographicCamera===!0),le!==y&&(le=y,jn=!0,Ui=!0)}if(lt.needsLights&&(Hn.state.sunShadowMap.length>0&&Ft.setValue(G,"sunShadowMap",Hn.state.sunShadowMap,ee),Hn.state.directionalShadowMap.length>0&&Ft.setValue(G,"directionalShadowMap",Hn.state.directionalShadowMap,ee),Hn.state.spotShadowMap.length>0&&Ft.setValue(G,"spotShadowMap",Hn.state.spotShadowMap,ee),Hn.state.pointShadowMap.length>0&&Ft.setValue(G,"pointShadowMap",Hn.state.pointShadowMap,ee)),R.isSkinnedMesh){Ft.setOptional(G,R,"bindMatrix"),Ft.setOptional(G,R,"bindMatrixInverse");let _n=R.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ft.setValue(G,"boneTexture",_n.boneTexture,ee))}R.isBatchedMesh&&(Ft.setOptional(G,R,"batchingTexture"),Ft.setValue(G,"batchingTexture",R._matricesTexture,ee),Ft.setOptional(G,R,"batchingIdTexture"),Ft.setValue(G,"batchingIdTexture",R._indirectTexture,ee),Ft.setOptional(G,R,"batchingColorTexture"),R._colorsTexture!==null&&Ft.setValue(G,"batchingColorTexture",R._colorsTexture,ee));let mi=j.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&ie.update(R,j,dn),(jn||lt.receiveShadow!==R.receiveShadow)&&(lt.receiveShadow=R.receiveShadow,Ft.setValue(G,"receiveShadow",R.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&L.environment!==null&&(yn.envMapIntensity.value=L.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=RM()),jn){if(Ft.setValue(G,"toneMappingExposure",P.toneMappingExposure),lt.needsLights&&Z(yn,Ui),X&&Y.fog===!0&&ge.refreshFogUniforms(yn,X),ge.refreshMaterialUniforms(yn,Y,Pe,Be,b.state.transmissionRenderTarget[y.id]),lt.needsLights&&lt.numLightProbeGrids>0){let _n=S,zn=0;for(let gs of b.state.lightProbeGridArray)gs.texture!==null&&(_n.textures[zn]=gs.texture,_n.min[zn]=gs.boundingBox.min,_n.max[zn]=gs.boundingBox.max,_n.resolution[zn]=gs.resolution,zn++);for(let gs in _n)_n[gs].length=zn;yn.probesSH.value=_n.textures,yn.probesMin.value=_n.min,yn.probesMax.value=_n.max,yn.probesResolution.value=_n.resolution}Ao.upload(G,Si(lt),yn,ee)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ao.upload(G,Si(lt),yn,ee),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ft.setValue(G,"center",R.center),Ft.setValue(G,"modelViewMatrix",R.modelViewMatrix),Ft.setValue(G,"normalMatrix",R.normalMatrix),Ft.setValue(G,"modelMatrix",R.matrixWorld),Y.uniformsGroups!==void 0){let _n=Y.uniformsGroups;for(let zn=0,gs=_n.length;zn<gs;zn++){let Qd=_n[zn];Ze.update(Qd,dn),Ze.bind(Qd,dn)}}return dn}function Z(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function _t(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(y,L,j){let Y=q.get(y);Y.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),q.get(y.texture).__webglTexture=L,q.get(y.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let j=q.get(y);j.__webglFramebuffer=L,j.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,j=0){de=y,ce=L,Q=j;let Y=null,R=!1,X=!1;if(y){let se=q.get(y);if(se.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(G.FRAMEBUFFER,se.__webglFramebuffer),ye.copy(y.viewport),ke.copy(y.scissor),Qe=y.scissorTest,be.viewport(ye),be.scissor(ke),be.setScissorTest(Qe),te=-1;return}else if(se.__webglFramebuffer===void 0)ee.setupRenderTarget(y);else if(se.__hasExternalTextures)ee.rebindTextures(y,q.get(y.texture).__webglTexture,q.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ve=y.depthTexture;if(se.__boundDepthTexture!==Ve){if(Ve!==null&&q.has(Ve)&&(y.width!==Ve.image.width||y.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(y)}}let ve=y.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(X=!0);let Ce=q.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ce[L])?Y=Ce[L][j]:Y=Ce[L],R=!0):y.samples>0&&ee.useMultisampledRTT(y)===!1?Y=q.get(y).__webglMultisampledFramebuffer:Array.isArray(Ce)?Y=Ce[j]:Y=Ce,ye.copy(y.viewport),ke.copy(y.scissor),Qe=y.scissorTest}else ye.copy(ze).multiplyScalar(Pe).floor(),ke.copy(Ne).multiplyScalar(Pe).floor(),Qe=Ye;if(j!==0&&(Y=B),be.bindFramebuffer(G.FRAMEBUFFER,Y)&&be.drawBuffers(y,Y),be.viewport(ye),be.scissor(ke),be.setScissorTest(Qe),R){let se=q.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+L,se.__webglTexture,j)}else if(X){let se=L;for(let ve=0;ve<y.textures.length;ve++){let Ce=q.get(y.textures[ve]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ve,Ce.__webglTexture,j,se)}}else if(y!==null&&j!==0){let se=q.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,se.__webglTexture,j)}te=-1};function ot(y){let L=q.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=st.textureFormatReadable(y.format),L.__typeReadable=st.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,j,Y,R,X,xe,se=0){if(!(y&&y.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe],Array.isArray(ve)&&(ve=ve[0])),ve){be.bindFramebuffer(G.FRAMEBUFFER,ve);try{let Ce=y.textures[se],Ve=Ce.format,De=Ce.type;y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+se);let $e=ot(Ce);if($e.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-Y&&j>=0&&j<=y.height-R&&G.readPixels(L,j,Y,R,Se.convert(Ve),Se.convert(De),X)}finally{let Ce=de!==null?q.get(de).__webglFramebuffer:null;be.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(y,L,j,Y,R,X,xe,se=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=q.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe],Array.isArray(ve)&&(ve=ve[0])),ve)if(L>=0&&L<=y.width-Y&&j>=0&&j<=y.height-R){be.bindFramebuffer(G.FRAMEBUFFER,ve);let Ce=y.textures[se],Ve=Ce.format,De=Ce.type;y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+se);let $e=ot(Ce);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ft),G.bufferData(G.PIXEL_PACK_BUFFER,X.byteLength,G.STREAM_READ),G.readPixels(L,j,Y,R,Se.convert(Ve),Se.convert(De),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let tt=de!==null?q.get(de).__webglFramebuffer:null;be.bindFramebuffer(G.FRAMEBUFFER,tt);let pt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ap(G,pt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ft),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,X),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ft),G.deleteSync(pt),X}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,j=0){let Y=Math.pow(2,-j),R=Math.floor(y.image.width*Y),X=Math.floor(y.image.height*Y),xe=L!==null?L.x:0,se=L!==null?L.y:0;ee.setTexture2D(y,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,xe,se,R,X),be.unbindTexture()},this.copyTextureToTexture=function(y,L,j=null,Y=null,R=0,X=0){let xe,se,ve,Ce,Ve,De,$e,ft,tt,pt=y.isCompressedTexture?y.mipmaps[X]:y.image;if(j!==null)xe=j.max.x-j.min.x,se=j.max.y-j.min.y,ve=j.isBox3?j.max.z-j.min.z:1,Ce=j.min.x,Ve=j.min.y,De=j.isBox3?j.min.z:0;else{let Ft=Math.pow(2,-R);xe=Math.floor(pt.width*Ft),se=Math.floor(pt.height*Ft),y.isDataArrayTexture?ve=pt.depth:y.isData3DTexture?ve=Math.floor(pt.depth*Ft):ve=1,Ce=0,Ve=0,De=0}Y!==null?($e=Y.x,ft=Y.y,tt=Y.z):($e=0,ft=0,tt=0);let dt=Se.convert(L.format),Ut=Se.convert(L.type),lt;L.isData3DTexture?(ee.setTexture3D(L,0),lt=G.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ee.setTexture2DArray(L,0),lt=G.TEXTURE_2D_ARRAY):(ee.setTexture2D(L,0),lt=G.TEXTURE_2D),be.activeTexture(G.TEXTURE0),be.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,L.flipY),be.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),be.pixelStorei(G.UNPACK_ALIGNMENT,L.unpackAlignment);let Hn=be.getParameter(G.UNPACK_ROW_LENGTH),ht=be.getParameter(G.UNPACK_IMAGE_HEIGHT),un=be.getParameter(G.UNPACK_SKIP_PIXELS),dn=be.getParameter(G.UNPACK_SKIP_ROWS),Ni=be.getParameter(G.UNPACK_SKIP_IMAGES);be.pixelStorei(G.UNPACK_ROW_LENGTH,pt.width),be.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pt.height),be.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),be.pixelStorei(G.UNPACK_SKIP_ROWS,Ve),be.pixelStorei(G.UNPACK_SKIP_IMAGES,De);let jn=y.isDataArrayTexture||y.isData3DTexture,Ui=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let Ft=q.get(y),yn=q.get(L),mi=q.get(Ft.__renderTarget),_n=q.get(yn.__renderTarget);be.bindFramebuffer(G.READ_FRAMEBUFFER,mi.__webglFramebuffer),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let zn=0;zn<ve;zn++)jn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(y).__webglTexture,R,De+zn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(L).__webglTexture,X,tt+zn)),G.blitFramebuffer(Ce,Ve,Ce+xe,Ve+se,$e,ft,$e+xe,ft+se,G.DEPTH_BUFFER_BIT,G.NEAREST);be.bindFramebuffer(G.READ_FRAMEBUFFER,null),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(R!==0||y.isRenderTargetTexture||q.has(y)){let Ft=q.get(y),yn=q.get(L);be.bindFramebuffer(G.READ_FRAMEBUFFER,I),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,W);for(let mi=0;mi<ve;mi++)jn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.__webglTexture,R,De+mi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ft.__webglTexture,R),Ui?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,yn.__webglTexture,X,tt+mi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yn.__webglTexture,X),R!==0?G.blitFramebuffer(Ce,Ve,Ce+xe,Ve+se,$e,ft,$e+xe,ft+se,G.COLOR_BUFFER_BIT,G.NEAREST):Ui?G.copyTexSubImage3D(lt,X,$e,ft,tt+mi,Ce,Ve,xe,se):G.copyTexSubImage2D(lt,X,$e,ft,Ce,Ve,xe,se);be.bindFramebuffer(G.READ_FRAMEBUFFER,null),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ui?y.isDataTexture||y.isData3DTexture?G.texSubImage3D(lt,X,$e,ft,tt,xe,se,ve,dt,Ut,pt.data):L.isCompressedArrayTexture?G.compressedTexSubImage3D(lt,X,$e,ft,tt,xe,se,ve,dt,pt.data):G.texSubImage3D(lt,X,$e,ft,tt,xe,se,ve,dt,Ut,pt):y.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,X,$e,ft,xe,se,dt,Ut,pt.data):y.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,X,$e,ft,pt.width,pt.height,dt,pt.data):G.texSubImage2D(G.TEXTURE_2D,X,$e,ft,xe,se,dt,Ut,pt);be.pixelStorei(G.UNPACK_ROW_LENGTH,Hn),be.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ht),be.pixelStorei(G.UNPACK_SKIP_PIXELS,un),be.pixelStorei(G.UNPACK_SKIP_ROWS,dn),be.pixelStorei(G.UNPACK_SKIP_IMAGES,Ni),X===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&G.generateMipmap(lt),be.unbindTexture()},this.initRenderTarget=function(y){q.get(y).__webglFramebuffer===void 0&&ee.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ee.setTextureCube(y,0):y.isData3DTexture?ee.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ee.setTexture2DArray(y,0):ee.setTexture2D(y,0),be.unbindTexture()},this.resetState=function(){ce=0,Q=0,de=null,be.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var Eh=class{};var Ja=new N;function ki(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ja.copy(e),Ja[n]=0,Ja.normalize();let l=.5*o/(o+a),h=1-Ja.angleTo(i)/c;return Math.sign(Ja[t])===1?h*l:a/(o+a)+l+l*(1-h)}var hn=class i extends Vt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new N,l=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new N,p=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[_+0]=ki(v,l,"z","y",r,n),f[_+1]=1-ki(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-ki(v,l,"z","y",r,n),f[_+1]=1-ki(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-ki(v,l,"x","z",r,e),f[_+1]=ki(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-ki(v,l,"x","z",r,e),f[_+1]=1-ki(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-ki(v,l,"x","y",r,e),f[_+1]=1-ki(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=ki(v,l,"x","y",r,e),f[_+1]=1-ki(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function y0(i,e,t={}){let{t:n=0,eye:s=1,mouth:r=1,gx:o=0,gy:a=0,bg:c="#04070c",glow:l=!0,ink:h="#8df5ff",mouthInk:u=h,halo:d="#12d6ff"}=t;if(i.save(),i.setTransform(i.canvas.width/1024,0,0,i.canvas.height/650,0,0),i.fillStyle=c,i.fillRect(0,0,1024,650),i.lineCap=i.lineJoin="round",i.fillStyle=i.strokeStyle=h,l&&(i.shadowColor=d,i.shadowBlur=34*i.canvas.width/1024),e.eyes==="battery")PM(i,n,s);else if(e.eyes!=="none")for(let f of[-1,1])i.save(),i.translate(512+f*200+o,268+a),i.scale(1.18,1.18*Math.max(.04,s)),AM(i,e.eyes,f,n),i.restore();i.save(),i.translate(512+o*.7,452+a*.6),i.scale(1.3*(.6+.4*r),1.3*Math.max(.04,r)),i.fillStyle=i.strokeStyle=u,CM(i,e.mouth,n),i.restore(),i.restore()}function _0(i,e){i.beginPath(),e.forEach(([t,n],s)=>s?i.lineTo(t,n):i.moveTo(t,n)),i.stroke()}function Dr(i,e,t,n,s){i.beginPath(),i.ellipse(e,t,n,s,0,0,Math.PI*2),i.fill()}function AM(i,e,t,n){switch(i.lineWidth=30,e==="wink"&&(e=t<0?"round":"chev"),e){case"round":Dr(i,0,0,82,92),x0(i,.9);break;case"big":Dr(i,0,0,92,98),x0(i,1);break;case"arc":i.beginPath(),i.arc(0,34,72,Math.PI*1.08,Math.PI*1.92),i.stroke();break;case"closed":i.beginPath(),i.arc(0,-28,70,Math.PI*.12,Math.PI*.88),i.stroke();break;case"chev":_0(i,[[-52*-t,-48],[48*-t,0],[-52*-t,48]].map(([s,r])=>[s*1,r]));break;case"angry":case"focus":{let s=e==="angry";i.scale(t,1),i.beginPath(),i.moveTo(-92,s?8:6),i.lineTo(94,s?-78:-42),i.bezierCurveTo(108,s?30:34,60,s?84:58,0,s?80:54),i.bezierCurveTo(-50,s?78:52,-84,50,-92,s?8:6),i.fill();break}case"heart":{let s=1.05+.1*Math.sin(n*Math.PI*3);i.scale(s,s),i.fillStyle="#ff5a5f",i.shadowColor="#ff3040",i.beginPath(),i.moveTo(0,88),i.bezierCurveTo(-150,-10,-92,-128,0,-48),i.bezierCurveTo(92,-128,150,-10,0,88),i.fill(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.35)",Dr(i,-46,-40,20,14);break}}}function x0(i,e){i.save(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.75)",Dr(i,26*e,-38*e,20*e,24*e),i.restore()}function CM(i,e,t){switch(i.lineWidth=20,e){case"open":case"laugh":{let n=e==="laugh"?1.15+.22*Math.sin(t*Math.PI*8):1;i.beginPath(),i.moveTo(-62,-32),i.quadraticCurveTo(0,-22,62,-32),i.bezierCurveTo(66,24*n,36,60*n,0,60*n),i.bezierCurveTo(-36,60*n,-66,24*n,-62,-32),i.fill();break}case"smile":i.beginPath(),i.arc(0,-42,56,Math.PI*.15,Math.PI*.85),i.stroke();break;case"frown":i.beginPath(),i.arc(0,46,54,Math.PI*1.17,Math.PI*1.83),i.stroke();break;case"o":Dr(i,0,0,24,30);break;case"gasp":Dr(i,0,6,38,50+4*Math.sin(t*Math.PI*3));break;case"flat":_0(i,[[-36,0],[36,0]]);break;case"hmm":i.beginPath(),i.moveTo(-48,20),i.bezierCurveTo(-20,-26,24,-14,50,4),i.stroke();break;case"sleep":Dr(i,0,0,24+5*Math.sin(t*Math.PI/2),12+8*(1+Math.sin(t*Math.PI/2)));break}}function PM(i,e,t){i.save(),i.translate(512,315),i.scale(1,Math.max(.04,t));let n=470,s=230;i.lineWidth=18,i.strokeStyle="#eafcff",i.beginPath(),i.roundRect(-n/2,-s/2,n,s,46),i.stroke(),i.fillStyle="#eafcff",i.beginPath(),i.roundRect(n/2+16,-44,28,88,14),i.fill();let r=Math.floor(e%4/.8);i.shadowColor="#4dff3a";for(let o=0;o<4;o++)i.globalAlpha=o<r?1:o===r?.35+.35*Math.sin(e*8):.13,i.fillStyle="#6bea3b",i.beginPath(),i.roundRect(-n/2+26+o*106,-s/2+26,98,s-52,18),i.fill();i.globalAlpha=1,i.fillStyle="#fff",i.shadowColor="rgba(0,60,0,.6)",i.beginPath(),[[16,-84],[-50,14],[-6,14],[-18,84],[52,-20],[6,-20]].forEach(([o,a],c)=>c?i.lineTo(o,a):i.moveTo(o,a)),i.closePath(),i.fill(),i.restore()}var IM=Math.PI*2,Sh=()=>({y:0,x:0,rx:0,ry:0,rz:0,sq:0,t:[0,0,0],tp:[0,0,0],h:[0,0,0],hp:[0,0,0],lh:[-.56,.06,.1],rh:[.56,.06,.1],lhs:"t",rhs:"t",le:[-1,0,-.5],re:[1,0,-.5],lf:[-.23,.12,.07],rf:[.23,.12,.07],lfr:[0,-.2,0],rfr:[0,.2,0],lk:[-.2,.3,1],rk:[.2,.3,1],point:0}),Pn=i=>e=>{let t=(e%4+4)%4,n=(o,a=0)=>Math.sin(IM*(o*t/4+a)),s=o=>{let a=o*t/4%1;return 4*a*(1-a)},r=(o,a)=>{let c=Math.min(1,Math.max(0,(t-o)/(a-o)));return c*c*(3-2*c)};return Object.assign(Sh(),i({t,S:n,hop:s,ease:r}))},Io=[{id:"happy",name:"Happy",face:{eyes:"arc",mouth:"open"},fx:["sparkL"],pose:Pn(({S:i})=>({sq:.025*i(4),h:[.02*i(4),0,.09*i(2)],t:[0,0,.04*i(2)],hp:[0,.015*i(4,-.1),0],lh:[-.58-.04*i(2),.09+.05*i(4),.1],rh:[.58-.04*i(2),.09+.05*i(4),.1]}))},{id:"excited",name:"Excited",face:{eyes:"chev",mouth:"laugh"},fx:["sparkR","waves"],pose:Pn(({S:i,hop:e})=>{let t=e(5),n=Math.min(1,t*1.6);return{y:.5*t,sq:.1*t-.1*Math.max(0,1-t*4),rz:.06*i(2.5*2/5*1),h:[-.06,0,-.1+.06*i(5)],t:[-.05,0,.03*i(5)],lh:[-.76,.66+.1*i(10),.46],rh:[.76,.66+.1*i(10,.5),.46],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12-.05*n,.1+.16*n],rf:[.28,.12+.05*n,.05-.1*n],lfr:[-.75*n,-.2,0],rfr:[.5*n,.25,0]}})},{id:"laughing",name:"Laughing",face:{eyes:"chev",mouth:"laugh"},fx:["sparkL","sparkR"],pose:Pn(({S:i})=>({tp:[0,-.15+.02*i(12),-.05],t:[-.16+.05*i(12),0,.05*i(2)],rz:.05*i(2),sq:.02*i(12,.25),h:[-.16+.07*i(12,.1),0,.22+.06*i(2)],hp:[0,.02*i(12),0],lh:[-.5,-.02,.28],rh:[.1,.22+.03*i(12),.5],re:[1,-.2,.2],lf:[-.3,.2,.52],rf:[.32,.2+.04*Math.max(0,i(6)),.52],lfr:[-1.25,-.25,0],rfr:[-1.25,.25,0]}))},{id:"winking",name:"Winking",face:{eyes:"wink",mouth:"smile"},fx:["sparkPoint"],pose:Pn(({S:i})=>({sq:.015*i(4),t:[0,.1,-.04],h:[.02,.08,-.1+.05*i(2)],rh:[.8,.42+.03*i(4),.45],re:[.6,-1,0],point:1,lh:[-.56,.08,.08]}))},{id:"cool",name:"Cool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:["star"],pose:Pn(({S:i})=>({sq:.012*i(2),t:[-.06,0,.02*i(2)],h:[-.04+.05*i(4),.1*i(1),.06],lh:[.2,.3,.46],rh:[-.22,.36,.56],le:[-1,-1.1,.6],re:[1,-1.1,.7],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(4),.3,0]}))},{id:"thinking",name:"Thinking",face:{eyes:"round",mouth:"hmm",look:[26,-34]},fx:["question"],pose:Pn(({S:i})=>({sq:.012*i(2),t:[.03,0,.03],h:[0,.1+.06*i(1),.16+.04*i(1,.2)],rh:[.12+.02*i(4),-.62,.6],rhs:"h",re:[.9,-.9,.2],lh:[.12,.22,.5],le:[-1,-.4,.3],rfr:[-.15-.15*i(4),.25,0]}))},{id:"curious",name:"Curious",face:{eyes:"round",mouth:"o",look:[10,-8]},fx:["sparkR"],pose:Pn(({S:i})=>({tp:[0,-.04,-.28],t:[.62,0,.03*i(2)],h:[-.02+.03*i(2),.14*i(1),.17*i(1,.12)],hp:[0,-.02+.015*i(4),.02],lh:[-.24,.15,.55],rh:[.24,.15,.55],lhs:"r",rhs:"r",le:[-1,0,0],re:[1,0,0],lf:[-.4,.12,-.15],rf:[.4,.12,-.15],lfr:[0,-.5,0],rfr:[0,.5,0]}))},{id:"surprised",name:"Surprised",face:{eyes:"big",mouth:"gasp"},fx:["exclaim"],pose:Pn(({S:i,hop:e})=>{let t=e(2)**3;return{y:.1*t,sq:.04*t,t:[-.08,0,0],h:[-.05,0,.02*i(16)],hp:[0,.03,0],lh:[-.47,-.52+.01*i(16),.72],rh:[.47,-.52+.01*i(16),.72],lhs:"h",rhs:"h",le:[-1,-.7,.3],re:[1,-.7,.3]}})},{id:"angry",name:"Angry",face:{eyes:"angry",mouth:"frown"},fx:["cloud"],pose:Pn(({S:i})=>{let e=Math.max(0,i(4))**2;return{sq:-.02+.01*i(16),x:.008*i(24),t:[.1,0,.02*i(24)],h:[.12,.02*i(24),-.05*i(2)],hp:[0,-.04,.02],lh:[-.62,0+.04*i(4),.16],rh:[.62,0-.04*i(4),.16],le:[-1,.5,-.5],re:[1,.5,-.5],lf:[-.28,.12,.09],rf:[.28,.12+.16*e,.1],rfr:[-.3*e,.2,0]}})},{id:"sad",name:"Sad",face:{eyes:"closed",mouth:"frown"},fx:["tear"],pose:Pn(({S:i})=>({tp:[0,-.16,-.12],t:[.16,0,0],sq:.012*i(2),h:[.2+.03*i(2),.04*i(1),.02],hp:[0,-.03,.02],lh:[-.12,.36,.56],rh:[.13,.33,.6],lhs:"r",rhs:"r",le:[-1,.2,.2],re:[1,.2,.2],lf:[-.17,.12,.42],rf:[.17,.12,.42],lfr:[0,-.1,0],rfr:[0,.1,0],lk:[0,1,.8],rk:[0,1,.8]}))},{id:"sleepy",name:"Sleepy",face:{eyes:"closed",mouth:"sleep"},fx:["zzz"],pose:Pn(({S:i})=>({x:-.02,tp:[.62,.07+.012*i(1),-.1],t:[.25,0,1.28],sq:.018*i(1),h:[.02,0,.14+.02*i(1)],hp:[-.46,-.33+.02*i(1,-.1),.15],lh:[-.12,.14,.86],rh:[.8,.3,.36],lhs:"r",rhs:"r",le:[1,.2,.6],re:[0,.6,1],lf:[1.06,.16,.22],rf:[1.1,.16,-.16],lfr:[.5,1.3,0],rfr:[.5,1.5,0],lk:[0,0,1],rk:[0,1,0]}))},{id:"love",name:"In Love",face:{eyes:"heart",mouth:"smile"},fx:["hearts"],pose:Pn(({S:i})=>({sq:.02*i(4),rz:.04*i(2),t:[0,0,.05*i(2)],h:[.03,.05*i(1),.12*i(2,.05)],lh:[-.38,-.56,.72],rh:[.38,-.56,.72],lhs:"h",rhs:"h",le:[-1,-.8,.2],re:[1,-.8,.2],rf:[.22,.12+.05*Math.max(0,i(2)),.05]}))},{id:"celebrating",name:"Celebrating",face:{eyes:"arc",mouth:"open"},props:["hat"],fx:["confetti"],pose:Pn(({S:i,hop:e})=>{let t=e(4),n=i(2),s=Math.max(0,n),r=Math.max(0,-n);return{y:.26*t,sq:.06*t-.07*Math.max(0,1-t*4),rz:.1*n,ry:.25*i(1),t:[-.03,0,.06*n],h:[-.03,0,-.13*n],lh:[-.76,.56+.16*i(4),.44],rh:[.76,.56+.16*i(4,.5),.44],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12+.1*s,.07+.26*s],rf:[.25,.12+.1*r,.07+.26*r],lfr:[-.8*s,-.2,0],rfr:[-.8*r,.2,0]}})},{id:"working",name:"Coding",face:{eyes:"focus",mouth:"flat",look:[0,26]},props:["laptop"],fx:[],pose:Pn(({S:i})=>({ry:-.5,tp:[0,-.15,-.16],t:[.14,0,0],sq:.008*i(2),h:[.08+.02*i(8),.18+.09*i(1),.03*i(2)],lh:[-.22,.2+.035*i(16),.66],rh:[.22,.2+.035*i(16,.5),.66],lhs:"r",rhs:"r",le:[-1,.2,0],re:[1,.2,0],lf:[-.42,.14,.3],rf:[.42,.14,.3],lfr:[-.3,-.6,0],rfr:[-.3,.6,0]}))},{id:"charging",name:"Charging",face:{eyes:"battery",mouth:"none"},props:["cable"],fx:["sparkR"],pose:Pn(({S:i})=>({sq:.022*i(2),h:[.02*i(2),.04*i(1),.03*i(2,.1)],hp:[0,.015*i(2),0],lh:[-.56,.07+.02*i(2),.08],rh:[.56,.07+.02*i(2),.08]}))}],bh=[{id:"wave",face:{eyes:"round",mouth:"smile"},fx:["sparkL"],pose:Pn(({S:i,hop:e})=>({y:.05*e(4),sq:.03*i(4),rz:.04,t:[0,0,.1+.03*i(2)],h:[0,-.04,.1+.04*i(2)],rh:[.84+.2*i(6),.8-.1*i(6),.42],re:[1,-1.2,0],lh:[-.6,.1+.03*i(4),.12]}))},{id:"juggle",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:Pn(({S:i})=>({sq:.025*i(8),t:[-.03,0,.04*i(4)],h:[-.05+.03*i(8),.07*i(2),.08*i(4)],lh:[-.66,.2+.1*i(8),.44],rh:[.66,.2+.1*i(8,.5),.44],le:[-1,-.6,-.3],re:[1,-.6,-.3],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(8),.3,0]}))},{id:"leap",face:{eyes:"arc",mouth:"laugh"},fx:[],pose:Pn(({S:i})=>({sq:.05,h:[-.06,0,.04*i(4)],lh:[-.8,.62,.4],rh:[.8,.62,.4],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.28,.2,.28],rf:[.28,.14,-.12],lfr:[-.6,-.2,0],rfr:[.6,.2,0]}))},{id:"toss",face:{eyes:"round",mouth:"open"},fx:[],pose:i=>{let e=Math.min(1,i/.22),t=Math.min(1,Math.max(0,(i-.2)/.22)),n=t*t*(3-2*t);return Object.assign(Sh(),{y:.1*Math.sin(Math.PI*t),sq:-.06*e*(1-t)+.05*t,ry:.2,t:[-.08*e+.2*n,.25*n-.1*e,.04],h:[.02,.1,.04],rh:[.7-.05*e+.15*n,.75*e-.3*n,.3+.35*n],re:[1,-1,0],lh:[-.62,.1+.2*n,.1]})}},{id:"present",face:{eyes:"round",mouth:"smile"},fx:["sparkR"],pose:Pn(({S:i})=>({ry:.28,sq:.02*i(4),t:[0,.15,-.06],h:[-.04,.12,-.05+.04*i(2)],rh:[.84+.04*i(4),.46+.1*i(4),.4],re:[.8,-1,0],point:1,lh:[-.6,.14+.04*i(4),.14]}))}],v0=Pn(({S:i})=>({tp:[0,-.12+.02*i(4),0],ry:.3,t:[.04,.1,-.08+.05*i(2)],sq:.015*i(4),h:[0,.1,.06-.05*i(2)],lh:[-.84,.36+.14*i(2),.12],rh:[.84,.36-.14*i(2),.3],le:[-1,-.6,0],re:[1,-.6,0],lf:[-.42,.12,0],rf:[.42,.12,.06],lfr:[0,-.5,0],rfr:[0,.5,0],lk:[-.7,.3,.8],rk:[.7,.3,.8]}));bh.push({id:"surf",face:{eyes:"round",mouth:"open"},fx:[],pose:v0},{id:"surfcool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:v0});bh.push({...Io.find(i=>i.id==="celebrating"),id:"win",props:[],fx:["sparkL","sparkR"]});var bd={happy:["#1e7ccb","#5ae1ff",1],excited:["#7b3fe4","#d9a6ff",5],laughing:["#0d8a7b","#8dffd8",3],winking:["#9a3bb5","#ffb0f2",1.5],cool:["#34507a","#7fd4ff",.7],thinking:["#6a43b5","#b9a5ff",.6],curious:["#4c5fd6","#a9c4ff",1.2],surprised:["#c4412f","#ffc2a0",6],angry:["#b3161f","#ff7a5c",4],sad:["#3f6180","#9cc3dd",.25],sleepy:["#2a3590","#8c93ff",.2],love:["#b0305f","#ffa6cd",1.2],celebrating:["#ad2fb3","#ffc4f4",5],working:["#14634f","#5dffc0",.8],charging:["#2a8a35","#b6ff8a",2]};var LM={happy:["#d96c00","#ffd65c"],excited:["#e0312b","#ffb13d"],laughing:["#c9940a","#ffe98a"],winking:["#c93a4a","#ffb487"],cool:["#70412a","#ffb35c"],thinking:["#8f3d4f","#ffb48f"],curious:["#b8641a","#ffd48a"],surprised:["#d1263b","#ffc27a"],angry:["#a80f12","#ff6a3c"],sad:["#75564a","#dcae8c"],sleepy:["#57264a","#e08a6a"],love:["#bf2350","#ffa3a0"],celebrating:["#c22a78","#ffc46b"],working:["#6b3a12","#ffb03a"],charging:["#55851f","#e2ff8a"]},Jn={blue:{brand:"#00b6d6",skin:"#00b6d6",sheen:1,coat:.22,film:!0,sole:"#0a86b4",dark:"#141c2e",glow:"#0b3550",glowE:"#3fe3ff",shine:"#bff4ff",shineE:"#8fe9ff",frame:"#232c44",frame2:"#4a5878",screen:"#05222e",screenE:"#19b9e6",slate:"#5a6886",gold:"#ffab00",goldE:"#ff9500",hatA:"#1177c9",hatB:"#59c8ff",ink:"#8df5ff",mouth:"#8df5ff",halo:"#12d6ff",bounce:"#1d8fc4",rim:"#9feaff",shade:["#04062e","#040526"],rays:bd},orange:{brand:"#FF8303",skin:"#e87300",sheen:.2,coat:.1,film:!1,sole:"#a84a00",dark:"#26242a",glow:"#4a2006",glowE:"#ffa02e",shine:"#ffe9b0",shineE:"#ffc04d",frame:"#3a2f2a",frame2:"#6b5648",screen:"#2e1505",screenE:"#f08a19",slate:"#5c5a62",gold:"#ffb515",goldE:"#ff9500",hatA:"#e8391c",hatB:"#ff9a3c",ink:"#ffe68f",mouth:"#ffb84a",halo:"#ff9412",bounce:"#FF8303",rim:"#ffd9a0",shade:["#380306","#2a0206"],rays:Object.fromEntries(Object.entries(bd).map(([i,e])=>[i,[...LM[i],e[2]]]))}};var qn=(i=0,e=0,t=0)=>new N(i,e,t),Th=i=>new N(i[0],i[1],i[2]),Rh=(i,e,t)=>i+(e-i)*t,UM=(i,e,t)=>i.map((n,s)=>Rh(n,e[s],t)),Td=i=>1+2.2*(i-1)**3+1.2*(i-1)**2,FM=(i,e,t)=>new qt().setFromEuler(new gi(i,e,t)),Nr=2.6,Pi={a:.98,b:.71,c:.76},Ur={x:.755,y:.49,cy:-.02,n:3.2};function Ka(i,e,t,n,s=72){let r=new gn(1,s,Math.round(s*.7)),o=r.attributes.position,a=r.attributes.normal,c=qn();for(let l=0;l<o.count;l++){let h=o.getX(l),u=o.getY(l),d=o.getZ(l),f=(Math.abs(h/i)**n+Math.abs(u/e)**n+Math.abs(d/t)**n)**(-1/n);o.setXYZ(l,h*f,u*f,d*f);let g=(v,p)=>Math.sign(v)*Math.abs(v*f/p)**(n-1)/p;c.set(g(h,i),g(u,e),g(d,t)).normalize(),a.setXYZ(l,c.x,c.y,c.z)}return r}var Do=(i,e)=>Pi.c*Math.max(0,1-Math.abs(i/Pi.a)**Nr-Math.abs(e/Pi.b)**Nr)**(1/Nr);function S0(i,e=1){let t=Math.cos(i),n=Math.sin(i),s=2/Ur.n;return[Math.sign(t)*Math.abs(t)**s*Ur.x*e,Math.sign(n)*Math.abs(n)**s*Ur.y*e]}function OM(){let t=[],n=[],s=[],r=[],o=qn();for(let c=0;c<=24;c++)for(let l=0;l<=128;l++){let[h,u]=S0(l/128*Math.PI*2,c/24),d=u+Ur.cy,f=Do(h,d);t.push(h,d,f+.012),n.push(h/(2*Ur.x)+.5,u/(2*Ur.y)+.5);let g=(v,p)=>Math.sign(v)*Math.abs(v/p)**(Nr-1)/p;if(o.set(g(h,Pi.a),g(d,Pi.b),g(f,Pi.c)).normalize(),s.push(o.x,o.y,o.z),c<24&&l<128){let v=c*129+l,p=v+128+1;r.push(v,p,v+1,p,p+1,v+1)}}let a=new kt;return a.setAttribute("position",new vt(t,3)),a.setAttribute("normal",new vt(s,3)),a.setAttribute("uv",new vt(n,2)),a.setIndex(r),a}function No(i,e=48){return new As(i.map(([t,n])=>new Ie(t,n)),e)}function wh(i,e,t=!1,n=64){return new ti(new Dn(i.map(s=>qn(...s)),t,"centripetal"),n,e,12,t)}function E0(i,e){let t=new Xe;return i.forEach((n,s)=>{let r=new Me(new gn(e,16,12));if(r.position.set(...n),t.add(r),!s)return;let o=qn(...i[s-1]),a=qn(...n),c=new Me(new ln(e,e,o.distanceTo(a),16));c.position.copy(o).lerp(a,.5),c.quaternion.setFromUnitVectors(qn(0,1,0),a.clone().sub(o).normalize()),t.add(c)}),t}var Lo=(i,e)=>(i.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!0)}),i),Ah=class{constructor(e,t,n,s,r,o=7){this.L=s,this.n=o,this.bones=[];for(let v=0;v<o;v++){let p=new po;p.name=`${e}_${v}`,p.position.y=-s*v/(o-1),t.add(p),this.bones.push(p)}let a=[],c=26,l=r(0),h=r(1);for(let v=0;v<=8;v++){let p=v/8*Math.PI/2;a.push([Math.max(1e-4,l*Math.sin(p)),l*Math.cos(p)])}for(let v=1;v<=c;v++)a.push([r(v/c),-s*v/c]);for(let v=1;v<=8;v++){let p=v/8*Math.PI/2;a.push([Math.max(1e-4,h*Math.cos(p)),-s-h*Math.sin(p)])}let u=No(a.reverse(),28),d=u.attributes.position,f=[],g=[];for(let v=0;v<d.count;v++){let p=Math.min(o-1.0001,Math.max(0,-d.getY(v)/s*(o-1))),m=Math.floor(p),_=p-m,T=_*_*(3-2*_);f.push(m,m+1,0,0),g.push(1-T,T,0,0)}u.setAttribute("skinIndex",new vr(f,4)),u.setAttribute("skinWeight",new vt(g,4)),this.mesh=new ma(u,n),this.mesh.name=e,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),t.updateMatrixWorld(!0),this.mesh.bind(new ga(this.bones))}pose(e,t,n){let s=t.clone().sub(e),r=s.length(),o=s.clone().normalize(),a=n.clone().addScaledVector(o,-n.dot(o));a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize();let c=Math.sqrt(Math.max(0,(this.L/2)**2-(r/2)**2))*.95+.02,l=e.clone().lerp(t,.5).addScaledVector(a,c*1.7),h=qn(),u=qn(0,-1,0),d=new qt,f=new qt;for(let g=0;g<this.n;g++){let v=g/(this.n-1),p=1-v;this.bones[g].position.set(0,0,0).addScaledVector(e,p*p).addScaledVector(l,2*v*p).addScaledVector(t,v*v),h.set(0,0,0).addScaledVector(l,2*p).addScaledVector(e,-2*p).addScaledVector(t,2*v).addScaledVector(l,-2*v).normalize(),f.setFromUnitVectors(u,h),d.premultiply(f),u.copy(h),this.bones[g].quaternion.copy(d)}return u.clone()}};function ji(){let i={skin:new At({name:"skin",color:"#00b6d6",roughness:.4,clearcoat:.22,clearcoatRoughness:.35}),sole:new At({name:"sole",color:"#0a86b4",roughness:.6}),dark:new At({name:"dark",color:"#141c2e",roughness:.3,clearcoat:.8,clearcoatRoughness:.25}),glow:new Lt({name:"glow",color:"#0b3550",emissive:"#3fe3ff",emissiveIntensity:1.1}),gold:new At({name:"gold",color:"#ffab00",roughness:.35,clearcoat:.5,emissive:"#ff9500",emissiveIntensity:.22}),red:new At({color:"#ff2f45",roughness:.25,clearcoat:.8,emissive:"#ff1030",emissiveIntensity:.15}),blue:new At({color:"#1496dd",roughness:.4,clearcoat:.4}),water:new At({color:"#3fd0ff",roughness:.1,clearcoat:1,emissive:"#1aa9f0",emissiveIntensity:.3}),slate:new At({color:"#5a6886",roughness:.45}),shine:new Lt({color:"#bff4ff",emissive:"#8fe9ff",emissiveIntensity:.6}),screen:new Lt({color:"#05222e",emissive:"#19b9e6",emissiveIntensity:.6}),frame:new Lt({color:"#232c44",roughness:.7}),white:new Lt({color:"#f4fbff",roughness:.5})},e=new Xe;e.name="Mascot";let t=new Xe;t.name="Rig",e.add(t);let n=(V,q,ee,E)=>{let M=new Me(q,ee);return M.castShadow=M.receiveShadow=!0,E&&(M.name=E),V.add(M),M},s=new Xe;s.name="Torso",t.add(s);let r=Ka(.43,.46,.39,2.25,56);{let V=r.attributes.position;for(let E=0;E<V.count;E++){let M=1-.2*(V.getY(E)/.46);V.setX(E,V.getX(E)*M),V.setZ(E,V.getZ(E)*M)}r.computeVertexNormals();let q=r.attributes.normal,ee=r.parameters.widthSegments+1;for(let E=0;E*ee<q.count;E++){let M=E*ee,F=M+ee-1,fe=qn().fromBufferAttribute(q,M).add(qn().fromBufferAttribute(q,F)).normalize();q.setXYZ(M,fe.x,fe.y,fe.z),q.setXYZ(F,fe.x,fe.y,fe.z)}}let o=n(s,r,i.skin,"Body");o.position.y=.29;let a=qn(0,.64,0),c=qn(.3,.47,.02),l=qn(.2,.06,.02),h=.3,u=.6,d=new Xe;d.name="Head",t.add(d);let f=new Xe;f.name="Skull",f.position.y=u,d.add(f);let g=n(f,Ka(Pi.a,Pi.b,Pi.c,Nr,96),i.skin,"Shell"),v=document.createElement("canvas");v.width=720,v.height=Math.round(720*650/1024);let p=v.getContext("2d",{willReadFrequently:!0}),m=new En(v);m.colorSpace=nn,m.generateMipmaps=!1,m.minFilter=Zn;let _=new At({name:"face",color:"#020306",roughness:.3,specularIntensity:.45,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:1}),T=n(f,OM(),_,"Screen");T.castShadow=!1;let S=[];for(let V=0;V<160;V++){let[q,ee]=S0(V/160*Math.PI*2),E=ee+Ur.cy;S.push([q,E,Do(q,E)+.004])}n(f,wh(S,.052,!0,320),i.skin,"Rim");let A=[];for(let V of[-1,1]){let q=new Xe;q.name=V<0?"Ear_L":"Ear_R",q.position.set(V*(Pi.a-.03),-.04,0),q.rotation.z=-V*Math.PI/2,f.add(q),n(q,No([[1e-4,-.06],[.3,-.06],[.335,-.02],[.335,.06],[.305,.105],[.25,.125],[1e-4,.125]]),i.dark);let ee=n(q,new Wn(.185,.03,16,56),i.glow);ee.rotation.x=Math.PI/2,ee.position.y=.125,n(q,No([[1e-4,.155],[.09,.15],[.13,.12]].reverse()),i.dark);let E=new Xe;E.name=V<0?"Antenna_L":"Antenna_R";let M=V*.5;E.position.set(M,Pi.b*(1-Math.abs(M/Pi.a)**Nr)**(1/Nr)-.02,0),f.add(E),n(E,No([[1e-4,.09],[.045,.085],[.075,.04],[.1,-.02],[.1,-.06]].reverse()),i.dark),n(E,new ln(.024,.028,.2,14),i.dark).position.y=.14,n(E,new gn(.085,28,20),i.dark).position.y=.27,A.push({g:E,s:V,base:-V*.2,x:0,z:0,vx:0,vz:0})}let b={},x={},w={},D={};for(let V of["l","r"]){let q=V==="l"?-1:1,ee=V.toUpperCase();b[V+"a"]=new Ah("Arm_"+ee,t,i.skin,.56,$=>Rh(.15,.132,$)),b[V+"l"]=new Ah("Leg_"+ee,t,i.skin,.34,$=>Rh(.185,.155,$),5);let E=new Xe;E.name="Hand_"+ee,t.add(E),n(E,Ka(.17,.17,.145,2.2,32),i.skin).position.y=-.05,D[V]=[];for(let $=0;$<3;$++){let ge=new Xe;ge.name=`Finger_${ee}${$}`,ge.position.set(($-1)*.082,-.125,0),ge.rotation.z=($-1)*.16,n(ge,new os(.068,.05,8,18),i.skin).position.y=-.015,E.add(ge),D[V].push(ge)}let M=n(E,new os(.052,.08,8,18),i.skin,"Thumb_"+ee);M.position.set(-q*.145,-.03,.02),M.rotation.z=-q*.75,x[V]=E;let F=new Xe;F.name="Foot_"+ee,t.add(F),n(F,Ka(.195,.125,.25,2.5,40),i.skin).position.z=.03,n(F,Ka(.135,.02,.18,2.3,32),i.sole).position.set(0,-.116,.03),w[V]=F}let P,O={},k=(V,q,ee)=>{let E=new Xe;E.name="Prop_"+V,ee(E),E.visible=!1,q.add(E),O[V]={g:E,k:0}};k("glasses",f,V=>{let ee=["########################","########################",".##########..##########.",".##########..##########.","..########....########..","...######......######..."],E=new Set(["1,3","1,4","2,4","2,5","2,7","3,5","3,6","3,8","1,15","1,16","2,16","2,17","2,19","3,17","3,18","3,20"]),M=new Vt(.062*1.01,.062*1.01,.07),F=[i.frame,i.shine];ee.forEach((fe,$)=>[...fe].forEach((ge,he)=>{if(ge!=="#")return;let U=(he-11.5)*.062,H=.24-$*.062,J=new Me(M,F[E.has(`${$},${he}`)?1:0]);J.castShadow=!0,J.position.set(U,H,Do(U,H)+.06),J.rotation.y=Math.atan2(Do(U-.02,H)-Do(U+.02,H),.04),V.add(J)}))}),k("hat",f,V=>{let q=document.createElement("canvas");q.width=16,q.height=128;let ee=q.getContext("2d"),E=new En(q);E.colorSpace=nn,P=M=>{for(let F=0;F<5;F++)ee.fillStyle=F%2?M.hatB:M.hatA,ee.fillRect(0,F*25.6,16,26);E.needsUpdate=!0},P(Jn.blue),n(V,new va(.27,.6,40,1,!0),new At({map:E,roughness:.4,side:cn})).position.y=.3,n(V,new gn(.085,24,18),i.gold).position.y=.62,V.position.set(.16,Pi.b-.05,.02),V.rotation.z=-.2}),k("laptop",t,V=>{n(V,new hn(.96,.045,.56,4,.02),i.slate).position.set(0,.03,.78),n(V,new hn(.86,.012,.28,2,.005),i.dark).position.set(0,.056,.74);let ee=new Xe;ee.position.set(0,.05,1.07),ee.rotation.x=.28,V.add(ee),n(ee,new hn(.96,.54,.04,4,.02),i.slate).position.y=.27;let E=n(ee,new mn(.88,.46),i.screen);E.position.set(0,.27,-.022),E.rotation.y=Math.PI}),k("cable",t,V=>{n(V,wh([[.18,.42,-.36],[.42,.42,-.52],[.72,.3,-.42],[.82,.12,-.15],[.66,.045,.06],[.9,.045,.3],[1.5,.045,.2],[2.1,.045,-.5]],.042,!1,120),i.dark);let q=n(V,new ln(.09,.07,.16,24),i.dark);q.position.set(.18,.42,-.36),q.rotation.set(Math.PI/2,0,-.5)});let B=new Xe;B.name="FX",t.add(B);let I={},W=(V,q)=>{let ee=new Xe;ee.visible=!1,B.add(ee),I[V]={g:ee,k:0,...q(ee)}},ce=(V,q,ee,E)=>M=>{let F=[-.55,0,.55].map(fe=>{let $=n(M,new os(.04,.16,8,16),i.gold);$.receiveShadow=!1;let ge=E+fe;return $.userData={ang:ge},$.rotation.z=ge-Math.PI/2,$});return M.position.set(V,q,ee),{tick(fe){F.forEach(($,ge)=>{let he=(fe*1.5+ge*.12)%1,U=.16+.12*he;$.position.set(Math.cos($.userData.ang)*U,Math.sin($.userData.ang)*U,0);let H=Math.sin(Math.PI*he)**.6;$.scale.setScalar(.35+.65*H)})}}};W("sparkL",ce(-1.18,.42,.1,2.75)),W("sparkR",ce(1.02,.72,.1,.75)),W("sparkPoint",ce(1.12,-.42,.6,.5)),W("waves",V=>{let q=[0,1,2].map(ee=>{let E=.2+ee*.09,M=n(V,new Wn(E,.018,10,30,1.5),i.white);return M.rotation.z=Math.PI-.75,M});return V.position.set(-1.12,.05,0),{tick(ee){q.forEach((E,M)=>E.scale.setScalar(.85+.2*Math.sin(ee*9-M*1.2)))}}});let Q=[],de=(V,q)=>(Q.push(q),V.add(q),q);W("question",V=>{let q=new Xe;q.add(new Me(wh([[-.14,.2,0],[-.1,.32,0],[.02,.37,0],[.14,.3,0],[.15,.18,0],[.04,.08,0],[0,-.04,0]],.05)));for(let[ee,E,M]of[[-.14,.2,.05],[0,-.04,.05],[0,-.17,.062]]){let F=new Me(new gn(M,20,16));F.position.set(ee,E,0),q.add(F)}return de(V,Lo(q,i.gold)),V.position.set(.98,.82,.1),{tick(ee){q.position.y=.05*Math.sin(ee*2.5),q.userData.rz=-.15+.15*Math.sin(ee*1.8)}}}),W("exclaim",V=>{let q=new Xe;q.add(new Me(No([[1e-4,-.02],[.04,0],[.055,.06],[.1,.36],[.085,.42],[1e-4,.45]],28)));let ee=new Me(new gn(.065,20,16));return ee.position.y=-.13,q.add(ee),de(V,Lo(q,i.gold)),V.position.set(1.02,.72,.1),{tick(E){let M=E*1.5%1;q.scale.setScalar(1+.2*Math.exp(-M*5)*Math.cos(M*20)),q.userData.rz=-.28+.06*Math.sin(E*20)*Math.exp(-M*4)}}}),W("star",V=>{let q=new hi;q.moveTo(0,.26);for(let[M,F,fe,$]of[[.04,.04,.2,0],[.04,-.04,0,-.26],[-.04,-.04,-.2,0],[-.04,.04,0,.26]])q.quadraticCurveTo(M,F,fe,$);let ee=new Me(new as(q,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4})),E=new Xe;return ee.position.z=-.02,E.add(ee),de(V,Lo(E,i.gold)),V.position.set(1.2,.55,.15),{tick(M){let F=M*.7%1;E.scale.setScalar(.25+.8*Math.sin(Math.PI*F)),E.userData.rz=F*1.5}}}),W("cloud",V=>{let q=[];for(let E=0;E<80;E++){let M=E/80*Math.PI*2,F=.2+.065*Math.abs(Math.sin(M*2.5));q.push([Math.cos(M)*F*1.15,Math.sin(M)*F,0])}let ee=new Xe;return ee.add(new Me(wh(q,.026,!0,160))),ee.add(E0([[-.16,-.22,0],[-.24,-.32,0]],.026)),de(V,Lo(ee,i.white)),V.position.set(1.02,.8,.1),{tick(E){ee.scale.setScalar(1+.1*Math.sin(E*7)),ee.position.x=.015*Math.sin(E*31)}}}),W("tear",V=>{let q=[0,1].map(ee=>{let E=n(V,No([[1e-4,-.075],[.04,-.068],[.066,-.035],[.07,0],[.045,.06],[.02,.11],[1e-4,.16]],24),i.water);return E.userData.i=ee,E});return{head:!0,tick(ee){q.forEach((E,M)=>{let F=(ee/2+M*.5)%1,fe=M?-.37:.37,$=-.08-.42*F*F;E.position.set(fe,$,Do(fe,$)+.06-.02*F),E.scale.setScalar(F<.2?F/.2:Math.max(.001,1-Math.max(0,(F-.85)/.15)))})}}}),W("zzz",V=>{let q=[0,1,2].map(()=>de(V,Lo(E0([[-.1,.11,0],[.1,.11,0],[-.1,-.11,0],[.1,-.11,0]],.032),i.gold)));return V.position.set(.6,.5,.1),{tick(ee){q.forEach((E,M)=>{let F=(ee/4+M/3)%1;E.position.set(.55*F+.06*Math.sin(F*9),.95*F,0),E.scale.setScalar((.5+.75*F)*Math.min(1,F*6,(1-F)*5)),E.userData.rz=-.2+.2*Math.sin(F*8)})}}}),W("hearts",V=>{let q=new hi;q.moveTo(0,-.2),q.bezierCurveTo(-.34,.04,-.2,.3,0,.12),q.bezierCurveTo(.2,.3,.34,.04,0,-.2);let ee=new as(q,{depth:.06,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:6,curveSegments:20});ee.translate(0,0,-.03);let E=[0,1,2,3].map(()=>{let M=new Xe;return M.add(new Me(ee)),de(V,Lo(M,i.red))});return{tick(M){E.forEach((F,fe)=>{let $=(M/4+fe/4)%1,ge=fe%2?-1:1;F.position.set(ge*(1+.14*Math.sin($*8+fe)),.25+1*$,.15),F.scale.setScalar((.55+fe%3*.2)*Math.min(1,$*6,(1-$)*5)),F.userData.rz=ge*-.25+.2*Math.sin($*9)})}}}),W("confetti",V=>{let ee=["#ffab00","#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ff7a1a"],E=new Vn(new os(.026,.06,4,10),new Lt({roughness:.4}),70);E.frustumCulled=!1,V.add(E);let M=Array.from({length:70},(fe,$)=>{let ge=he=>{let U=Math.sin($*127.1+he*311.7)*43758.5;return U-Math.floor(U)};return E.setColorAt($,new Ue(ee[$%ee.length])),[ge(1),ge(2),ge(3),ge(4)]}),F=new Yt;return{ground:!0,tick(fe){M.forEach(([$,ge,he,U],H)=>{let J=(fe/4*(1+H%2)+U)%1,C=$*6.283,ie=.8+1.1*ge;F.position.set(Math.cos(C)*ie+.1*Math.sin(fe*3+H),3-3*J,Math.sin(C)*ie*.8),F.rotation.set(fe*3*(he+.3)+H,fe*2+H,fe*4*ge),F.scale.setScalar(Math.min(1,J*8,(1-J)*8)),F.updateMatrix(),E.setMatrixAt(H,F.matrix)}),E.instanceMatrix.needsUpdate=!0}}}),B.traverse(V=>{V.castShadow=V.receiveShadow=!1});let te=["y","x","rx","ry","rz","sq","point"],le=["t","tp","h","hp","le","re","lf","rf","lfr","rfr","lk","rk"],ye=Io[0],ke=ye.face,Qe=0,pe=null,Le=1,He=9,Be=0,Pe=0,Je=2,St={x:0,y:0},ze={x:0,y:0},Ne=0,Ye=null,me="",_e=new qt;function Re(V){t.position.set(V.x,V.y,0),t.rotation.set(V.rx,V.ry+Ne,V.rz);let q=V.sq+Be;t.scale.set(1-q*.55,1+q,1-q*.55),s.position.set(V.tp[0],h+V.tp[1],V.tp[2]),s.rotation.set(...V.t),s.updateMatrix(),d.position.copy(a).applyMatrix4(s.matrix).add(Th(V.hp)),d.rotation.set(V.h[0]+ze.y,V.h[1]+ze.x,V.h[2]),d.updateMatrix()}let Fe=(V,q)=>{let ee=Th(V);return q==="t"&&ee.applyMatrix4(s.matrix),q==="h"&&ee.add(qn(0,u,0)).applyMatrix4(d.matrix),ee};function Ae(V){for(let q of["l","r"]){let ee=q==="l"?-1:1,E=qn(c.x*ee,c.y,c.z).applyMatrix4(s.matrix),M=V[q+"hw"],fe=b[q+"a"].pose(E,M,Th(V[q+"e"])).clone().negate(),$=M.clone().sub(E).setY(0).add(qn(0,0,.6)).normalize(),ge=fe.clone().cross($);ge.lengthSq()<1e-4&&ge.set(1,0,0),ge.normalize();let he=ge.clone().cross(fe).normalize();x[q].quaternion.setFromRotationMatrix(new bt().makeBasis(ge,fe,he)),x[q].position.copy(M);let U=q==="r"?V.point:0;D[q].forEach((C,ie)=>C.scale.set(1,ie===0&&U?1+1.5*U:1-.3*U,1)),w[q].position.set(...V[q+"f"]),w[q].rotation.set(...V[q+"fr"],"YXZ"),w[q].updateMatrix();let H=qn(l.x*ee,l.y,l.z).applyMatrix4(s.matrix),J=qn(0,.03,-.06).applyMatrix4(w[q].matrix);b[q+"l"].pose(H,J,Th(V[q+"k"]))}}let qe=(V,q)=>(V.lhw=Fe(V.lh,V.lhs),V.rhw=Fe(V.rh,V.rhs),V);function We(V){let q={x:d.rotation.z*1,z:d.rotation.x*1,y:t.position.y};for(let ee of A){ee.px??=q.x,ee.pz??=q.z,ee.py??=q.y,ee.vx+=-(q.x-ee.px)*26-ee.x*160*V,ee.vz+=-(q.z-ee.pz)*26-ee.z*160*V-(q.y-ee.py)*8;let E=Math.exp(-6*V);ee.vx*=E,ee.vz*=E,ee.x=Ro.clamp(ee.x+ee.vx*V,-.6,.6),ee.z=Ro.clamp(ee.z+ee.vz*V,-.6,.6),ee.px=q.x,ee.pz=q.z,ee.py=q.y,ee.g.rotation.set(ee.z,0,ee.base+ee.x)}}let nt={ink:new Ue,mouth:new Ue,halo:new Ue},ut=[[i.skin.color,"skin"],[i.sole.color,"sole"],[i.dark.color,"dark"],[i.slate.color,"slate"],[i.gold.color,"gold"],[i.gold.emissive,"goldE"],[i.glow.color,"glow"],[i.glow.emissive,"glowE"],[i.frame.color,"frame"],[i.shine.color,"shine"],[i.shine.emissive,"shineE"],[i.screen.color,"screen"],[i.screen.emissive,"screenE"],[nt.ink,"ink"],[nt.mouth,"mouth"],[nt.halo,"halo"]].map(([V,q])=>({c:V,key:q,from:new Ue,to:new Ue})),Ke=1,G,Nt=!1,ct=V=>{for(let q of ut)q.c.lerpColors(q.from,q.to,V)},st={theme(V,q=!1){let ee=Jn[V];G=ee.brand,Ke=q?1:0,P(ee),i.skin.specularIntensity=ee.sheen,i.skin.clearcoat=ee.coat,i.skin.toneMapped!==ee.film&&(i.skin.toneMapped=ee.film,i.skin.needsUpdate=!0);for(let E of ut)E.from.copy(E.c),E.to.set(ee[E.key]);q&&ct(1)},object:e,emotions:Io,pickables:[g,T,o],head:d,get emotion(){return ye.id},set(V,q=!1){let ee=Io.find(E=>E.id===V)??bh.find(E=>E.id===V);ee&&(pe=q?null:Ye,Le=q?1:0,He=q?9:0,ye=ee,Qe=0,q?ke=ye.face:Pe-=1.3)},talk(V){Nt=V},still(){Be=Pe=0},poke(){Pe+=Pe>0?2:3.2,Je=.01},twirl(){st.twirling||(st.twirling=1e-4)},lookAt(V,q){St.x=V,St.y=q},update(V,q){if(V=Math.min(Math.max(V,0),.05),Qe+=V,He+=V,Le=Math.min(1,Le+V/.6),Pe+=-Be*190*V,Pe*=Math.exp(-7*V),Be=Ro.clamp(Be+Pe*V,-.22,.22),st.twirling){st.twirling=Math.min(1,st.twirling+V/.9);let ge=st.twirling;Ne=ge*ge*(3-2*ge)*Math.PI*2,ge>=1&&(st.twirling=0,Ne=0)}Ke<1&&(Ke=Math.min(1,Ke+V/.5),ct(Ke*Ke*(3-2*Ke)));let ee=ye.id==="sleepy"?0:1,E=1-Math.exp(-6*V);ze.x+=(St.x*.28*ee-ze.x)*E,ze.y+=(St.y*.16*ee-ze.y)*E;let M=ye.pose(Qe);if(pe&&Le<1){let ge=Td(Le),he={...M};for(let U of te)he[U]=Rh(pe[U],M[U],ge);for(let U of le)he[U]=UM(pe[U],M[U],ge);Re(he),qe(M);for(let U of["lhw","rhw"]){he[U]=pe[U].clone().lerp(M[U],ge);let H=Math.sin(Math.PI*Le);he[U].x+=(U==="lhw"?-1:1)*.16*H,he[U].z+=.14*H}Ae(he),Ye=he}else Re(M),qe(M),Ae(M),Ye=M;We(V);for(let[ge,he]of[...Object.entries(O),...Object.entries(I)]){let U=(ye.props??[]).includes(ge)||(ye.fx??[]).includes(ge);he.k=Ro.clamp(he.k+V*(U?He>.2?3.2:0:-7),0,1),he.g.visible=he.k>0,he.g.scale.setScalar(Math.max(.001,U?Td(he.k):he.k)),he.tick&&he.g.visible&&he.tick(Qe)}if(B.position.copy(f.position).applyMatrix4(d.matrix),B.quaternion.identity(),I.tear.g.quaternion.copy(d.quaternion),I.confetti.g.position.copy(B.position).negate(),q){e.updateMatrixWorld(!0);for(let ge of Q)ge.parent.getWorldQuaternion(_e).invert(),ge.quaternion.copy(_e).multiply(q.quaternion).multiply(FM(0,0,ge.userData.rz??0))}let F=1,fe=1;if(He<.13?F=fe=1-He/.13:(ke!==ye.face&&(ke=ye.face),He<.4&&(F=fe=Td((He-.13)/.27))),Je-=V,Je<0){let ge=-Je/.16;ge>=1?Je=1.8+Math.random()*3:["round","big","angry","focus","wink"].includes(ke.eyes)&&(F*=Math.abs(1-2*ge))}let $=ke.look??[0,0];be({t:Qe,eye:F,mouth:fe,gx:$[0]+ze.x/.28*34,gy:$[1]+ze.y/.16*24})},resetFace(){me=""},async exportGLB(){let V=ye.id,q=[t,s,d,...A.map(he=>he.g),...Object.values(x),...Object.values(w),...D.r,...Object.values(b).flatMap(he=>he.bones)],ee=[],E=24,M=4*E;Be=Pe=0,Ne=0,ze.x=ze.y=0,St.x=St.y=0,st.twirling=0;for(let he of Io){st.set(he.id,!0);let U=q.map(()=>({p:[],q:[],s:[]})),H=[];for(let C=0;C<M;C++)st.update(1/E);for(let C=0;C<=M;C++)C&&st.update(1/E),H.push(C/E),q.forEach((ie,re)=>{let Ee=U[re];Ee.p.push(...ie.position.toArray()),Ee.q.push(...ie.quaternion.toArray()),Ee.s.push(...ie.scale.toArray())});let J=q.flatMap((C,ie)=>{let re=[new tr(C.name+".quaternion",H,U[ie].q),new nr(C.name+".position",H,U[ie].p)];return(C===t||D.r.includes(C))&&re.push(new nr(C.name+".scale",H,U[ie].s)),re});ee.push(new La(he.name,4,J))}st.set("happy",!0),st.update(.001);let F=[B,...Object.values(O).map(he=>he.g)],fe=F.map(he=>he.visible);F.forEach(he=>{he.visible=!1});let $=i.skin.color.clone();i.skin.color.set(G);let ge=await new Eh().parseAsync(e,{binary:!0,onlyVisible:!0,animations:ee});return i.skin.color.copy($),F.forEach((he,U)=>{he.visible=fe[U]}),st.set(V,!0),ge}};function be(V){V.ink="#"+nt.ink.getHexString(),V.mouthInk="#"+nt.mouth.getHexString(),V.halo="#"+nt.halo.getHexString();let q=Nt?{...ke,mouth:"open"}:ke;Nt&&(V.mouth*=.22+.5*Math.abs(Math.sin(V.t*11))+.28*Math.abs(Math.sin(V.t*6.3)));let ee=[V.ink,q.eyes,q.mouth,V.eye.toFixed(2),V.mouth.toFixed(2),V.gx.toFixed(0),V.gy.toFixed(0),/laugh|gasp|sleep/.test(ke.mouth)||/heart|battery/.test(ke.eyes)?V.t.toFixed(2):""].join();ee!==me&&(me=ee,y0(p,q,V),m.needsUpdate=!0)}return st.theme("blue",!0),Ye=qe(Object.assign(Sh())),st}var Ch=class extends wn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Vt;e.deleteAttribute("uv");let t=new Lt({side:Nn}),n=new Lt,s=new ls(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Me(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Vn(e,n,6),a=new Yt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Me(e,Uo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Me(e,Uo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Me(e,Uo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Me(e,Uo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Me(e,Uo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Me(e,Uo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Uo(i){return new Pa({color:0,emissive:16777215,emissiveIntensity:i})}var on=null,ja=null,wd=0,BM=700;function b0(){on=new _h({antialias:!0,alpha:!0,canvas:document.createElement("canvas")}),on.setPixelRatio(1),on.setSize(2,2,!1),on.debug.checkShaderErrors=!1,on.toneMapping=Oa,on.shadowMap.enabled=!0,on.shadowMap.type=Rr;let i=new Ch,e=new Co(on);ja=e.fromScene(i,.04).texture,i.dispose(),e.dispose(),on.setScissorTest(!0)}function T0(i,e,t,n){on||b0(),i.environment??=ja;let s=on.domElement;(s.width<t||s.height<n)&&on.setSize(Math.max(s.width,t),Math.max(s.height,n),!1),on.setViewport(0,0,t,n),on.setScissor(0,0,t,n),on.setClearColor(0,0),on.clear(),on.render(i,e);let r=document.createElement("canvas");return r.width=t,r.height=n,r.getContext("2d").drawImage(s,0,s.height-n,t,n,0,0,t,n),r.toDataURL("image/png")}function Ii(i){on||b0(),wd++;let e=i.getContext("2d"),t=1,n=!1,s=!1,r=null,o={env:ja,setPixelRatio(a){t=a},setSize(a,c){let l=Math.round(a*t),h=Math.round(c*t);i.width!==l&&(i.width=l),i.height!==h&&(i.height=h)},render(a,c){if(r=[a,c],!n||s)return;let l=i.width,h=i.height,u=on.domElement;(u.width<l||u.height<h)&&on.setSize(Math.max(u.width,l),Math.max(u.height,h),!1),on.setViewport(0,0,l,h),on.setScissor(0,0,l,h),on.render(a,c),e.clearRect(0,0,l,h),e.drawImage(u,0,u.height-h,l,h,0,0,l,h)},softStart(a,c){let l=[];a.traverse(f=>{f.visible||(l.push(f),f.visible=!0)});let h=on.compileAsync(a,c);l.forEach(f=>{f.visible=!1});let u=()=>{s||n||(n=!0,clearTimeout(d),r&&o.render(...r))},d=setTimeout(u,BM);h.then(u,u)},get ready(){return n},dispose(){s||(s=!0,--wd||setTimeout(()=>{!wd&&on&&(ja.dispose(),on.dispose(),on=ja=null)},2e3))}};return o}var w0=(i,e,t)=>Math.max(e,Math.min(t,i)),R0=34;function A0(i){let e=new Xe,t=new Xe,n=new Xe,s=new Xe;e.add(t),t.add(n),n.add(s),i.object.position.y=-1.15,s.position.y=1.15,s.add(i.object);let r=0,o=0,a=0,c=0,l=0,h=0,u=1,d=null,f=null,g=!1,v=null,p={x:0,y:0},m=0,_=0,T=[];function S(b){o=Math.sqrt(2*R0*Math.max(.05,b)),g=!0,c+=7}let A={root:e,mascot:i,get airborne(){return g},hop(b=.45,x){if(g){d=[b,x];return}c-=5,f=x??null,setTimeout(()=>S(b),70)},jump(b="celebrating"){g||(i.set("leap"),c-=6,f=b,h=1e-4,u=Math.random()<.5?-1:1,setTimeout(()=>S(1.25),90))},enter(b="wave",x=6){r=x,o=0,g=!0,f=b,i.set("leap",!0)},say(b){l=Math.max(l,b/1e3)},hush(){l=0},mood(b){g?f=b:i.set(b)},face(b){_=b},look(b,x){v=b==null?null:{x:b,y:x}},pointer(b,x){p.x=b,p.y=x},poke(){i.poke(),c+=4},onLand(b){T.push(b)},update(b,x){if(g&&(o-=R0*b,r+=o*b,h&&(h=Math.min(1,h+b/.62)),r<=0&&o<0&&(r=0,g=!1,c-=Math.min(16,4+Math.abs(o)*.75),o=0,h=0,f&&(i.set(f),f=null),i.poke(),T.forEach(k=>k()),d))){let[k,B]=d;d=null,A.hop(k,B)}c+=-a*260*b,c*=Math.exp(-11*b),a=w0(a+c*b,-.3,.3);let w=g?w0(o/40,-.08,.12):0,D=a+w;t.position.y=r,n.scale.set(1-D*.5,1+D,1-D*.5);let P=h?h*h*(3-2*h):0;m+=(_-m)*(1-Math.exp(-6*b)),s.rotation.set(0,m+u*P*Math.PI*2,0),l=Math.max(0,l-b),i.talk(l>0);let O=v??p;i.lookAt(O.x,O.y),i.update(b,x)}};return A}var Rd=(i,e,t)=>Math.max(e,Math.min(t,i)),C0=["laughing","love","surprised","winking"];function Fr(i){let s=Math.tan(11*Math.PI/180),r=Math.max((3.55- -.3)/(2*s),2.9/(2*s*i.aspect)),o=(3.55+-.3)/2;i.position.set(0,o+.6,r),i.lookAt(0,o,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}function HM(i,{theme:e="orange",still:t=!1,onTap:n}={}){let s=Jn[e],r=Ii(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let o=new wn;o.environment=r.env,o.environmentIntensity=.55;let a=new xn("#ffffff",2.1),c=new xn(s.rim,1.1);a.position.set(-1.6,7,4.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=8,a.shadow.normalBias=.03,a.shadow.bias=-4e-4,Object.assign(a.shadow.camera,{left:-3,right:3,top:4,bottom:-2,near:1,far:16}),c.position.set(3,4,-4),o.add(new Xn("#ffffff","#ffd2a8",.85),a,c);let l=new Me(new Sr(2.2,48),new Ca({color:"#5a3a24",opacity:.16}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,o.add(l);let h=ji();h.theme(e,!0),h.object.traverse(B=>{B.isMesh&&(B.castShadow=!0)});let u=A0(h);o.add(u.root);let d=new Zt(22,1,.1,60);function f(){let B=i.clientWidth,I=i.clientHeight;!B||!I||(r.setSize(B,I,!1),d.aspect=B/I,Fr(d))}let g=B=>{let I=i.getBoundingClientRect();I.width&&u.pointer(Rd((B.clientX-(I.left+I.width/2))/600,-1,1),Rd((B.clientY-(I.top+I.height*.35))/500,-1,1))},v=new wr,p=new Ie,m=0,_=B=>{let I=i.getBoundingClientRect();if(p.set((B.clientX-I.left)/I.width*2-1,1-(B.clientY-I.top)/I.height*2),v.setFromCamera(p,d),!v.intersectObjects(h.pickables,!0).length)return;let W=h.emotion;u.poke(),u.hop(.35,C0[m++%C0.length]),setTimeout(()=>{h.emotion!==W&&u.mood(W)},1600),n?.()};addEventListener("pointermove",g),i.addEventListener("click",_);let T=0,S=!1,A=0,b=!1,x=!0,w=B=>{u.update(B,d),o.updateMatrixWorld(!0)},D=B=>{let I=Rd((B-T)/1e3,0,.05);T=B,r.ready&&w(I),r.render(o,d),S&&(A=requestAnimationFrame(D))},P=()=>{let B=x&&!b&&!document.hidden&&!t;B!==S&&(S=B,cancelAnimationFrame(A),B&&(T=performance.now(),A=requestAnimationFrame(D)))},O=new ResizeObserver(()=>{f(),r.render(o,d)}),k=new IntersectionObserver(B=>{x=B[B.length-1].isIntersecting,P()});return f(),h.set("happy",!0),h.still(),w(0),r.render(o,d),r.softStart(o,d),O.observe(i),k.observe(i),document.addEventListener("visibilitychange",P),P(),{mood:B=>u.mood(B),say:B=>u.say(B),hush:()=>u.hush(),hop:(B,I)=>u.hop(B,I),jump:B=>u.jump(B),enter:B=>{if(t){u.mood(B??"wave");return}u.enter(B)},look:(B,I)=>u.look(B,I),face:B=>u.face(B),pause(B){b=B,P()},get ready(){return r.ready},get emotion(){return h.emotion},destroy(){x=!1,P(),O.disconnect(),k.disconnect(),document.removeEventListener("visibilitychange",P),removeEventListener("pointermove",g),i.removeEventListener("click",_),o.traverse(B=>{B.geometry?.dispose();for(let I of[B.material].flat())I?.dispose?.()}),r.dispose()}}}var Ad={brightness:0,damaged:!1,pressed:!1,highlight:!1,legHighlight:null};function P0(i,e){let t=e.length;for(let s=0;s<t;s++){let r=s,o=Math.abs(i[s][s]);for(let l=s+1;l<t;l++){let h=Math.abs(i[l][s]);h>o&&(o=h,r=l)}if(!(o>1e-30))return null;r!==s&&([i[s],i[r]]=[i[r],i[s]],[e[s],e[r]]=[e[r],e[s]]);let a=i[s],c=a[s];for(let l=s+1;l<t;l++){let h=i[l][s]/c;if(h===0)continue;let u=i[l];for(let d=s;d<t;d++)u[d]-=h*a[d];e[l]-=h*e[s]}}let n=new Float64Array(t);for(let s=t-1;s>=0;s--){let r=e[s],o=i[s];for(let a=s+1;a<t;a++)r-=o[a]*n[a];n[s]=r/o[s]}for(let s=0;s<t;s++)if(!Number.isFinite(n[s]))return null;return n}var I0={red:{vf:1.9,n:2,Rs:10},yellow:{vf:2,n:2,Rs:10},green:{vf:2.1,n:2,Rs:10},blue:{vf:3,n:2.6,Rs:12},white:{vf:3,n:2.6,Rs:12}},Qa=Object.fromEntries(Object.keys(I0).map(i=>{let{vf:e,n:t,Rs:n}=I0[i],s=.02/(Math.exp((e-.02*n)/(t*.02585))-1);return[i,{Is:s,n:t,Rs:n}]}));function Cd(i){return i>5e-5?Math.min(1,Math.sqrt(i/.02)):0}function L0(i,e,t,n){let s=t*Math.log(t/(Math.SQRT2*n));if(i>s&&Math.abs(i-e)>2*t){if(e>0){let r=1+(i-e)/t;return{v:r>0?e+t*Math.log(r):s,limited:!0}}return{v:t*Math.log(i/t),limited:!0}}return{v:i,limited:!1}}function D0(i,e,t){let s=i/t;if(s>40){let o=Math.exp(40);return{i:e*(o*(1+s-40)-1),g:e*o/t}}let r=Math.exp(s);return{i:e*(r-1),g:e*r/t}}function N0(i,e,t,n,s){let r=[];for(let o of i){if(s[o.id])continue;let a=e[o.id];if(a)if(o.kind==="led")n[o.id]=a.current>.05?(n[o.id]??0)+t:0,n[o.id]>=.1-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}));else if(o.kind==="resistor"){let c=a.power>(o.ratingW??.25);n[o.id]=Math.max(0,(n[o.id]??0)+(c?t:-t)),n[o.id]>=.5-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"burn"}))}else o.kind==="capacitor"&&o.polarized&&(a.voltage<-1||a.voltage>o.ratedVolts)&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}))}return r}var O0=1e-12,Fo=.001,Ph=1e12,B0=1,zM=100,F0=1e-6,Ih=i=>i+"#j",H0=.25,z0=.001,Lh=1e-9,el=class{specs;index=new Map;nets=[];sources=[];_time=0;vj=new Map;h=Lh;capVolts={};damaged={};heat={};constructor(e,t){this.specs=e.map(o=>({...o})),t&&(this._time=t.time,this.capVolts={...t.capVolts},this.damaged={...t.damaged},this.heat={...t.heat});let n=[],s=o=>{n.includes(o)||n.push(o)},r=this.specs.find(o=>o.kind==="battery");r&&r.kind==="battery"&&s(r.neg);for(let o of this.specs)for(let a of Pd(o))s(a);for(let o of this.specs)o.kind==="led"&&s(Ih(o.id));this.nets=n,n.slice(1).forEach((o,a)=>this.index.set(o,a));for(let o of this.specs)o.kind==="battery"&&o.internalOhms<=0&&this.sources.push(o.id)}get time(){return this._time}set(e,t){let n=this.specs.find(s=>s.id===e);if(!n)throw new Error(`circuit: no element "${e}"`);t.closed!==void 0&&n.kind==="switch"&&(n.closed=t.closed),t.ohms!==void 0&&n.kind==="resistor"&&(n.ohms=t.ohms)}getState(){return{time:this._time,capVolts:{...this.capVolts},damaged:{...this.damaged},heat:{...this.heat}}}solve(){this.h=Lh;let{x:e,converged:t}=this.operatingPoint();return this.snapshot(e,t,[])}step(e){let t=Math.min(Math.max(e,0),H0),n=Math.max(1,Math.ceil(t/z0-1e-9)),s=[],r=new Float64Array(0),o=!0,a={};for(let l=0;l<n;l++){this.h=t/n||Lh;let h=this.operatingPoint();r=h.x,o&&=h.converged;let u=this.states(r);for(let d of this.specs)d.kind==="capacitor"&&(a[d.id]=u[d.id]);for(let d of this.specs)d.kind==="capacitor"&&!this.damaged[d.id]&&(this.capVolts[d.id]=u[d.id].voltage);s.push(...N0(this.specs,u,this.h,this.heat,this.damaged)),this._time+=t/n}this.h=Lh;let c=this.snapshot(r,o,s);for(let[l,h]of Object.entries(a))c.elements[l].damaged||(c.elements[l]={...h,damaged:!1});return c}operatingPoint(){let e=new Map(this.vj),t=this.newton(0);if(t)return{x:t,converged:!0};this.vj=new Map(e);let n=null;for(let s=.001;s>=1e-11&&(n=this.newton(s),!!n);s/=10);if(n){let s=this.newton(0);if(s)return{x:s,converged:!0}}return this.vj=e,{x:new Float64Array(this.index.size+this.sources.length),converged:!1}}newton(e){let t=this.index.size,n=t+this.sources.length;if(!n)return new Float64Array(0);let s=null;for(let r=0;r<zM;r++){let o={G:Array.from({length:n},()=>new Float64Array(n)),rhs:new Float64Array(n)};for(let h=0;h<t;h++)o.G[h][h]+=O0+e;for(let h of this.specs)this.stamp(o,h);let a=P0(o.G,o.rhs);if(!a)return null;let c=!1;for(let h of this.specs){if(h.kind!=="led"||this.damaged[h.id])continue;let u=Qa[h.color],d=u.n*.02585,f=this.vj.get(h.id)??0,g=this.at(a,h.anode)-this.at(a,Ih(h.id)),v=L0(g,f,d,u.Is);(v.limited||Math.abs(v.v-f)>F0)&&(c=!0),this.vj.set(h.id,v.v)}let l=s===null;if(s){for(let h=0;h<n;h++)if(Math.abs(a[h]-s[h])>F0*(1+Math.abs(a[h]))){l=!0;break}}if(!c&&!l||!c&&!this.specs.some(h=>h.kind==="led"))return a;s=a}return null}at(e,t){let n=this.row(t);return n>=0?e[n]:0}row(e){return this.index.get(e)??-1}conductance(e,t,n,s){let r=this.row(t),o=this.row(n);r>=0&&(e.G[r][r]+=s),o>=0&&(e.G[o][o]+=s),r>=0&&o>=0&&(e.G[r][o]-=s,e.G[o][r]-=s)}current(e,t,n,s){let r=this.row(t),o=this.row(n);r>=0&&(e.rhs[r]-=s),o>=0&&(e.rhs[o]+=s)}stamp(e,t){if(this.damaged[t.id]){let[n,s]=Pd(t);this.conductance(e,n,s,1/Ph);return}switch(t.kind){case"capacitor":{let n=t.farads/this.h;this.conductance(e,t.pos,t.neg,n),this.current(e,t.neg,t.pos,n*(this.capVolts[t.id]??0));break}case"resistor":this.conductance(e,t.a,t.b,1/Math.max(t.ohms,Fo));break;case"wire":this.conductance(e,t.a,t.b,1/Fo);break;case"switch":this.conductance(e,t.a,t.b,1/(t.closed?Fo:Ph));break;case"battery":{if(t.internalOhms>0)this.conductance(e,t.pos,t.neg,1/t.internalOhms),this.current(e,t.neg,t.pos,t.volts/t.internalOhms);else{let n=this.index.size+this.sources.indexOf(t.id),s=this.row(t.pos),r=this.row(t.neg);s>=0&&(e.G[s][n]+=1,e.G[n][s]+=1),r>=0&&(e.G[r][n]-=1,e.G[n][r]-=1),e.rhs[n]+=t.volts}break}case"led":{let n=Qa[t.color],s=n.n*.02585,r=Ih(t.id),o=this.vj.get(t.id)??0,{i:a,g:c}=D0(o,n.Is,s);this.conductance(e,t.anode,r,c),this.current(e,t.anode,r,a-c*o),this.conductance(e,r,t.cathode,1/n.Rs);break}default:break}}snapshot(e,t,n){let s={};for(let a of this.nets)a.includes("#")||(s[a]=this.at(e,a));let r=this.states(e),o=!1;for(let a of this.specs)a.kind==="battery"&&r[a.id].current>B0&&(o=!0);return{time:this._time,voltages:s,elements:r,events:n,shortCircuit:o,converged:t}}states(e){let t=s=>this.at(e,s),n={};for(let s of this.specs){let r=0,o=0,a=!!this.damaged[s.id];if(a){let[l,h]=Pd(s);o=t(l)-t(h),r=o/Ph}else switch(s.kind){case"capacitor":o=t(s.pos)-t(s.neg),r=s.farads/this.h*(o-(this.capVolts[s.id]??0));break;case"resistor":o=t(s.a)-t(s.b),r=o/Math.max(s.ohms,Fo);break;case"wire":o=t(s.a)-t(s.b),r=o/Fo;break;case"switch":o=t(s.a)-t(s.b),r=o/(s.closed?Fo:Ph);break;case"battery":o=t(s.pos)-t(s.neg),r=s.internalOhms>0?(s.volts-o)/s.internalOhms:-(e[this.index.size+this.sources.indexOf(s.id)]??0);break;case"led":o=t(s.anode)-t(s.cathode),r=(t(Ih(s.id))-t(s.cathode))/Qa[s.color].Rs;break;default:break}let c={current:r,voltage:o,power:Math.abs(r*o),damaged:a};s.kind==="switch"&&(c.closed=s.closed),s.kind==="led"&&(c.brightness=a?0:Cd(r)),n[s.id]=c}return n}};function Pd(i){switch(i.kind){case"battery":case"capacitor":return[i.pos,i.neg];case"led":return[i.anode,i.cathode];default:return[i.a,i.b]}}var Or={columns:30,rows:"abcdefghij",railHoles:25,pitch:2.54};var kM=[10,12,15,18,22,27,33,39,47,56,68,82],GM=[...[1,10,100,1e3,1e4].flatMap(i=>kM.map(e=>e*i)),1e6],Id=["black","brown","red","orange","yellow","green","blue","violet","grey","white"];function Ld(i){let e=Math.floor(Math.log10(i)+1e-9)-1,t=Math.round(i/10**e);return[Id[Math.floor(t/10)],Id[t%10],Id[e],"gold"]}var Os={};dm(Os,{HIGHLIGHT:()=>Dh,SHARED:()=>Nh,canvasTexture:()=>Fs,disposeTree:()=>Fd,insulation:()=>tl,markShared:()=>nl,metalAluminium:()=>Dd,metalSteel:()=>Li,metalTin:()=>Yn,plasticBlack:()=>rr,plasticBoard:()=>Nd,rubber:()=>Ud});var Yn=new Lt({color:13949149,metalness:1,roughness:.3,name:"tin"}),Li=new Lt({color:12107462,metalness:1,roughness:.38,name:"steel"}),Dd=new Lt({color:14672872,metalness:1,roughness:.25,name:"aluminium"}),Nd=new At({color:15987179,roughness:.62,clearcoat:.08,name:"board"}),rr=new At({color:1842207,roughness:.42,clearcoat:.25,clearcoatRoughness:.4,name:"black"}),Ud=new Lt({color:2829102,roughness:.85,name:"rubber"}),Dh=new Ue(2854143),G0=new Map,ZM={red:15020589,black:2302758,yellow:16041008,green:2269274,blue:2781147,orange:15895070,white:15921903};function tl(i){let e=G0.get(i);return e||(e=new At({color:ZM[i]??8947848,roughness:.45,clearcoat:.35,clearcoatRoughness:.35,name:`wire-${i}`}),e.userData.shared=!0,G0.set(i,e)),e}function Fs(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"));let r=new En(s);return n&&(r.colorSpace=nn),r.anisotropy=8,r}function nl(i){return i.userData.shared=!0,i}function Fd(i,e=Nh){let t=n=>!!n.userData?.shared;i.traverse(n=>{let s=n;s.geometry&&!(n instanceof Rn)&&!t(s.geometry)&&s.geometry.dispose();let r=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let o of r)if(!(e.has(o)||t(o))){for(let a of Object.values(o))a instanceof $n&&!t(a)&&a.dispose();o.dispose()}})}var Nh=new Set([Yn,Li,Dd,Nd,rr,Ud]);var FT=Or.pitch,Od={width:82.5,depth:54.5,height:8.5},V0=1.2,OT={width:Od.width-2*V0,depth:Od.depth-2*V0};var vi=6,il={side:2.5,height:14},$M=.8,W0=new Vt(.64,vi+1,.64);W0.userData.shared=!0;var X0=new hn(il.side,il.height,il.side,2,.35);X0.userData.shared=!0;function q0(i,e,t){let n=i.distanceTo(e),s=t+.2*n,r=new N(0,1,0),o=i.clone().lerp(e,.5).addScaledVector(r,s);return new Dn([i.clone(),i.clone().addScaledVector(r,s*.55),o,e.clone().addScaledVector(r,s*.55),e.clone()],!1,"centripetal")}function sl(i,e,t){let n=new Xe;n.name=`jumper-${i}`;let s=[0,1].map(()=>{let c=new Xe,l=new Me(W0,Yn);l.position.y=-(vi+1)/2+.5,c.add(l);let h=new Me(X0,rr);return h.position.y=il.height/2+.05,c.add(h),n.add(c),c}),r=new Me(new kt,tl(i));n.add(r);let o={a:new N,b:new N},a=(c,l)=>{s[0].position.copy(c),s[1].position.copy(l),o.a.copy(c).setY(c.y-vi),o.b.copy(l).setY(l.y-vi);let h=new N(0,il.height-.5,0);r.geometry.dispose(),r.geometry=new ti(q0(c.clone().add(h),l.clone().add(h),4),72,$M,10,!1)};return a(e,t),{group:n,legTips:o,setEnds:a,setState:()=>{},update:()=>{},dispose:()=>{r.geometry.dispose(),n.removeFromParent()}}}var Y0=new Lt({color:13949149,metalness:.6,roughness:.3,emissive:Dh,emissiveIntensity:.9,name:"leg-lit"});function Bs(i){let e={...Ad},t=i.body.map(s=>s.emissive.clone()),n=new Map;for(let s of Object.values(i.legs))for(let r of s)n.set(r,r.material);return{group:i.group,legTips:i.legTips,setState(s,r=!1){let o=e;if(e={...e,...s},e.highlight!==o.highlight&&i.body.forEach((a,c)=>{e.highlight?a.emissive.copy(Dh).multiplyScalar(.16):a.emissive.copy(t[c])}),e.legHighlight!==o.legHighlight)for(let[a,c]of Object.entries(i.legs))for(let l of c)l.material=a===e.legHighlight?Y0:n.get(l)??Yn;i.onState?.(e,o,r)},update(s){i.onUpdate?.(s)},dispose(){i.onDispose?.();for(let[s,r]of n)s.material=r;Fd(i.group,new Set([...Nh,Y0])),i.group.removeFromParent()}}}function Z0(i,e){let t=new xo,n=i[0].clone();for(let s=1;s<i.length-1;s++){let r=i[s],o=r.clone().sub(i[s-1]).normalize(),a=i[s+1].clone().sub(r).normalize(),c=r.clone().addScaledVector(o,-e),l=r.clone().addScaledVector(a,e);t.add(new br(n,c)),t.add(new Rs(c,r.clone(),l)),n=l}return t.add(new br(n,i[i.length-1].clone())),t}var JM=null,KM=()=>JM??=nl(Fs(64,64,i=>{let e=i.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,"rgba(120,118,115,0.85)"),e.addColorStop(.5,"rgba(140,138,134,0.35)"),e.addColorStop(1,"rgba(150,148,144,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)})),$0=1.8;function Oo(i,e,t=1){let n=new Xe;n.position.copy(e),i.add(n);let s=Array.from({length:14},(o,a)=>{let c=new Ln({map:KM(),transparent:!0,depthWrite:!1,opacity:0}),l=new Rn(c);return n.add(l),{s:l,m:c,delay:a*.05,v:new N((Math.random()-.5)*3,6+Math.random()*5,(Math.random()-.5)*3).multiplyScalar(t),spin:Math.random()}}),r=0;return{update(o){r+=o;for(let a of s){let c=r-a.delay;if(c<0)continue;let l=c/$0;a.s.position.copy(a.v).multiplyScalar(c*(1-.35*l)),a.s.scale.setScalar(t*(1.5+7*l)),a.m.opacity=Math.max(0,l<.12?l/.12:1-(l-.12)/.88)*.8,a.m.rotation=a.spin+c*.6}return r<$0+.7},dispose(){s.forEach(o=>o.m.dispose()),n.removeFromParent()}}}var Br=class{list=[];add(e){this.list.push(e)}update(e){this.list=this.list.filter(t=>{let n=t.update(e);return n||t.dispose(),n})}dispose(){this.list.forEach(e=>e.dispose()),this.list=[]}};var jM={red:13111324,yellow:15773184,green:959816,blue:1788120,white:15659770},Uh={red:16726830,yellow:16765498,green:4587386,blue:5211903,white:16777215},rl={anode:28,cathode:26},ds=2.54,In={r:2.9,h:1,flat:2.45},fs={r:2.5,h:5.3},J0=i=>{let e=new Vt(.5,i,.5);return e.translate(0,-i/2,0),e};function QM(){let i=new hi,e=Math.acos(In.flat/In.r);i.absarc(0,0,In.r,e,Math.PI*2-e,!1),i.lineTo(In.flat,In.r*Math.sin(e));let t=new as(i,{depth:In.h,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:3,curveSegments:48});return t.rotateX(-Math.PI/2),t.translate(0,.12,0),t}function e1(){let i=[new Ie(.001,In.h),new Ie(fs.r,In.h)];i.push(new Ie(fs.r,In.h+fs.h));for(let e=1;e<=16;e++){let t=e/16*Math.PI/2;i.push(new Ie(fs.r*Math.cos(t)+.001,In.h+fs.h+fs.r*Math.sin(t)))}return new As(i,48)}var t1=null,n1=()=>t1??=nl(Fs(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.25,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}));function ol(i){let e=new Xe;e.name=`led-${i}`;let t=new Ue(jM[i]),n=new At({color:t,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:i==="white"?.6:.9,emissive:new Ue(Uh[i]),emissiveIntensity:0,depthWrite:!1,name:"epoxy"}),s=new Me(QM(),n);s.renderOrder=2,e.add(s);let r=new Me(e1(),n);r.renderOrder=2,e.add(r);let o=new Xe;e.add(o);let a=new Me(new Vt(.9,4.4,.45),Li);a.position.set(ds/2-.35,In.h+2,0),o.add(a);let c=new Me(new ln(.8,.5,.6,20,1,!0),Li);c.position.set(ds/2-.55,In.h+4.45,0),o.add(c);let l=new Me(new Vt(.5,4.2,.45),Li);l.position.set(-ds/2+.3,In.h+1.9,0),o.add(l);let h=new Me(new Vt(.32,.12,.32),new Lt({color:2763306,emissive:new Ue(Uh[i]),emissiveIntensity:0}));h.position.set(ds/2-.55,In.h+4.55,0),o.add(h);let u=new Me(new ti(new Rs(new N(ds/2-.55,In.h+4.6,0),new N(0,In.h+5.6,0),new N(-ds/2+.3,In.h+4,0)),16,.03,4),Yn);o.add(u);let d=new Me(J0(rl.anode),Yn);d.position.x=-ds/2,e.add(d);let f=new Me(J0(rl.cathode),Yn);f.position.x=ds/2,e.add(f);let g={anode:new N(-ds/2,-rl.anode,0),cathode:new N(ds/2,-rl.cathode,0)},v=new Rn(new Ln({map:n1(),color:Uh[i],transparent:!0,depthWrite:!1,blending:An,opacity:0}));v.position.y=In.h+fs.h+.6,e.add(v);let p=new Me(new ti(new Dn([[.4,9,.6],[1.2,8.1,1.7],[1.9,7,1.4],[2.3,5.6,1],[2.5,4.6,.3]].map(b=>new N(b[0],b[1],b[2]))),24,.11,5),new Lt({color:1708556,roughness:.9}));p.visible=!1,e.add(p);let m=new Me(new gn(fs.r+.03,32,10,0,Math.PI*2,0,Math.PI*.42),new Lt({color:1313800,roughness:.95,transparent:!0,opacity:.85}));m.position.y=In.h+fs.h,m.visible=!1,e.add(m);let _=new Br,T=0,S=0;return Bs({group:e,legTips:g,legs:{anode:[d],cathode:[f]},body:[],onState(b,x,w){S=b.damaged?0:b.brightness,n.color.copy(t).multiplyScalar(b.damaged?.2:1),n.roughness=b.damaged?.6:.12,p.visible=b.damaged,m.visible=b.damaged,b.damaged&&!x.damaged&&!w&&_.add(Oo(e,new N(0,In.h+fs.h+2,0),1)),n.emissive.set(b.highlight&&!S?2854143:Uh[i]),b.highlight&&!S&&(n.emissiveIntensity=.15)},onUpdate(b){T+=b;let x=S*(1+.015*Math.sin(T*47));(x>0||n.emissiveIntensity>0)&&(n.emissiveIntensity=x>0?.15+x*.95:n.emissive.getHex()===2854143?.15:0,n.opacity=x>0?.9+.08*x:i==="white"?.6:.9,h.material.emissiveIntensity=x*6),v.material.opacity=Math.min(.85,x*.95),v.scale.setScalar(8+22*x),_.update(b)},onDispose(){_.dispose(),v.material.dispose()}})}var al=6.3;function i1(i){let e=Math.abs(i)/(al/2);return e>.94?1.2*Math.sqrt(Math.max(0,1-((e-.94)/.06)**2))*.9+.12:e>.62?1.2:e>.5?1+.2*(.5-.5*Math.cos(Math.PI*(e-.5)/.12)):1}function K0(i,e,t,n){let s=[];for(let o=0;o<=n;o++){let a=i+(e-i)*(o/n);s.push(new Ie(Math.max(.001,i1(a)*t),a))}let r=new As(s,40);return r.rotateZ(-Math.PI/2),r}var s1={black:1776411,brown:8011031,red:13773346,orange:15759890,yellow:16109337,green:2398780,blue:2381769,violet:8077252,grey:9079434,white:15987696},j0=new Map,r1=i=>{let e=j0.get(i);return e||(e=i==="gold"?new At({color:14198330,metalness:.85,roughness:.35,name:"band-gold"}):new At({color:s1[i],roughness:.5,clearcoat:.3,name:`band-${i}`}),e.userData.shared=!0,j0.set(i,e)),e},Fh=9.4;function ll(i,e=4){let t=Math.max(3,Math.min(8,e))*Or.pitch,n=t/2,s=new Xe;s.name=`resistor-${i}`;let r=new At({color:14468506,roughness:.55,clearcoat:.25,clearcoatRoughness:.5,name:"resistor-body"}),o=new Me(K0(-al/2,al/2,1,80),r);s.add(o);let[a,c,l,h]=Ld(i),u=[[a,-2.15],[c,-1.3],[l,-.45],[h,2.15]].map(([S,A])=>{let b=new Me(K0(A-.3,A+.3,1.012,6),r1(S));return s.add(b),b}),d=u.map(S=>S.material),f=new At({color:2759184,roughness:.95,name:"scorched"}),g=Math.min(.9,n-al/2-.15),v=S=>new Me(new ti(Z0([new N(S*(al/2-.4),0,0),new N(S*n,0,0),new N(S*n,-Fh,0)],g),48,.3,8),Yn),p=v(-1),m=v(1);s.add(p,m);let _={a:new N(-n,-Fh,0),b:new N(n,-Fh,0)},T=new Br;return Bs({group:s,legTips:_,legs:{a:[p],b:[m]},body:[r],onState(S,A,b){r.color.set(S.damaged?3810326:14468506),r.roughness=S.damaged?.95:.55,r.clearcoat=S.damaged?0:.25,u.forEach((x,w)=>{x.material=S.damaged?f:d[w]}),S.damaged&&!A.damaged&&!b&&T.add(Oo(s,new N(0,1.5,0),.8))},onUpdate:S=>T.update(S),onDispose(){T.dispose(),f.dispose()}})}var Oh=Or.pitch,Gi={w:6,h:3.4,d:6},o1={black:2763310,red:14693935,blue:3107800,yellow:15909166},Q0=.6;function Bd(i="black"){let e=new Xe;e.name=`button-${i}`;let t=new N(Oh,0,1.5*Oh),n=new Me(new hn(Gi.w,Gi.h,Gi.d,3,.35),rr);n.position.set(t.x,Gi.h/2+.25,t.z),e.add(n);let s=new Me(new Vt(Gi.w+.1,.22,Gi.d+.1),Li);s.position.set(t.x,Gi.h+.36,t.z),e.add(s);for(let d of[-1,1]){let f=new Me(new Vt(.2,2.2,1.6),Li);f.position.set(t.x+d*(Gi.w/2+.1),Gi.h-.6,t.z),e.add(f)}let r=new At({color:o1[i],roughness:.35,clearcoat:.5,clearcoatRoughness:.3,name:"button-cap"}),o=new Xe;o.position.set(t.x,Gi.h+.47,t.z),e.add(o);let a=new Me(new ln(1.75,1.75,1.3,40),r);a.position.y=.65,o.add(a);let c=new Me(new gn(1.75,40,10,0,Math.PI*2,0,Math.PI*.18),r);c.position.y=1.3-1.75*Math.cos(Math.PI*.18),o.add(c);let l={},h={},u=[["1",0,0],["2",0,3],["3",2,0],["4",2,3]];for(let[d,f,g]of u){let v=f*Oh,p=g*Oh,m=g===0?-1:1,_=t.z+m*(Gi.d/2-.2),T=.9,S=new Me(new Vt(.7,.3,Math.abs(p-_)+.3),Yn);S.position.set(v,T,(p+_)/2),e.add(S);let A=new Me(new Vt(.7,T+vi+.15,.3),Yn);A.position.set(v,(T-vi)/2,p),e.add(A),l[d]=[S,A],h[d]=new N(v,-vi,p)}return Bs({group:e,legTips:h,legs:l,body:[r],onState(d){o.position.y=Gi.h+.47-(d.pressed?Q0:0)}})}var tm={w:26.5,h:48.5,d:17.5},em=12.7,a1=.75;function l1(){return Fs(512,940,i=>{let n=i.createLinearGradient(0,0,0,940);n.addColorStop(0,"#24262c"),n.addColorStop(1,"#15161a"),i.fillStyle=n,i.fillRect(0,0,512,940),i.fillStyle="#ffc21a",i.fillRect(0,940*.62,512,940*.2),i.fillStyle="#ff8303",i.fillRect(0,940*.82,512,940*.025),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffffff",i.font="800 260px Poppins, Arial, sans-serif",i.fillText("9V",512/2,940*.36),i.fillStyle="#9ba1ad",i.font="600 44px Poppins, Arial, sans-serif",i.fillText("BATTERY",512/2,940*.53),i.fillStyle="#1b1c20",i.font="700 56px Poppins, Arial, sans-serif",i.fillText("StemGrid",512/2,940*.72),i.fillStyle="#6f7480",i.font="500 30px Poppins, Arial, sans-serif",i.fillText("6LR61 \xB7 9 V",512/2,940*.92)})}function Hd(){let{w:i,h:e,d:t}=tm,n=new Xe;n.name="battery-9v";let s=new At({color:1776672,roughness:.5,clearcoat:.4,name:"battery-case"}),r=new Me(new hn(i,e,t,4,1.8),s);r.position.y=e/2,n.add(r);let o=l1(),a=new At({map:o,roughness:.42,clearcoat:.5,clearcoatRoughness:.3,name:"battery-label"});for(let _ of[-1,1]){let T=new Me(new mn(i-3.4,e-4),a);T.position.set(0,e/2-.4,_*(t/2+.01)),T.rotation.y=_>0?0:Math.PI,n.add(T)}let c=new Me(new hn(i-1.2,1.2,t-1.2,2,.5),Li);c.position.y=e+.2,n.add(c);let l=new Me(new ln(2.9,2.9,3,32),Li);l.position.set(-em/2,e+2.2,0),n.add(l);let h=new Me(new ln(4.6,4.6,3,6),Li);h.position.set(em/2,e+2.2,0),n.add(h);let u=new Me(new hn(i-3,7,t-4,3,1.4),rr);u.position.y=e+5.4,n.add(u);let d={pos:new Xe,neg:new Xe};n.add(d.pos,d.neg);let f={pos:new N,neg:new N},g={pos:new N(-3.5,e+8.9,0),neg:new N(3.5,e+8.9,0)},v=(_,T)=>{let S=d[_];S.children.slice().forEach(D=>{D.geometry.dispose(),S.remove(D)});let A=g[_],b=T.clone().setY(Math.max(T.y+10,A.y*.4)),x=new Dn([A,A.clone().add(new N(Math.sign(A.x)*4,7,0)),A.clone().lerp(b,.5).add(new N(0,10,0)),b,T.clone().add(new N(0,1.2,0))],!1,"centripetal");S.add(new Me(new ti(x,96,a1,10,!1),tl(_==="pos"?"red":"black")));let w=new Me(new ln(.42,.42,vi+1.4,10),Yn);w.position.copy(T).add(new N(0,1.2-(vi+1.4)/2,0)),S.add(w),f[_].copy(T).setY(T.y-vi)},p=(_,T)=>{v("pos",_),v("neg",T)};return p(new N(-14,0,34),new N(-8,0,40)),{...Bs({group:n,legTips:f,legs:{},body:[s],onDispose(){for(let _ of Object.values(d))_.children.forEach(T=>T.geometry.dispose())}}),setLeadEnds:p}}var yt=(i=0,e=0,t=0)=>new N(i,e,t),Bo=(i,e,t)=>Math.max(e,Math.min(t,i)),nm=i=>i*i*(3-2*i),zd=i=>1-(1-i)**3,im=i=>i*i*i,Et={x:62,z:32},kd=3.4,Gd=2.6,c1=2.6,Sn={battery:{at:yt(-Et.x,0,0),gap:[yt(-Et.x,0,-25),yt(-Et.x,0,25)],box:[24,62]},resistor:{at:yt(0,0,-Et.z),gap:[yt(-17,0,-Et.z),yt(17,0,-Et.z)],box:[46,18]},led:{at:yt(Et.x,0,0),gap:[yt(Et.x,0,-3.3),yt(Et.x,0,3.3)],box:[22,28]}},Hs={at:yt(0,0,Et.z),half:11},Vd={wide:{battery:yt(136,0,-26),resistor:yt(136,0,2),led:yt(136,0,28),panel:[104,-48,64,96]},tall:{battery:yt(-46,0,64),resistor:yt(4,0,64),led:yt(48,0,64),panel:[-80,48,160,32]}},or={x0:-Et.x-46,x1:Et.x+34,z0:-Et.z-22,z1:Et.z+34},Ho=["battery","resistor","led"],h1=[[yt(-Et.x,0,-25),yt(-Et.x,0,-Et.z),yt(-17,0,-Et.z)],[yt(17,0,-Et.z),yt(Et.x,0,-Et.z),yt(Et.x,0,-3.3)],[yt(Et.x,0,3.3),yt(Et.x,0,Et.z),yt(Hs.half,0,Et.z)],[yt(-Hs.half,0,Et.z),yt(-Et.x,0,Et.z),yt(-Et.x,0,25)]];function Bh(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new En(n);return s.colorSpace=nn,s.anisotropy=8,s}var Mi={x0:-120,x1:120,z0:-60,z1:56};function u1(){let e=(Mi.x1-Mi.x0)*8,t=(Mi.z1-Mi.z0)*8,n=r=>(r-Mi.x0)*8,s=r=>(r-Mi.z0)*8;return Bh(e,t,r=>{let o=(a,c,l,h,u)=>{r.beginPath(),r.roundRect(a,c,l,h,u)};r.setLineDash([24,2.2*8]),r.lineWidth=1.1*8,r.strokeStyle="#94a0b4";for(let a of Object.values(Sn)){let[c,l]=a.box;o(n(a.at.x-c/2),s(a.at.z-l/2),c*8,l*8,32),r.stroke()}r.setLineDash([]),r.textAlign="center",r.textBaseline="middle",r.fillStyle="#5f6878",r.font="800 48px Poppins, Arial, sans-serif",r.fillText("BATTERY",n(-Et.x-32),s(0)),r.fillText("RESISTOR",n(0),s(-Et.z-15)),r.fillText("LED",n(Et.x+22),s(0)),r.fillText("SWITCH",n(0),s(Et.z+13)),r.font="800 64px Poppins, Arial, sans-serif",r.fillStyle="#e3262d",r.fillText("+",n(-Et.x-9),s(-24)),r.fillText("+",n(Et.x+9),s(-6)),r.fillStyle="#4b5361",r.fillText("\u2212",n(-Et.x-9),s(24)),r.fillText("\u2212",n(Et.x+9),s(6))})}var d1=()=>{let i=Bh(64,64,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,64,64),e.fillStyle="#dde2ea",e.beginPath(),e.arc(32,32,4.5,0,Math.PI*2),e.fill()});return i.wrapS=i.wrapT=_r,i.repeat.set(250,250),i},f1=(i,e)=>Bh(i*8,e*8,t=>{t.fillStyle="#eef1f6",t.beginPath(),t.roundRect(0,0,i*8,e*8,72),t.fill(),t.fillStyle="#9ca5b4",t.font="800 40px Poppins, Arial, sans-serif",t.textAlign="left",t.textBaseline="top",t.fillText("PARTS",40,30)}),Wd=class{constructor(e){this.pts=e,this.cum=[0];for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+e[t].distanceTo(e[t-1]))}get length(){return this.cum[this.cum.length-1]||0}at(e,t){let n=this.cum,s=n.length,r=n[s-1];e=(e%r+r)%r;let o=0,a=s-1;for(;a-o>1;){let c=o+a>>1;n[c]<=e?o=c:a=c}return t.lerpVectors(this.pts[o],this.pts[a],(e-n[o])/(n[a]-n[o]||1))}};function p1(i){let e=new Xe,t=new Xe;e.add(t);let n=8.2,s=46,r=i(Bh(1024,256,(u,d,f)=>{u.fillStyle="#1d1e23",u.fillRect(0,0,d,f),u.fillStyle="#ffc21a",u.fillRect(0,0,d,f*.3),u.fillStyle="#ff8303",u.fillRect(0,f*.3,d,f*.025),u.fillStyle="#ffffff",u.font="800 96px Poppins, Arial, sans-serif",u.textAlign="center",u.textBaseline="middle";for(let g=0;g<4;g++)u.save(),u.translate(d*(g+.5)/4,f*.66),u.rotate(Math.PI/2),u.fillText("9V",0,0),u.restore()}));r.wrapS=_r;let o=i(new At({map:r,roughness:.4,clearcoat:.6,clearcoatRoughness:.3})),a=new Me(i(new ln(n,n,s,48,1,!0)),o);t.add(a);let c=new Me(i(new ln(n,n,.8,48)),Os.metalSteel);c.position.y=s/2+.4,t.add(c);let l=new Me(i(new ln(3.4,3.6,3.2,32)),Os.metalSteel);l.position.y=s/2+2.4,t.add(l);let h=new Me(i(new ln(n-.4,n-.4,.8,48)),Os.metalSteel);return h.position.y=-s/2-.4,t.add(h),t.rotation.x=-Math.PI/2,{group:e,radius:n}}function m1(i,{theme:e="orange",still:t=!1,onEvent:n=()=>{}}={}){let s=Jn[e]??Jn.orange,r=Ii(i),o=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;r.setPixelRatio(Math.min(devicePixelRatio,2));let a=[],c=R=>(a.push(R),R),l=new wn;l.environment=r.env,l.environmentIntensity=.85;let h=new xn("#ffffff",1.6),u=new xn(s.rim,.5);h.position.set(-60,220,90),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=6,h.shadow.normalBias=.5,h.shadow.bias=-5e-4,Object.assign(h.shadow.camera,{left:-140,right:140,top:130,bottom:-130,near:20,far:500}),u.position.set(90,120,-140),l.add(new Xn("#ffffff","#ffe8d2",.6),h,u);let d=R=>R.traverse(X=>{X.isMesh&&(X.castShadow=!0)}),f=new Me(c(new mn(2e3,2e3)),c(new Lt({map:c(d1()),roughness:.9})));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,l.add(f);let g=new Me(c(new mn(Mi.x1-Mi.x0,Mi.z1-Mi.z0)),c(new Lt({map:c(u1()),transparent:!0,roughness:.8,depthWrite:!1})));g.rotation.x=-Math.PI/2,g.position.set((Mi.x0+Mi.x1)/2,.03,(Mi.z0+Mi.z1)/2),g.receiveShadow=!0,l.add(g);let v={};for(let[R,X]of Object.entries(Vd)){let[xe,se,ve,Ce]=X.panel,Ve=new Me(c(new mn(ve,Ce)),c(new Lt({map:c(f1(ve,Ce)),transparent:!0,roughness:.8,depthWrite:!1})));Ve.rotation.x=-Math.PI/2,Ve.position.set(xe+ve/2,.05,se+Ce/2),Ve.receiveShadow=!0,Ve.visible=!1,l.add(Ve),v[R]=Ve}let p="wide",m=Vd.wide,_=1,T=c(new Lt({color:"#2f3542",roughness:.5,emissive:"#ffb000",emissiveIntensity:0})),S=c(new ln(kd/2,kd/2,.6,24));for(let R of h1)for(let X=0;X<R.length;X++){let xe=new Me(S,T);if(xe.position.copy(R[X]).setY(.3),xe.receiveShadow=!0,l.add(xe),X===R.length-1)break;let se=R[X],ve=R[X+1],Ce=se.distanceTo(ve),Ve=new Me(c(new Vt(Ce,.6,kd)),T);Ve.position.copy(se).lerp(ve,.5).setY(.3),Ve.rotation.y=-Math.atan2(ve.z-se.z,ve.x-se.x),Ve.receiveShadow=!0,l.add(Ve)}let A=c(new ln(3.1,3.1,.9,28)),b=[];for(let[R,X]of Object.entries(Sn))for(let xe of X.gap){let se=new Me(A,c(new Lt({color:"#d4d8dd",metalness:1,roughness:.3,emissive:"#22c55e",emissiveIntensity:0})));se.position.copy(xe).setY(.45),l.add(se),b.push({m:se,id:R,flash:0})}for(let R of Object.values(Sn)){let[X,xe]=R.box;R.glow=c(new Bt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));let se=new Me(c(new mn(X+4,xe+4)),R.glow);se.rotation.x=-Math.PI/2,se.position.copy(R.at).setY(.08),l.add(se),R.on=0,R.want=0,R.near=0}let x={closed:!1,angle:.95,glow:0,busy:!1},w=new Xe;w.position.copy(Hs.at),l.add(w);let D=new Me(c(new hn(30,2.4,9,3,1)),c(new At({color:"#ffffff",roughness:.45,clearcoat:.4})));D.position.y=1.2,w.add(D);let P=c(new hn(3.2,7,4.2,2,.6)),O=new Me(P,Os.metalSteel);O.position.set(-Hs.half,5.5,0),w.add(O);let k=new Me(P,Os.metalSteel);k.position.set(Hs.half,5.5,0),w.add(k);let B=new Xe;B.position.set(-Hs.half,7.6,0),w.add(B);let I=new Me(c(new hn(Hs.half*2+2,1.1,2.6,2,.4)),Os.metalAluminium);I.position.x=Hs.half,B.add(I);let W=c(new At({color:"#e3262d",roughness:.35,clearcoat:.6,emissive:"#ff6a4a",emissiveIntensity:0})),ce=new Me(c(new os(2.2,5,8,20)),W);ce.rotation.z=Math.PI/2,ce.position.set(Hs.half*2+4.5,0,0),B.add(ce);let Q=new Me(c(new Vt(46,30,22)),c(new Bt({visible:!1})));Q.position.set(3,10,0),w.add(Q),d(w);let de={},te=c(new gn(1,12,10)),le=c(new Bt({visible:!1}));function ye(R,X,xe,se,ve){let Ce=new Xe;Ce.add(X),l.add(Ce);let Ve=new Me(te,le);Ve.scale.setScalar(xe),Ve.position.y=4,Ce.add(Ve);let De={id:R,g:Ce,obj:X,grab:Ve,placedTurn:se,trayTurn:ve,state:"tray",pos:m[R].clone(),turn:ve,hover:0,pop:0,bob:Math.random()*6};return de[R]=De,De}let ke=p1(c);ke.group.position.y=ke.radius,d(ke.group),ye("battery",ke.group,26,0,Math.PI/2);let pe=(()=>{let R=ll(470,34/(2.54*Gd));return R.group.scale.setScalar(Gd),R.group.position.y=1.25*Gd,d(R.group),R})();ye("resistor",pe.group,22,0,0);let Le=()=>{let R=ol("red");return R.group.scale.setScalar(c1),R.group.position.y=1.2,d(R.group),R.group.traverse(X=>{X.isMesh&&X.geometry?.parameters?.height>=20&&(X.scale.y=.06)}),R},He=Le();ye("led",He.group,20,-Math.PI/2,-Math.PI/2);let Be=new ls("#ff3b2e",0,110,1.6);Be.position.set(Et.x,26,0),l.add(Be);let Pe=new Me(c(new Cs(14,16.5,48)),c(new Bt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})));Pe.rotation.x=-Math.PI/2,Pe.position.y=.12,l.add(Pe);let Je=R=>{R.g.position.copy(R.pos),R.g.rotation.y=R.turn,R.g.scale.setScalar(1+.07*R.hover+.1*R.pop)};Object.values(de).forEach(Je);let St=new Wd([yt(-Et.x,0,-25),yt(-Et.x,0,-Et.z),yt(Et.x,0,-Et.z),yt(Et.x,0,Et.z),yt(-Et.x,0,Et.z),yt(-Et.x,0,25),yt(-Et.x,0,-25)].map(R=>R.setY(1.6))),ze=54,Ne=c(new Bt({color:"#ffc21a",toneMapped:!1,transparent:!0})),Ye=new Vn(c(new gn(1.25,12,10)),Ne,ze);Ye.frustumCulled=!1,Ye.visible=!1,l.add(Ye);let me=new Yt,_e=yt(),Re=!1,Fe=null,Ae=null,qe=0,We=!1,nt=!1,ut=!1,Ke=R=>de[R].state==="in",G=()=>Ho.every(Ke);function Nt(){let R=[{kind:"switch",id:"sw",a:"S1",b:"S2",closed:x.closed},{kind:"wire",id:"l1",a:"P",b:"RA"},{kind:"wire",id:"l2",a:"RB",b:"LA"},{kind:"wire",id:"l3",a:"LK",b:"S1"},{kind:"wire",id:"l4",a:"S2",b:"N"}];return Ke("battery")&&R.push({kind:"battery",id:"bat",pos:"P",neg:"N",volts:9,internalOhms:1.8}),Re?R.push({kind:"wire",id:"skip",a:"RA",b:"RB"}):Ke("resistor")&&R.push({kind:"resistor",id:"r",a:"RA",b:"RB",ohms:470,ratingW:.25}),Ke("led")&&R.push({kind:"led",id:"led",anode:"LA",cathode:"LK",color:"red"}),R}let ct=R=>{Fe=new el(Nt(),R),Ae=Fe.solve()},st=[],be=(R,X,xe)=>{st.push({t:0,dur:R,fn:X,done:xe})},V=(R,X)=>be(R,()=>{},X);function q(R){let X=Sn[R.id],xe=R.pos.clone(),se=X.at.clone().setY(10),ve=R.turn;R.state="fly",be(.16,Ce=>{let Ve=zd(Ce);R.pos.lerpVectors(xe,se,Ve),R.turn=ve+(R.placedTurn-ve)*Ve},()=>be(.12,Ce=>{R.pos.lerpVectors(se,X.at,im(Ce))},()=>{R.pos.copy(X.at),R.turn=R.placedTurn,R.state="in",R.pop=1,X.want=0,b.filter(Ce=>Ce.id===R.id).forEach(Ce=>{Ce.flash=1}),je(.7),ct(Fe.getState()),n("placed",R.id),G()&&!ut&&(ut=!0,V(.4,()=>n("ready")))}))}function ee(R){let X=Sn[R.id],xe=R.pos.clone(),se=X.at.clone().setY(10),ve=R.turn;R.state="fly",X.want=1,be(.6,Ce=>{let Ve=nm(Ce);R.pos.lerpVectors(xe,se,Ve),R.pos.y+=22*Math.sin(Math.PI*Ce),R.turn=ve+(R.placedTurn-ve)*Ve},()=>q(R))}function E(R){let X=R.pos.clone(),xe=m[R.id].clone(),se=R.turn;R.state="fly",be(.45,ve=>{let Ce=zd(ve);R.pos.lerpVectors(X,xe,Ce),R.pos.y+=12*Math.sin(Math.PI*ve),R.turn=se+(R.trayTurn-se)*Ce},()=>{R.state="tray"})}function M(R=!x.closed){if(!G()||x.busy||nt)return;x.busy=!0;let X=x.angle,xe=R?0:.95;be(.24,se=>{x.angle=X+(xe-X)*(R?im(se):zd(se))},()=>{x.angle=xe,x.closed=R,x.busy=!1,je(R?.9:.4),ct(Fe.getState()),n("switch",R?"on":"off")})}let F=new wr,fe=new Ie,$=new wi(yt(0,1,0),0),ge=yt(),he=R=>{let X=i.getBoundingClientRect();fe.set((R.clientX-X.left)/X.width*2-1,1-(R.clientY-X.top)/X.height*2),F.setFromCamera(fe,ae)},U=(R=0)=>($.constant=-R,F.ray.intersectPlane($,ge)?ge:null),H={x:0,y:0},J=null,C=null,ie=null,re=null;function Ee(){for(let R of Object.values(de))if(R.state==="tray"&&F.intersectObject(R.grab).length)return{kind:"part",p:R};return G()&&!nt&&F.intersectObject(Q).length?{kind:"switch"}:null}let Se=(R,X)=>{let xe=null,se=1e9;for(let[ve,Ce]of Object.entries(Sn)){if(Ke(ve))continue;let Ve=Math.hypot((R-Ce.at.x)/(Ce.box[0]/2+10),(X-Ce.at.z)/(Ce.box[1]/2+10));Ve<se&&(se=Ve,xe=ve)}return xe&&se<1?xe:null};function we(R){if(!t&&(he(R),ie={x:R.clientX,y:R.clientY,moved:0},re=Ee(),re?.kind==="part")){let X=re.p;X.state="drag",C={p:X,to:X.pos.clone().setY(14),over:null},Sn[X.id].want=1,i.setPointerCapture(R.pointerId),i.style.cursor="grabbing",n("grab",X.id)}}function Ze(R){let X=i.getBoundingClientRect();if(H.x=Bo((R.clientX-X.left)/X.width*2-1,-1,1),H.y=Bo((R.clientY-X.top)/X.height*2-1,-1,1),ie&&(ie.moved=Math.max(ie.moved,Math.hypot(R.clientX-ie.x,R.clientY-ie.y))),he(R),C){let xe=U(8);if(!xe)return;let se=Bo(xe.x,-160,160),ve=Bo(xe.z,-90,100),Ce=Se(se,ve),Ve=Ce===C.p.id;C.to.set(Ve?Sn[Ce].at.x:se,Ve?7:14,Ve?Sn[Ce].at.z:ve),Ve&&C.over!==Ce&&n("near",C.p.id),C.over=Ce,Sn[C.p.id].near=Ve?1:0;return}R.pointerType!=="touch"&&(J=t?null:Ee(),i.style.cursor=J?J.kind==="part"?"grab":"pointer":"")}function ue(R){let X=!ie||ie.moved<6;if(ie=null,C){let{p:se,over:ve}=C;C=null,i.style.cursor="",Sn[se.id].near=0,ve===se.id?q(se):X?ee(se):(Sn[se.id].want=0,E(se),ve?n("wrong",ve):n("drop",se.id));return}if(!X||!re)return;he(R);let xe=Ee();xe?.kind===re.kind&&(xe.kind==="switch"&&M(),re=null)}function z(){C||(J=null,i.style.cursor="")}i.addEventListener("pointerdown",we),i.addEventListener("pointermove",Ze),i.addEventListener("pointerup",ue),i.addEventListener("pointercancel",ue),i.addEventListener("pointerleave",z);let ae=new Zt(24,1,1,4e3),K=yt(),ne=yt(),Ge=yt(0,1,0),rt=yt(),wt=yt(),Rt=yt(),Ht=null,Qt=!1,$t=()=>Object.values(de).some(R=>R.state!=="in");function rn(){let R=[[or.x0,or.z0],[or.x1,or.z0],[or.x0,or.z1],[or.x1,or.z1]];if($t()){let[ft,tt,pt,dt]=m.panel;R.push([ft,tt],[ft+pt,tt],[ft,tt+dt],[ft+pt,tt+dt])}let X=R.map(([ft,tt])=>yt(ft,0,tt)),xe=new li;X.forEach(ft=>xe.expandByPoint(ft));let se=xe.getCenter(yt()).setY(0),ve=(Qt?62:55)*Math.PI/180;ne.set(0,Math.sin(ve),Math.cos(ve));let Ce=Math.tan(ae.fov*Math.PI/360)*.95,Ve=Ce*ae.aspect*.97,De=40,$e=5e3;for(let ft=0;ft<30;ft++){let tt=(De+$e)/2;ae.position.copy(se).addScaledVector(ne,tt),ae.lookAt(se),ae.updateMatrixWorld(),X.every(dt=>{K.copy(dt).applyMatrix4(ae.matrixWorldInverse);let Ut=-K.z;return Ut>0&&Math.abs(K.x)/Ut<=Ve&&Math.abs(K.y)/Ut<=Ce})?$e=tt:De=tt}return{look:se,pos:se.clone().addScaledVector(ne,$e)}}let oe={pos:yt(),look:yt(),vp:yt(),vl:yt(),lean:yt(),vlean:yt(),dolly:0,shake:0,set:!1,focus:null,focusUntil:0},Te=(R,X,xe,se,ve)=>{for(let Ce=0,Ve=Math.ceil(ve/.008);Ce<Ve;Ce++){let De=ve/Ve;X.addScaledVector(K.copy(xe).sub(R).multiplyScalar(se*se).addScaledVector(X,-2*se),De),R.addScaledVector(X,De)}},je=(R=1)=>{o||(oe.shake=Math.max(oe.shake,R))},mt=(R,X)=>{oe.focus=R.clone(),oe.focusUntil=Xt+X};function gt(){let R=i.clientWidth,X=i.clientHeight;if(!R||!X)return;r.setSize(R,X,!1),ae.aspect=R/X,Qt=ae.aspect<1.25;let xe=Qt?"tall":"wide";if(xe!==p||!v[xe].visible){p=xe,m=Vd[xe],v.wide.visible=xe==="wide",v.tall.visible=xe==="tall";for(let se of Object.values(de))se.state==="tray"&&se.pos.copy(m[se.id])}ae.fov=Qt?28:22,ae.updateProjectionMatrix(),Ht=rn(),oe.set||(oe.set=!0,oe.look.copy(Ht.look),oe.pos.copy(Ht.pos),o||oe.pos.sub(Ht.look).multiplyScalar(1.3).applyAxisAngle(Ge,.3).add(Ht.look)),it(0)}function it(R){Rt.set(0,0,0);let X=0;if(C?(Rt.copy(C.p.pos).sub(Ht.look).multiplyScalar(.12),X=.06):oe.focus&&Xt<oe.focusUntil?(Rt.copy(oe.focus).sub(Ht.look).multiplyScalar(.3),X=.16):J?.kind==="part"&&(Rt.copy(J.p.pos).sub(Ht.look).multiplyScalar(.04),X=.02),Rt.y=0,o&&(Rt.multiplyScalar(.3),X*=.3),R>0&&(Te(oe.lean,oe.vlean,Rt,3,R),oe.dolly+=(X-oe.dolly)*(1-Math.exp(-3.5*R)),Te(oe.look,oe.vl,Ht.look,o?6:2.4,R),Te(oe.pos,oe.vp,Ht.pos,o?6:2.4,R)),wt.copy(oe.look).add(oe.lean),rt.copy(oe.pos).sub(oe.look).multiplyScalar(1-oe.dolly),o||rt.applyAxisAngle(Ge,.018*Math.sin(Xt*.3)+H.x*.03),ae.position.copy(wt).add(rt),oe.shake>.001){let se=oe.shake*.8;ae.position.x+=se*Math.sin(Xt*47),ae.position.z+=se*Math.sin(Xt*39+1),oe.shake*=Math.exp(-9*R)}ae.lookAt(wt);let xe=rt.length();ae.near=xe/10,ae.far=xe*4,ae.updateProjectionMatrix(),ae.updateMatrixWorld()}let Xt=0,bn=0,Bn=0;function Si(R){Xt+=R;for(let De=st.length-1;De>=0;De--){let $e=st[De];$e.t+=R;let ft=Math.min(1,$e.t/$e.dur);$e.fn(ft),ft>=1&&(st.splice(De,1),$e.done?.())}for(let De of Object.values(de)){De.state==="drag"&&(De.pos.lerp(C.to,1-Math.exp(-18*R)),De.turn+=((C.over===De.id?De.placedTurn:De.trayTurn)-De.turn)*(1-Math.exp(-10*R))),De.state==="tray"&&!o&&(De.pos.y=1.2*Math.max(0,Math.sin(Xt*2.6+De.bob))**2);let $e=J?.kind==="part"&&J.p===De||De.state==="drag"?1:0;De.hover+=($e-De.hover)*(1-Math.exp(-12*R)),De.pop=Math.max(0,De.pop-R*4),Je(De)}let X=$t();(X?1:0)!==Math.round(_)&&(_===0||_===1)&&(Ht=rn()),_+=((X?1:0)-_)*(1-Math.exp(-4*R)),Math.abs(_-(X?1:0))<.01&&(_=X?1:0),v[p].material.opacity=_;let xe=C?null:Ho.find(De=>de[De].state==="tray");Pe.material.opacity=xe?.55+.35*Math.sin(Xt*4):Math.max(0,Pe.material.opacity-R*3),xe&&(Pe.position.x=de[xe].pos.x,Pe.position.z=de[xe].pos.z,Pe.scale.setScalar(1+.08*Math.sin(Xt*4)));for(let De of Ho)!C&&Sn[De].want<1&&(Sn[De].want=De===xe?.6:0);for(let De of Object.values(Sn))De.on+=(De.want-De.on)*(1-Math.exp(-8*R)),De.glow.opacity=De.on*(.1+.07*Math.sin(Xt*5)+.2*De.near);for(let De of b)De.flash=Math.max(0,De.flash-R*2.2),De.m.material.emissiveIntensity=De.flash*1.4;B.rotation.z=x.angle;let se=ut&&!x.closed&&!nt;x.glow+=((se?1:0)-x.glow)*(1-Math.exp(-6*R)),W.emissiveIntensity=x.glow*(.3+.35*Math.sin(Xt*6)),w.scale.setScalar(1+.05*(J?.kind==="switch"?1:0)+.03*x.glow*Math.max(0,Math.sin(Xt*6))),Ae=Fe.step(R);let ve=Ae.elements.led,Ce=ve&&!ve.damaged?ve.brightness??0:0;qe+=(Ce-qe)*(1-Math.exp(-(Ce>qe?7:12)*R)),He.setState({brightness:qe,damaged:!!ve?.damaged}),He.update(R),Be.intensity=qe*3200,Ae.events.some(De=>De.id==="led"&&De.kind==="pop")&&!nt&&(nt=!0,je(1.4),mt(Sn.led.at,2),n("pop")),!We&&Ce>.3&&!Re&&(We=!0,je(.5),mt(Sn.led.at,1.6),n("lit"));let Ve=ve&&!ve.damaged?ve.current:0;if(bn+=((Ve>.002?1:0)-bn)*(1-Math.exp(-5*R)),T.emissiveIntensity=bn*.6,Ye.visible=bn>.02,Ne.opacity=bn,Ye.visible){Bn=(Bn+R*.06*Bo(Ve/.015,.3,3))%1;for(let De=0;De<ze;De++)St.at((Bn+De/ze)*St.length,_e),me.position.copy(_e),me.scale.setScalar(.85+.2*Math.sin(Xt*6+De)),me.updateMatrix(),Ye.setMatrixAt(De,me.matrix);Ye.instanceMatrix.needsUpdate=!0}it(R),l.updateMatrixWorld(!0)}let Di=0,Oe=!1,Z=0,_t=!0,ot=R=>{let X=Bo((R-Di)/1e3,0,.05);Di=R,r.ready&&Si(X),r.render(l,ae),Oe&&(Z=requestAnimationFrame(ot))},y=()=>{let R=_t&&!document.hidden;R!==Oe&&(Oe=R,cancelAnimationFrame(Z),R&&(Di=performance.now(),Z=requestAnimationFrame(ot)))},L=new ResizeObserver(()=>{gt(),r.render(l,ae)}),j=new IntersectionObserver(R=>{_t=R[R.length-1].isIntersecting,y()});ct(),gt(),Si(0),r.render(l,ae),r.softStart(l,ae),L.observe(i),j.observe(i),document.addEventListener("visibilitychange",y),y();let Y=null;return{get stage(){return Ho.find(R=>!Ke(R))??(x.closed?"done":"switch")},get ready(){return r.ready},get reading(){let R=Ae?.elements.led;return{ma:R?R.current*1e3:0,lit:qe>.3,popped:nt}},auto(){let R=Ho.find(X=>de[X].state==="tray");R?ee(de[R]):G()&&!x.closed&&M(!0)},nudge(){let R=Ho.find(X=>de[X].state==="tray");R&&(Sn[R].want=1,de[R].pop=1)},skip(){if(!We||Re||nt||!x.closed)return;Re=!0;let R=de.resistor,X=R.pos.clone();R.state="fly",be(.6,se=>{R.pos.copy(X).add(yt(-26*nm(se),46*Math.sin(Math.PI*se*.8)+10*se,-18*se)),R.turn=se*2.4},()=>{R.g.visible=!1});let xe=sl("yellow",Sn.resistor.gap[0].clone(),Sn.resistor.gap[1].clone());d(xe.group),l.add(xe.group),xe.group.position.y=40,Y=xe,V(.45,()=>be(.28,se=>{xe.group.position.y=40*(1-se*se)},()=>{xe.group.position.y=0,je(.5),ct(Fe.getState())}))},fix(){if(!Re)return;Re=!1,nt=!1,We=!1,qe=0;let R=Y;Y=null,be(.3,ve=>{R.group.position.y=40*ve*ve},()=>R.dispose());let X=de.led,xe=He;He=Le(),X.g.remove(xe.group),xe.dispose(),X.g.add(He.group),X.obj=He.group,X.pos.y=60,be(.4,ve=>{X.pos.y=60*(1-ve*ve)},()=>{X.pos.y=0,X.pop=1});let se=de.resistor;se.g.visible=!0,se.turn=se.placedTurn,se.pos.copy(Sn.resistor.at).setY(60),mt(Sn.resistor.at.clone().lerp(Sn.led.at,.5),1.6),V(.3,()=>be(.35,ve=>{se.pos.y=60*(1-ve*ve)},()=>{se.pos.y=0,se.state="in",se.pop=1,je(.6),ct({...Fe.getState(),damaged:{},heat:{}}),We=!0,n("fixed")}))},flow(){},destroy(){_t=!1,y(),L.disconnect(),j.disconnect(),document.removeEventListener("visibilitychange",y),i.removeEventListener("pointerdown",we),i.removeEventListener("pointermove",Ze),i.removeEventListener("pointerup",ue),i.removeEventListener("pointercancel",ue),i.removeEventListener("pointerleave",z),pe.dispose(),He.dispose(),Y?.dispose(),a.forEach(R=>R.dispose?.()),r.dispose()}}}var sm={battery:{make:()=>Hd(),yaw:.5,pitch:.32,zoom:1.02},led:{make:()=>ol("red"),yaw:.6,pitch:.22,zoom:1.08},resistor:{make:()=>ll(470,4),yaw:.35,pitch:.5,zoom:.96},wire:{make:()=>sl("red",new N(-13,0,0),new N(13,0,0)),yaw:.3,pitch:.38,zoom:1},button:{make:()=>Bd("black"),yaw:.5,pitch:.55,zoom:1.05}};function g1(i=320,e=Object.keys(sm)){let t={};for(let n of e){let s=sm[n];if(!s)continue;let r=s.make(),o=new wn;o.environmentIntensity=.95;let a=new xn("#ffffff",1.3);a.position.set(-1,2.2,1.6);let c=new Xn("#ffffff","#ffe2c4",.5);o.add(r.group,a,c),r.group.updateMatrixWorld(!0);let l=new li().setFromObject(r.group),h=l.getBoundingSphere(new Ai),u=new Zt(24,1,.1,5e3),d=h.radius/Math.sin(12*Math.PI/180)/s.zoom;u.position.set(Math.sin(s.yaw)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.yaw)*Math.cos(s.pitch)).multiplyScalar(d).add(h.center),u.lookAt(h.center),u.near=d/20,u.far=d*4,u.updateProjectionMatrix(),t[n]=T0(o,u,i,i),r.dispose()}return t}var x1=[[0,-1],[.5,-.9],[.84,-.5],[.92,0],[.86,.4],[.74,.78],[.46,.56],[.34,.92],[.02,1.5],[-.22,.98],[-.5,.56],[-.76,.22],[-.9,-.12],[-.84,-.5],[-.5,-.9]];function ar(i=88,e=12){let t=new Dn(x1.map(([u,d])=>new N(u,d,0)),!0,"centripetal").getPoints(i).slice(0,i),n=[],s=[],r=-.3,o=(u,d)=>{let f=Math.sin(d/e*Math.PI/2),g=Math.cos(d/e*Math.PI/2);for(let v of t)n.push(v.x*f,r+(v.y-r)*f,u*.5*g*(1-.35*Math.max(0,f*v.y)))};n.push(0,r,.5);for(let u=1;u<=e;u++)o(1,u);for(let u=e-1;u>=1;u--)o(-1,u);n.push(0,r,-.5);let a=e*2-1,c=n.length/3-1,l=(u,d)=>1+u*i+d%i;for(let u=0;u<i;u++){s.push(0,l(0,u),l(0,u+1),c,l(a-1,u+1),l(a-1,u));for(let d=0;d<a-1;d++)s.push(l(d,u),l(d+1,u),l(d+1,u+1),l(d,u),l(d+1,u+1),l(d,u+1))}let h=new kt;return h.setAttribute("position",new vt(n,3)),h.setIndex(s),h.computeVertexNormals(),h.userData.rest=Float32Array.from(n),h}function lr(i,e,t){let n=i.attributes.position.array,s=i.userData.rest;for(let r=0;r<n.length;r+=3){let o=s[r],a=s[r+1],c=Math.max(0,(a+.85)/2.35),l=c*c*t;n[r]=o*(1+.05*t*Math.sin(e*5+a*2.5))+l*(.3*Math.sin(e*4.2-a*2.6)+.12*Math.sin(e*9.1-a*5+o*3)),n[r+1]=a+l*(.16*Math.sin(e*6.3+o*4.5)+.08*Math.sin(e*11+o*7)),n[r+2]=s[r+2]+l*.1*Math.sin(e*5-a*3)}i.attributes.position.needsUpdate=!0,i.computeVertexNormals()}var hr=(i,e,t)=>Math.max(e,Math.min(t,i)),Kn=i=>i*i*(3-2*i),cr=(i,e,t)=>i+(e-i)*t,ui=(i,e,t)=>hr((i-e)/(t-e),0,1),y1=i=>1+2.7*(i-1)**3+1.7*(i-1)**2,Pt=(i=0,e=0,t=0)=>new N(i,e,t),Jt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},zs=["#ff2a4d","#ff7a00","#ffcc00","#22c55e","#0ea5ff","#4f46e5","#a43cf5"],zo=10,ps=1.15,Ei=Pt(0,1,0),Hh=(i,e)=>new At({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function cl(i=1,e=.28){let t=new hi;for(let n=0;n<8;n++){let s=n/8*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function Xd(i=1,e=.46){let t=new hi;for(let n=0;n<10;n++){let s=n/10*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function _1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(90,58,36,1)"),t.addColorStop(.45,"rgba(90,58,36,.55)"),t.addColorStop(1,"rgba(90,58,36,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new En(i)}var qd=class extends ci{constructor(e){super(),this.r=e}getPoint(e,t=new N){let n=Math.PI*(1-e);return t.set(Math.cos(n)*this.r,Math.sin(n)*this.r,0)}};function hl(i=260,e=8){let t=zs.length,n=i*t*e,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n*3),a=[],c=new Ue;for(let w=0;w<i;w++)for(let D=0;D<t;D++){c.set(zs[D]);for(let P=0;P<e;P++){let O=(w*t+D)*e+P;o.set([c.r,c.g,c.b],O*3)}}for(let w=0;w<i-1;w++)for(let D=0;D<t;D++)for(let P=0;P<e;P++){let O=(w*t+D)*e,k=((w+1)*t+D)*e,B=(P+1)%e;a.push(O+P,k+P,k+B,O+P,k+B,O+B)}let l=new kt;l.setAttribute("position",new Mn(s,3).setUsage(wo)),l.setAttribute("normal",new Mn(r,3).setUsage(wo)),l.setAttribute("color",new Mn(o,3)),l.setIndex(a),l.setDrawRange(0,0);let h=new At({vertexColors:!0,roughness:.3,clearcoat:.35,clearcoatRoughness:.25,specularIntensity:.4,emissive:"#ffffff",emissiveIntensity:.42,toneMapped:!1});h.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive * vColor.rgb;")};let u=new Me(l,h);u.frustumCulled=!1;let d=[],f=Pt(),g=Pt(),v=Pt(),p=Pt(),m=Pt(),_=Pt(),T=Array.from({length:e},(w,D)=>Math.cos(D/e*Math.PI*2)),S=T.map((w,D)=>Math.sin(D/e*Math.PI*2)),A=.12,b=.9,x=null;return{mesh:u,set(w,D){A=w,b=D},thick(w){A=w},clear(){d.length=0,x=null,l.setDrawRange(0,0)},lay(w,D,P,O,k){let B=d[0],I=de=>{let te=_.copy(D).normalize(),le=new N().subVectors(P,de).normalize().cross(te);le.lengthSq()<1e-4&&le.copy(x??Pt(1,0,0)),le.normalize(),(x?le.dot(x)<0:le.y<0)&&le.negate(),x=le,d.unshift({p:de.clone(),side:le,t:O,w:A}),d.length>i&&(d.length=i)};if(!B){I(w);return}let W=B.p.distanceTo(w);if(W<k)return;let ce=Math.min(12,Math.floor(W/k)),Q=B.p.clone();for(let de=1;de<=ce;de++)I(m.lerpVectors(Q,w,de/ce))},update(w){for(;d.length&&w-d[d.length-1].t>b;)d.pop();let D=d.length;if(D<2){l.setDrawRange(0,0);return}for(let P=0;P<D;P++){let O=d[Math.max(0,P-1)].p,k=d[Math.min(D-1,P+1)].p;f.subVectors(O,k),f.lengthSq()<1e-8&&f.copy(Ei),f.normalize(),v.crossVectors(d[P].side,f).normalize(),g.crossVectors(f,v).normalize();let B=(w-d[P].t)/b,I=d[P].w*Kn(hr(1-B,0,1))*Kn(Math.min(1,(P+1)/4)),W=I*.62;for(let ce=0;ce<zs.length;ce++){m.copy(d[P].p).addScaledVector(g,(3-ce)*I*1.04);for(let Q=0;Q<e;Q++){p.copy(g).multiplyScalar(T[Q]).addScaledVector(v,S[Q]);let de=((P*zs.length+ce)*e+Q)*3;s[de]=m.x+p.x*W,s[de+1]=m.y+p.y*W,s[de+2]=m.z+p.z*W,r[de]=p.x,r[de+1]=p.y,r[de+2]=p.z}}}l.attributes.position.needsUpdate=!0,l.attributes.normal.needsUpdate=!0,l.setDrawRange(0,(D-1)*zs.length*e*6)},get alive(){return d.length>1}}}function ks(i,e,t,{colors:n,gravity:s=0,drag:r=0,face:o=!1}={}){let a=new Vn(i,e,t);a.frustumCulled=!1,a.count=t;let c=new Ue,l=new Yt,h=new qt,u=new qt,d=Pt(0,0,1),f=Array.from({length:t},(m,_)=>(n&&a.setColorAt(_,c.set(n[_%n.length])),{on:!1,p:Pt(),v:Pt(),r:Pt(),w:Pt(),age:0,life:1,s:1}));n&&(a.instanceColor.needsUpdate=!0);let g=0,v=0,p=()=>{l.position.set(0,0,0),l.scale.setScalar(0),l.updateMatrix();for(let m=0;m<t;m++)a.setMatrixAt(m,l.matrix);a.instanceMatrix.needsUpdate=!0};return p(),{mesh:a,emit(m,_,{life:T=1,s:S=1,spin:A=4}={}){let b=f[g];g=(g+1)%t,b.on=!0,b.p.copy(m),b.v.copy(_),b.age=0,b.life=T,b.s=S,b.r.set(Jt(g*3.1)*6,Jt(g*5.7)*6,Jt(g*7.3)*6),b.w.set((Jt(g)-.5)*A*2,(Jt(g+9)-.5)*A*2,(Jt(g+19)-.5)*A*2)},update(m,_,T){v=0;for(let S=0;S<t;S++){let A=f[S];if(!A.on)continue;if(A.age+=m,A.age>=A.life){A.on=!1,l.scale.setScalar(0),l.updateMatrix(),a.setMatrixAt(S,l.matrix);continue}v++,A.v.y-=s*m,A.v.multiplyScalar(Math.exp(-r*m)),A.p.addScaledVector(A.v,m),A.r.addScaledVector(A.w,m);let b=A.age/A.life,x=A.s*Math.min(1,A.age*14)*(b>.7?1-Kn((b-.7)/.3):1);l.position.copy(A.p),l.scale.setScalar(Math.max(1e-4,x)),o?(u.setFromAxisAngle(d,A.r.z),l.quaternion.copy(_.quaternion).multiply(u)):l.rotation.set(A.r.x,A.r.y,A.r.z),l.updateMatrix(),a.setMatrixAt(S,l.matrix)}a.instanceMatrix.needsUpdate=!0},clear(){f.forEach(m=>{m.on=!1}),p(),v=0},get live(){return v}}}function v1(i,{theme:e="orange",onEvent:t}={}){let n=Jn[e],s=Ii(i);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new wn;r.environment=s.env,r.environmentIntensity=.55;let o=new xn("#ffffff",2.1),a=new xn(n.rim,1.1);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(new Xn("#ffffff","#ffd2a8",.85),o,a);let c=ji();c.theme(e,!0);let l=new Xe,h=new Xe,u=new Xe;l.add(h),h.add(u),u.position.y=-ps,u.add(c.object),r.add(l),l.visible=!1;let d=ar(40,6),f=["#ff4a10","#ff9d00","#ffe26a"].map(ue=>Hh(new Ue(ue).multiplyScalar(.45),{emissive:ue,emissiveIntensity:.65,clearcoat:0})),g=[-.24,.24].map(ue=>{let z=new Xe;return z.position.set(ue,.02,.04),[1,.66,.38].forEach((ae,K)=>{let ne=new Me(d,f[K]);ne.scale.setScalar(ae),ne.position.set(0,(1-ae)*.9,.01*K),ne.rotation.z=Math.PI,z.add(ne)}),u.add(z),z}),v=hl();r.add(v.mesh);let p=new Hi(cl(1,.26)),m=ks(p,new Bt({toneMapped:!1,side:cn}),240,{colors:["#ffffff","#ffd23a",...zs,"#ffd23a"],drag:2.2,face:!0}),_=new as(Xd(1,.48),{depth:.3,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3});_.center();let T=ks(_,Hh("#ffc21a",{emissive:"#ff9d00",emissiveIntensity:.25,metalness:.15}),40,{gravity:9,drag:1.2}),S=ks(new Vt(1,.55,.06),new Lt({roughness:.45,side:cn,toneMapped:!1}),260,{colors:zs,gravity:7,drag:2.4}),A=ks(new _o(1,3),new Lt({color:"#efe9e4",roughness:1}),40,{drag:3.5});[m,T,S,A].forEach(ue=>r.add(ue.mesh));let b=new Xe;r.add(b),b.visible=!1,zs.forEach((ue,z)=>{let ae=new Me(new Wn(1+z*.07,.034,10,96),Hh(ue,{clearcoat:.6}));b.add(ae)});let x=new Xe;r.add(x),x.visible=!1;let w=zs.map((ue,z)=>{let ae=new Me(new ti(new qd(3.15-z*.2),96,.105,12),Hh(ue,{clearcoat:.7,clearcoatRoughness:.15}));return x.add(ae),ae}),D=w[0].geometry.index.count,P=new Me(new Hi(Xd(1,.62)),new Bt({color:"#ffd84a",toneMapped:!1,transparent:!0,depthWrite:!1})),O=new Me(new Hi(Xd(.62,.6)),new Bt({color:"#ffffff",toneMapped:!1,transparent:!0,depthWrite:!1}));O.position.z=.01,P.add(O),r.add(P),P.visible=!1;let k=new Me(p,new Bt({color:"#ffc21a",toneMapped:!1,side:cn})),B=new Me(p,new Bt({color:"#ffffff",toneMapped:!1,side:cn}));B.scale.setScalar(.55),B.position.z=.01,k.add(B),r.add(k),k.visible=!1;let I=new Me(new mn(1,1),new Bt({map:_1(),transparent:!0,depthWrite:!1,opacity:0}));I.renderOrder=-1,r.add(I);let W=new Zt(30,1,.1,400),ce=zo/2/Math.tan(15*Math.PI/180),Q=1,de=1,te=.01,le=5;function ye(){Q=i.clientWidth,de=i.clientHeight,!(!Q||!de)&&(s.setSize(Q,de,!1),W.aspect=Q/de,te=zo/de,le=zo/2*W.aspect,W.position.set(0,0,ce),W.lookAt(0,0,0),W.updateProjectionMatrix(),W.updateMatrixWorld())}let ke=(ue,z)=>Pt((ue-Q/2)*te,(de/2-z)*te,0),Qe=new Zt(22,1,.1,60);Fr(Qe);function pe(ue){let z=Qt=>{let $t=Pt(0,Qt,0).project(Qe);return[ue.left+($t.x+1)/2*ue.width,ue.top+(1-$t.y)/2*ue.height]},[ae,K]=z(0),[,ne]=z(ps*2),Ge=(K-ne)/(ps*2)*te,rt=ke(ae,K),wt=rt.clone().addScaledVector(Ei,ps*Ge),Rt=Pt(0,ps,0).sub(Qe.position).normalize(),Ht=wt.clone().sub(W.position).normalize();return{feet:rt,mid:wt,s:Ge,align:new qt().setFromUnitVectors(Rt,Ht)}}let Le=new qt,He=new bt,Be=Pt(),Pe=Pt(),Je=Pt(),St=Pt(0,0,1);function ze(ue,z,ae,K,ne){let Ge=ue.clone();Ge.z*=.35,Ge.lengthSq()<1e-6&&Ge.copy(Ei),Ge.normalize(),Pe.copy(Ei).lerp(Ge,z).normalize(),Je.subVectors(W.position,l.position).normalize(),Je.addScaledVector(Pe,-Je.dot(Pe)),Je.lengthSq()<.001&&Je.copy(St),Je.normalize(),St.copy(Je),Be.crossVectors(Pe,Je).normalize(),Je.crossVectors(Be,Pe),Le.setFromRotationMatrix(He.makeBasis(Be,Pe,Je)),K>=1?l.quaternion.copy(Le):l.quaternion.slerp(Le,1-Math.exp(-K*ne)),h.rotation.set(0,ae,0)}let Ne=null,Ye=0,me=0,_e=0,Re=0,Fe=0,Ae=1,qe=()=>W.aspect<.8?1.22:1.5,We=(ue,z)=>{Ne.fired.has(ue)||(Ne.fired.add(ue),z?.())},nt=ue=>t?.(ue);function ut(ue,z,ae){for(let K=0;K<(ae?22:10);K++){let ne=ae?22:10,Ge=K/ne*Math.PI*2+Jt(K)*.3,rt=.5+Jt(K+3)*.8;T.emit(ue.clone().addScaledVector(Ei,ps*z),Pt(Math.cos(Ge)*7.5*z,rt*8.5*z,Math.sin(Ge)*3.5*z),{life:1.2+Jt(K)*.5,s:(.2+Jt(K+7)*.13)*z,spin:7})}if(ae)for(let K=0;K<200;K++){let ne=Jt(K*1.7)*Math.PI*2,Ge=3.5+Jt(K*2.3)*8.5;S.emit(ue.clone().addScaledVector(Ei,ps*z*.8),Pt(Math.cos(ne)*Ge*.8*z,(7+Jt(K*3.1)*9)*z,Math.sin(ne)*Ge*.5*z),{life:1.8+Jt(K)*1,s:(.11+Jt(K*4.9)*.07)*z,spin:12})}for(let K=0;K<26;K++){let ne=Jt(K*9.1)*Math.PI*2,Ge=3+Jt(K*4.4)*5;m.emit(ue.clone().addScaledVector(Ei,ps*z),Pt(Math.cos(ne)*Ge*z,Math.sin(ne)*Ge*z,0),{life:.5+Jt(K)*.4,s:(.08+Jt(K*2)*.1)*z})}Ne.shock={t:0,at:ue.clone(),s:z,big:ae},Ne.pow={t:0,at:ue.clone().addScaledVector(Ei,ps*z).add(Pt(0,0,-.9*z)),s:z*(ae?1:.7)},me=ae?1:.7}function Ke(ue,z,ae=2){for(let K=0;K<ae;K++){let ne=Jt(Ye*91+K*13);m.emit(ue.clone().add(Pt((ne-.5)*.9*z,(Jt(ne*7)-.5)*.9*z,0)),Pt((Jt(ne*3)-.5)*2*z,(Jt(ne*5)-.5)*2*z,0),{life:.45+ne*.4,s:(.06+Jt(ne*11)*.09)*z})}}let G=3.15,Nt=.24,ct=1.45;function st(ue){let{mid:z,s:ae}=ue,K=le,ne=zo/2,Ge=Math.min(K*.62,6.2*ae),rt=Math.min(z.y+3.2,ne*.92),wt=z.clone().addScaledVector(Ei,1*ae),Rt=hr(W.aspect,.5,1),Ht=[Pt(-K-4,-ne-2.5,3*Rt),Pt(-K*.5,-ne*.15,4.5*Rt),Pt(-K*.04,ne*.62,1),Pt(K*.6,ne*.32,-3.5),Pt(K*.62,-ne*.5,2.5*Rt),Pt(K*.04,-ne*.72,7.5*Rt),Pt(-Ge*1.25+z.x,rt*.65,2*Rt)],Qt=26,$t=2;for(let oe=0;oe<=Qt;oe++){let Te=oe/Qt,je=-Math.PI/2+Te*$t*Math.PI*2,mt=Ge*(1-Te)**1.15;Ht.push(Pt(z.x+Math.sin(je)*mt,cr(rt,wt.y,Kn(Te)),Math.cos(je)*mt*.85))}let rn=new Dn(Ht,!1,"centripetal");return rn.arcLengthDivisions=600,{path:rn,hover:wt,helixAt:7/(Ht.length-1)}}let be=.65,V=1.1,q=1.55,ee=.86;function E(ue){let{mid:z,s:ae}=ue,K=le,ne=zo/2,Ge=Math.min(K*.3,2.8*ae),rt=ne*.9,wt=($t,rn,oe)=>Pt($t*(ce-oe)/ce,rn*(ce-oe)/ce,oe),Rt=[z.clone()],Ht=18;for(let $t=1;$t<=Ht;$t++){let rn=$t/Ht,oe=Math.PI/2+rn*1.25*Math.PI*2,Te=Ge*Kn(Math.min(1,rn*1.6));Rt.push(Pt(z.x+Math.sin(oe)*Te,cr(z.y,rt,rn**.8),Math.cos(oe)*Te*.85))}Rt.push(wt(K*.5,ne*1.02,-4),wt(K*.5,ne*.86,-40),wt(K*.42,ne*.78,-160));let Qt=new Dn(Rt,!1,"centripetal");return Qt.arcLengthDivisions=800,{path:Qt}}let M=Pt(),F=Pt(),fe=Pt(),$=new qt;function ge(ue){let z=Ne;z.t+=ue;let ae=z.t,K=z.spot.s;if(z.kind==="arrive"){if(ae<G){let Ge=ae/G,rt=1-(1-Ge)**1.55;F.copy(l.position),l.position.copy(z.path.getPointAt(rt)),M.subVectors(l.position,F).divideScalar(Math.max(ue,.001)),Ge<.02&&M.copy(z.path.getTangentAt(rt));let wt=.82*(1-Kn(ui(rt,.9,1))),Rt=Kn(ui(rt,.2,.33))*Math.PI*2+Kn(ui(rt,.5,.6))*Math.PI*2*-1;ze(M,wt,Rt,Ge<.02?1:14,ue),_e=cr(_e,rt>.95?.15:1,1-Math.exp(-10*ue)),We("whoosh",()=>nt("whoosh")),rt>.5&&We("pass",()=>nt("pass")),rt>z.helixAt&&We("spiral",()=>nt("spiral")),c.emotion!=="leap"&&c.set("leap",!0),Ae=cr(qe(),1,Kn(ui(rt,.84,1)))}else if(z.landed)l.position.copy(z.spot.mid),l.quaternion.slerp(z.spot.align,1-Math.exp(-16*ue)),h.rotation.set(0,0,0),_e=0,ae-z.landT>ct&&We("done",()=>{l.visible=!1,z.cb.done?.()});else{We("aim",()=>{let wt=z.where();wt&&(z.spot=pe(wt))});let Ge=ui(ae,G,G+Nt),rt=cr(z.hover.y,z.spot.mid.y,Ge*Ge);l.position.set(z.spot.mid.x,rt,z.spot.mid.z),ze(Ei,0,0,18,ue),Ae=1,_e=cr(_e,0,1-Math.exp(-14*ue)),M.set(0,-8*K,0),Ge>=1&&(z.landed=!0,z.landT=ae,Fe-=5.5,c.set("celebrating"),c.poke(),ut(z.spot.feet,K,!0),nt("land"),z.cb.land?.(),z.arch={t:0})}let ne=1-ui(l.position.distanceTo(z.spot.mid),.1*K,2.5*K);I.material.opacity=.17*(z.landed&&!l.visible?0:ne)}else if(ae<V){l.position.copy(z.spot.mid),l.quaternion.copy(z.spot.align),h.rotation.set(0,0,0),M.set(0,0,0),ae>=be&&We("swap",()=>{l.visible=!0,z.cb.swap?.()});let ne=Kn(ui(ae,be+.05,V));Re+=(-.2*ne-Re)*(1-Math.exp(-18*ue)),Fe=0,_e=ae>be+.18?.25+.2*Math.sin(ae*60)*Math.sin(ae*23)+.2*ne:0,ae>be+.18&&We("ignite",()=>nt("ignite")),l.position.x+=(Jt(ae*300)-.5)*.05*K*ne,l.position.y+=(Jt(ae*410)-.5)*.03*K*ne,I.material.opacity=l.visible?.17:0}else{We("launch",()=>{Re=-.2,Fe=9,c.set("leap"),nt("launch"),ut(z.spot.feet,K,!1);for(let rt=0;rt<18;rt++){let wt=rt/18*Math.PI*2;A.emit(z.spot.feet.clone().add(Pt(Math.cos(wt)*.3*K,.1*K,Math.sin(wt)*.2*K)),Pt(Math.cos(wt)*5.5*K,(.4+Jt(rt)*.9)*K,Math.sin(wt)*2.5*K),{life:.75+Jt(rt)*.3,s:(.24+Jt(rt*3)*.16)*K,spin:1})}});let ne=hr((ae-V)/q,0,1),Ge=ne**1.75;Ae=cr(1,qe(),Kn(ui(ne,0,.3))),F.copy(l.position),l.position.copy(z.path.getPointAt(Ge)),M.subVectors(l.position,F).divideScalar(Math.max(ue,.001)),M.lengthSq()<1e-6&&M.copy(Ei),ze(M,.85*Kn(ui(ne,0,.12)),Kn(ui(Ge,.55,.75))*Math.PI*2,12,ue),_e=cr(_e,1.25,1-Math.exp(-12*ue)),I.material.opacity=.17*(1-ui(l.position.y-z.spot.mid.y,0,1.2*K)),ne>=ee&&We("gone",()=>z.cb.gone?.()),ne>=1&&We("twinkle",()=>{l.visible=!1,z.twinkle={t:0,at:l.position.clone()},nt("twinkle")})}if(l.visible&&_e>.5){let ne=K*Ae;fe.set(0,-ps*.78,0).applyQuaternion($.copy(l.quaternion)).multiplyScalar(ne).add(l.position),v.thick(.135*ne),v.lay(fe,M.lengthSq()>1e-6?M:Ei,W.position,Ye,.16*ne),Ke(fe,ne,2)}}function he(ue){Ne&&l.scale.setScalar(Ne.spot.s*Ae),Fe+=-Re*230*ue,Fe*=Math.exp(-10*ue),Re=hr(Re+Fe*ue,-.32,.32),u.scale.set(1-Re*.5,1+Re,1-Re*.5),lr(d,Ye*1.8,.9),g.forEach((ae,K)=>{let ne=_e*(.95+.12*Math.sin(Ye*37+K*2)+.06*Math.sin(Ye*71+K));ae.visible=ne>.02,ae.scale.set(.2*Math.min(1,_e*2+.3),.42*ne,.2*Math.min(1,_e*2+.3))}),c.lookAt(0,0),c.update(ue,W),v.update(Ye),[m,T,S,A].forEach(ae=>ae.update(ue,W,Ye));let z=Ne;if(z?.shock){let ae=z.shock,K=ae.big,ne=ae.t/.6;if(ae.t+=ue,b.visible=ne<1,b.visible){let Ge=ae.s*(K?1:.65)*(.45+1.15*(1-(1-ne)**3));b.position.copy(ae.at).addScaledVector(Ei,.05*ae.s),b.rotation.set(Math.PI/2-.42,0,0),b.scale.set(Ge,Ge,Ge*(1-ne*.85)),b.children.forEach((rt,wt)=>{rt.visible=ne<.92-wt*.04})}}if(z?.pow){let ae=z.pow,K=ae.t/.42;ae.t+=ue,P.visible=K<1,P.visible&&(P.position.copy(ae.at),P.quaternion.copy(W.quaternion),P.rotateZ(K*.6),P.scale.setScalar(ae.s*1.7*y1(Math.min(1,K*2.5))*(1-Kn(ui(K,.55,1)))),P.material.opacity=O.material.opacity=1-Kn(ui(K,.6,1)))}if(z?.arch){let ae=z.arch;ae.t+=ue;let K=Kn(ui(ae.t,.05,.55)),ne=Kn(ui(ae.t,1,1.4));x.visible=K>0&&ne<1,x.position.copy(z.spot.feet).add(Pt(0,0,-1*z.spot.s)),x.scale.setScalar(Math.min(z.spot.s*1.08,le*.97/3.3,(zo/2*.97-z.spot.feet.y)/3.3)),w.forEach((Ge,rt)=>{let wt=hr(K*1.25-rt*.04,0,1),Rt=hr(ne*1.25-rt*.04,0,1),Ht=Math.floor(D*Rt/6)*6,Qt=Math.floor(D*wt/6)*6;Ge.geometry.setDrawRange(Ht,Math.max(0,Qt-Ht))})}if(z?.twinkle){let ae=z.twinkle,K=ae.t/.6;ae.t+=ue,k.visible=K<1,k.visible&&(k.position.copy(ae.at),k.quaternion.copy(W.quaternion),k.rotateZ(K*2.4),k.scale.setScalar(Math.max(.001,Math.sin(Math.PI*K)**.7*3.4)))}z&&(I.position.copy(z.spot.feet).addScaledVector(Ei,.01),I.rotation.set(-Math.PI/2+.42,0,0),I.scale.set(2.6*z.spot.s,1.3*z.spot.s,1)),me=Math.max(0,me-ue*3.2),W.position.set((Jt(Ye*97)-.5)*.22*me*me,(Jt(Ye*131)-.5)*.22*me*me,ce),W.updateMatrixWorld(),r.updateMatrixWorld(!0)}let U=()=>Ne&&(!Ne.over||v.alive||m.live||T.live||S.live||A.live||b.visible||P.visible||x.visible||k.visible),H=0,J=0,C=!1,ie=ue=>{let z=hr((ue-H)/1e3,0,.05);if(H=ue,s.ready&&(Ye+=z,Ne&&!Ne.over&&ge(z),he(z)),Ne&&!Ne.over){let ae=Ne.t;(Ne.kind==="arrive"?Ne.fired.has("done"):Ne.fired.has("twinkle"))&&(Ne.over=!0),ae>8&&(Ne.over=!0)}s.render(r,W),U()?J=requestAnimationFrame(ie):Ee()};function re(){C||(C=!0,ye(),H=performance.now(),J=requestAnimationFrame(ie))}function Ee(){C=!1,cancelAnimationFrame(J),l.visible=!1,I.material.opacity=0,[b,P,x,k].forEach(ue=>{ue.visible=!1}),v.clear(),[m,T,S,A].forEach(ue=>ue.clear()),s.render(r,W),Ne=null}let Se=new ResizeObserver(()=>{let ue=Q,z=de;ye(),(ue!==Q||z!==de)&&Ne&&!Ne.over&&Ze.skip()});ye(),l.visible=!1,c.set("happy",!0),c.still(),s.render(r,W),[l,b,x,P,k].forEach(ue=>{ue.visible=!0}),v.mesh.visible=!0,s.softStart(r,W),[l,b,x,P,k].forEach(ue=>{ue.visible=!1}),Se.observe(i);function we(ue,z,ae){Ne&&Ee(),ye();let K=pe(z());return Ne={kind:ue,t:0,spot:K,where:z,cb:ae,fired:new Set,over:!1,landed:!1},Re=0,Fe=0,_e=0,Ae=ue==="arrive"?qe():1,v.set(.135*K.s*Ae,ue==="arrive"?1:.85),l.scale.setScalar(K.s),Ne}let Ze={arrive(ue,z={}){let ae=we("arrive",ue,z);Object.assign(ae,st(ae.spot)),l.position.copy(ae.path.getPointAt(0)),l.visible=!0,c.set("leap",!0),re()},leave(ue,z={}){let ae=we("leave",ue,z);Object.assign(ae,E(ae.spot)),l.position.copy(ae.spot.mid),l.quaternion.copy(ae.spot.align),l.visible=!1,c.set("celebrating",!0),c.set("cool"),re()},skip(){let ue=Ne;!ue||ue.over||(ue.kind==="arrive"?!ue.landed&&ue.t<G?(ue.t=G,v.clear()):ue.landed&&(ue.t=Math.max(ue.t,ue.landT+ct)):(ue.fired.has("swap")||(ue.fired.add("swap"),ue.cb.swap?.()),l.visible=!1,ue.over=!0,ue.fired.add("twinkle"),ue.fired.has("gone")||(ue.fired.add("gone"),ue.cb.gone?.())))},cancel(ue){Ne&&(!ue||Ne.kind===ue)&&Ee()},get busy(){return!!Ne&&!Ne.over},destroy(){Ne&&Ee(),Se.disconnect(),r.traverse(ue=>{ue.geometry?.dispose();for(let z of[ue.material].flat())z?.map?.dispose(),z?.dispose?.()}),s.dispose()}};return Ze}var M1=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function zh(i,[e,t,n]){let s=l=>(l*i).toFixed(3),r=(l,h)=>Math.round(l+(255-l)*h),[o,a,c]=[r(e,.55),r(t,.55),r(n,.55)];return`radial-gradient(circle 24vmax at 84% 8%, rgba(255,252,236,${s(1)}) 0%, rgba(${o},${a},${c},${s(.75)}) 22%, rgba(${o},${a},${c},${s(.22)}) 48%, rgba(${o},${a},${c},0) 70%), linear-gradient(180deg, rgba(143,208,255,${s(1)}) 0%, rgba(191,230,255,${s(1)}) 34%, rgba(228,244,255,${s(1)}) 70%, rgba(246,251,255,${s(1)}) 100%)`}function E1(){let t=document.createElement("canvas");t.width=256,t.height=160;let n=t.getContext("2d"),s=[[70,100,46],[118,78,58],[170,92,48],[206,108,34],[40,114,30],[140,112,44]];for(let[a,c,l]of s){let h=n.createRadialGradient(a,c-l*.35,l*.1,a,c,l);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.72,"rgba(255,255,255,.96)"),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}n.globalCompositeOperation="source-atop";let r=n.createLinearGradient(0,70,0,160);r.addColorStop(0,"rgba(190,214,238,0)"),r.addColorStop(1,"rgba(170,198,228,.55)"),n.fillStyle=r,n.fillRect(0,0,256,160);let o=new En(t);return o.colorSpace=nn,o}function Hr(i,e){let t=new Ln({map:E1(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,fog:!1}),n=new Xe,s=Array.from({length:i},(r,o)=>{let a=new Rn(t),c={s:a,i:o,flip:M1(o*9.7)<.5,...e(o)};return a.position.copy(c.pos),a.scale.set(c.size*(c.flip?-1:1),c.size*.62,1),a.renderOrder=-2,n.add(a),c});return{group:n,mat:t,puffs:s}}var Zd=(i,e,t)=>Math.max(e,Math.min(t,i)),Vi=i=>i*i*(3-2*i),di=(i,e,t)=>i+(e-i)*t,Wi=(i,e,t)=>Zd((i-e)/(t-e),0,1),ii=(i=0,e=0,t=0)=>new N(i,e,t),pn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},rm=10,ko=1.15,kh=ii(0,1,0),Gs=.75,ur=3,ul=3.28,Yd=3.9,Gh=-300,dl=.9,Go=9,S1=4.6,b1=[8,7,26],T1=(i,e)=>new At({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function Vh(i,e,t,n){let s=i.getContext("2d"),r=i.width,o=i.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,n),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,n),s.fillStyle=a,s.fillRect(0,0,r,o);for(let c=0;c<16;c++){let l=pn(c*3.7)*o,h=4+pn(c*5.1)*18;s.globalAlpha=.12+pn(c*7.3)*.18,s.fillStyle=c%3?"#ffffff":n,s.beginPath(),s.moveTo(0,l);for(let u=0;u<=r;u+=16)s.lineTo(u,l+Math.sin(u/r*Math.PI*4+c)*h*.35);s.lineTo(r,l+h),s.lineTo(0,l+h),s.closePath(),s.fill()}s.globalAlpha=1}function $d(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new En(i)}var w1=i=>{let e=new Ue(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function R1(i,{onEvent:e}={}){let t=Jn.orange,n=Ii(i);n.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new wn;s.environment=n.env,s.environmentIntensity=.55;let r=new xn("#ffffff",2.1),o=new xn(t.rim,1.1);r.position.set(-1.6,7,4.4),o.position.set(3,4,-4),s.add(new Xn("#ffffff","#ffd2a8",.85),r,o);let a=ji();a.theme("orange",!0);let c=new Xe,l=new Xe,h=new Xe;c.add(l),l.add(h),h.position.y=-ko,h.add(a.object),s.add(c),c.visible=!1;let u=ar(40,6),d=["#ff4a10","#ff9d00","#ffe26a"].map(U=>T1(new Ue(U).multiplyScalar(.45),{emissive:U,emissiveIntensity:.65,clearcoat:0})),f=[-.24,.24].map(U=>{let H=new Xe;return H.position.set(U,.02,.04),[1,.66,.38].forEach((J,C)=>{let ie=new Me(u,d[C]);ie.scale.setScalar(J),ie.position.set(0,(1-J)*.9,.01*C),ie.rotation.z=Math.PI,H.add(ie)}),h.add(H),H}),g=hl();s.add(g.mesh);let v=ks(new Hi(cl(1,.26)),new Bt({toneMapped:!1,side:cn}),220,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.6,face:!0});s.add(v.mesh);let p=document.createElement("canvas");p.width=512,p.height=256,Vh(p,"#f7c948","#ff9f1c","#c9921a");let m=new En(p);m.colorSpace=nn;let _=new Xe;_.position.set(0,dl,Gh),s.add(_);let T=new Lt({map:m,roughness:.75,emissive:"#f7c948",emissiveIntensity:.16,transparent:!0}),S=new Me(new gn(Go,64,40),T);S.rotation.z=.32,_.add(S);let A=new Ln({map:$d(),color:"#f7c948",blending:An,depthWrite:!1,transparent:!0,toneMapped:!1}),b=new Rn(A);b.scale.setScalar(Go*4.4),b.renderOrder=-1,_.add(b);let x=new Xe;x.rotation.set(1.22,0,-.3),_.add(x);let w=[0,1,2,3].map(U=>{let H=new Bt({color:"#f7c948",transparent:!0,opacity:.5,toneMapped:!1,depthWrite:!1});return x.add(new Me(new Wn(Go*(1.42+U*.16),.06,8,180),H)),H}),D=380,P=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),O=new Vn(new Vt(.06,.06,1),P,D);O.frustumCulled=!1,s.add(O);let k=Array.from({length:D},(U,H)=>{let J=pn(H*1.3)*Math.PI*2,C=3+pn(H*2.9)**.7*22;return{x:Math.cos(J)*C,y:dl+Math.sin(J)*C*.7,z:di(-330,18,pn(H*4.1))}}),B=new Ue,I=new Float32Array(900*3);for(let U=0;U<900;U++)I.set([(pn(U*1.1)-.5)*1800,(pn(U*2.2)-.5)*1100,-900-pn(U*3.3)*500],U*3);let W=new kt;W.setAttribute("position",new Mn(I,3));let ce=new rs({color:"#ffffff",size:2,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),Q=new Ts(W,ce);Q.frustumCulled=!1,s.add(Q);let de=Hr(64,U=>{let H=pn(U*5.3)*Math.PI*2,J=7+pn(U*6.1)**.8*30;return{x:Math.cos(H)*J*1.25,y:dl+Math.sin(H)*J*.7-2,z0:di(-280,-24,pn(U*7.7)),size:9+pn(U*8.9)*16,pos:ii(0,0,-400)}});s.add(de.group);let te=new Zt(30,1,.1,2600),le=rm/2/Math.tan(15*Math.PI/180),ye=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),ke=new Me(new mn(4,4),ye);ke.position.z=-.3,ke.renderOrder=999,te.add(ke),s.add(te);let Qe=1,pe=1,Le=.01;function He(){Qe=i.clientWidth,pe=i.clientHeight,!(!Qe||!pe)&&(n.setSize(Qe,pe,!1),te.aspect=Qe/pe,Le=rm/pe,(!ze||ze.t<Gs)&&(te.position.set(0,0,le),te.fov=30,te.lookAt(0,0,0)),te.updateProjectionMatrix(),te.updateMatrixWorld())}let Be=(U,H)=>ii((U-Qe/2)*Le,(pe/2-H)*Le,0),Pe=new Zt(22,1,.1,60);Fr(Pe);function Je(U){let H=ue=>{let z=ii(0,ue,0).project(Pe);return[U.left+(z.x+1)/2*U.width,U.top+(1-z.y)/2*U.height]},[J,C]=H(0),[,ie]=H(ko*2),re=(C-ie)/(ko*2)*Le,Ee=Be(J,C),Se=Ee.clone().addScaledVector(kh,ko*re),we=ii(0,ko,0).sub(Pe.position).normalize(),Ze=Se.clone().sub(te.position).normalize();return{feet:Ee,mid:Se,s:re,align:new qt().setFromUnitVectors(we,Ze)}}let St=new qt().setFromEuler(new gi(-.8,Math.PI,0,"XYZ")),ze=null,Ne=0,Ye=0,me=0,_e=0,Re=U=>e?.(U),Fe=(U,H)=>{ze.fired.has(U)||(ze.fired.add(U),H?.())},Ae=ii(),qe=ii(),We=ii(),nt=new qt,ut=new Ue,Ke=new Ue,G=ii(),Nt=ii(),ct=ii(),st=new Yt,be=ii(0,dl+Go*.1,Gh+Go*.96);function V(U){if(ze.day){i.style.background=zh(U,ze.tone);return}let[H,J,C]=ze.tone;i.style.background=`radial-gradient(90% 70% at 50% 42%, rgba(${H},${J},${C},${(.2*U).toFixed(3)}), rgba(${H},${J},${C},0) 72%), rgba(${b1},${U.toFixed(3)})`}function q(U){let H=ze;H.t+=U;let J=H.t,C=H.spot.s;J>.04&&Fe("swap",()=>H.cb.swap?.());let ie=Vi(Wi(J,0,.2));V(ie),S.rotation.y+=U*.18,T.opacity=ie,A.opacity=ie*(H.day?.28:.75);let re=Vi(Wi(J,ur-.05,ur+.2));w.forEach(K=>{K.opacity=ie*di(.45,1,re)}),x.scale.setScalar(1+.14*re);let Ee=0;if(J<Gs){let K=Vi(Wi(J,.02,.26));J<.3&&(me+=(-.18*K-me)*(1-Math.exp(-18*U)),_e=0),J>.1&&Fe("ignite",()=>{Re("ignite"),a.set("excited")}),J>.3&&Fe("launch",()=>{Re("launch"),_e=8,a.set("leap")});let ne=1-(1-Vi(Wi(J,.3,Gs)))**2;qe.copy(c.position),c.position.copy(H.spot.mid).addScaledVector(kh,1.2*C*ne),J<.3&&(c.position.x+=(pn(J*300)-.5)*.04*C*K),Ae.subVectors(c.position,qe).divideScalar(Math.max(U,.001)),Ae.lengthSq()<1e-6&&Ae.copy(kh),c.quaternion.copy(H.spot.align).slerp(St,Vi(Wi(J,.3,Gs))),Ye=di(Ye,J>.3?1.1:J>.1?.35:0,1-Math.exp(-12*U)),H.L=c.position.clone()}else if(J<ur){Fe("whoosh",()=>Re("whoosh")),Ee=Wi(J,Gs,ur);let K=Ee**1.7,ne=Vi(Ee);qe.copy(c.position),c.position.set(di(H.L.x,be.x,ne)+Math.sin(Ee*Math.PI*2)*.35*C*(1-Ee),di(H.L.y,be.y,ne)+Math.sin(Ee*Math.PI)*.5*C,di(H.L.z,be.z,K)),Ae.subVectors(c.position,qe).divideScalar(Math.max(U,.001)),c.quaternion.copy(St),l.rotation.y=Vi(Wi(Ee,.3,.55))*Math.PI*2,Ye=di(Ye,1.25,1-Math.exp(-10*U)),Ee>.55&&Fe("pass",()=>Re("pass"))}else Ee=1,Fe("arrive",()=>{c.visible=!1,Ye=0,Re("twinkle");for(let K=0;K<50;K++){let ne=pn(K*9.1)*Math.PI*2,Ge=4+pn(K*4.4)*10;v.emit(be.clone(),ii(Math.cos(ne)*Ge,Math.sin(ne)*Ge,pn(K)*2),{life:.45+pn(K)*.4,s:.06+pn(K*2)*.12})}});if(J>=Gs){let K=Vi(Wi(Ee,0,.32)),ne=Vi(Wi(J,ur,ul+.25)),Ge=di(le-H.L.z,S1,K),rt=J<ur?c.position.x:be.x,wt=J<ur?c.position.y:be.y,Rt=J<ur?c.position.z:be.z;G.set(di(0,rt,K),di(0,wt+.7*C,K),Rt+Ge),ne>0&&G.lerp(ii(be.x,be.y,Gh+Go*.55),ne),Nt.set(di(0,be.x,K),di(0,dl+.4,K),di(0,Gh,K)),te.position.copy(G),te.lookAt(Nt),te.fov=30+12*Vi(Wi(Ee,.05,.45))+18*ne,te.updateProjectionMatrix(),te.updateMatrixWorld()}let Se=Vi(Wi(J,ul,ul+.18)),we=Vi(Wi(J,Yd-.24,Yd-.06));if(ye.opacity=Se,ye.color.copy(ut).lerp(Ke,we),J>=Yd&&Fe("done",()=>{i.style.background=H.end,H.over=!0,H.cb.done?.()}),c.visible&&Ye>.5){let K=C;We.set(0,-ko*.78,0).applyQuaternion(nt.copy(c.quaternion)).multiplyScalar(K).add(c.position),g.thick(.1*K),g.lay(We,Ae.lengthSq()>1e-6?Ae:kh,te.position,Ne,.16*K);for(let ne=0;ne<2;ne++){let Ge=pn(Ne*91+ne*13);v.emit(We.clone().add(ii((Ge-.5)*.7*K,(pn(Ge*7)-.5)*.7*K,0)),ii((pn(Ge*3)-.5)*2*K,(pn(Ge*5)-.5)*2*K,0),{life:.4+Ge*.35,s:(.06+pn(Ge*11)*.08)*K})}}let Ze=J>=Gs?ct.distanceTo(te.position)/Math.max(U,.001):0;ct.copy(te.position);let ue=.3+Math.min(Ze,260)*.05,z=J>=Gs*.6?30:0;P.opacity=ie*Math.min(1,(Ze+z)/60)*(1-Se),ce.opacity=H.day?0:ie*.8*(1-Se),de.mat.opacity=H.day?ie*(1-Se):0;let ae=te.position.z;if(H.day)for(let K of de.puffs)K.z+=z*U,K.z>ae+6&&(K.z-=340),K.s.position.set(K.x,K.y,K.z);for(let K=0;K<D;K++){let ne=k[K];ne.z+=z*U,ne.z>ae+2&&(ne.z-=340),st.position.set(ne.x,ne.y,ne.z),st.scale.set(1,1,ue),st.updateMatrix(),O.setMatrixAt(K,st.matrix)}O.instanceMatrix.needsUpdate=!0}function ee(U){_e+=-me*230*U,_e*=Math.exp(-10*U),me=Zd(me+_e*U,-.32,.32),h.scale.set(1-me*.5,1+me,1-me*.5),lr(u,Ne*1.8,.9),f.forEach((H,J)=>{let C=Ye*(.95+.12*Math.sin(Ne*37+J*2)+.06*Math.sin(Ne*71+J));H.visible=C>.02,H.scale.set(.2*Math.min(1,Ye*2+.3),.42*C,.2*Math.min(1,Ye*2+.3))}),a.lookAt(0,0),a.update(U,te),g.update(Ne),v.update(U,te,Ne),s.updateMatrixWorld(!0)}let E=0,M=0,F=!1,fe=U=>{let H=Zd((U-E)/1e3,0,.05);E=U,n.ready&&ze&&!ze.over&&(Ne+=H,q(H),ee(H)),n.render(s,te),ze&&!ze.over?M=requestAnimationFrame(fe):F=!1},$=new ResizeObserver(()=>{He(),F||n.render(s,te)});He(),a.set("happy",!0),a.still();let ge=[c,_,O,Q,de.group];return ge.forEach(U=>{U.visible=!1}),n.softStart(s,te),$.observe(i),{play(U,{color:H="#f7c948",color2:J="#ff9f1c",dark:C="#c9921a",end:ie="#0f0d1c",day:re=!1}={},Ee={}){let Se=U?.();if(!Se){Ee.swap?.(),Ee.done?.();return}cancelAnimationFrame(M),ze={t:0,cb:Ee,fired:new Set,over:!1,tone:w1(H),end:ie,day:re,L:null,spot:null},He(),ze.spot=Je(Se),Vh(p,H,J,C),m.needsUpdate=!0,T.emissive.set(H),A.color.set(H),w.forEach(we=>we.color.set(H)),ut.set(H).lerp(new Ue("#ffffff"),.55),Ke.set(ie),k.forEach((we,Ze)=>{B.set(Ze%4?re&&Ze%3===0?"#4aa3e3":"#ffffff":H),O.setColorAt(Ze,B)}),de.puffs.forEach(we=>{we.z=we.z0,we.s.position.set(we.x,we.y,we.z)}),O.instanceColor.needsUpdate=!0,g.clear(),v.clear(),Ye=0,me=0,_e=0,l.rotation.set(0,0,0),ct.set(0,0,le),k.forEach((we,Ze)=>{we.z=di(-330,18,pn(Ze*4.1))}),c.position.copy(ze.spot.mid),c.quaternion.copy(ze.spot.align),c.scale.setScalar(ze.spot.s),ge.forEach(we=>{we.visible=!0}),a.set("happy",!0),F=!0,E=performance.now(),M=requestAnimationFrame(fe)},skip(){let U=ze;!U||U.over||U.t>=ul||(Fe("swap",()=>U.cb.swap?.()),U.fired.add("arrive"),c.visible=!1,g.clear(),Ye=0,U.t<Gs&&(U.L=c.position.clone()),U.t=ul)},get busy(){return!!ze&&!ze.over},destroy(){cancelAnimationFrame(M),$.disconnect(),ze=null,s.traverse(U=>{U.geometry?.dispose();for(let H of[U.material].flat())H?.map?.dispose(),H?.dispose?.()}),n.dispose()}}}var qh=(i,e,t)=>Math.max(e,Math.min(t,i)),On=i=>i*i*(3-2*i),fi=(i,e,t)=>i+(e-i)*t,A1=i=>i*i*i*(i*(i*6-15)+10),an=(i,e,t)=>qh((i-e)/(t-e),0,1),Ot=(i=0,e=0,t=0)=>new N(i,e,t),Ct=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Ws=6,fl=.62,Wh=1.15,si=Ot(0,1,0),Vo=Ot(0,Ws,0),Jd=[.45,.72,.99,1.26],Xh=[[1.7,2.08,.75],[2.12,2.55,1.05]],pl=2.62,ri=3.05,Qi=[3.1,3.44],Xi=3.46,ml=4.35,ms=6,zr=7.15,Vs=7.45,dr=8.75,C1=9.2,pi=Ot(.42,.2,-1).normalize(),P1=[8,7,26],I1=(i,e)=>new At({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),L1=i=>{let e=new Ue(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function D1(i,e,t,n){let s=i.getContext("2d"),r=i.width,o=i.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,n),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,n),s.fillStyle=a,s.fillRect(0,0,r,o);for(let c=0;c<18;c++){let l=Ct(c*3.7)*o,h=4+Ct(c*5.1)*18;s.globalAlpha=.12+Ct(c*7.3)*.18,s.fillStyle=c%3?"#ffffff":n,s.beginPath(),s.moveTo(0,l);for(let u=0;u<=r;u+=16)s.lineTo(u,l+Math.sin(u/r*Math.PI*4+c)*h*.35);s.lineTo(r,l+h),s.lineTo(0,l+h),s.closePath(),s.fill()}s.globalAlpha=1}function N1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new En(i)}function U1(i=1,e=.46){let t=new hi;for(let n=0;n<10;n++){let s=n/10*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function om(i,e){let t=document.createElement("canvas");t.width=512,t.height=256;let n=new En(t);n.colorSpace=nn;let s=new Xe,r=new Lt({map:n,roughness:.78,emissive:"#ffffff",emissiveIntensity:.14}),o=new Me(new gn(i,72,48),r);o.rotation.z=.28,s.add(o);let a=new Ln({map:e,blending:An,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:.7}),c=new Rn(a);return c.scale.setScalar(i*4.2),c.renderOrder=-1,s.add(c),{g:s,ball:o,mat:r,glowMat:a,paint(l,h,u){D1(t,l,h,u),n.needsUpdate=!0,r.emissive.set(l),a.color.set(l)}}}function F1(i,{onEvent:e}={}){let t=Jn.orange,n=Ii(i);n.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new wn;s.environment=n.env,s.environmentIntensity=.55;let r=new xn("#ffffff",2.2),o=new xn(t.rim,1.2);r.position.set(-6,10,8),o.position.set(6,4,-8),s.add(new Xn("#ffffff","#ffd2a8",.8),r,o);let a=N1(),c=om(Ws,a);s.add(c.g);let l=new Xe;l.rotation.set(Math.PI/2-.32,0,.18),s.add(l);let h=[],u=[],d=[];for(let oe=0;oe<4;oe++){let Te=new Bt({color:"#ffffff",transparent:!0,opacity:.15,toneMapped:!1,depthWrite:!1}),je=Ws*(1.42+oe*.17),mt=new Me(new Wn(je,.075,8,200),Te);l.add(mt),h.push(Te),u.push(mt);let gt=new Rn(new Ln({map:a,blending:An,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}));gt.scale.setScalar(1.1),l.add(gt),d.push({s:gt,R:je,a:Ct(oe*3.3)*Math.PI*2,w:.5+oe*.12})}let f=new Bt({color:"#ffffff",transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,side:cn,blending:An}),g=new Me(new Cs(.86,1,96),f);g.rotation.x=-Math.PI/2,g.position.copy(Vo).y+=.04,s.add(g);let v=f.clone(),p=new Me(new Wn(Ws*1.9,.16,8,200),v);l.add(p);let m=om(14,a);s.add(m.g);let _=ji();_.theme("orange",!0);let T=new Xe,S=new Xe,A=new Xe;T.add(S),S.add(A),A.position.y=-Wh,A.add(_.object),s.add(T),T.scale.setScalar(fl);let b=ar(40,6),x=["#ff4a10","#ff9d00","#ffe26a"].map(oe=>I1(new Ue(oe).multiplyScalar(.45),{emissive:oe,emissiveIntensity:.65,clearcoat:0})),w=[-.24,.24].map(oe=>{let Te=new Xe;return Te.position.set(oe,.02,.04),[1,.66,.38].forEach((je,mt)=>{let gt=new Me(b,x[mt]);gt.scale.setScalar(je),gt.position.set(0,(1-je)*.9,.01*mt),gt.rotation.z=Math.PI,Te.add(gt)}),A.add(Te),Te}),D=new Ln({map:a,blending:An,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}),P=new Rn(D);P.scale.setScalar(3.4),T.add(P);let O=hl();s.add(O.mesh);let k=ks(new Hi(cl(1,.26)),new Bt({toneMapped:!1,side:cn}),320,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.2,face:!0}),B=ks(new Hi(U1(1)),new Bt({toneMapped:!1,side:cn}),90,{colors:["#ff2a4d","#ffcc00","#22c55e","#0ea5ff","#a43cf5","#ffffff"],drag:1.4,gravity:2,face:!0});s.add(k.mesh,B.mesh);let I=new Float32Array(1400*3);for(let oe=0;oe<1400;oe++){let Te=Ct(oe*1.7)*2-1,je=Ct(oe*2.3)*Math.PI*2,mt=700+Ct(oe*3.1)*300,gt=Math.sqrt(1-Te*Te);I.set([Math.cos(je)*gt*mt,Te*mt,Math.sin(je)*gt*mt],oe*3)}let W=new kt;W.setAttribute("position",new Mn(I,3));let ce=new rs({color:"#ffffff",size:1.8,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),Q=new Ts(W,ce);Q.frustumCulled=!1,s.add(Q);let de=Ot(13,Ws+19,-15),te=Ot().crossVectors(pi,si).normalize(),le=Ot().crossVectors(te,pi).normalize(),ye=Hr(96,oe=>{if(oe<26){let gt=Ct(oe*3.9)*Math.PI*2,it=11+Ct(oe*4.4)*60;return{pos:Ot(Math.cos(gt)*it,-Ws-4-Ct(oe*5.5)*6,Math.sin(gt)*it),size:16+Ct(oe*6.6)*22}}if(oe<52){let gt=Ct(oe*7.1)*Math.PI*2,it=170+Ct(oe*2.7)*90;return{pos:Ot(Math.cos(gt)*it,-30+Ct(oe*8.3)*60,Math.sin(gt)*it),size:50+Ct(oe*9.1)*60}}let Te=14+Ct(oe*1.9)*290,je=Ct(oe*6.3)*Math.PI*2,mt=7+Ct(oe*3.3)*26;return{pos:de.clone().addScaledVector(pi,Te).addScaledVector(te,Math.cos(je)*mt).addScaledVector(le,Math.sin(je)*mt*.8),size:10+Ct(oe*4.8)*16}});s.add(ye.group);let ke=320,Qe=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),pe=new Vn(new Vt(.07,.07,1),Qe,ke);pe.frustumCulled=!1,s.add(pe);let Le=Array.from({length:ke},(oe,Te)=>({a:Ct(Te*1.3)*Math.PI*2,r:2.5+Ct(Te*2.9)**.7*26,d:Ct(Te*4.1)*300})),He=new Ue,Be=new Zt(36,1,.1,3e3),Pe=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Je=new Me(new mn(4,4),Pe);Je.position.z=-.3,Je.renderOrder=999,Be.add(Je),s.add(Be);function St(){let oe=i.clientWidth,Te=i.clientHeight;!oe||!Te||(n.setSize(oe,Te,!1),Be.aspect=oe/Te,ze=oe/Te<1?qh(1/(oe/Te),1,1.8):1,Be.updateProjectionMatrix())}let ze=1,Ne=Ot(),Ye=Ot(),me=Ot(),_e=Ot(),Re=Ot(),Fe=Ot(),Ae=Ot(),qe=Ot();function We(oe,Te){let je=1-oe;return Te.set(0,0,0).addScaledVector(Ne,je*je*je).addScaledVector(Ye,3*je*je*oe).addScaledVector(me,3*je*oe*oe).addScaledVector(_e,oe*oe*oe)}let nt=oe=>{let Te=oe-ri;return Vo.y+Wh*fl+9.5*Te-5*Te*Te};function ut(oe,Te){if(oe<ri){let je=0;for(let[mt,gt,it]of Xh){let Xt=an(oe,mt,gt);Xt>0&&Xt<1&&(je+=4*Xt*(1-Xt)*it)}return Te.copy(Vo).addScaledVector(si,Wh*fl+je)}if(oe<Xi)return Te.set(0,nt(oe),0);if(oe<ms){let je=A1(an(oe,Xi,ms)),mt=je*Math.PI*2*2.2,gt=Math.sin(Math.PI*je)*1.1*(1-je*.6);return We(je,Te),Te.add(Ae.set(Math.cos(mt)*gt,0,Math.sin(mt)*gt))}return oe<Vs?Te.copy(_e).addScaledVector(pi,2.6*(1-(1-an(oe,ms,Vs))**2)):Te.copy(Re).addScaledVector(pi,300*an(oe,Vs,dr+.3)**2.3)}let Ke=Ot(),G=Ot(),Nt=Ot(),ct=Ot(),st=[{at:0,blend:0,f:(oe,Te)=>{let je=On(an(oe,0,1.6)),mt=-1.05+.55*je,gt=fi(42,30,je);Te.pos.set(Math.sin(mt)*gt,fi(10,6.5,je),Math.cos(mt)*gt),Te.look.set(0,fi(1.5,3.5,je),0),Te.fov=34}},{at:1.2,blend:.85,f:(oe,Te)=>{let je=On(an(oe,1.5,3));Te.pos.copy(Vo).add(qe.set(fi(-3.6,-1.6,je),fi(1.6,.2,je),fi(4.8,2.6,je))),Te.look.copy(Ke).addScaledVector(si,fi(.15,.45,je)),Te.fov=fi(36,44,je)}},{at:Qi[0]-.04,blend:.14,f:(oe,Te)=>{let je=On(an(oe,Qi[0],Qi[1]+.02)),mt=Math.atan2(-1.6,2.6)+je*Math.PI*1.15,gt=4.4;Te.pos.set(Ke.x+Math.sin(mt)*gt,Ke.y+.35+Math.sin(je*Math.PI)*.9,Ke.z+Math.cos(mt)*gt),Te.look.copy(Ke),Te.fov=40}},{at:Xi,blend:.3,f:(oe,Te)=>{Te.pos.copy(Ke).add(qe.set(1.6,-3.4,4.4)),Te.look.copy(Ke).addScaledVector(G,.12),Te.fov=52}},{at:ml,blend:.75,f:(oe,Te)=>{let je=On(an(oe,ml,ms));Te.pos.copy(Ke).add(qe.set(fi(-7,-11,je),fi(-1,-2.5,je),fi(6.5,9,je))),Te.look.copy(Ke).addScaledVector(Ae.copy(Ke).negate().normalize(),fi(1.2,2.6,je)),Te.fov=44}},{at:ms-.1,blend:.9,f:(oe,Te)=>{Te.pos.copy(Ke).addScaledVector(pi,6.2).addScaledVector(si,1.2),Te.look.copy(Ke).lerp(Ae.set(0,2,0),.1),Te.fov=38}},{at:zr+.1,blend:.55,f:(oe,Te)=>{let je=an(oe,Vs,dr);Te.pos.copy(Ke).addScaledVector(pi,-5).addScaledVector(si,1.4),Te.look.copy(Fe),Te.fov=46+30*On(je)}}],be={pos:Ot(),look:Ot(),fov:36},V={pos:Ot(),look:Ot(),fov:36},q=Ot();function ee(oe){let Te=0;for(;Te+1<st.length&&oe>=st[Te+1].at;)Te++;let je=st[Te];je.f(oe,V);let mt=Te?On(an(oe,je.at,je.at+je.blend)):1;if(mt<1){st[Te-1].f(oe,be),Nt.lerpVectors(be.pos,V.pos,mt),ct.lerpVectors(be.look,V.look,mt),Be.fov=fi(be.fov,V.fov,mt),q.subVectors(V.pos,be.pos);let gt=q.length();gt>.001&&(q.cross(si),q.lengthSq()<1e-6&&q.set(1,0,0),Nt.addScaledVector(q.normalize(),Math.sin(Math.PI*mt)*gt*.45))}else Nt.copy(V.pos),ct.copy(V.look),Be.fov=V.fov;Be.fov=Math.min(100,Be.fov*ze**.6)}let E=Ot(),M=Ot(),F=Ot(),fe=new bt,$=new qt;function ge(oe,Te,je){return M.copy(oe).normalize(),F.copy(Te).addScaledVector(M,-Te.dot(M)),F.lengthSq()<1e-6&&F.set(0,0,1).addScaledVector(M,-M.z),F.normalize(),E.crossVectors(M,F).normalize(),F.crossVectors(E,M),je.setFromRotationMatrix(fe.makeBasis(E,M,F))}let he=null,U=0,H=0,J=0,C=0,ie=0,re=oe=>e?.(oe),Ee=(oe,Te)=>{he.fired.has(oe)||(he.fired.add(oe),Te?.())},Se=Ot(),we=Ot(),Ze=new qt,ue=Ot(1,0,0),z=new Ue,ae=new Ue;function K(oe){if(he.day){i.style.background=zh(oe,he.tone);return}let[Te,je,mt]=he.tone;i.style.background=`radial-gradient(80% 70% at 50% 40%, rgba(${Te},${je},${mt},${(.16*oe).toFixed(3)}), rgba(${Te},${je},${mt},0) 70%), rgba(${P1},${oe.toFixed(3)})`}function ne(oe){let Te=he,mt=1-.8*(On(an(Te.\u03C4,Qi[0]-.05,Qi[0]+.02))*(1-On(an(Te.\u03C4,Qi[1]-.03,Qi[1]+.04)))),gt=oe*mt;Te.\u03C4+=gt;let it=Te.\u03C4,Xt=On(an(Te.t+=oe,0,.35));K(Xt),Se.copy(Ke),ut(it,Ke),G.subVectors(Ke,Se).divideScalar(Math.max(gt,1e-4)),c.ball.rotation.y+=gt*.12,m.ball.rotation.y+=gt*.1,c.mat.opacity=1,c.glowMat.opacity=(Te.day?.25:.75)*Xt,Jd.forEach((y,L)=>{let j=On(an(it,y,y+.25)),Y=Math.max(0,1-Math.abs(it-y-.05)/.3),R=Math.max(0,1-Math.abs(it-ri-.05)/.35);it>=y&&Ee(`ring${L}`,()=>re("ring")),h[L].opacity=Xt*fi(.14,.95,j),h[L].color.copy(Te.c).lerp(z.set("#ffffff"),Math.max(Y,R)*.85),u[L].scale.setScalar(1+.08*Y+.1*R)});let bn=On(an(it,pl-.15,ri));d.forEach((y,L)=>{y.a+=gt*y.w*(1+6*bn);let j=On(an(it,Jd[L],Jd[L]+.3));y.s.position.set(Math.cos(y.a)*y.R,Math.sin(y.a)*y.R,0),y.s.material.opacity=j*Xt,y.s.material.color.copy(Te.c).lerp(z.set("#ffffff"),.5)});let Bn=an(it,ri,ri+.32),Si=an(it,ri+.02,ri+.42);if(g.scale.setScalar(.3+11*(1-(1-Bn)**2)),f.opacity=Bn>0&&Bn<1?(1-Bn)*.95:0,f.color.copy(Te.c).lerp(z.set("#ffffff"),.5),p.scale.setScalar(.7+1.6*(1-(1-Si)**2)),v.opacity=Si>0&&Si<1?(1-Si)*.8:0,v.color.copy(Te.c),it>.05&&Ee("wave0",()=>_.set("wave")),it>Xh[0][0]&&Ee("hop0",()=>{_.set("excited"),re("hop"),C=5}),it>Xh[1][0]&&Ee("hop1",()=>{re("hop"),C=6}),it>pl&&Ee("charge",()=>{_.set("charging"),re("charge")}),it<ri){for(let[y,L]of Xh)Math.abs(it-L)<.02&&(C=-4);if(it>pl&&(J+=(-.24*On(an(it,pl,ri-.08))-J)*(1-Math.exp(-16*oe)),C=0),it>pl-.15)for(let y=0;y<3;y++){let L=Ct(U*53+y*7.7),j=u[Math.floor(L*4)],Y=Ct(L*13)*Math.PI*2,R=Ws*(1.42+Math.floor(L*4)*.17),X=Ae.set(Math.cos(Y)*R,Math.sin(Y)*R,0).applyMatrix4(j.matrixWorld).clone(),xe=.45;k.emit(X,qe.subVectors(Ke,X).divideScalar(xe),{life:xe,s:.12+Ct(L*5)*.1})}}it>=ri&&Ee("jump",()=>{re("launch"),_.set("leap"),C=9,J=-.2;for(let y=0;y<70;y++){let L=Ct(y*9.1)*Math.PI*2,j=4+Ct(y*4.4)*9;k.emit(Vo.clone().addScaledVector(si,.2),Ot(Math.cos(L)*j,1+Ct(y)*5,Math.sin(L)*j),{life:.6+Ct(y)*.6,s:.08+Ct(y*2)*.14})}for(let y=0;y<40;y++){let L=Ct(y*3.1)*Math.PI*2,j=4+Ct(y*6.4)*5;B.emit(Vo.clone().addScaledVector(si,.3),Ot(Math.cos(L)*j,1+Ct(y*2)*3,Math.sin(L)*j),{life:1+Ct(y)*.6,s:.05+Ct(y*3)*.06,spin:6})}}),it>=Qi[0]&&Ee("slow",()=>re("slow")),it>=Xi&&Ee("boost",()=>{re("ignite"),setTimeout(()=>re("whoosh"),120)}),it>=ml&&Ee("surf",()=>_.set("surfcool")),it>=ms+.25&&Ee("waveBye",()=>{_.set("wave"),re("wave")}),it>=zr&&Ee("turn",()=>_.set("excited")),it>=Vs&&Ee("warp",()=>{re("warp"),_.set("leap")}),it>=dr&&Ee("flash",()=>re("flash")),ee(it);let Di=si,Oe=qe.subVectors(Nt,Ke);if(it>=Xi&&it<ms&&(Di=Ae.copy(si).lerp(G.lengthSq()>1e-4?Ae.copy(G).normalize():si,.45).normalize()),it>=ms&&it<zr&&(Di=Ae.copy(si).addScaledVector(pi,.15).normalize()),it>=zr){let y=On(an(it,zr,Vs+.1));Di=Ae.copy(si).lerp(pi,y).normalize(),Oe=qe.copy(Nt).sub(Ke).lerp(Ot(0,-1,0),y)}ge(Di,Oe,$);let Z=it>=Qi[0]-.02&&it<Xi+.05?On(an(it,Qi[0]-.02,Qi[1])):0;if(Z>0&&$.multiply(Ze.setFromAxisAngle(ue,-Z*Math.PI*2)),T.quaternion.slerp($,it<ri+.01||Z>0?1:1-Math.exp(-9*oe)),T.position.copy(Ke),S.rotation.y=it>=Xi?On(an(it,Xi+.15,Xi+.9))*Math.PI*2:0,D.opacity=bn*(.55+.25*Math.sin(U*30))*(1-an(it,ri,ri+.3)),D.color.copy(Te.c),ie=.05*bn*(it<ri?1:0)+.12*Math.max(0,1-Math.abs(it-ri)/.15)+.06*Math.max(0,1-Math.abs(it-Xi)/.25),H=fi(H,it<Xi?0:it<ml?1.3:it<ms?.95:it<zr?.3:1.4,1-Math.exp(-10*oe)),Be.position.copy(Nt).add(Ae.set((Ct(U*91)-.5)*ie,(Ct(U*57)-.5)*ie,0)),Be.lookAt(ct),Be.updateProjectionMatrix(),Be.updateMatrixWorld(),m.g.visible=it>ml,m.glowMat.opacity=(Te.day?.35:.8)*On(an(it,ms,zr+.5)),H>.25){we.set(0,-Wh*.78,0).applyQuaternion(T.quaternion).multiplyScalar(fl).add(T.position),O.thick(.13*fl*1.6),O.lay(we,G.lengthSq()>1e-6?G:si,Be.position,U,.1);for(let y=0;y<2;y++){let L=Ct(U*91+y*13);k.emit(we.clone().add(Ot((L-.5)*.5,(Ct(L*7)-.5)*.5,(Ct(L*3)-.5)*.5)),Ot((Ct(L*3)-.5)*2,-1-Ct(L*5)*2,(Ct(L*9)-.5)*2),{life:.4+L*.35,s:.06+Ct(L*11)*.08})}}let _t=On(an(it,Vs,Vs+.5)),ot=On(an(it,dr,dr+.35));if(Qe.opacity=_t*(1-ot),ce.opacity=Te.day?0:Xt*.85*(1-_t*.6),ye.mat.opacity=Te.day?Xt*(1-ot):0,_t>0){let y=an(it,Vs,dr)**1.3,L=1+y*26;E.crossVectors(pi,si).normalize(),M.crossVectors(E,pi).normalize();for(let j=0;j<ke;j++){let Y=Le[j];Y.d-=gt*(40+y*380),Y.d<-10&&(Y.d+=300),Ge.position.copy(Be.position).addScaledVector(pi,Y.d).addScaledVector(E,Math.cos(Y.a)*Y.r).addScaledVector(M,Math.sin(Y.a)*Y.r),Ge.lookAt(Ae.copy(Ge.position).add(pi)),Ge.scale.set(1,1,L),Ge.updateMatrix(),pe.setMatrixAt(j,Ge.matrix)}pe.instanceMatrix.needsUpdate=!0}Pe.opacity=ot,Pe.color.copy(ae),it>=C1&&Ee("done",()=>{Te.over=!0,Te.cb.done?.()})}let Ge=new Yt;function rt(oe){C+=-J*220*oe,C*=Math.exp(-9*oe),J=qh(J+C*oe,-.32,.32),A.scale.set(1-J*.5,1+J,1-J*.5),lr(b,U*1.8,.9),w.forEach((Te,je)=>{let mt=H*(.95+.12*Math.sin(U*37+je*2)+.06*Math.sin(U*71+je));Te.visible=mt>.02,Te.scale.set(.2*Math.min(1,H*2+.3),.42*mt,.2*Math.min(1,H*2+.3))}),_.lookAt(0,0),_.update(oe,Be),O.update(U),k.update(oe,Be,U),B.update(oe,Be,U),s.updateMatrixWorld(!0)}let wt=0,Rt=0,Ht=!1,Qt=oe=>{let Te=qh((oe-wt)/1e3,0,.05);wt=oe,n.ready&&he&&!he.over&&(U+=Te,ne(Te),rt(Te)),n.render(s,Be),he&&!he.over?Rt=requestAnimationFrame(Qt):Ht=!1},$t=new ResizeObserver(()=>{St(),Ht||n.render(s,Be)});St(),_.set("happy",!0),_.still(),Be.position.set(0,10,42),Be.lookAt(0,2,0);let rn=[T,c.g,l,m.g,pe,Q,g,ye.group];return rn.forEach(oe=>{oe.visible=!1}),n.softStart(s,Be),$t.observe(i),{play({color:oe="#f7c948",color2:Te="#ff9f1c",dark:je="#c9921a",next:mt="#e8833a",day:gt=!1}={},it={}){cancelAnimationFrame(Rt),he={t:0,\u03C4:0,cb:it,fired:new Set,over:!1,tone:L1(oe),c:new Ue(oe),day:gt},St(),c.paint(oe,Te,je);let Xt=new Ue(mt);m.paint(mt,"#"+Xt.clone().lerp(new Ue("#ffffff"),.25).getHexString(),"#"+Xt.clone().multiplyScalar(.6).getHexString()),ae.set(oe).lerp(new Ue("#ffffff"),.6),Ne.set(0,nt(Xi),0),Ye.copy(Ne).add(Ot(0,7,0)),me.set(7,Ws+14,-5),_e.set(13,Ws+19,-15),Re.copy(_e).addScaledVector(pi,2.6),Fe.copy(_e).addScaledVector(pi,330),m.g.position.copy(Fe),Le.forEach((bn,Bn)=>{He.set(Bn%3?gt&&Bn%2?"#4aa3e3":"#ffffff":oe),pe.setColorAt(Bn,He)}),pe.instanceColor.needsUpdate=!0,O.clear(),k.clear(),B.clear(),H=0,J=0,C=0,S.rotation.set(0,0,0),ut(0,Ke),T.position.copy(Ke),Se.copy(Ke),ee(0),ge(si,qe.subVectors(Ot(-3.6,0,4.8),Ot()),T.quaternion),rn.forEach(bn=>{bn.visible=!0}),m.g.visible=!1,_.set("wave",!0),Ht=!0,wt=performance.now(),Rt=requestAnimationFrame(Qt)},skip(){let oe=he;!oe||oe.over||oe.\u03C4>=dr||(["jump","boost","surf","waveBye","turn","warp","slow","charge","hop0","hop1","ring0","ring1","ring2","ring3"].forEach(Te=>oe.fired.add(Te)),O.clear(),k.clear(),B.clear(),T.visible=!1,oe.\u03C4=dr,oe.t=1)},get busy(){return!!he&&!he.over},destroy(){cancelAnimationFrame(Rt),$t.disconnect(),he=null,s.traverse(oe=>{oe.geometry?.dispose();for(let Te of[oe.material].flat())Te?.map?.dispose(),Te?.dispose?.()}),n.dispose()}}}var Ml=(i,e,t)=>Math.max(e,Math.min(t,i)),tn=i=>i*i*(3-2*i),oi=(i,e,t)=>i+(e-i)*t,Wt=(i,e,t)=>Ml((i-e)/(t-e),0,1),at=(i=0,e=0,t=0)=>new N(i,e,t),sn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},am=10,gl=1.15,Xs=.27,Gt=at(0,1,0),$h=at(0,0,1),xl=.16,yl=.56,O1=.66,_l=.78,Kd=1.08,Wo=1.14,jt=1.62,vl=4.55,qs=5.2,fr=[5.28,5.65],es=5.87,Yh=6.3,lm=6.85,Zh=at(0,0,-170),jd=7,cm=jd*1.58,kr=at(0,3,-100),Sl=6.5,El=(i,e)=>new At({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),B1=`
float hsh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1, 0, 0)), f.x), mix(hsh(i + vec3(0, 1, 0)), hsh(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0, 0, 1)), hsh(i + vec3(1, 0, 1)), f.x), mix(hsh(i + vec3(0, 1, 1)), hsh(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`;function H1(){let i={uA:{value:0},uMix:{value:0},uT:{value:0},uDir:{value:at(0,0,-1)},aC:{value:new Ue},aC2:{value:new Ue},aDk:{value:new Ue},aDay:{value:0},bC:{value:new Ue},bC2:{value:new Ue},bDk:{value:new Ue},bDay:{value:0}},e=new xi({uniforms:i,side:Nn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform float uA, uMix, uT, aDay, bDay; uniform vec3 uDir, aC, aC2, aDk, bC, bC2, bDk; varying vec3 vD;
${B1}
vec3 night(vec3 d, vec3 c, vec3 c2, vec3 dk, float seed) {
  vec3 base = vec3(0.006, 0.005, 0.02) + dk * 0.045;
  float band = exp(-pow((d.y + 0.22 * sin(d.x * 2.4 + d.z * 1.3 + seed)) * 2.8, 2.0));
  float n = fbm(d * 2.1 + vec3(seed, uT * 0.04, 0.0)), n2 = fbm(d * 4.6 + 7.3 + seed);
  float neb = smoothstep(0.44, 0.82, n), wisp = smoothstep(0.52, 0.86, n2);
  return base + c * neb * (0.07 + 0.3 * band) + c2 * wisp * neb * 0.28 + c * band * 0.06 + c2 * pow(band, 6.0) * 0.05;
}
vec3 day(vec3 d, vec3 c, vec3 c2, float seed) {
  float up = d.y;
  vec3 top = mix(vec3(0.16, 0.45, 0.95), c, 0.18), hor = mix(vec3(0.95, 0.97, 1.0), c, 0.42);
  vec3 col = mix(hor, top, smoothstep(-0.15, 0.75, up));
  col = mix(col, mix(c, c2, 0.35), 0.3 * exp(-abs(up + 0.05) * 6.0));                   // the horizon glows its colour
  col = mix(col, vec3(1.0), 0.12 * exp(-abs(up + 0.6) * 3.0));
  vec3 sd = normalize(vec3(0.55, 0.42, -0.72)); float s = max(dot(d, sd), 0.0);         // a sun in its colour
  col += mix(c, vec3(1.0), 0.55) * (pow(s, 10.0) * 0.45 + pow(s, 260.0) * 2.5);
  float cl = smoothstep(0.56, 0.8, fbm(d * vec3(3.0, 7.0, 3.0) + seed)) * smoothstep(-0.35, 0.25, up);
  col = mix(col, mix(vec3(1.0), c, 0.12), cl * 0.65);                                    // high, thin clouds
  float haze = smoothstep(0.55, 0.85, fbm(d * 2.4 + 3.1 + seed)) * smoothstep(-0.2, 0.5, up);
  return mix(col, mix(col, c2, 0.5), haze * 0.25);                                       // drifting veils of its colour
}
void main() {
  vec3 d = normalize(vD);
  vec3 A = mix(night(d, aC, aC2, aDk, 0.0), day(d, aC, aC2, 0.0), aDay);
  vec3 B = mix(night(d, bC, bC2, bDk, 4.0), day(d, bC, bC2, 4.0), bDay);
  float ang = 1.0 - dot(d, uDir), front = uMix * 2.7 - 0.35;
  float k = 1.0 - smoothstep(front - 0.22, front + 0.04, ang);
  vec3 col = mix(A, B, k);
  float edge = exp(-pow((ang - front) * 7.0, 2.0)) * step(0.001, uMix) * step(uMix, 0.999);
  col += mix(bC, vec3(1.0, 0.95, 0.8), 0.35) * edge * 1.6;                                // the wave's burning front
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * uA, uA);                                        // faded in over the page
}`}),t=new Me(new gn(1e3,48,32),e);return t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,u:i}}function z1(i){let e=new mn(1,1),t=new Fa;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv);let n=new Float32Array(i*3),s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),c=(A,b)=>new Er(A,b).setUsage(wo),l=c(n,3),h=c(s,3),u=c(r,1),d=c(o,1),f=c(a,1);t.setAttribute("iPos",l),t.setAttribute("iCol",h),t.setAttribute("iA",u),t.setAttribute("iSize",d),t.setAttribute("iRot",f),t.instanceCount=i;let g=new xi({transparent:!0,depthWrite:!1,blending:An,vertexShader:`attribute vec3 iPos, iCol; attribute float iA, iSize, iRot; varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vUv = uv; vCol = iCol; vA = iA; vec4 mv = modelViewMatrix * vec4(iPos, 1.0); float c = cos(iRot), s = sin(iRot);
        mv.xy += mat2(c, s, -s, c) * position.xy * iSize; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vec2 p = vUv - 0.5; p.y *= 0.8; float m = smoothstep(0.5, 0.0, length(p)); m *= m;
        gl_FragColor = vec4(vCol, vA * m); if (gl_FragColor.a < 0.004) discard;
        #include <colorspace_fragment>
      }`}),v=new Me(t,g);v.frustumCulled=!1,v.renderOrder=6;let p=Array.from({length:i},()=>({on:!1,p:at(),v:at(),age:0,life:1,s0:1,s1:1,kind:0,rot:0,w:0,g:0,drag:0})),m=0,_=new Ue("#fff6d8"),T=new Ue,S=new Ue("#ffffff");return{mesh:v,mat:g,fireA:new Ue,fireB:new Ue,emit(A,b,{life:x=.5,s0:w=.3,s1:D=1,kind:P=0,g:O=0,drag:k=1.5}={}){let B=p[m];m=(m+1)%i,B.on=!0,B.p.copy(A),B.v.copy(b),B.age=0,B.life=x,B.s0=w,B.s1=D,B.kind=P,B.g=O,B.drag=k,B.rot=sn(m*1.7)*6.3,B.w=(sn(m*3.1)-.5)*6},update(A){for(let b=0;b<i;b++){let x=p[b];if(!x.on){r[b]&&(r[b]=0,o[b]=0);continue}if(x.age+=A,x.age>=x.life){x.on=!1,r[b]=0,o[b]=0;continue}x.v.y+=x.g*A,x.v.multiplyScalar(Math.exp(-x.drag*A)),x.p.addScaledVector(x.v,A),x.rot+=x.w*A;let w=x.age/x.life;x.kind===0?(w<.18?T.lerpColors(_,this.fireA,w/.18):w<.55?T.lerpColors(this.fireA,this.fireB,(w-.18)/.37):T.copy(this.fireB),r[b]=(1-w)**1.4*Math.min(1,x.age*25)):(w<.3?T.lerpColors(S,_,w/.3):T.lerpColors(_,this.fireA,(w-.3)/.7),r[b]=1-w*w),n[b*3]=x.p.x,n[b*3+1]=x.p.y,n[b*3+2]=x.p.z,s[b*3]=T.r,s[b*3+1]=T.g,s[b*3+2]=T.b,o[b]=oi(x.s0,x.s1,w),a[b]=x.rot}l.needsUpdate=h.needsUpdate=u.needsUpdate=d.needsUpdate=f.needsUpdate=!0},clear(){p.forEach(A=>{A.on=!1}),r.fill(0),o.fill(0),u.needsUpdate=d.needsUpdate=!0}}}function k1(i){let e=new Cs(.82,1,96),t=new Xe,n=Array.from({length:i},()=>{let r=new Bt({transparent:!0,opacity:0,depthWrite:!1,side:cn,toneMapped:!1,blending:An}),o=new Me(e,r);return o.visible=!1,o.renderOrder=7,t.add(o),{m:o,mat:r,age:0,life:1,size:1,on:!1}}),s=0;return{group:t,list:n,fire(r,o,a,c,l=.7){let h=n[s];s=(s+1)%i,h.on=!0,h.age=0,h.life=l,h.size=a,h.m.visible=!0,h.m.position.copy(r),h.m.quaternion.setFromUnitVectors($h,o),h.mat.color.copy(c)},update(r){for(let o of n){if(!o.on)continue;o.age+=r;let a=o.age/o.life;if(a>=1){o.on=!1,o.m.visible=!1;continue}o.m.scale.setScalar(o.size*(.08+.92*(1-(1-a)**3))),o.mat.opacity=(1-a)**1.5}},clear(){n.forEach(r=>{r.on=!1,r.m.visible=!1})},blend(r){n.forEach(o=>{o.mat.blending=r})}}}function hm(i){let e=document.createElement("canvas");e.width=512,e.height=256;let t=new En(e);t.colorSpace=nn;let n=new Xe,s=new Lt({map:t,roughness:.75,emissiveIntensity:.16,transparent:!0}),r=new Me(new gn(i,64,40),s);r.rotation.z=.32,n.add(r);let o=new Ln({map:$d(),blending:An,depthWrite:!1,transparent:!0,toneMapped:!1}),a=new Rn(o);a.scale.setScalar(i*4.4),a.renderOrder=-1,n.add(a);let c=new Xe;c.rotation.set(1.22,0,-.3),n.add(c);let l=[],h=[0,1,2,3].map(f=>{let g=new Bt({transparent:!0,opacity:.8,toneMapped:!1,depthWrite:!1}),v=new Me(new Wn(i*(1.42+f*.16),i*(f===1?.02:.012),8,200),g);return c.add(v),l.push(v),g}),u=new Ue,d=new Ue("#ffffff");return{group:n,ball:r,ballMat:s,glowMat:o,rings:c,ringMats:h,ringMeshes:l,paint({color:f,color2:g,dark:v}){Vh(e,f,g,v),t.needsUpdate=!0,u.set(f),s.emissive.set(f),o.color.set(f),h.forEach(p=>p.color.set(f))},fade(f,g){s.opacity=f,o.opacity=f*(g?.3:.75),h.forEach(v=>{v.opacity=f*.9})},flare(f){h.forEach(g=>g.color.copy(u).lerp(d,f*.8)),l.forEach((g,v)=>g.scale.setScalar(1+f*(.06+v*.03)))}}}function G1(){let i=new Xe,e=El("#2b2733"),t=El("#17151c",{roughness:.9,clearcoat:0}),n=El("#c9ced8",{metalness:.7,roughness:.3}),s=El("#ffe9a8",{emissive:"#ffd23a",emissiveIntensity:0}),r=new Bt({color:"#ff9a2a",toneMapped:!1}),o=new Me(new hn(1.1,.07,.46,3,.03),e);o.position.y=-.035,i.add(o);let a=new Me(new hn(1.06,.012,.42,2,.005),t);a.position.y=.002,i.add(a);let c=new Me(new hn(1.12,.03,.48,2,.012),r);c.position.y=-.05,i.add(c);for(let l of[-1,1]){let h=new Xe;h.position.set(l*.55,-.035,0),h.rotation.z=l*.36,i.add(h);let u=new Me(new hn(.34,.07,.46,3,.03),e);u.position.x=l*.15,h.add(u);let d=new Me(new hn(.32,.012,.42,2,.005),t);d.position.set(l*.15,.037,0),h.add(d);let f=new Me(new hn(.34,.03,.48,2,.012),r);f.position.set(l*.15,-.015,0),h.add(f);let g=new Me(new hn(.12,.09,.42,2,.02),n);g.position.set(l*.4,-.12,0),i.add(g);for(let v of[-1,1]){let p=new Me(new ln(.085,.085,.08,20),s);p.rotation.x=Math.PI/2,p.position.set(l*.4,-.17,v*.2),i.add(p)}}return{group:i,deckMat:e,wheelMat:s,rimMat:r}}function V1(){let i=new Xe,e=new Bt({toneMapped:!1,transparent:!0}),t=new Bt({toneMapped:!1,transparent:!0}),n=new Me(new Wn(Sl,.28,16,160),e),s=new Me(new Wn(Sl*1.08,.09,8,160),t),r={uT:{value:0},uA:{value:0},uC:{value:new Ue},uC2:{value:new Ue}},o=new xi({uniforms:r,transparent:!0,depthWrite:!1,side:cn,blending:An,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT, uA; uniform vec3 uC, uC2; varying vec2 vUv;
      void main() { vec2 p = vUv - 0.5; float r = length(p) * 2.0, a = atan(p.y, p.x);
        float s = 0.5 + 0.5 * sin(a * 5.0 + r * 16.0 - uT * 9.0), s2 = 0.5 + 0.5 * sin(-a * 3.0 + r * 9.0 - uT * 5.0);
        vec3 col = mix(uC2, uC, s) + vec3(1.0, 0.95, 0.85) * exp(-r * 5.0) * 0.8 + uC * s2 * 0.3;
        gl_FragColor = vec4(col, uA * smoothstep(1.0, 0.82, r) * (0.18 + 0.32 * s + 0.4 * exp(-r * 3.0)));
        #include <colorspace_fragment>
      }`}),a=new Me(new Sr(Sl,96),o);return i.add(n,s,a),{group:i,ring:n,ring2:s,ringMat:e,ring2Mat:t,skinMat:o,u:r}}function W1(i,{onEvent:e}={}){let t=Jn.orange,n=Ii(i);n.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new wn;s.environment=n.env,s.environmentIntensity=.55;let r=new xn("#ffffff",2.1),o=new xn(t.rim,1.1),a=new Xn("#ffffff","#ffd2a8",.85);r.position.set(-1.6,7,4.4),o.position.set(3,4,-4),s.add(a,r,o);let c=new ls("#ff8a2a",0,0,1.3);s.add(c);let l=ji();l.theme("orange",!0);let h=new Xe,u=new Xe,d=new Xe,f=new Xe;h.add(u),u.add(l.object),h.add(d),d.add(f),s.add(h);let g=G1();f.add(g.group);let v=ar(40,6),p=[0,1,2].map(()=>El("#000000",{emissiveIntensity:.75,clearcoat:0,roughness:.6})),m=[1,.62].map(Oe=>{let Z=new Xe;return Z.userData.size=Oe,[1,.68,.4].forEach((_t,ot)=>{let y=new Me(v,p[ot]);y.scale.setScalar(_t),y.position.set(0,.95*_t,.18*ot),Z.add(y)}),s.add(Z),Z}),_=z1(1800);s.add(_.mesh);let T=k1(8);s.add(T.group);let S=H1();s.add(S.mesh);let A=hm(1),b=hm(jd);b.group.position.copy(Zh),s.add(A.group,b.group);let x=V1();s.add(x.group);let w=1400,D=new Float32Array(w*3),P=new Float32Array(w*3);for(let Oe=0;Oe<w;Oe++){let Z=sn(Oe*1.1)*2-1,_t=sn(Oe*2.2)*Math.PI*2,ot=Math.sqrt(1-Z*Z);D.set([Math.cos(_t)*ot*800,Z*800,Math.sin(_t)*ot*800],Oe*3)}let O=new kt;O.setAttribute("position",new Mn(D,3)),O.setAttribute("color",new Mn(P,3));let k=new rs({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),B=new Ts(O,k);B.frustumCulled=!1,B.renderOrder=-9,s.add(B);let I=Hr(26,()=>({pos:at(),size:10})),W=Hr(30,()=>({pos:at(),size:10}));s.add(I.group,W.group);let ce=320,Q=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),de=new Vn(new Vt(.07,.07,1),Q,ce);de.frustumCulled=!1,s.add(de);let te=Array.from({length:ce},()=>({p:at(),q:new qt,u:0})),le=new Zt(30,1,.1,2600),ye=am/2/Math.tan(15*Math.PI/180),ke=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Qe=new Me(new mn(4,4),ke);Qe.position.z=-.3,Qe.renderOrder=999,le.add(Qe),s.add(le);let pe=at(0,0,ye),Le=1,He=1,Be=.01;function Pe(){Le=i.clientWidth,He=i.clientHeight,!(!Le||!He)&&(n.setSize(Le,He,!1),le.aspect=Le/He,Be=am/He,E||(le.position.copy(pe),le.fov=30,le.lookAt(0,0,0)),le.updateProjectionMatrix(),le.updateMatrixWorld())}let Je=(Oe,Z)=>at((Oe-Le/2)*Be,(He/2-Z)*Be,0),St=new Zt(22,1,.1,60);Fr(St);function ze(Oe){let Z=X=>{let xe=at(0,X,0).project(St);return[Oe.left+(xe.x+1)/2*Oe.width,Oe.top+(1-xe.y)/2*Oe.height]},[_t,ot]=Z(0),[,y]=Z(gl*2),L=(ot-y)/(gl*2)*Be,j=Je(_t,ot),Y=at(0,gl,0).sub(St.position).normalize(),R=j.clone().addScaledVector(Gt,gl*L).sub(pe).normalize();return{feet:j,s:L,align:new qt().setFromUnitVectors(Y,R)}}let Ne=(Oe,Z=at())=>Z.set(Math.cos(Oe)*cm,Math.sin(Oe)*cm,0).applyMatrix4(b.rings.matrixWorld),Ye=at(),me=at(),_e=at(),Re=new bt;function Fe(Oe,Z,_t){return Ye.copy(Oe).normalize(),_e.crossVectors(Ye,Z),_e.lengthSq()<1e-8&&_e.set(0,0,1),_e.normalize(),me.crossVectors(_e,Ye),_t.setFromRotationMatrix(Re.makeBasis(Ye,me,_e))}function Ae(Oe,Z,_t){return me.copy(Oe).normalize(),_e.copy(Z).addScaledVector(me,-Z.dot(me)),_e.lengthSq()<1e-6&&_e.set(0,0,1),_e.normalize(),Ye.crossVectors(me,_e).normalize(),_e.crossVectors(Ye,me),_t.setFromRotationMatrix(Re.makeBasis(Ye,me,_e))}let qe=at(),We=at(0,0,-1),nt=at(1,0,0),ut=at(),Ke=at(),G=at(),Nt=at(),ct=[{at:0,blend:0,f:(Oe,Z,_t)=>{let ot=tn(Wt(Oe,.25,_l))*.3;Z.pos.copy(pe).lerp(qe,ot*.45),Z.look.set(0,0,0).lerp(qe,ot*2),Z.fov=30,Z.roll=0}},{at:_l-.06,blend:.5,f:(Oe,Z,_t)=>{let ot=_t.spot.s,y=tn(Wt(Oe,_l,jt));Z.pos.copy(_t.spot.feet).add(G.set(oi(2.6,1.9,y),oi(1.3,.9,y),oi(7.2,5.6,y)).multiplyScalar(ot)),Z.look.copy(_t.spot.feet).addScaledVector(Gt,1.1*ot),Z.fov=44,Z.roll=-.05*y}},{at:jt-.03,blend:.14,f:(Oe,Z,_t)=>{let ot=_t.scl;Z.pos.copy(qe).addScaledVector(We,-5*ot).addScaledVector(Gt,1.3*ot).addScaledVector(nt,-.7*ot),Z.look.copy(qe).addScaledVector(We,5*ot),Z.fov=60,Z.roll=.06*Math.sin(Oe*3)}},{at:jt+.5,blend:.45,f:(Oe,Z,_t)=>{let ot=_t.scl;Z.pos.copy(qe).addScaledVector(nt,4.2*ot).addScaledVector(We,3.2*ot).addScaledVector(Gt,.6*ot),Z.look.copy(qe).addScaledVector(Gt,.15*ot).addScaledVector(We,-.5*ot),Z.fov=40,Z.roll=-.12}},{at:0,gate:-.42,blend:.32,f:(Oe,Z,_t)=>{Z.pos.copy(kr).addScaledVector(_t.gateN,10).addScaledVector(_t.gateSide,8.5).addScaledVector(Gt,2.2),Z.look.copy(qe).lerp(kr,.15),Z.fov=48,Z.roll=.08}},{at:0,gate:.3,blend:.5,f:(Oe,Z,_t)=>{let ot=_t.scl;Z.pos.copy(qe).addScaledVector(We,-6*ot).addScaledVector(Gt,2.3*ot).addScaledVector(nt,-1.6*ot),Z.look.copy(qe).lerp(Zh,.42),Z.fov=50,Z.roll=0}},{at:vl-.08,blend:.32,f:(Oe,Z,_t)=>{Z.pos.copy(qe).addScaledVector(nt,5.6).addScaledVector(Gt,1.6).addScaledVector(We,-2.2),Z.look.copy(qe).addScaledVector(We,.8),Z.fov=40,Z.roll=.07}},{at:qs-.02,blend:.2,f:(Oe,Z,_t)=>{let ot=tn(Wt(Oe,qs,es-.04)),y=_t.a0-1.25+ot*2.4,L=6.8;Z.pos.set(qe.x+Math.sin(y)*L,qe.y+.4+Math.sin(ot*Math.PI)*1.3,qe.z+Math.cos(y)*L),Z.look.copy(qe),Z.fov=42,Z.roll=0}},{at:es-.1,blend:.22,f:(Oe,Z,_t)=>{Z.pos.copy(_t.top).add(_t.landCam),Z.look.copy(_t.top).addScaledVector(Gt,1.1),Z.fov=46,Z.roll=0}}],st={pos:at(),look:at(),fov:30,roll:0},be={pos:at(),look:at(),fov:30,roll:0},V=at(),q=0;function ee(Oe,Z){let _t=j=>j.gate!==void 0?Z.\u03C4Gate+j.gate:j.at,ot=0;for(;ot+1<ct.length&&Oe>=_t(ct[ot+1]);)ot++;let y=ct[ot];y.f(Oe,be,Z);let L=ot?tn(Wt(Oe,_t(y),_t(y)+y.blend)):1;if(L<1){ct[ot-1].f(Oe,st,Z),ut.lerpVectors(st.pos,be.pos,L),Ke.lerpVectors(st.look,be.look,L),le.fov=oi(st.fov,be.fov,L),q=oi(st.roll,be.roll,L),V.subVectors(be.pos,st.pos);let j=V.length();j>.001&&(V.cross(Gt),V.lengthSq()<1e-6&&V.set(1,0,0),ut.addScaledVector(V.normalize(),Math.sin(Math.PI*L)*Math.min(j,12)*.35))}else ut.copy(be.pos),Ke.copy(be.look),le.fov=be.fov,q=be.roll}let E=null,M=0,F=0,fe=0,$=0,ge=0,he=0,U=0,H=Oe=>e?.(Oe),J=(Oe,Z)=>{E.fired.has(Oe)||(E.fired.add(Oe),Z?.())},C=at(),ie=at(),re=at(),Ee=at(),Se=at(),we=at(),Ze=at(),ue=at(),z=at(),ae=at(),K=new qt,ne=new qt,Ge=new qt,rt=new Yt,wt=new Ue,Rt=new Ue,Ht=new Ue,Qt=new Ue,$t=new Ue("#ffffff"),rn=(Oe,Z,_t,{s:ot=1,kind:y=0,up:L=.6,life:j=.6,g:Y}={})=>{for(let R=0;R<Z;R++){let X=sn(M*13+R*7.7),xe=X*Math.PI*2,se=(sn(X*9+R)-.3)*1.4,ve=_t*(.4+sn(X*5+R)*.8);we.set(Math.cos(xe)*Math.cos(se),Math.abs(Math.sin(se))*L+.1,Math.sin(xe)*Math.cos(se)).multiplyScalar(ve),_.emit(Oe,we,y?{life:j*(.6+X*.6),s0:.12*ot,s1:.04*ot,kind:1,g:Y??-9*ot,drag:1.2}:{life:j*(.6+X*.7),s0:.35*ot,s1:1.4*ot,g:Y??2*ot,drag:2.4})}},oe=Oe=>({c:new Ue(Oe.color),c2:new Ue(Oe.color2),dk:new Ue(Oe.dark),day:Oe.day});function Te(Oe){let Z=E;Z.t+=Oe;let _t=tn(Wt(Z.\u03C4,fr[0]-.05,fr[0]+.02))*(1-tn(Wt(Z.\u03C4,fr[1]-.03,fr[1]+.05))),ot=Oe*(1-.74*_t);Z.\u03C4+=ot,Z.sdt=ot;let y=Z.\u03C4,L=Z.spot.s;Z.t>.04&&J("swap",()=>Z.cb.swap?.());let j=tn(Wt(Z.t,0,.3)),Y=tn(Wt(y,Z.\u03C4Gate-.04,Z.\u03C4Gate+.5)),R=tn(Wt(y,Z.\u03C4Gate-.05,Z.\u03C4Gate+.2)),X=oi(Z.A.day?1:0,Z.B.day?1:0,Y);S.u.uA.value=j,S.u.uMix.value=Y,S.u.uT.value=M,Rt.copy(Z.A.c).lerp(Z.B.c,R),Ht.copy(Z.A.c2).lerp(Z.B.c2,R),_.fireA.copy(Rt),_.fireB.copy(Ht),_.mat.blending=X>.5?Ls:An,T.blend(X>.5?Ls:An),A.group.position.copy(Z.oldAt).addScaledVector(Gt,-Z.sink*tn(Wt(y,.15,.55))),A.fade(j*(1-tn(Wt(y,Z.\u03C4Gate,Z.\u03C4Gate+.3))),Z.A.day),A.ball.rotation.y+=ot*.25,b.fade(tn(Wt(y,jt+.4,Z.\u03C4Gate)),Z.B.day),b.ball.rotation.y+=ot*.12,A.flare(Math.max(0,1-Math.abs(y-jt-.08)/.35)),b.flare(Math.max(Math.max(0,1-Math.abs(y-es-.08)/.45),.35*tn(Wt(y,es,Yh)))),b.group.updateMatrixWorld(!0);let xe=Wt(y,Z.\u03C4Gate,Z.\u03C4Gate+.4);x.u.uT.value=M,x.u.uA.value=tn(Wt(y,jt+.2,jt+.9))*(1-tn(Wt(y,Z.\u03C4Gate-.03,Z.\u03C4Gate+.08))),x.group.scale.setScalar(1+1.8*tn(xe)),x.ringMat.opacity=x.ring2Mat.opacity=tn(Wt(y,jt+.2,jt+.9))*(1-xe),x.ring.rotation.z+=ot*1.5,x.ring2.rotation.z-=ot*2.4,x.group.visible=y>jt&&xe<1,ie.copy(C);let se=0;if(y<jt){C.copy(Z.spot.feet),h.quaternion.copy(Z.spot.align),Z.scl=L;let tt=Wt(y,xl,yl),pt=tn(Wt(y,O1,Kd-.04));if(g.group.visible=y>xl,y<yl){let Ut=tt*tt;d.position.set(oi(-6,-2.3,Ut),oi(12,Xs,Ut),oi(-3,0,Ut)),f.rotation.set(0,0,(1-Ut)*8)}else d.position.set(oi(-2.3,0,pt),Xs,0),f.rotation.set(0,0,0);y>xl&&J("whoosh",()=>{H("whoosh"),l.set("surprised"),l.lookAt(-.8,.9)}),y>yl&&J("slam",()=>{H("slam"),$=.55,fe=-4,h.updateMatrixWorld(!0),g.group.getWorldPosition(Se),T.fire(Se.clone().addScaledVector(Gt,-.1*L),Gt,3.2*L,Qt.copy(Rt).lerp($t,.3),.6),rn(Se,40,6*L,{s:L}),rn(Se,30,9*L,{s:L,kind:1})}),y>yl+.14&&J("shades",()=>{l.set("cool"),l.lookAt(0,0)});let dt=Wt(y,_l,Kd);y>_l&&J("hop",()=>{H("hop"),l.set("excited"),fe=5}),u.position.y=oi(0,Xs,tn(dt))+Math.sin(Math.PI*dt)*.75,y>Kd&&J("on",()=>{H("land"),fe=-6}),y>Wo&&J("ignite",()=>{H("ignite"),l.set("charging"),$=.35,he=1.8,h.updateMatrixWorld(!0),g.group.getWorldPosition(Se),rn(Se,70,4*L,{s:L*1.2,up:1.4,life:.7}),T.fire(Se.clone().addScaledVector(Gt,-.12*L),Gt,2.4*L,Rt,.5)}),y>Wo&&y<jt-.04&&(F+=(-.24-F)*(1-Math.exp(-14*Oe)),$=Math.max($,.12*Wt(y,Wo,jt)))}else if(y<vl){J("ollie",()=>{H("ollie"),l.set("leap"),fe=9,$=.6,ge=16,T.fire(Z.spot.feet.clone(),Gt,3.6*L,Qt.copy(Rt).lerp($t,.4),.7),T.fire(Z.spot.feet.clone(),Gt,6*L,Ht,1),rn(Z.spot.feet,60,7*L,{s:L*1.2})}),y>jt+.18&&J("launch",()=>{H("launch"),l.set("surfcool")});let tt=Wt(y,jt,vl);Z.curve.getPointAt(tt,C),Z.curve.getTangentAt(tt,re),Z.scl=oi(L,1,tn(Wt(y,jt,jt+.5)));let pt=Wt(y,jt,jt+.42);C.addScaledVector(Gt,Math.sin(Math.PI*pt)*1.1*Z.scl),f.rotation.set(tn(Wt(y,jt+.02,jt+.36))*Math.PI*2,0,0),d.position.set(0,Xs,0),u.position.y=Xs;let dt=tn(Wt(y,Z.\u03C4Gate-.2,Z.\u03C4Gate+.24))*Math.PI*2,Ut=-re.x*.9*(1-tn(Wt(tt,.85,1)));Ee.copy(Gt).applyAxisAngle(re,dt+Ut),Fe(re,Ee,K),h.quaternion.copy(Z.spot.align).slerp(K,tn(Wt(y,jt,jt+.3))),se=Math.sin(Math.PI*Ml(tt*1.15,0,1))*.6+.4,y>Z.\u03C4Gate-.2&&J("portal",()=>{H("portal"),l.set("excited")}),y>Z.\u03C4Gate&&J("through",()=>{ge=20,$=.4,T.fire(kr,Z.gateN,Sl*1.4,Qt.copy(Z.B.c).lerp($t,.3),.9),T.fire(kr,Z.gateN,Sl*2.4,Z.B.c2,1.3),rn(C,80,12,{s:1.4,life:.8}),rn(C,60,16,{kind:1,g:-3})}),y>Z.\u03C4Gate+.32&&J("awe",()=>l.set("surf"))}else if(y<qs){J("grind",()=>{H("grind"),l.set("excited"),fe=-4,$=.25});let tt=Wt(y,vl,qs),pt=oi(Z.th0,Z.th1,tt);Ne(pt,C).addScaledVector(Z.nrm,.05),Se.copy(Ne(pt+Z.dir*.05,at())).sub(Ne(pt,we)).normalize(),Fe(Se,Z.nrm,K),h.quaternion.slerp(K,1-Math.exp(-16*Oe)),Z.scl=1,d.position.set(0,Xs,0),u.position.y=Xs,f.rotation.set(0,0,0),$=Math.max($,.08);for(let dt=0;dt<6;dt++){let Ut=sn(M*71+dt*17);_.emit(we.copy(C).addScaledVector(Z.nrm,-.15),at((sn(Ut*3)-.5)*7,sn(Ut*5)*6,(sn(Ut*7)-.5)*7),{life:.35+Ut*.35,s0:.14,s1:.04,kind:1,g:-12,drag:.8})}se=.7}else if(y<es){J("jump",()=>{H("jump"),fe=9,l.set("leap"),rn(C,40,6,{kind:1})}),y>fr[0]&&J("slow",()=>H("slow")),y>fr[0]+.09&&J("wink",()=>l.set("winking")),y>fr[1]-.04&&J("dive",()=>{l.set("excited"),ge=10});let tt=Wt(y,qs,es),pt=tn(tt);C.lerpVectors(Z.g1,Z.top,pt).addScaledVector(Gt,4*tt*(1-tt)*5.5),Ae(Gt,Z.landCam,ne),Ge.setFromAxisAngle(Gt,(1-tn(Wt(y,qs+.02,fr[1])))*Math.PI*2),K.copy(ne).premultiply(Ge),h.quaternion.slerp(K,1-Math.exp(-18*ot)),f.rotation.set(tn(Wt(y,qs+.03,es-.06))*Math.PI*4,0,0),Z.scl=1,d.position.set(0,Xs,0),u.position.y=Xs}else J("touch",()=>{H("land"),fe=-9,$=1.1,ge=-6,he=1.2,l.set("celebrating"),T.fire(Z.top.clone().addScaledVector(Gt,.05),Gt,6,Qt.copy(Z.B.c).lerp($t,.4),.7),T.fire(Z.top.clone().addScaledVector(Gt,.05),Gt,10,Z.B.c2,1),rn(Z.top,60,8,{s:.9,up:1.2,life:.55}),rn(Z.top,110,15,{kind:1,s:1.4})}),C.copy(Z.top),Ae(Gt,Z.landCam,ne),h.quaternion.copy(ne),f.rotation.set(0,0,0);h.position.copy(C),h.scale.setScalar(Z.scl),h.updateMatrixWorld(!0),qe.set(0,gl,0).applyQuaternion(h.quaternion).multiplyScalar(Z.scl).add(C),Se.subVectors(C,ie),y>=jt&&Se.lengthSq()>1e-6&&We.lerp(Se.normalize(),1-Math.exp(-10*Oe)).normalize(),Se.copy($h).applyQuaternion(h.quaternion),(y>=jt&&y<Z.\u03C4Gate-.22||y>Z.\u03C4Gate+.3)&&nt.lerp(Se,1-Math.exp(-6*Oe)).normalize();let ve=y<xl?0:y<yl?.8:y<Wo?.3:y<es?1:.25;he=Math.max(ve,he-Oe*1.5),U=oi(U,y>Wo?1:y>xl?.4:0,1-Math.exp(-8*Oe)),g.wheelMat.emissive.copy(Rt),g.wheelMat.emissiveIntensity=U*1.6,g.rimMat.color.copy(Rt).lerp($t,.2*U),p[0].emissive.copy(Ht),p[1].emissive.copy(Rt),p[2].emissive.copy(Rt).lerp($t,.75),p.forEach(tt=>tt.color.copy(tt.emissive).multiplyScalar(.4)),lr(v,M*2.2,1),z.copy(Ze),g.group.localToWorld(Ze.set(-.62,.02,0)),g.group.localToWorld(ue.set(.62,.02,0)),ae.subVectors(Ze,z).divideScalar(Math.max(ot,1e-4)),Z.t<.05&&ae.set(0,0,0);let Ce=ae.length(),Ve=Ml(Ce/(8*Z.scl),0,1);if(m.forEach((tt,pt)=>{tt.visible=he>.01,tt.position.copy(pt?ue:Ze),Se.copy(ae).normalize().multiplyScalar(-Ve).addScaledVector(Gt,.5+(1-Ve)),Se.lengthSq()<1e-6&&Se.copy(Gt),Se.normalize(),me.copy(Se),_e.subVectors(le.position,tt.position),_e.addScaledVector(me,-_e.dot(me)),_e.lengthSq()<1e-6&&_e.set(0,0,1),_e.normalize(),Ye.crossVectors(me,_e),tt.quaternion.setFromRotationMatrix(Re.makeBasis(Ye,me,_e));let dt=tt.userData.size*Z.scl*.42*he*(y<jt?1:1.2);tt.scale.set(dt,dt*(1+Ve*1.6+se*.6),dt)}),he>.05){let tt=Math.round(he*(2+Ve*9));for(let pt=0;pt<tt;pt++){let dt=sn(M*37+pt*3.3),Ut=(pt+dt)/tt;Se.lerpVectors(z.lengthSq()?z:Ze,Ze,Ut).addScaledVector(at(sn(dt*3)-.5,sn(dt*5)-.5,sn(dt*7)-.5),.35*Z.scl),we.copy(ae).multiplyScalar(.12).add(at((sn(dt*11)-.5)*1.6,1+sn(dt*13)*1.5,(sn(dt*17)-.5)*1.6).multiplyScalar(Z.scl)),_.emit(Se,we,{life:.35+dt*.35+Ve*.25,s0:.45*Z.scl*he,s1:(1.1+Ve)*Z.scl,g:2*Z.scl,drag:2.2})}y>Wo&&_.emit(ue,at(sn(M)-.5,1.4,0).multiplyScalar(Z.scl),{life:.4,s0:.3*Z.scl,s1:.8*Z.scl,g:2*Z.scl})}if(c.position.copy(Ze).addScaledVector(Gt,.5*Z.scl),c.color.copy(Rt),c.intensity=he*(X>.5?3:7)*Z.scl*Z.scl,ee(y,Z),$*=Math.exp(-5*Oe),ge*=Math.exp(-4*Oe),$>.002){let tt=M*61,pt=$*.18*Math.max(Z.scl,.6);ut.add(Se.set(Math.sin(tt*1.3),Math.sin(tt*1.7+1),Math.sin(tt*1.1+2)).multiplyScalar(pt)),Ke.add(Se.set(Math.sin(tt*1.9+3),Math.sin(tt*1.5+4),0).multiplyScalar(pt*.6))}le.position.copy(ut),le.up.copy(Gt),le.lookAt(Ke),le.rotateZ(q),le.fov=Math.min(95,le.fov+ge),le.updateProjectionMatrix(),le.updateMatrixWorld(),S.mesh.position.copy(le.position),B.position.copy(le.position);let De=tn(Wt(y,es+.16,Yh));ke.opacity=De,ke.color.copy(wt),y>=Yh&&J("turn",()=>{H("flash"),Z.cb.turn?.()}),i.style.opacity=String(1-tn(Wt(y,Yh+.08,lm))),y>=lm&&J("done",()=>{Z.over=!0,ke.opacity=0,S.u.uA.value=0,Bn.forEach(tt=>{tt.visible=!1}),_.clear(),T.clear(),i.style.opacity="",Z.cb.done?.()}),k.opacity=j*(1-X)*.9*(1-De),I.mat.opacity=j*(Z.A.day?1:0)*(1-Y)*(1-De)*.95,W.mat.opacity=(Z.B.day?1:0)*Y*(1-De)*.95;let $e=y>jt&&y<qs?Math.sin(Math.PI*Wt(y,jt,qs)):0;Q.opacity=j*Math.min(1,$e*1.6)*(1-De)*(X>.5?.85:.95);let ft=.5+$e*7;for(let tt=0;tt<ce;tt++){let pt=te[tt];rt.position.copy(pt.p),rt.quaternion.copy(pt.q),rt.scale.set(1,1,ft),rt.updateMatrix(),de.setMatrixAt(tt,rt.matrix)}de.instanceMatrix.needsUpdate=!0}function je(Oe,Z){fe+=-F*230*Oe,fe*=Math.exp(-10*Oe),F=Ml(F+fe*Oe,-.32,.32),u.scale.set(1-F*.5,1+F,1-F*.5),l.update(Z,le),_.update(Z),T.update(Z),s.updateMatrixWorld(!0)}let mt=0,gt=0,it=!1,Xt=Oe=>{let Z=Ml((Oe-mt)/1e3,0,.05);mt=Oe,n.ready&&E&&!E.over&&(M+=Z,Te(Z),je(Z,E.sdt)),n.render(s,le),E&&!E.over?gt=requestAnimationFrame(Xt):it=!1},bn=new ResizeObserver(()=>{Pe(),it||n.render(s,le)});Pe(),l.set("happy",!0),l.still();let Bn=[h,A.group,b.group,de,B,I.group,W.group,S.mesh,_.mesh,T.group,x.group,...m];Bn.forEach(Oe=>{Oe.visible=!1}),n.softStart(s,le),bn.observe(i);let Si=Oe=>({color:Oe?.color??"#f7c948",color2:Oe?.color2??"#ff9f1c",dark:Oe?.dark??"#c9921a",day:!!Oe?.day});return{play(Oe,{from:Z,to:_t,planet:ot}={},y={}){let L=Oe?.();if(!L){y.swap?.(),y.turn?.(),y.done?.();return}cancelAnimationFrame(gt);let j=Si(Z),Y=Si(_t);E={t:0,\u03C4:0,sdt:0,cb:y,fired:new Set,over:!1,A:oe(j),B:oe(Y),spot:null,scl:1},Pe(),le.position.copy(pe),le.fov=30,le.lookAt(0,0,0),le.updateProjectionMatrix(),le.updateMatrixWorld();let R=E.spot=ze(L);E.scl=R.s;let X=ot?.();X&&X.width>0?(A.group.scale.setScalar(X.width*(34/180)*Be),A.group.position.copy(Je(X.left+X.width/2,X.top+X.height/2))):(A.group.scale.setScalar(2.2),A.group.position.copy(R.feet).add(at(3.2,.6,0))),E.oldAt=A.group.position.clone(),E.sink=Math.max(0,E.oldAt.y+A.group.scale.x*1-R.feet.y+.04*R.s),A.paint(j),b.paint(Y);let xe=S.u;xe.aC.value.copy(E.A.c),xe.aC2.value.copy(E.A.c2),xe.aDk.value.copy(E.A.dk),xe.aDay.value=j.day?1:0,xe.bC.value.copy(E.B.c),xe.bC2.value.copy(E.B.c2),xe.bDk.value.copy(E.B.dk),xe.bDay.value=Y.day?1:0;for(let ht=0;ht<w;ht++)Qt.copy($t).lerp(ht%2?E.B.c:E.A.c,sn(ht*4.4)*.6),P.set([Qt.r,Qt.g,Qt.b],ht*3);O.attributes.color.needsUpdate=!0,b.group.updateMatrixWorld(!0);let se=0,ve=-1/0;for(let ht=0;ht<96;ht++){let un=ht/96*Math.PI*2,dn=Ne(un,at()).z;dn>ve&&(ve=dn,se=un)}let Ce=E.nrm=at(0,0,1).transformDirection(b.rings.matrixWorld);Ce.y<0&&Ce.negate();let Ve=Ne(se,at()),De=Ve.clone().sub(Zh).normalize(),$e=1;{let ht=Ne(se+.05,at()).sub(Ve).normalize();at().crossVectors(ht,Ce).dot(De)<0&&($e=-1)}E.dir=$e,E.th0=se-$e*1.1,E.th1=se+$e*1;let ft=Ne(E.th0,at()).addScaledVector(Ce,.05),tt=Ne(E.th0+$e*.05,at()).sub(Ne(E.th0,at())).normalize();E.g1=Ne(E.th1,at()).addScaledVector(Ce,.05),E.top=Zh.clone().addScaledVector(Gt,jd*.99),E.landCam=at(4.2,2,9.5),E.a0=Math.atan2(De.x,De.z);let pt=R.feet;E.curve=new Dn([pt.clone(),pt.clone().add(at(1.2,1.6,-2.5)),pt.clone().add(at(5,3,-14)),at(10,4.5,-38),at(-7,1.5,-66),kr.clone(),at(8,6,-126),ft.clone().addScaledVector(tt,-16).addScaledVector(Gt,2.5),ft.clone().addScaledVector(tt,-5),ft],!1,"centripetal");let dt=400,Ut=0,lt=1/0;for(let ht=0;ht<=dt;ht++){let un=E.curve.getPointAt(ht/dt,Se).distanceToSquared(kr);un<lt&&(lt=un,Ut=ht/dt)}E.uGate=Ut,E.\u03C4Gate=jt+Ut*(vl-jt),E.gateN=E.curve.getTangentAt(Ut,at()).normalize(),E.gateSide=at().crossVectors(E.gateN,Gt).normalize(),x.group.position.copy(kr),x.group.quaternion.setFromUnitVectors($h,E.gateN),x.group.scale.setScalar(1),x.ringMat.color.copy(E.B.c).lerp($t,.15),x.ring2Mat.color.copy(E.B.c2),x.u.uC.value.copy(E.B.c),x.u.uC2.value.copy(E.B.c2),te.forEach((ht,un)=>{ht.u=.04+sn(un*4.1)*.96,E.curve.getPointAt(ht.u,ht.p);let dn=E.curve.getTangentAt(ht.u,at()),Ni=at().crossVectors(dn,Gt).normalize(),jn=at().crossVectors(Ni,dn).normalize(),Ui=sn(un*2.9)*Math.PI*2,Ft=3+sn(un*6.1)**.7*18;ht.p.addScaledVector(Ni,Math.cos(Ui)*Ft).addScaledVector(jn,Math.sin(Ui)*Ft),ht.q.setFromUnitVectors($h,dn);let yn=ht.u>E.uGate?E.B:E.A;de.setColorAt(un,un%3?Qt.set(yn.day&&un%2?"#4aa3e3":"#ffffff"):yn.c)}),de.instanceColor.needsUpdate=!0;let Hn=(ht,un,dn)=>ht.puffs.forEach((Ni,jn)=>{let Ui=oi(un,dn,sn(jn*5.3+un*9));E.curve.getPointAt(Ui,Ni.s.position);let Ft=sn(jn*7.7+un)*Math.PI*2,yn=24+sn(jn*6.1)*34;Ni.s.position.add(at(Math.cos(Ft)*yn*1.3,Math.sin(Ft)*yn*.5-4,(sn(jn*2.3)-.5)*10));let mi=12+sn(jn*8.9)*22;Ni.s.scale.set(mi*(Ni.flip?-1:1),mi*.62,1)});Hn(I,.2,E.uGate),Hn(W,E.uGate,1),I.mat.color.copy($t).lerp(E.A.c,.12),W.mat.color.copy($t).lerp(E.B.c,.12),wt.copy(E.B.c).lerp($t,.5),_.clear(),T.clear(),F=0,fe=0,$=0,ge=0,he=0,U=0,f.rotation.set(0,0,0),d.position.set(-6,12,0),u.position.set(0,0,0),C.copy(R.feet),ie.copy(C),Ze.set(0,0,0),We.set(0,0,-1),nt.set(1,0,0),h.position.copy(R.feet),h.quaternion.copy(R.align),h.scale.setScalar(R.s),i.style.opacity="1",i.style.background="",Bn.forEach(ht=>{ht.visible=!0}),g.group.visible=!1,l.set("happy",!0),l.lookAt(0,0),it=!0,mt=performance.now(),gt=requestAnimationFrame(Xt)},skip(){let Oe=E;!Oe||Oe.over||Oe.\u03C4>=es-.02||(J("swap",()=>Oe.cb.swap?.()),["whoosh","slam","shades","hop","on","ignite","ollie","launch","portal","through","awe","grind","jump","slow","wink","dive"].forEach(Z=>Oe.fired.add(Z)),_.clear(),T.clear(),Oe.t=Math.max(Oe.t,.3),Oe.\u03C4=es-.02,Oe.scl=1,he=1,U=1,Ae(Gt,Oe.landCam,ne),h.quaternion.copy(ne),C.copy(Oe.top),ie.copy(C))},get busy(){return!!E&&!E.over},destroy(){cancelAnimationFrame(gt),bn.disconnect(),E=null,s.traverse(Oe=>{Oe.geometry?.dispose();for(let Z of[Oe.material].flat())Z?.map?.dispose(),Z?.dispose?.()}),n.dispose()}}}export{m1 as bench,F1 as depart,HM as guide,v1 as party,g1 as portraits,W1 as skate,R1 as warp};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
