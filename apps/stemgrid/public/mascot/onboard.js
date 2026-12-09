var gm=Object.defineProperty;var xm=(i,e)=>{for(var t in e)gm(i,t,{get:e[t],enumerable:!0})};var Kf=0,Fu=1,jf=2;var wr=1,Qf=2,To=3,sr=0,Wn=1,yn=2,Rr=0,Fs=1,Bn=2,Ou=3,Hu=4,ep=5;var Ar=100,tp=101,np=102,ip=103,sp=104,rp=200,op=201,ap=202,lp=203,Bu=204,zu=205,cp=206,hp=207,up=208,dp=209,fp=210,pp=211,mp=212,gp=213,xp=214,jl=0,Ql=1,ec=2,ao=3,tc=4,nc=5,ic=6,sc=7,Rc=0,yp=1,_p=2,ds=0,ku=1,Gu=2,Vu=3,Wu=4,Xu=5,qu=6,Ba=7,Eu="attached",vp="detached",Yu=300,Cr=301,wo=302,Ac=303,Cc=304,lo=1e3,os=1001,rc=1002,Kn=1003,Mp=1004;var za=1005;var ei=1006,Pc=1007;var Os=1008;var wi=1009,Zu=1010,$u=1011,Ro=1012,Ic=1013,ji=1014,Ui=1015,Qi=1016,Lc=1017,Dc=1018,Pr=1020,Ju=35902,Ku=35899,ju=1021,Qu=1022,Gi=1023,Rs=1026,Hs=1027,Nc=1028,Uc=1029,rr=1030,Fc=1031;var Oc=1033,ka=33776,Ga=33777,Va=33778,Wa=33779,Hc=35840,Bc=35841,zc=35842,kc=35843,Gc=36196,Vc=37492,Wc=37496,Xc=37488,qc=37489,Xa=37490,Yc=37491,Zc=37808,$c=37809,Jc=37810,Kc=37811,jc=37812,Qc=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,rh=37819,oh=37820,ah=37821,lh=36492,ch=36494,hh=36495,uh=36283,dh=36284,qa=36285,fh=36286;var ha=2300,oc=2301,Jl=2302,Su=2303,bu=2400,Tu=2401,wu=2402,Ep=2500;var Sp=3200;var Ya=0,bp=1,Bs="",nn="srgb",ua="srgb-linear",da="linear",on="srgb";var Kl=7680;var Tp=519,wp=512,Rp=513,Ap=514,ed=515,Cp=516,Pp=517,td=518,nd=519,id=35044,Ao=35048;var sd="300 es",Bi=2e3,co=2001;function ym(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=fa("canvas");return i.style.display="block",i}var of={},ho=null;function pa(...i){let e="THREE."+i.shift();ho?ho("log",e,...i):console.log(e,...i)}function Lp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function wt(...i){i=Lp(i);let e="THREE."+i.shift();if(ho)ho("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pt(...i){i=Lp(i);let e="THREE."+i.shift();if(ho)ho("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yr(...i){let e=i.join(" ");e in of||(of[e]=!0,wt(...i))}function Dp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Np={[jl]:jl,[ec]:ic,[tc]:tc,[ao]:nc,[Ql]:Ql,[ic]:ec,[sc]:sc,[nc]:ao},ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,oa=Math.PI/180,uo=180/Math.PI;function es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]+"-"+oi[e&255]+oi[e>>8&255]+"-"+oi[e>>16&15|64]+oi[e>>24&255]+"-"+oi[t&63|128]+oi[t>>8&255]+"-"+oi[t>>16&255]+oi[t>>24&255]+oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mm(i,e,t){return i!==e?(t-i)/(e-i):0}function aa(i,e,t){return(1-t)*i+t*e}function Em(i,e,t,n){return aa(i,e,1-Math.exp(-t*n))}function Sm(i,e=1){return e-Math.abs(rd(i,e*2)-e)}function bm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rm(i,e){return i+Math.random()*(e-i)}function Am(i){return i*(.5-Math.random())}function Cm(i){i!==void 0&&(af=i);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(i){return i*oa}function Im(i){return i*uo}function Lm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),y=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*y,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*y,a*c);break;case"ZYZ":i.set(l*y,l*f,a*h,a*c);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ph(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,e){if(e.constructor===Float32Array)return i;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ld(i,e){if(e.constructor===Float32Array)return i;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Co={DEG2RAD:oa,RAD2DEG:uo,generateUUID:es,clamp:zt,euclideanModulo:rd,mapLinear:vm,inverseLerp:Mm,lerp:aa,damp:Em,pingpong:Sm,smoothstep:bm,smootherstep:Tm,randInt:wm,randFloat:Rm,randFloatSpread:Am,seededRandom:Cm,degToRad:Pm,radToDeg:Im,isPowerOfTwo:Lm,ceilPowerOfTwo:Dm,floorPowerOfTwo:od,setQuaternionFromProperEuler:Nm,normalize:ld,denormalize:ad},Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],y=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==y){let p=l*u+c*f+h*y+d*v;p<0&&(u=-u,f=-f,y=-y,v=-v,p=-p);let x=1-a;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);x=Math.sin(x*_)/w,a=Math.sin(a*_)/w,l=l*x+u*a,c=c*x+f*a,h=h*x+y*a,d=d*x+v*a}else{l=l*x+u*a,c=c*x+f*a,h=h*x+y*a,d=d*x+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],y=r[o+3];return e[t]=a*y+h*d+l*f-c*u,e[t+1]=l*y+h*u+c*d-a*f,e[t+2]=c*y+h*f+a*u-l*d,e[t+3]=h*y-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d-u*f*y;break;case"YXZ":this._x=u*h*d+c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d+u*f*y;break;case"ZXY":this._x=u*h*d-c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d-u*f*y;break;case"ZYX":this._x=u*h*d-c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d+u*f*y;break;case"YZX":this._x=u*h*d+c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d-u*f*y;break;case"XZY":this._x=u*h*d-c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d+u*f*y;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new F,lf=new Xt,Dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],y=n[8],v=s[0],p=s[3],x=s[6],_=s[1],w=s[4],b=s[7],R=s[2],S=s[5],g=s[8];return r[0]=o*v+a*_+l*R,r[3]=o*p+a*w+l*S,r[6]=o*x+a*b+l*g,r[1]=c*v+h*_+d*R,r[4]=c*p+h*w+d*S,r[7]=c*x+h*b+d*g,r[2]=u*v+f*_+y*R,r[5]=u*p+f*w+y*S,r[8]=u*x+f*b+y*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,y=t*d+n*u+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new Dt,cf=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===on&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===on&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:e,whitePoint:n,transfer:da,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:on,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Yt=Um();function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vr,ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vr===void 0&&(Vr=fa("canvas")),Vr.width=e.width,Vr.height=e.height;let s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fm=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jh(s[o].image)):r.push(jh(s[o]))}else r=jh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var Om=0,Qh=new F,ti=class i extends ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=os,s=os,r=ei,o=Os,a=Gi,l=wi,c=i.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=es(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lo:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lo:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Yu;ti.DEFAULT_ANISOTROPY=1;var ln=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],y=l[9],v=l[2],p=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(y-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(y+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(f+1)/2,R=(x+1)/2,S=(h+u)/4,g=(d+v)/4,T=(y+p)/4;return w>b&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=g/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=T/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-y)*(p-y)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-y)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ma=class extends ti{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends ti{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,y,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,y,v,p)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,y,v,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=y,x[11]=v,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),o=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,y=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+y*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=y+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,y=c*h,v=c*d;t[0]=u+v*a,t[4]=y*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-y,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,y=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=y+f*a,t[1]=f+y*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,y=a*h,v=a*d;t[0]=l*h,t[4]=y*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,y=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=y*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+y,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,f=o*c,y=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-y,t[2]=y*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Bm)}lookAt(e,t,n){let s=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Zs.crossVectors(n,Pi),Zs.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Zs.crossVectors(n,Pi)),Zs.normalize(),El.crossVectors(Pi,Zs),s[0]=Zs.x,s[4]=El.x,s[8]=Pi.x,s[1]=Zs.y,s[5]=El.y,s[9]=Pi.y,s[2]=Zs.z,s[6]=El.z,s[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],y=n[2],v=n[6],p=n[10],x=n[14],_=n[3],w=n[7],b=n[11],R=n[15],S=s[0],g=s[4],T=s[8],D=s[12],P=s[1],U=s[5],X=s[9],B=s[13],L=s[2],j=s[6],$=s[10],se=s[14],ue=s[3],ie=s[7],oe=s[11],me=s[15];return r[0]=o*S+a*P+l*L+c*ue,r[4]=o*g+a*U+l*j+c*ie,r[8]=o*T+a*X+l*$+c*oe,r[12]=o*D+a*B+l*se+c*me,r[1]=h*S+d*P+u*L+f*ue,r[5]=h*g+d*U+u*j+f*ie,r[9]=h*T+d*X+u*$+f*oe,r[13]=h*D+d*B+u*se+f*me,r[2]=y*S+v*P+p*L+x*ue,r[6]=y*g+v*U+p*j+x*ie,r[10]=y*T+v*X+p*$+x*oe,r[14]=y*D+v*B+p*se+x*me,r[3]=_*S+w*P+b*L+R*ue,r[7]=_*g+w*U+b*j+R*ie,r[11]=_*T+w*X+b*$+R*oe,r[15]=_*D+w*B+b*se+R*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],y=e[3],v=e[7],p=e[11],x=e[15],_=l*f-c*u,w=a*f-c*d,b=a*u-l*d,R=o*f-c*h,S=o*u-l*h,g=o*d-a*h;return t*(v*_-p*w+x*b)-n*(y*_-p*R+x*S)+s*(y*w-v*R+x*g)-r*(y*b-v*S+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],y=e[12],v=e[13],p=e[14],x=e[15],_=t*a-n*o,w=t*l-s*o,b=t*c-r*o,R=n*l-s*a,S=n*c-r*a,g=s*c-r*l,T=h*v-d*y,D=h*p-u*y,P=h*x-f*y,U=d*p-u*v,X=d*x-f*v,B=u*x-f*p,L=_*B-w*X+b*U+R*P-S*D+g*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/L;return e[0]=(a*B-l*X+c*U)*j,e[1]=(s*X-n*B-r*U)*j,e[2]=(v*g-p*S+x*R)*j,e[3]=(u*S-d*g-f*R)*j,e[4]=(l*P-o*B-c*D)*j,e[5]=(t*B-s*P+r*D)*j,e[6]=(p*b-y*g-x*w)*j,e[7]=(h*g-u*b+f*w)*j,e[8]=(o*X-a*P+c*T)*j,e[9]=(n*P-t*X-r*T)*j,e[10]=(y*S-v*b+x*_)*j,e[11]=(d*b-h*S-f*_)*j,e[12]=(a*D-o*U-l*T)*j,e[13]=(t*U-n*D+s*T)*j,e[14]=(v*w-y*R-p*_)*j,e[15]=(h*R-d*w+u*_)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,y=r*d,v=o*h,p=o*d,x=a*d,_=l*c,w=l*h,b=l*d,R=n.x,S=n.y,g=n.z;return s[0]=(1-(v+x))*R,s[1]=(f+b)*R,s[2]=(y-w)*R,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(u+x))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(y+w)*g,s[9]=(p-_)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$i.copy(this);let c=1/o,h=1/a,d=1/l;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=d,$i.elements[9]*=d,$i.elements[10]*=d,t.setFromRotationMatrix($i),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),y,v;if(l)y=r/(o-r),v=o*r/(o-r);else if(a===Bi)y=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===co)y=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),y,v;if(l)y=1/(o-r),v=o/(o-r);else if(a===Bi)y=-2/(o-r),v=-(o+r)/(o-r);else if(a===co)y=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=y,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new F,$i=new Lt,Hm=new F(0,0,0),Bm=new F(1,1,1),Zs=new F,El=new F,Pi=new F,uf=new Lt,df=new Xt,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zm=0,ff=new F,Xr=new Xt,vs=new Lt,Sl=new F,Zo=new F,km=new F,Gm=new Xt,pf=new F(1,0,0),mf=new F(0,1,0),gf=new F(0,0,1),xf={type:"added"},Vm={type:"removed"},qr={type:"childadded",child:null},eu={type:"childremoved",child:null},Zt=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new li,n=new Xt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Dt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sl.copy(e):Sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(Zo,Sl,this.up):vs.lookAt(Sl,Zo,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(vs),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),qr.child=e,this.dispatchEvent(qr),qr.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vm),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),y=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new F(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wm={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),x=this._getHandJoint(c,v);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,y=.005;c.inputState.pinching&&u>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},bl={h:0,s:0,l:0};function tu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Yt.workingColorSpace){if(e=rd(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tu(o,r,e+1/3),this.g=tu(o,r,e),this.b=tu(o,r,e-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Yt.workingToColorSpace(ai.copy(this),e),Math.round(zt(ai.r*255,0,255))*65536+Math.round(zt(ai.g*255,0,255))*256+Math.round(zt(ai.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.workingToColorSpace(ai.copy(this),t);let n=ai.r,s=ai.g,r=ai.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Yt.workingColorSpace){return Yt.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=nn){Yt.workingToColorSpace(ai.copy(this),e);let t=ai.r,n=ai.g,s=ai.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($s),this.setHSL($s.h+e,$s.s+t,$s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($s),e.getHSL(bl);let n=aa($s.h,bl.h,t),s=aa($s.s,bl.s,t),r=aa($s.l,bl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Ue;Ue.NAMES=Up;var On=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ji=new F,Ms=new F,nu=new F,Es=new F,Yr=new F,Zr=new F,yf=new F,iu=new F,su=new F,ru=new F,ou=new ln,au=new ln,lu=new ln,Ts=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ji.subVectors(e,t),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ji.subVectors(s,t),Ms.subVectors(n,t),nu.subVectors(e,t);let o=Ji.dot(Ji),a=Ji.dot(Ms),l=Ji.dot(nu),c=Ms.dot(Ms),h=Ms.dot(nu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,y=(o*h-a*l)*u;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Es.x),l.addScaledVector(o,Es.y),l.addScaledVector(a,Es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ou.setScalar(0),au.setScalar(0),lu.setScalar(0),ou.fromBufferAttribute(e,t),au.fromBufferAttribute(e,n),lu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ou,r.x),o.addScaledVector(au,r.y),o.addScaledVector(lu,r.z),o}static isFrontFacing(e,t,n,s){return Ji.subVectors(n,t),Ms.subVectors(e,t),Ji.cross(Ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Ji.cross(Ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,n),Zr.subVectors(r,n),iu.subVectors(e,n);let l=Yr.dot(iu),c=Zr.dot(iu);if(l<=0&&c<=0)return t.copy(n);su.subVectors(e,s);let h=Yr.dot(su),d=Zr.dot(su);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Yr,o);ru.subVectors(e,r);let f=Yr.dot(ru),y=Zr.dot(ru);if(y>=0&&f<=y)return t.copy(r);let v=f*c-l*y;if(v<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(n).addScaledVector(Zr,a);let p=h*y-f*d;if(p<=0&&d-h>=0&&f-y>=0)return yf.subVectors(r,s),a=(d-h)/(d-h+(f-y)),t.copy(s).addScaledVector(yf,a);let x=1/(p+v+u);return o=v*x,a=u*x,t.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tl.copy(n.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($o),wl.subVectors(this.max,$o),$r.subVectors(e.a,$o),Jr.subVectors(e.b,$o),Kr.subVectors(e.c,$o),Js.subVectors(Jr,$r),Ks.subVectors(Kr,Jr),pr.subVectors($r,Kr);let t=[0,-Js.z,Js.y,0,-Ks.z,Ks.y,0,-pr.z,pr.y,Js.z,0,-Js.x,Ks.z,0,-Ks.x,pr.z,0,-pr.x,-Js.y,Js.x,0,-Ks.y,Ks.x,0,-pr.y,pr.x,0];return!cu(t,$r,Jr,Kr,wl)||(t=[1,0,0,0,1,0,0,0,1],!cu(t,$r,Jr,Kr,wl))?!1:(Rl.crossVectors(Js,Ks),t=[Rl.x,Rl.y,Rl.z],cu(t,$r,Jr,Kr,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ss=[new F,new F,new F,new F,new F,new F,new F,new F],Ki=new F,Tl=new gi,$r=new F,Jr=new F,Kr=new F,Js=new F,Ks=new F,pr=new F,$o=new F,wl=new F,Rl=new F,mr=new F;function cu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mr.fromArray(i,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),h=n.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Fn=new F,Al=new Pe,Xm=0,An=class extends ls{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=e!==void 0?ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ld(e,this.array)}};var _r=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},qm=new gi,Jo=new F,hu=new F,Ni=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jo.subVectors(e,this.center);let t=Jo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jo.copy(e.center).add(hu)),this.expandByPoint(Jo.copy(e.center).sub(hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ym=0,Hi=new Lt,uu=new Zt,jr=new F,Ii=new gi,Ko=new gi,Jn=new F,$t=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ym(e)?ga:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,n){return Hi.makeTranslation(e,t,n),this.applyMatrix4(Hi),this}scale(e,t,n){return Hi.makeScale(e,t,n),this.applyMatrix4(Hi),this}lookAt(e){return uu.lookAt(e),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Jn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Jn),Jn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Jn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Jn.addVectors(Ii.min,Ko.min),Ii.expandByPoint(Jn),Jn.addVectors(Ii.max,Ko.max),Ii.expandByPoint(Jn)):(Ii.expandByPoint(Ko.min),Ii.expandByPoint(Ko.max))}Ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jn.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(e,c),Jn.add(jr)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new F,l[D]=new F;let h=new F,d=new F,u=new F,f=new Pe,y=new Pe,v=new Pe,p=new F,x=new F;function _(D,P,U){c[D]=c[P]=c[U]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,D),y.fromBufferAttribute(r,P),v.fromBufferAttribute(r,U),d.sub(h),u.sub(h),y.sub(f),v.sub(f);let X=1/(y.x*v.y-v.x*y.y);isFinite(X)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-y.y).multiplyScalar(X),x.copy(u).multiplyScalar(y.x).addScaledVector(d,-v.x).multiplyScalar(X),a[D].add(p),a[P].add(p),a[U].add(p),l[D].add(x),l[P].add(x),l[U].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,P=w.length;D<P;++D){let U=w[D],X=U.start,B=U.count;for(let L=X,j=X+B;L<j;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new F,R=new F,S=new F,g=new F;function T(D){S.fromBufferAttribute(s,D),g.copy(S);let P=a[D];b.copy(P),b.sub(S.multiplyScalar(S.dot(P))).normalize(),R.crossVectors(g,P);let X=R.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,X)}for(let D=0,P=n.count;D<P;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let y=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,y=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let x=0;x<h;x++)u[y++]=c[f++]}return new An(u,h,d)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=id,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _f(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mi=new F,xa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ph(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix4(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyNormalMatrix(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.transformDirection(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ld(e,this.data.array)}},du=new F,Zm=new F,$m=new Dt,Li=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(Zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$m.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jm=0,zi=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Fs,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=zu,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kl,this.stencilZFail=Kl,this.stencilZPass=Kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dn=class extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,jo=new F,eo=new F,to=new F,no=new Pe,Qo=new Pe,Fp=new Lt,Cl=new F,ea=new F,Pl=new F,vf=new Pe,fu=new Pe,Mf=new Pe,Ln=class extends Zt{constructor(e=new Dn){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hc(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new xa(n,3,0,!1)),Qr.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),Fp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-to.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Il(Cl.set(-.5,-.5,0),to,o,eo,s,r),Il(ea.set(.5,-.5,0),to,o,eo,s,r),Il(Pl.set(.5,.5,0),to,o,eo,s,r),vf.set(0,0),fu.set(1,0),Mf.set(1,1);let a=e.ray.intersectTriangle(Cl,ea,Pl,!1,jo);if(a===null&&(Il(ea.set(-.5,.5,0),to,o,eo,s,r),fu.set(0,1),a=e.ray.intersectTriangle(Cl,Pl,ea,!1,jo),a===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:Ts.getInterpolation(jo,Cl,ea,Pl,vf,fu,Mf,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Il(i,e,t,n,s,r){no.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qo.x=r*no.x-s*no.y,Qo.y=s*no.x+r*no.y):Qo.copy(no),i.copy(e),i.x+=Qo.x,i.y+=Qo.y,i.applyMatrix4(Fp)}var bs=new F,pu=new F,Ll=new F,Dl=new F,vr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pu.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),Dl.copy(this.origin).sub(pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ll),a=Dl.dot(this.direction),l=-Dl.dot(Ll),c=Dl.lengthSq(),h=Math.abs(1-o*o),d,u,f,y;if(h>0)if(d=o*l-a,u=o*a-l,y=r*h,d>=0)if(u>=-y)if(u<=y){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-y?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=y?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pu).addScaledVector(Ll,u),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,y=t.x-o.x,v=t.y-o.y,p=t.z-o.z,x=n.x-o.x,_=n.y-o.y,w=n.z-o.z,b=Math.abs(l),R=Math.abs(c),S=Math.abs(h),g,T,D,P,U,X,B,L,j,$,se,ue;if(b>=R&&b>=S?(D=l,X=d,j=y,ue=x,l>=0?(g=c,T=h,P=u,U=f,B=v,L=p,$=_,se=w):(g=h,T=c,P=f,U=u,B=p,L=v,$=w,se=_)):R>=S?(D=c,X=u,j=v,ue=_,c>=0?(g=h,T=l,P=f,U=d,B=p,L=y,$=w,se=x):(g=l,T=h,P=d,U=f,B=y,L=p,$=x,se=w)):(D=h,X=f,j=p,ue=w,h>=0?(g=l,T=c,P=d,U=u,B=y,L=v,$=x,se=_):(g=c,T=l,P=u,U=d,B=v,L=y,$=_,se=x)),D===0)return null;let ie=g/D,oe=T/D,me=1/D,ke=P-ie*X,Je=U-oe*X,ae=B-ie*j,Ee=L-oe*j,Fe=$-ie*ue,Oe=se-oe*ue,Ie=Fe*Ee-Oe*ae,je=ke*Oe-Je*Fe,yt=ae*Je-Ee*ke;if(s){if(Ie<0||je<0||yt<0)return null}else if((Ie<0||je<0||yt<0)&&(Ie>0||je>0||yt>0))return null;let He=Ie+je+yt;if(He===0)return null;let Qe=me*(Ie*X+je*j+yt*ue);return(He>0?Qe<0:Qe>0)?null:this.at(Qe/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ef=new Lt,gr=new vr,Nl=new Ni,Sf=new F,Ul=new F,Fl=new F,Ol=new F,mu=new F,Hl=new F,bf=new F,Bl=new F,_e=class extends Zt{constructor(e=new $t,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(mu.fromBufferAttribute(d,e),o?Hl.addScaledVector(mu,h):Hl.addScaledVector(mu.sub(t),h))}t.add(Hl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(Nl.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Nl,Sf)===null||gr.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(Ef.copy(r).invert(),gr.copy(e.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,v=u.length;y<v;y++){let p=u[y],x=o[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,R=w;b<R;b+=3){let S=a.getX(b),g=a.getX(b+1),T=a.getX(b+2);s=zl(this,x,e,n,c,h,d,S,g,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=y,x=v;p<x;p+=3){let _=a.getX(p),w=a.getX(p+1),b=a.getX(p+2);s=zl(this,o,e,n,c,h,d,_,w,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,v=u.length;y<v;y++){let p=u[y],x=o[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,R=w;b<R;b+=3){let S=b,g=b+1,T=b+2;s=zl(this,x,e,n,c,h,d,S,g,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=y,x=v;p<x;p+=3){let _=p,w=p+1,b=p+2;s=zl(this,o,e,n,c,h,d,_,w,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Km(i,e,t,n,s,r,o,a){let l;if(e.side===Wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===sr,a),l===null)return null;Bl.copy(a),Bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bl);return c<t.near||c>t.far?null:{distance:c,point:Bl.clone(),object:i}}function zl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ul),i.getVertexPosition(l,Fl),i.getVertexPosition(c,Ol);let h=Km(i,e,t,n,Ul,Fl,Ol,bf);if(h){let d=new F;Ts.getBarycoord(bf,Ul,Fl,Ol,d),s&&(h.uv=Ts.getInterpolatedAttribute(s,a,l,c,d,new Pe)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,a,l,c,d,new Pe)),o&&(h.normal=Ts.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Ts.getNormal(Ul,Fl,Ol,u.normal),h.face=u,h.barycoord=d}return h}var ta=new ln,Tf=new ln,wf=new ln,jm=new ln,Rf=new Lt,kl=new F,gu=new Ni,Af=new Lt,xu=new vr,ya=class extends _e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kl),this.boundingBox.expandByPoint(kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kl),this.boundingSphere.expandByPoint(kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(s),e.ray.intersectsSphere(gu)!==!1&&(Af.copy(s).invert(),xu.copy(e.ray).applyMatrix4(Af),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ln,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Tf.fromBufferAttribute(s.attributes.skinIndex,e),wf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ta.copy(t),t.set(0,0,0,0)):(ta.set(t.x,t.y,t.z,1),t.set(0,0,0)),ta.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=wf.getComponent(r);if(o!==0){let a=Tf.getComponent(r);Rf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(jm.copy(ta).applyMatrix4(Rf),o)}}return t.isVector4&&(t.w=ta.w),t.applyMatrix4(this.bindMatrixInverse)}},go=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},xo=class extends ti{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Kn,h=Kn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new Lt,Qm=new Lt,_a=class i{constructor(e=[],t=[]){this.uuid=es(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Qm;Cf.multiplyMatrices(a,t[r]),Cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xo(t,e,e,Gi,Ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(wt("Skeleton: No bone found with UUID:",r),o=new go),this.bones.push(o),this.boneInverses.push(new Lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Mr=class extends An{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},io=new Lt,Pf=new Lt,Gl=[],If=new gi,eg=new Lt,na=new _e,ia=new Ni,Vn=class extends _e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,io),If.copy(e.boundingBox).applyMatrix4(io),this.boundingBox.union(If)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,io),ia.copy(e.boundingSphere).applyMatrix4(io),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,io),Pf.multiplyMatrices(n,io),na.matrixWorld=Pf,na.raycast(e,Gl);for(let o=0,a=Gl.length;o<a;o++){let l=Gl[o];l.instanceId=r,l.object=this,t.push(l)}Gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xo(new Float32Array(s*this.count),s,this.count,Nc,Ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xr=new Ni,tg=new Pe(.5,.5),Vl=new F,er=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],y=r[8],v=r[9],p=r[10],x=r[11],_=r[12],w=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,x-y,R-_).normalize(),s[1].setComponents(c+o,f+h,x+y,R+_).normalize(),s[2].setComponents(c+a,f+d,x+v,R+w).normalize(),s[3].setComponents(c-a,f-d,x-v,R-w).normalize(),n)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,f-u,x-p,R-b).normalize();else if(s[4].setComponents(c-l,f-u,x-p,R-b).normalize(),t===Bi)s[5].setComponents(c+l,f+u,x+p,R+b).normalize();else if(t===co)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=tg.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vl.x=s.normal.x>0?e.max.x:e.min.x,Vl.y=s.normal.y>0?e.max.y:e.min.y,Vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new Lt,uc=class i{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new er),n[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new er),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var cs=class extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new Lt,Ru=new vr,Wl=new Ni,Xl=new F,As=class extends Zt{constructor(e=new $t,t=new cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;Df.copy(s).invert(),Ru.copy(e.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let y=u,v=f;y<v;y++){let p=c.getX(y);Xl.fromBufferAttribute(d,p),Nf(Xl,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let y=u,v=f;y<v;y++)Xl.fromBufferAttribute(d,y),Nf(Xl,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nf(i,e,t,n,s,r,o){let a=Ru.distanceSqToPoint(i);if(a<t){let l=new F;Ru.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var va=class extends ti{constructor(e=[],t=Cr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},un=class extends ti{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cs=class extends ti{constructor(e,t,n=ji,s,r,o,a=Kn,l=Kn,c,h=Rs,d=1){if(h!==Rs&&h!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ma=class extends Cs{constructor(e,t=ji,n=Cr,s,r,o=Kn,a=Kn,l,c=Rs){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qt=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;y("z","y","x",-1,-1,n,t,e,o,r,0),y("z","y","x",1,-1,n,t,-e,o,r,1),y("x","z","y",1,1,e,n,t,s,o,2),y("x","z","y",1,-1,e,n,-t,s,o,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(d,2));function y(v,p,x,_,w,b,R,S,g,T,D){let P=b/g,U=R/T,X=b/2,B=R/2,L=S/2,j=g+1,$=T+1,se=0,ue=0,ie=new F;for(let oe=0;oe<$;oe++){let me=oe*U-B;for(let ke=0;ke<j;ke++){let Je=ke*P-X;ie[v]=Je*_,ie[p]=me*w,ie[x]=L,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[p]=0,ie[x]=S>0?1:-1,h.push(ie.x,ie.y,ie.z),d.push(ke/g),d.push(1-oe/T),se+=1}}for(let oe=0;oe<T;oe++)for(let me=0;me<g;me++){let ke=u+me+j*oe,Je=u+me+j*(oe+1),ae=u+(me+1)+j*(oe+1),Ee=u+(me+1)+j*oe;l.push(ke,Je,Ee),l.push(Je,ae,Ee),ue+=6}a.addGroup(f,ue,D),f+=ue,u+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ki=class i extends $t{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,y=n*2+r,v=s+1,p=new F,x=new F;for(let _=0;_<=y;_++){let w=0,b=0,R=0,S=0;if(_<=n){let D=_/n,P=D*Math.PI/2;b=-h-e*Math.cos(P),R=e*Math.sin(P),S=-e*Math.cos(P),w=D*d}else if(_<=n+r){let D=(_-n)/r;b=-h+D*t,R=e,S=0,w=d+D*u}else{let D=(_-n-r)/n,P=D*Math.PI/2;b=h+e*Math.sin(P),R=e*Math.cos(P),S=e*Math.sin(P),w=d+u+D*d}let g=Math.max(0,Math.min(1,w/f)),T=0;_===0?T=.5/s:_===y&&(T=-.5/s);for(let D=0;D<=s;D++){let P=D/s,U=P*Math.PI*2,X=Math.sin(U),B=Math.cos(U);x.x=-R*B,x.y=b,x.z=R*X,a.push(x.x,x.y,x.z),p.set(-R*B,S,R*X),p.normalize(),l.push(p.x,p.y,p.z),c.push(P+T,g)}if(_>0){let D=(_-1)*v;for(let P=0;P<s;P++){let U=D+P,X=D+P+1,B=_*v+P,L=_*v+P+1;o.push(U,X,B),o.push(X,L,B)}}}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ps=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new Pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mn=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],y=0,v=[],p=n/2,x=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function _(){let b=new F,R=new F,S=0,g=(t-e)/n;for(let T=0;T<=r;T++){let D=[],P=T/r,U=P*(t-e)+e;for(let X=0;X<=s;X++){let B=X/s,L=B*l+a,j=Math.sin(L),$=Math.cos(L);R.x=U*j,R.y=-P*n+p,R.z=U*$,d.push(R.x,R.y,R.z),b.set(j,g,$).normalize(),u.push(b.x,b.y,b.z),f.push(B,1-P),D.push(y++)}v.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let P=v[D][T],U=v[D+1][T],X=v[D+1][T+1],B=v[D][T+1];(e>0||D!==0)&&(h.push(P,U,B),S+=3),(t>0||D!==r-1)&&(h.push(U,X,B),S+=3)}c.addGroup(x,S,0),x+=S}function w(b){let R=y,S=new Pe,g=new F,T=0,D=b===!0?e:t,P=b===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,p*P,0),u.push(0,P,0),f.push(.5,.5),y++;let U=y;for(let X=0;X<=s;X++){let L=X/s*l+a,j=Math.cos(L),$=Math.sin(L);g.x=D*$,g.y=p*P,g.z=D*j,d.push(g.x,g.y,g.z),u.push(0,P,0),S.x=j*.5+.5,S.y=$*.5*P+.5,f.push(S.x,S.y),y++}for(let X=0;X<s;X++){let B=R+X,L=U+X;b===!0?h.push(L,L+1,B):h.push(L+1,L,B),T+=3}c.addGroup(x,T,b===!0?1:2),x+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class i extends Mn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dc=class i extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new F,b=new F,R=new F;for(let S=0;S<t.length;S+=3)f(t[S+0],w),f(t[S+1],b),f(t[S+2],R),l(w,b,R,_)}function l(_,w,b,R){let S=R+1,g=[];for(let T=0;T<=S;T++){g[T]=[];let D=_.clone().lerp(b,T/S),P=w.clone().lerp(b,T/S),U=S-T;for(let X=0;X<=U;X++)X===0&&T===S?g[T][X]=D:g[T][X]=D.clone().lerp(P,X/U)}for(let T=0;T<S;T++)for(let D=0;D<2*(S-T)-1;D++){let P=Math.floor(D/2);D%2===0?(u(g[T][P+1]),u(g[T+1][P]),u(g[T][P])):(u(g[T][P+1]),u(g[T+1][P+1]),u(g[T+1][P]))}}function c(_){let w=new F;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(_),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let _=new F;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let b=p(_)/2/Math.PI+.5,R=x(_)/Math.PI+.5;o.push(b,1-R)}y(),d()}function d(){for(let _=0;_<o.length;_+=6){let w=o[_+0],b=o[_+2],R=o[_+4],S=Math.max(w,b,R),g=Math.min(w,b,R);S>.9&&g<.1&&(w<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,w){let b=_*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function y(){let _=new F,w=new F,b=new F,R=new F,S=new Pe,g=new Pe,T=new Pe;for(let D=0,P=0;D<r.length;D+=9,P+=6){_.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),b.set(r[D+6],r[D+7],r[D+8]),S.set(o[P+0],o[P+1]),g.set(o[P+2],o[P+3]),T.set(o[P+4],o[P+5]),R.copy(_).add(w).add(b).divideScalar(3);let U=p(R);v(S,P+0,_,U),v(g,P+2,w,U),v(T,P+4,b,U)}}function v(_,w,b,R){R<0&&_.x===1&&(o[w]=_.x-1),b.x===0&&b.z===0&&(o[w]=R/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Pe:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Lt;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,y))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(zt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yo=class extends Mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fc=class extends yo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Uf=new F,Ff=new F,yu=new cd,_u=new cd,vu=new cd,Hn=class extends Mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ff.subVectors(s[0],s[1]).add(s[0]),c=Ff);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),y<1e-4&&(y=v),p<1e-4&&(p=v),yu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,y,v,p),_u.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,y,v,p),vu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,y,v,p)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),_u.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(yu.calc(l),_u.calc(l),vu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Of(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ng(i,e){let t=1-i;return t*t*e}function ig(i,e){return 2*(1-i)*i*e}function sg(i,e){return i*i*e}function la(i,e,t,n){return ng(i,e)+ig(i,t)+sg(i,n)}function rg(i,e){let t=1-i;return t*t*t*e}function og(i,e){let t=1-i;return 3*t*t*i*e}function ag(i,e){return 3*(1-i)*i*i*e}function lg(i,e){return i*i*i*e}function ca(i,e,t,n,s){return rg(i,e)+og(i,t)+ag(i,n)+lg(i,s)}var ba=class extends Mi{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends Mi{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y),ca(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends Mi{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Er=class extends Mi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Mi{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Is=class extends Mi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y),la(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Of(a,l.x,c.x,h.x,d.x),Of(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:Hn,CubicBezierCurve:ba,CubicBezierCurve3:pc,EllipseCurve:yo,LineCurve:Ta,LineCurve3:Er,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Is,SplineCurve:Ra}),_o=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Aa=class extends _o{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ta(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wa(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ba(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new yo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ni=class extends Aa{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Aa().fromJSON(s))}return this}};function cg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Op(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=pg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=i[u],y=i[u+1];f<a&&(a=f),y<l&&(l=y),f>h&&(h=f),y>d&&(d=y)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ca(r,o,t,a,l,c,0),o}function Op(i,e,t,n,s){let r;if(s===Tg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hf(o/n|0,i[o],i[o+1],r);return r&&vo(r,r.next)&&(Ia(r),r=r.next),r}function Sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vo(t,t.next)||Rn(t.prev,t,t.next)===0)){if(Ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ca(i,e,t,n,s,r,o){if(!i)return;!o&&r&&_g(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ug(i,n,s,r):hg(i)){e.push(l.i,i.i,c.i),Ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=dg(Sr(i),e),Ca(i,e,t,n,s,r,2)):o===2&&fg(i,e,t,n,s,r):Ca(Sr(i),e,t,n,s,r,1);break}}}function hg(i){let e=i.prev,t=i,n=i.next;if(Rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=u&&y.y>=d&&y.y<=f&&sa(s,a,r,l,o,c,y.x,y.y)&&Rn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function ug(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),y=Math.min(h,d,u),v=Math.max(a,l,c),p=Math.max(h,d,u),x=Au(f,y,e,t,n),_=Au(v,p,e,t,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=x&&b&&b.z<=_;){if(w.x>=f&&w.x<=v&&w.y>=y&&w.y<=p&&w!==s&&w!==o&&sa(a,h,l,d,c,u,w.x,w.y)&&Rn(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=f&&b.x<=v&&b.y>=y&&b.y<=p&&b!==s&&b!==o&&sa(a,h,l,d,c,u,b.x,b.y)&&Rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=v&&w.y>=y&&w.y<=p&&w!==s&&w!==o&&sa(a,h,l,d,c,u,w.x,w.y)&&Rn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=y&&b.y<=p&&b!==s&&b!==o&&sa(a,h,l,d,c,u,b.x,b.y)&&Rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function dg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vo(n,s)&&Bp(n,t,t.next,s)&&Pa(n,s)&&Pa(s,n)&&(e.push(n.i,t.i,s.i),Ia(t),Ia(t.next),t=i=s),t=t.next}while(t!==i);return Sr(t)}function fg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Eg(o,a)){let l=zp(o,a);o=Sr(o,o.next),l=Sr(l,l.next),Ca(o,e,t,n,s,r,0),Ca(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Op(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mg(c))}s.sort(mg);for(let r=0;r<s.length;r++)t=gg(s[r],t);return t}function mg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gg(i,e){let t=xg(i,e);if(!t)return e;let n=zp(t,i);return Sr(n,n.next),Sr(t,t.next)}function xg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(vo(i,t))return t;do{if(vo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Pa(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&yg(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function yg(i,e){return Rn(i.prev,i,e.prev)<0&&Rn(e.next,i,i.next)<0}function _g(i,e,t,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Au(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function sa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hp(i,e,t,n,s,r,o,a)}function Eg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sg(i,e)&&(Pa(i,e)&&Pa(e,i)&&bg(i,e)&&(Rn(i.prev,i,e.prev)||Rn(i,e.prev,e))||vo(i,e)&&Rn(i.prev,i,i.next)>0&&Rn(e.prev,e,e.next)>0)}function Rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vo(i,e){return i.x===e.x&&i.y===e.y}function Bp(i,e,t,n){let s=Yl(Rn(i,e,t)),r=Yl(Rn(i,e,n)),o=Yl(Rn(t,n,i)),a=Yl(Rn(t,n,e));return!!(s!==r&&o!==a||s===0&&ql(i,t,e)||r===0&&ql(i,n,e)||o===0&&ql(t,i,n)||a===0&&ql(t,e,n))}function ql(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yl(i){return i>0?1:i<0?-1:0}function Sg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pa(i,e){return Rn(i.prev,i,i.next)<0?Rn(i,e,i.next)>=0&&Rn(i,i.prev,e)>=0:Rn(i,e,i.prev)<0||Rn(i,i.next,e)<0}function bg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zp(i,e){let t=Cu(i.i,i.x,i.y),n=Cu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hf(i,e,t,n){let s=Cu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Pu=class{static triangulate(e,t,n=2){return cg(e,t,n)}},as=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bf(e),zf(n,e);let o=e.length;t.forEach(Bf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,zf(n,t[l]);let a=Pu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var hs=class i extends $t{constructor(e=new ni([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:wg,w,b=!1,R,S,g,T;if(x){w=x.getSpacedPoints(h),b=!0,u=!1;let he=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,he),S=new F,g=new F,T=new F}u||(p=0,f=0,y=0,v=0);let D=a.extractPoints(c),P=D.shape,U=D.holes;if(!as.isClockWise(P)){P=P.reverse();for(let he=0,Me=U.length;he<Me;he++){let Le=U[he];as.isClockWise(Le)&&(U[he]=Le.reverse())}}function B(he){let Le=10000000000000001e-36,Ge=he[0];for(let Te=1;Te<=he.length;Te++){let We=Te%he.length,Ye=he[We],it=Ye.x-Ge.x,pt=Ye.y-Ge.y,Ze=it*it+pt*pt,W=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Ge.x),Math.abs(Ge.y)),Ut=Le*W*W;if(Ze<=Ut){he.splice(We,1),Te--;continue}Ge=Ye}}B(P),U.forEach(B);let L=U.length,j=P;for(let he=0;he<L;he++){let Me=U[he];P=P.concat(Me)}function $(he,Me,Le){return Me||Pt("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Me,Le)}let se=P.length;function ue(he,Me,Le){let Ge,Te,We,Ye=he.x-Me.x,it=he.y-Me.y,pt=Le.x-he.x,Ze=Le.y-he.y,W=Ye*Ye+it*it,Ut=Ye*Ze-it*pt;if(Math.abs(Ut)>Number.EPSILON){let dt=Math.sqrt(W),rt=Math.sqrt(pt*pt+Ze*Ze),we=Me.x-it/dt,Z=Me.y+Ye/dt,Y=Le.x-Ze/rt,Q=Le.y+pt/rt,E=((Y-we)*Ze-(Q-Z)*pt)/(Ye*Ze-it*pt);Ge=we+Ye*E-he.x,Te=Z+it*E-he.y;let M=Ge*Ge+Te*Te;if(M<=2)return new Pe(Ge,Te);We=Math.sqrt(M/2)}else{let dt=!1;Ye>Number.EPSILON?pt>Number.EPSILON&&(dt=!0):Ye<-Number.EPSILON?pt<-Number.EPSILON&&(dt=!0):Math.sign(it)===Math.sign(Ze)&&(dt=!0),dt?(Ge=-it,Te=Ye,We=Math.sqrt(W)):(Ge=Ye,Te=it,We=Math.sqrt(W/2))}return new Pe(Ge/We,Te/We)}let ie=[];for(let he=0,Me=j.length,Le=Me-1,Ge=he+1;he<Me;he++,Le++,Ge++)Le===Me&&(Le=0),Ge===Me&&(Ge=0),ie[he]=ue(j[he],j[Le],j[Ge]);let oe=[],me,ke=ie.concat();for(let he=0,Me=L;he<Me;he++){let Le=U[he];me=[];for(let Ge=0,Te=Le.length,We=Te-1,Ye=Ge+1;Ge<Te;Ge++,We++,Ye++)We===Te&&(We=0),Ye===Te&&(Ye=0),me[Ge]=ue(Le[Ge],Le[We],Le[Ye]);oe.push(me),ke=ke.concat(me)}let Je;if(p===0)Je=as.triangulateShape(j,U);else{let he=[],Me=[];for(let Le=0;Le<p;Le++){let Ge=Le/p,Te=f*Math.cos(Ge*Math.PI/2),We=y*Math.sin(Ge*Math.PI/2)+v;for(let Ye=0,it=j.length;Ye<it;Ye++){let pt=$(j[Ye],ie[Ye],We);je(pt.x,pt.y,-Te),Ge===0&&he.push(pt)}for(let Ye=0,it=L;Ye<it;Ye++){let pt=U[Ye];me=oe[Ye];let Ze=[];for(let W=0,Ut=pt.length;W<Ut;W++){let dt=$(pt[W],me[W],We);je(dt.x,dt.y,-Te),Ge===0&&Ze.push(dt)}Ge===0&&Me.push(Ze)}}Je=as.triangulateShape(he,Me)}let ae=Je.length,Ee=y+v;for(let he=0;he<se;he++){let Me=u?$(P[he],ke[he],Ee):P[he];b?(g.copy(R.normals[0]).multiplyScalar(Me.x),S.copy(R.binormals[0]).multiplyScalar(Me.y),T.copy(w[0]).add(g).add(S),je(T.x,T.y,T.z)):je(Me.x,Me.y,0)}for(let he=1;he<=h;he++)for(let Me=0;Me<se;Me++){let Le=u?$(P[Me],ke[Me],Ee):P[Me];b?(g.copy(R.normals[he]).multiplyScalar(Le.x),S.copy(R.binormals[he]).multiplyScalar(Le.y),T.copy(w[he]).add(g).add(S),je(T.x,T.y,T.z)):je(Le.x,Le.y,d/h*he)}for(let he=p-1;he>=0;he--){let Me=he/p,Le=f*Math.cos(Me*Math.PI/2),Ge=y*Math.sin(Me*Math.PI/2)+v;for(let Te=0,We=j.length;Te<We;Te++){let Ye=$(j[Te],ie[Te],Ge);je(Ye.x,Ye.y,d+Le)}for(let Te=0,We=U.length;Te<We;Te++){let Ye=U[Te];me=oe[Te];for(let it=0,pt=Ye.length;it<pt;it++){let Ze=$(Ye[it],me[it],Ge);b?je(Ze.x,Ze.y+w[h-1].y,w[h-1].x+Le):je(Ze.x,Ze.y,d+Le)}}}Fe(),Oe();function Fe(){let he=s.length/3;if(u){let Me=0,Le=se*Me;for(let Ge=0;Ge<ae;Ge++){let Te=Je[Ge];yt(Te[2]+Le,Te[1]+Le,Te[0]+Le)}Me=h+p*2,Le=se*Me;for(let Ge=0;Ge<ae;Ge++){let Te=Je[Ge];yt(Te[0]+Le,Te[1]+Le,Te[2]+Le)}}else{for(let Me=0;Me<ae;Me++){let Le=Je[Me];yt(Le[2],Le[1],Le[0])}for(let Me=0;Me<ae;Me++){let Le=Je[Me];yt(Le[0]+se*h,Le[1]+se*h,Le[2]+se*h)}}n.addGroup(he,s.length/3-he,0)}function Oe(){let he=s.length/3,Me=0;Ie(j,Me),Me+=j.length;for(let Le=0,Ge=U.length;Le<Ge;Le++){let Te=U[Le];Ie(Te,Me),Me+=Te.length}n.addGroup(he,s.length/3-he,1)}function Ie(he,Me){let Le=he.length;for(;--Le>=0;){let Ge=Le,Te=Le-1;Te<0&&(Te=he.length-1);for(let We=0,Ye=h+p*2;We<Ye;We++){let it=se*We,pt=se*(We+1),Ze=Me+Ge+it,W=Me+Te+it,Ut=Me+Te+pt,dt=Me+Ge+pt;He(Ze,W,Ut,dt)}}}function je(he,Me,Le){l.push(he),l.push(Me),l.push(Le)}function yt(he,Me,Le){Qe(he),Qe(Me),Qe(Le);let Ge=s.length/3,Te=_.generateTopUV(n,s,Ge-3,Ge-2,Ge-1);tt(Te[0]),tt(Te[1]),tt(Te[2])}function He(he,Me,Le,Ge){Qe(he),Qe(Me),Qe(Ge),Qe(Me),Qe(Le),Qe(Ge);let Te=s.length/3,We=_.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);tt(We[0]),tt(We[1]),tt(We[3]),tt(We[1]),tt(We[2]),tt(We[3])}function Qe(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function tt(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mc[s.type]().fromJSON(s)),new i(n,e.options)}},wg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,o),new Pe(a,l),new Pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],y=e[s*3+2],v=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Pe(o,1-l),new Pe(c,1-d),new Pe(u,1-y),new Pe(v,1-x)]:[new Pe(a,1-l),new Pe(h,1-d),new Pe(f,1-y),new Pe(p,1-x)]}};function Rg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mo=class i extends dc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ls=class i extends $t{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new F,u=new Pe,f=new F,y=new F,v=new F,p=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-p,f.z=x*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-p,f.z=x*0,y.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(y)}for(let _=0;_<=t;_++){let w=n+_*h*s,b=Math.sin(w),R=Math.cos(w);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*b,d.y=e[S].y,d.z=e[S].x*R,o.push(d.x,d.y,d.z),u.x=_/t,u.y=S/(e.length-1),a.push(u.x,u.y);let g=l[3*S+0]*b,T=l[3*S+1],D=l[3*S+0]*R;c.push(g,T,D)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let b=w+_*e.length,R=b,S=b+e.length,g=b+e.length+1,T=b+1;r.push(R,S,T),r.push(g,T,S)}this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Cn=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],y=[],v=[],p=[];for(let x=0;x<h;x++){let _=x*u-o;for(let w=0;w<c;w++){let b=w*d-r;y.push(b,-_,0),v.push(0,0,1),p.push(w/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let w=_+c*x,b=_+c*(x+1),R=_+1+c*(x+1),S=_+1+c*x;f.push(w,b,S),f.push(b,R,S)}this.setIndex(f),this.setAttribute("position",new Ct(y,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ds=class i extends $t{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new F,y=new Pe;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let x=r+p/n*o;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,h.push(y.x,y.y)}d+=u}for(let v=0;v<s;v++){let p=v*(n+1);for(let x=0;x<n;x++){let _=x+p,w=_,b=_+n+1,R=_+n+2,S=_+1;a.push(w,b,S),a.push(b,R,S)}}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ei=class i extends $t{constructor(e=new ni([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,y=u.holes;as.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,x=y.length;p<x;p++){let _=y[p];as.isClockWise(_)===!0&&(y[p]=_.reverse())}let v=as.triangulateShape(f,y);for(let p=0,x=y.length;p<x;p++){let _=y[p];f=f.concat(_)}for(let p=0,x=f.length;p<x;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,x=v.length;p<x;p++){let _=v[p],w=_[0]+d,b=_[1]+d,R=_[2]+d;n.push(w,b,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ag(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Ag(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var En=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,u=new F,f=[],y=[],v=[],p=[];for(let x=0;x<=n;x++){let _=[],w=x/n,b=o+w*a,R=e*Math.cos(b),S=Math.sqrt(e*e-R*R),g=0;x===0&&o===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let D=T/t,P=s+D*r;d.x=-S*Math.cos(P),d.y=R,d.z=S*Math.sin(P),y.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(D+g,1-w),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let w=h[x][_+1],b=h[x][_],R=h[x+1][_],S=h[x+1][_+1];(x!==0||o>0)&&f.push(w,b,S),(x!==n-1||l<Math.PI)&&f.push(b,R,S)}this.setIndex(f),this.setAttribute("position",new Ct(y,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ci=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,f=new F,y=new F;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let x=0;x<=s;x++){let _=x/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),y.subVectors(f,u).normalize(),h.push(y.x,y.y,y.z),d.push(x/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let x=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,w=(s+1)*(v-1)+p,b=(s+1)*v+p;l.push(x,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Si=class i extends $t{constructor(e=new Is(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Pe,h=new F,d=[],u=[],f=[],y=[];v(),this.setIndex(y),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function v(){for(let w=0;w<t;w++)p(w);p(r===!1?t:0),_(),x()}function p(w){h=e.getPointAt(w/t,h);let b=o.normals[w],R=o.binormals[w];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,T=Math.sin(g),D=-Math.cos(g);l.x=D*b.x+T*R.x,l.y=D*b.y+T*R.y,l.z=D*b.z+T*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function x(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let R=(s+1)*(w-1)+(b-1),S=(s+1)*w+(b-1),g=(s+1)*w+b,T=(s+1)*(w-1)+b;y.push(R,S,T),y.push(S,g,T)}}function _(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)c.x=w/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var br=class extends zi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kf(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hi(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}var kp={clone:Ir,merge:hi},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ln().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gc=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ft=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var La=class extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xc=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Lg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Dg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var tr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_c=class extends tr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,a=2*t-n;break;case wu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:o=e,l=2*n-t;break;case wu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),v=y*y,p=v*y,x=-u*p+2*u*v-u*y,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*y+1,w=(-1-f)*p+(1.5+f)*v+.5*y,b=f*p-f*v;for(let R=0;R!==a;++R)r[R]=x*o[h+R]+_*o[c+R]+w*o[l+R]+b*o[d+R];return r}},vc=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Mc=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends tr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let y=(n-t)/(s-t),v=1-y;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*y;return r}let u=a*2,f=e-1;for(let y=0;y!==a;++y){let v=o[c+y],p=o[l+y],x=f*u+y*2,_=d[x],w=d[x+1],b=e*u+y*2,R=h[b],S=h[b+1],g=Ug(n,t,_,R,s);r[y]=Gp(g,v,w,S,p)}return r}};function Gp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ng(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ug(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ng(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ra(e.settings)&&(n.settings={inTangents:Qs(e.settings.inTangents,Array),outTangents:Qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break;case Su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return wt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ra(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ra(this.settings)&&(Wf(this.settings.inTangents,e),Wf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Pt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_m(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let y=0;y!==n;++y){let v=t[d+y];if(v!==t[u+y]||v!==t[f+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=oc;var Ns=class extends Ti{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ha;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="color";var Eo=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="number";var Sc=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xt.slerpFlat(r,0,o,c-a,o,c,l);return r}},nr=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Ti{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=ha;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}};ir.prototype.ValueTypeName="vector";var Na=class{constructor(e="",t=-1,n=[],s=Ep){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=es(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Og(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Lg(l);l=Gf(l,1,h),c=Gf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Eo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Fg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Eo;case"vector":case"vector2":case"vector3":case"vector4":return ir;case"color":return Da;case"quaternion":return nr;case"bool":case"boolean":return Ns;case"string":return Us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Og(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Fg(i.type);if(i.times===void 0){let n=[],s=[];Dg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ra(i.settings)&&(t.settings={inTangents:Qs(i.settings.inTangents,Float32Array),outTangents:Qs(i.settings.outTangents,Float32Array)}),t}var bc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],y=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vp=new bc,Tc=class{constructor(e){this.manager=e!==void 0?e:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},jn=class extends So{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mu=new Lt,Xf=new F,qf=new F,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xf),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===co||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zl=new F,$l=new Xt,rs=new F,Fa=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zl,$l,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,$l,rs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zl,$l,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,$l,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},js=new F,Yf=new Pe,Zf=new Pe,sn=class extends Fa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(js.x,js.y).multiplyScalar(-e/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(js.x,js.y).multiplyScalar(-e/js.z)}getViewSize(e,t){return this.getViewBounds(e,Yf,Zf),t.subVectors(Zf,Yf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Iu=class extends Ua{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},us=class extends So{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Oa=class extends Fa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends Ua{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tn=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ha=class extends $t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var so=-90,ro=1,bo=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new sn(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new sn(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new sn(so,ro,e,t);a.layers=this.layers,this.add(a);let l=new sn(so,ro,e,t);l.layers=this.layers,this.add(l);let c=new sn(so,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},wc=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ud="\\[\\]\\.:\\/",Hg=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",Bg="[^"+ud.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",dd),kg=/(WCOD+)?/.source.replace("WCOD",Bg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),Wg=new RegExp("^"+zg+kg+Gg+Vg+"$"),Xg=["material","materials","bones","map"],Du=class{constructor(e,t,n){let s=n||vn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(e){let t=Wg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=Du;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eE=new Float32Array(1);var $f=new Lt,Tr=class{constructor(e,t,n=0,s=1/0){this.ray=new vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($f),this}intersectObject(e,t=!0,n=[]){return Nu(e,this,n,t),n.sort(Jf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nu(e[s],this,n,t);return n.sort(Jf),n}};function Jf(i,e){return i.distance-e.distance}function Nu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nu(r[o],e,t,!0)}}var Uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function fd(i,e,t,n){let s=qg(n);switch(t){case ju:return i*e;case Nc:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case rr:return i*e*2/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case Qu:return i*e*3/s.components*s.byteLength;case Gi:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case ka:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:case kc:return Math.max(i,16)*Math.max(e,8)/4;case Hc:case zc:return Math.max(i,8)*Math.max(e,8)/2;case Gc:case Vc:case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wc:case Xa:case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lh:case ch:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uh:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qa:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qg(i){switch(i){case wi:case Zu:return{byteLength:1,components:1};case Ro:case $u:case Qi:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case ji:case Ic:case Ui:return{byteLength:4,components:1};case Ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function u0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zg(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,y)=>f.start-y.start);let u=0;for(let f=1;f<d.length;f++){let y=d[u],v=d[f];v.start<=y.start+y.count+1?y.count=Math.max(y.count,v.start+v.count-y.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,y=d.length;f<y;f++){let v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,_x=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,qx=`uniform sampler2D dfgLUT;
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
}`,Yx=`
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sy=`#if defined( USE_POINTS_UV )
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
#endif`,ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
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
#endif`,cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xy=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,My=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$y=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform float backgroundBlurriness;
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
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
}`,t_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,v_=`#define TOON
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
}`,M_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,S_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,T_=`uniform vec3 color;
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
}`,w_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:$g,alphahash_pars_fragment:Jg,alphamap_fragment:Kg,alphamap_pars_fragment:jg,alphatest_fragment:Qg,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:hx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:dx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:xx,common:yx,defaultnormal_vertex:_x,displacementmap_pars_vertex:vx,displacementmap_vertex:Mx,emissivemap_fragment:Ex,emissivemap_pars_fragment:Sx,colorspace_fragment:bx,colorspace_pars_fragment:Tx,envmap_fragment:wx,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Ax,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:zx,envmap_vertex:Px,fog_vertex:Ix,fog_pars_vertex:Lx,fog_fragment:Dx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Fx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Hx,lights_pars_begin:Bx,lights_toon_fragment:kx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:qx,lights_fragment_begin:Yx,lights_fragment_maps:Zx,lights_fragment_end:$x,lightprobes_pars_fragment:Jx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:jx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:ey,map_fragment:ty,map_pars_fragment:ny,map_particle_fragment:iy,map_particle_pars_fragment:sy,metalnessmap_fragment:ry,metalnessmap_pars_fragment:oy,morphinstance_vertex:ay,morphcolor_vertex:ly,morphnormal_vertex:cy,morphtarget_pars_vertex:hy,morphtarget_vertex:uy,normal_fragment_begin:dy,normal_fragment_maps:fy,normal_pars_fragment:py,normal_pars_vertex:my,normal_vertex:gy,normalmap_pars_fragment:xy,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:vy,iridescence_pars_fragment:My,opaque_fragment:Ey,packing:Sy,premultiplied_alpha_fragment:by,project_vertex:Ty,dithering_fragment:wy,dithering_pars_fragment:Ry,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:Cy,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Iy,shadowmap_vertex:Ly,shadowmask_pars_fragment:Dy,skinbase_vertex:Ny,skinning_pars_vertex:Uy,skinning_vertex:Fy,skinnormal_vertex:Oy,specularmap_fragment:Hy,specularmap_pars_fragment:By,tonemapping_fragment:zy,tonemapping_pars_fragment:ky,transmission_fragment:Gy,transmission_pars_fragment:Vy,uv_pars_fragment:Wy,uv_pars_vertex:Xy,uv_vertex:qy,worldpos_vertex:Yy,background_vert:Zy,background_frag:$y,backgroundCube_vert:Jy,backgroundCube_frag:Ky,cube_vert:jy,cube_frag:Qy,depth_vert:e_,depth_frag:t_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:o_,linedashed_frag:a_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:d_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:x_,meshphysical_vert:y_,meshphysical_frag:__,meshtoon_vert:v_,meshtoon_frag:M_,points_vert:E_,points_frag:S_,shadow_vert:b_,shadow_frag:T_,sprite_vert:w_,sprite_frag:R_},et={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},ps={basic:{uniforms:hi([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:hi([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:hi([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:hi([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:hi([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:hi([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:hi([et.points,et.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:hi([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:hi([et.common,et.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:hi([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:hi([et.sprite,et.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:hi([et.common,et.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:hi([et.lights,et.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};ps.physical={uniforms:hi([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var mh={r:0,b:0,g:0},A_=new Lt,d0=new Dt;d0.set(-1,0,0,0,1,0,0,0,1);function C_(i,e,t,n,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let b=_.backgroundBlurriness>0;w=e.get(w,b)}return w}function y(_){let w=!1,b=f(_);b===null?p(o,a):b&&b.isColor&&(p(b,1),w=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,w){let b=f(w);b&&b.isCubeTexture?(c===void 0&&(c=new _e(new qt(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Ir(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A_.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(d0),c.material.toneMapped=Yt.getTransfer(b.colorSpace)!==on,(h!==b||d!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new _e(new Cn(2,2),new bi({name:"BackgroundMaterial",uniforms:Ir(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(b.colorSpace)!==on,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,w){_.getRGB(mh,hd(i)),t.buffers.color.setClear(mh.r,mh.g,mh.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:y,addToRenderList:v,dispose:x}}function P_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(U,X,B,L,j){let $=!1,se=d(U,L,B,X);r!==se&&(r=se,c(r.object)),$=f(U,L,B,j),$&&y(U,L,B,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,b(U,X,B,L),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,X,B,L){let j=L.wireframe===!0,$=n[X.id];$===void 0&&($={},n[X.id]=$);let se=U.isInstancedMesh===!0?U.id:0,ue=$[se];ue===void 0&&(ue={},$[se]=ue);let ie=ue[B.id];ie===void 0&&(ie={},ue[B.id]=ie);let oe=ie[j];return oe===void 0&&(oe=u(l()),ie[j]=oe),oe}function u(U){let X=[],B=[],L=[];for(let j=0;j<t;j++)X[j]=0,B[j]=0,L[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:B,attributeDivisors:L,object:U,attributes:{},index:null}}function f(U,X,B,L){let j=r.attributes,$=X.attributes,se=0,ue=B.getAttributes();for(let ie in ue)if(ue[ie].location>=0){let me=j[ie],ke=$[ie];if(ke===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(ke=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(ke=U.instanceColor)),me===void 0||me.attribute!==ke||ke&&me.data!==ke.data)return!0;se++}return r.attributesNum!==se||r.index!==L}function y(U,X,B,L){let j={},$=X.attributes,se=0,ue=B.getAttributes();for(let ie in ue)if(ue[ie].location>=0){let me=$[ie];me===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(me=U.instanceColor));let ke={};ke.attribute=me,me&&me.data&&(ke.data=me.data),j[ie]=ke,se++}r.attributes=j,r.attributesNum=se,r.index=L}function v(){let U=r.newAttributes;for(let X=0,B=U.length;X<B;X++)U[X]=0}function p(U){x(U,0)}function x(U,X){let B=r.newAttributes,L=r.enabledAttributes,j=r.attributeDivisors;B[U]=1,L[U]===0&&(i.enableVertexAttribArray(U),L[U]=1),j[U]!==X&&(i.vertexAttribDivisor(U,X),j[U]=X)}function _(){let U=r.newAttributes,X=r.enabledAttributes;for(let B=0,L=X.length;B<L;B++)X[B]!==U[B]&&(i.disableVertexAttribArray(B),X[B]=0)}function w(U,X,B,L,j,$,se){se===!0?i.vertexAttribIPointer(U,X,B,j,$):i.vertexAttribPointer(U,X,B,L,j,$)}function b(U,X,B,L){v();let j=L.attributes,$=B.getAttributes(),se=X.defaultAttributeValues;for(let ue in $){let ie=$[ue];if(ie.location>=0){let oe=j[ue];if(oe===void 0&&(ue==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),ue==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor)),oe!==void 0){let me=oe.normalized,ke=oe.itemSize,Je=e.get(oe);if(Je===void 0)continue;let ae=Je.buffer,Ee=Je.type,Fe=Je.bytesPerElement,Oe=Ee===i.INT||Ee===i.UNSIGNED_INT||oe.gpuType===Ic;if(oe.isInterleavedBufferAttribute){let Ie=oe.data,je=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,yt=oe.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let He=0;He<ie.locationSize;He++)x(ie.location+He,Ie.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let He=0;He<ie.locationSize;He++)p(ie.location+He);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let He=0;He<ie.locationSize;He++)w(ie.location+He,ke/ie.locationSize,Ee,me,je*Fe,(yt+ke/ie.locationSize*He)*Fe,Oe)}else{if(oe.isInstancedBufferAttribute){for(let Ie=0;Ie<ie.locationSize;Ie++)x(ie.location+Ie,oe.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ie=0;Ie<ie.locationSize;Ie++)p(ie.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Ie=0;Ie<ie.locationSize;Ie++)w(ie.location+Ie,ke/ie.locationSize,Ee,me,ke*Fe,ke/ie.locationSize*Ie*Fe,Oe)}}else if(se!==void 0){let me=se[ue];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(ie.location,me);break;case 3:i.vertexAttrib3fv(ie.location,me);break;case 4:i.vertexAttrib4fv(ie.location,me);break;default:i.vertexAttrib1fv(ie.location,me)}}}}_()}function R(){D();for(let U in n){let X=n[U];for(let B in X){let L=X[B];for(let j in L){let $=L[j];for(let se in $)h($[se].object),delete $[se];delete L[j]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let X=n[U.id];for(let B in X){let L=X[B];for(let j in L){let $=L[j];for(let se in $)h($[se].object),delete $[se];delete L[j]}}delete n[U.id]}function g(U){for(let X in n){let B=n[X];for(let L in B){let j=B[L];if(j[U.id]===void 0)continue;let $=j[U.id];for(let se in $)h($[se].object),delete $[se];delete j[U.id]}}}function T(U){for(let X in n){let B=n[X],L=U.isInstancedMesh===!0?U.id:0,j=B[L];if(j!==void 0){for(let $ in j){let se=j[$];for(let ue in se)h(se[ue].object),delete se[ue];delete j[$]}delete B[L],Object.keys(B).length===0&&delete n[X]}}}function D(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function I_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function L_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Gi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let T=g===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==wi&&g!==Ui&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:y,maxTextureSize:v,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:R,samples:S}}function D_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Li,a=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let y=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,x=i.get(d);if(!s||y===null||y.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,w=_*4,b=x.clippingState||null;l.value=b,b=h(y,u,w,f);for(let R=0;R!==w;++R)b[R]=t[R];x.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,y){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,y!==!0||p===null){let x=f+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<x)&&(p=new Float32Array(x));for(let w=0,b=f;w!==v;++w,b+=4)o.copy(d[w]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Ja=class extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Rr});r.uniforms.tEquirect.value=t;let o=new _e(s,r),a=t.minFilter;return t.minFilter===Os&&(t.minFilter=ei),new bo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Wp=256,N_=3,U_=20,f0=256,p0=16,F_=3,O_=new F,H_=new Ue,Io=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bo(1,10,null),this._boxMesh=new _e(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=O_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,y=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(H_));let p=new bo(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=y,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wp,od(e))}_fromTexture(e,t){e.mapping===Cr||e.mapping===wo?this._setSize(e.image.length===0?Wp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xp(e,!1,!1),n=Math.log2(e)-N_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Cr||e.mapping===wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B_(),this._integrationMaterial=z_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/p0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-F_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(f0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Xp(i,e,t){return new Ja(i,{minFilter:Os,generateMipmaps:e,type:Qi,colorSpace:ua,depthBuffer:t})}function Ka(i,e,t){return new bi({name:i,uniforms:e,vertexShader:Gt.cube_vert,fragmentShader:t,side:Wn,blending:Rr,depthTest:!1,depthWrite:!1})}function B_(){return Ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f0}u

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
	`)}function z_(){return Ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p0}},`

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
	`)}function k_(){return Ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function qp(){return Ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yp(){return Ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ac||f===Cc)if(e.has(u)){let y=e.get(u).texture;return a(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let v=new Ja(y.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,y=f===Ac||f===Cc,v=f===Cr||f===wo;if(y||v){let p=t.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Io(i)),p=y?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return y&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Io(i)),p=y?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Ac?u.mapping=Cr:f===Cc&&(u.mapping=wo),u}function l(u){let f=0,y=6;for(let v=0;v<y;v++)u[v]!==void 0&&f++;return f===y}function c(u){let f=u.target;f.removeEventListener("dispose",c);let y=e.get(f);y!==void 0&&(e.delete(f),y.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let y=t.get(f);y!==void 0&&(t.delete(f),y.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function V_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yr("WebGLRenderer: "+n+" extension not supported."),s}}}function W_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function a(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let p in y.attributes)e.remove(y.attributes[p]);y.removeEventListener("dispose",a),delete s[y.id],o.unregister(y);let v=r.get(y);v&&(e.remove(v),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(y){let v=y.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function d(y){let v=y.index,p=y.attributes.position,x=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,w=p.count>=65535?ga:_r,b=new w(Math.ceil(_/3)*6,1),R=b.array;if(v!==null){let g=v.array;x=v.version;for(let T=0,D=0;T<_;T+=3){let P=g[T+0],U=g[T+1],X=g[T+2];R[D++]=P,R[D++]=U,R[D++]=U,R[D++]=X,R[D++]=X,R[D++]=P}}else{x=p.version;for(let g=0,T=0;g<_;g+=3){let D=g+0,P=g+1,U=g+2;R[T++]=D,R[T++]=P,R[T++]=P,R[T++]=U,R[T++]=U,R[T++]=D}}b.version=x;let S=r.get(y);S&&e.remove(S),r.set(y,b)}function u(y){let v=r.get(y);if(v){let p=y.index;p!==null&&v.version<p.version&&d(y)}else d(y);return r.get(y)}function f(){for(let y in s){let v=s[y].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function X_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function q_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y_(i,e,t){let n=new WeakMap,s=new ln;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let D=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),y===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*R*4*d),g=new ma(S,b,R,d);g.type=Ui,g.needsUpdate=!0;let T=w*4;for(let P=0;P<d;P++){let U=p[P],X=x[P],B=_[P],L=b*R*4*P;for(let j=0;j<U.count;j++){let $=j*T;f===!0&&(s.fromBufferAttribute(U,j),S[L+$+0]=s.x,S[L+$+1]=s.y,S[L+$+2]=s.z,S[L+$+3]=0),y===!0&&(s.fromBufferAttribute(X,j),S[L+$+4]=s.x,S[L+$+5]=s.y,S[L+$+6]=s.z,S[L+$+7]=0),v===!0&&(s.fromBufferAttribute(B,j),S[L+$+8]=s.x,S[L+$+9]=s.y,S[L+$+10]=s.z,S[L+$+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Pe(b,R)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let y=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Z_(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var $_={[ku]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Ba]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function J_(i,e,t,n,s,r){let o=new Di(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new $t;h.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let d=new gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _e(h,d),f=new Oa(-1,1,1,-1,0,1),y=null,v=null,p=!1,x,_=null,w=[],b=!1;this.setSize=function(R,S){o.setSize(R,S),a!==null&&a.setSize(R,S),l!==null&&l.setSize(R,S);for(let g=0;g<w.length;g++){let T=w[g];T.setSize&&T.setSize(R,S)}},this.setEffects=function(R){w=R,b=w.length>0&&w[0].isRenderPass===!0;let S=o.width,g=o.height;w.length>0&&a===null&&(a=new Di(S,g,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new Di(S,g,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(D=>D.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Cs(S,g),r===!0&&(c.format=Hs,c.type=Pr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let D=0;D<w.length;D++){let P=w[D];P.setSize&&P.setSize(S,g),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(R,S){if(p||R.toneMapping===ds&&w.length===0)return!1;if(_=S,S!==null){let g=S.width,T=S.height;(o.width!==g||o.height!==T)&&this.setSize(g,T)}return b===!1&&R.setRenderTarget(o),x=R.toneMapping,R.toneMapping=ds,!0},this.hasRenderPass=function(){return b},this.end=function(R,S){R.toneMapping=x,p=!0;let g=o,T=a;for(let D=0;D<w.length;D++){let P=w[D];P.enabled!==!1&&(P.render(R,T,g,S),P.needsSwap!==!1&&(g=T,T=T===a?l:a))}if(y!==R.outputColorSpace||v!==R.toneMapping){y=R.outputColorSpace,v=R.toneMapping,d.defines={},Yt.getTransfer(y)===on&&(d.defines.SRGB_TRANSFER="");let D=$_[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(_),R.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var m0=new ti,g0=new Cs(1,1),x0=new Ma(1),y0=new ma,_0=new cc,v0=new va,Zp=[],$p=[],Jp=new Float32Array(16),Kp=new Float32Array(9),jp=new Float32Array(4);function Lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yh(i,e){let t=$p[e];t===void 0&&(t=new Int32Array(e),$p[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;i.uniform2fv(this.addr,e),qn(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xn(t,e))return;i.uniform3fv(this.addr,e),qn(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;i.uniform4fv(this.addr,e),qn(t,e)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),qn(t,n)}}function nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,n))return;Kp.set(n),i.uniformMatrix3fv(this.addr,!1,Kp),qn(t,n)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,n))return;Jp.set(n),i.uniformMatrix4fv(this.addr,!1,Jp),qn(t,n)}}function sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;i.uniform2iv(this.addr,e),qn(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xn(t,e))return;i.uniform3iv(this.addr,e),qn(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;i.uniform4iv(this.addr,e),qn(t,e)}}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;i.uniform2uiv(this.addr,e),qn(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xn(t,e))return;i.uniform3uiv(this.addr,e),qn(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;i.uniform4uiv(this.addr,e),qn(t,e)}}function _h(i){return i.version===0&&(i.compareFunction=nd,i.needsUpdate=!0),i}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_h(g0):r=m0,t.setTexture2D(e||r,s)}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_0,s)}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_h(x0):r=v0,t.setTextureCube(e||r,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||y0,s)}function gv(i){switch(i){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(i,e){i.uniform1fv(this.addr,e)}function yv(i,e){let t=Lo(e,this.size,2);i.uniform2fv(this.addr,t)}function _v(i,e){let t=Lo(e,this.size,3);i.uniform3fv(this.addr,t)}function vv(i,e){let t=Lo(e,this.size,4);i.uniform4fv(this.addr,t)}function Mv(i,e){let t=Lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ev(i,e){let t=Lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sv(i,e){let t=Lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bv(i,e){i.uniform1iv(this.addr,e)}function Tv(i,e){i.uniform2iv(this.addr,e)}function wv(i,e){i.uniform3iv(this.addr,e)}function Rv(i,e){i.uniform4iv(this.addr,e)}function Av(i,e){i.uniform1uiv(this.addr,e)}function Cv(i,e){i.uniform2uiv(this.addr,e)}function Pv(i,e){i.uniform3uiv(this.addr,e)}function Iv(i,e){i.uniform4uiv(this.addr,e)}function Lv(i,e,t){let n=this.cache,s=e.length,r=yh(t,s);Xn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_h(g0):o=m0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Dv(i,e,t){let n=this.cache,s=e.length,r=yh(t,s);Xn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_0,r[o])}function Nv(i,e,t){let n=this.cache,s=e.length,r=yh(t,s);Xn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_h(x0):o=v0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Uv(i,e,t){let n=this.cache,s=e.length,r=yh(t,s);Xn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||y0,r[o])}function Fv(i){switch(i){case 5126:return xv;case 35664:return yv;case 35665:return _v;case 35666:return vv;case 35674:return Mv;case 35675:return Ev;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return Tv;case 35668:case 35672:return wv;case 35669:case 35673:return Rv;case 5125:return Av;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}var gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gv(t.type)}},xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function Qp(i,e){i.seq.push(e),i.map[e.id]=e}function Ov(i,e,t){let n=i.name,s=n.length;for(pd.lastIndex=0;;){let r=pd.exec(n),o=pd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qp(t,c===void 0?new gd(a,i,e):new xd(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new yd(a),Qp(t,d)),t=d}}}var Po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ov(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function e0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Hv=37297,Bv=0;function zv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var t0=new Dt;function kv(i){Yt._getMatrix(t0,Yt.workingColorSpace,i);let e=`mat3( ${t0.elements.map(t=>t.toFixed(4))} )`;switch(Yt.getTransfer(i)){case da:return[e,"LinearTransferOETF"];case on:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function n0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(e),a)}else return r}function Gv(i,e){let t=kv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[ku]:"Linear",[Gu]:"Reinhard",[Vu]:"Cineon",[Wu]:"ACESFilmic",[qu]:"AgX",[Ba]:"Neutral",[Xu]:"Custom"};function Wv(i,e){let t=Vv[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gh=new F;function Xv(){Yt.getLuminanceCoefficients(gh);let i=gh.x.toFixed(4),e=gh.y.toFixed(4),t=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function Yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $a(i){return i!==""}function i0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function s0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(i){return i.replace($v,Jv)}function Jv(i,e){let t=Gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _d(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(i){return i.replace(Kv,jv)}function jv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function o0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Qv={[wr]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function eM(i){return Qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tM={[wo]:"ENVMAP_MODE_REFRACTION"};function nM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iM={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[yp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function sM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iM[i.combine]||"ENVMAP_BLENDING_NONE"}function rM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=eM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nM(t),d=sM(t),u=qv(t),f=Yv(r),y=s.createProgram(),v,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($a).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($a).join(`
`),p.length>0&&(p+=`
`)):(v=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?Gt.tonemapping_pars_fragment:"",t.toneMapping!==ds?Wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),Xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),o=_d(o),o=i0(o,t),o=s0(o,t),a=_d(a),a=i0(a,t),a=s0(a,t),o=r0(o),a=r0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+v+o,w=x+p+a,b=e0(s,s.VERTEX_SHADER,_),R=e0(s,s.FRAGMENT_SHADER,w);s.attachShader(y,b),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",X=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(R)||"",L=U.trim(),j=X.trim(),$=B.trim(),se=!0,ue=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,b,R);else{let ie=n0(s,b,"vertex"),oe=n0(s,R,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+ie+`
`+oe)}else L!==""?wt("WebGLProgram: Program Info Log:",L):(j===""||$==="")&&(ue=!1);ue&&(P.diagnostics={runnable:se,programLog:L,vertexShader:{log:j,prefix:v},fragmentShader:{log:$,prefix:p}})}s.deleteShader(b),s.deleteShader(R),g=new Po(s,y),T=Zv(s,y)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(y,Hv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=R,this}var oM=0,vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Md(e),t.set(e,n)),n}},Md=class{constructor(e){this.id=oM++,this.code=e,this.usedTimes=0}};function aM(i){return i===rr||i===Xa||i===qa}function lM(i,e,t,n,s,r){let o=new po,a=new vd,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function y(g,T,D,P,U,X){let B=P.fog,L=U.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,se=e.get(g.envMap||j,$),ue=u[g.type],ie=n.precision;g.precision!==null&&(ie=n.getMaxPrecision(g.precision),ie!==g.precision&&wt("WebGLProgram.getParameters:",g.precision,"not supported, using",ie,"instead."));let oe=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,me=oe!==void 0?oe.length:0,ke=0;L.morphAttributes.position!==void 0&&(ke=1),L.morphAttributes.normal!==void 0&&(ke=2),L.morphAttributes.color!==void 0&&(ke=3);let Je,ae,Ee,Fe;if(ue){let Re=ps[ue];Je=Re.vertexShader,ae=Re.fragmentShader}else{Je=g.vertexShader,ae=g.fragmentShader;let Re=a.getVertexShaderStage(g),ut=a.getFragmentShaderStage(g);a.update(g,Re,ut),Ee=Re.id,Fe=ut.id}let Oe=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),je=U.isInstancedMesh===!0,yt=U.isBatchedMesh===!0,He=!!g.map,Qe=!!g.matcap,tt=!!se,he=tt&&se.isPMREMTexture===!0,Me=!!g.aoMap,Le=!!g.lightMap,Ge=!!g.bumpMap&&g.wireframe===!1,Te=!!g.normalMap,We=!!g.displacementMap,Ye=!!g.emissiveMap,it=!!g.metalnessMap,pt=!!g.roughnessMap,Ze=g.anisotropy>0,W=g.clearcoat>0,Ut=g.diffuseRoughness>0,dt=g.dispersion>0,rt=g.retroreflectivity>0,we=g.iridescence>0,Z=g.sheen>0,Y=g.transmission>0,Q=Ze&&!!g.anisotropyMap,E=W&&!!g.clearcoatMap,M=W&&!!g.clearcoatNormalMap,O=W&&!!g.clearcoatRoughnessMap,ce=Ut&&!!g.diffuseRoughnessMap,K=we&&!!g.iridescenceMap,le=we&&!!g.iridescenceThicknessMap,te=Z&&!!g.sheenColorMap,I=Z&&!!g.sheenRoughnessMap,N=!!g.specularMap,ee=!!g.specularColorMap,C=!!g.specularIntensityMap,re=Y&&!!g.transmissionMap,ne=Y&&!!g.thicknessMap,xe=!!g.gradientMap,ge=!!g.alphaMap,pe=g.alphaTest>0,Be=!!g.alphaHash,ht=!!g.extensions,Ae=ds;g.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let nt=he?se.isCompressedCubeTexture?se.image[0].mipmaps:se.mipmaps:null,De={shaderID:ue,shaderType:g.type,shaderName:g.name,vertexShader:Je,fragmentShader:ae,defines:g.defines,customVertexShaderID:Ee,customFragmentShaderID:Fe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ie,batching:yt,batchingColor:yt&&U._colorsTexture!==null,instancing:je,instancingColor:je&&U.instanceColor!==null,instancingMorph:je&&U.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:He,matcap:Qe,envMap:tt,envMapMode:tt&&se.mapping,envMapPMREM:he,envMapMaxLod:he?nt.length-1:null,envMapSize:he?nt[0].width:null,aoMap:Me,lightMap:Le,bumpMap:Ge,normalMap:Te,displacementMap:We,emissiveMap:Ye,normalMapObjectSpace:Te&&g.normalMapType===bp,normalMapTangentSpace:Te&&g.normalMapType===Ya,packedNormalMap:Te&&g.normalMapType===Ya&&aM(g.normalMap.format),metalnessMap:it,roughnessMap:pt,anisotropy:Ze,anisotropyMap:Q,clearcoat:W,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:Ut,diffuseRoughnessMap:ce,dispersion:dt,retroreflection:rt,iridescence:we,iridescenceMap:K,iridescenceThicknessMap:le,sheen:Z,sheenColorMap:te,sheenRoughnessMap:I,specularMap:N,specularColorMap:ee,specularIntensityMap:C,transmission:Y,transmissionMap:re,thicknessMap:ne,gradientMap:xe,opaque:g.transparent===!1&&g.blending===Fs&&g.alphaToCoverage===!1,alphaMap:ge,alphaTest:pe,alphaHash:Be,combine:g.combine,mapUv:He&&f(g.map.channel),aoMapUv:Me&&f(g.aoMap.channel),lightMapUv:Le&&f(g.lightMap.channel),bumpMapUv:Ge&&f(g.bumpMap.channel),normalMapUv:Te&&f(g.normalMap.channel),displacementMapUv:We&&f(g.displacementMap.channel),emissiveMapUv:Ye&&f(g.emissiveMap.channel),metalnessMapUv:it&&f(g.metalnessMap.channel),roughnessMapUv:pt&&f(g.roughnessMap.channel),anisotropyMapUv:Q&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:te&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:I&&f(g.sheenRoughnessMap.channel),specularMapUv:N&&f(g.specularMap.channel),specularColorMapUv:ee&&f(g.specularColorMap.channel),specularIntensityMapUv:C&&f(g.specularIntensityMap.channel),transmissionMapUv:re&&f(g.transmissionMap.channel),thicknessMapUv:ne&&f(g.thicknessMap.channel),alphaMapUv:ge&&f(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Te||Ze),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(He||ge),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Te===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ie,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ke,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:X.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:He&&g.map.isVideoTexture===!0&&Yt.getTransfer(g.map.colorSpace)===on,decodeVideoTextureEmissive:Ye&&g.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(g.emissiveMap.colorSpace)===on,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===yn,flipSided:g.side===Wn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ht&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&g.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function v(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)T.push(D),T.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(p(T,g),x(T,g),T.push(i.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function p(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function x(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let T=u[g.type],D;if(T){let P=ps[T];D=kp.clone(P.uniforms)}else D=g.uniforms;return D}function w(g,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new rM(i,T,g,s),c.push(D),h.set(T,D)),D}function b(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function S(){a.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:S}}function cM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function a0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function l0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,y,v,p,x){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:y,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:x},i[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=y,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=x),e++,_}function l(u,f,y,v,p,x,_){_.reversedDepth===!0&&(p=-p);let w=a(u,f,y,v,p,x);y.transmission>0?n.push(w):y.transparent===!0?s.push(w):t.push(w)}function c(u,f,y,v,p,x){let _=a(u,f,y,v,p,x);y.transmission>0?n.unshift(_):y.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||hM),n.length>1&&n.sort(f||a0),s.length>1&&s.sort(f||a0)}function d(){for(let u=e,f=i.length;u<f;u++){let y=i[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function uM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new l0,i.set(n,[o])):s>=r.length?(o=new l0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function dM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ue};break;case"SpotLight":t={position:new F,direction:new F,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function fM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pM=0;function mM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gM(i){let e=new dM,t=fM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Lt,o=new Lt;function a(c){let h=0,d=0,u=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let f=0,y=0,v=0,p=0,x=0,_=0,w=0,b=0,R=0,S=0,g=0,T=0,D=0,P=0;c.sort(mM);for(let X=0,B=c.length;X<B;X++){let L=c[X],j=L.color,$=L.intensity,se=L.distance,ue=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===rr?ue=L.shadow.map.texture:ue=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=j.r*$,d+=j.g*$,u+=j.b*$;else if(L.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(L.sh.coefficients[ie],$);P++}else if(L.isSunLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let oe=L.shadow,me=t.get(L);me.shadowIntensity=oe.intensity,me.shadowBias=oe.bias,me.shadowNormalBias=oe.normalBias,me.shadowRadius=oe.radius,me.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[y]=me,n.sunShadowMap[y]=ue;let ke=oe.getViewportCount();for(let Je=0;Je<ke;Je++)n.sunShadowMatrix[v+Je]=oe.getMatrix(Je),n.sunShadowCascade[v+Je]=oe._cascadeData[Je];v+=ke,y++}n.sun[f]=ie,f++}else if(L.isDirectionalLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let oe=L.shadow,me=t.get(L);me.shadowIntensity=oe.intensity,me.shadowBias=oe.bias,me.shadowNormalBias=oe.normalBias,me.shadowRadius=oe.radius,me.shadowMapSize=oe.mapSize,n.directionalShadow[p]=me,n.directionalShadowMap[p]=ue,n.directionalShadowMatrix[p]=L.shadow.matrix,R++}n.directional[p]=ie,p++}else if(L.isSpotLight){let ie=e.get(L);ie.position.setFromMatrixPosition(L.matrixWorld),ie.color.copy(j).multiplyScalar($),ie.distance=se,ie.coneCos=Math.cos(L.angle),ie.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ie.decay=L.decay,n.spot[_]=ie;let oe=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,oe.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[_]=oe.matrix,L.castShadow){let me=t.get(L);me.shadowIntensity=oe.intensity,me.shadowBias=oe.bias,me.shadowNormalBias=oe.normalBias,me.shadowRadius=oe.radius,me.shadowMapSize=oe.mapSize,n.spotShadow[_]=me,n.spotShadowMap[_]=ue,g++}_++}else if(L.isRectAreaLight){let ie=e.get(L);ie.color.copy(j).multiplyScalar($),ie.halfWidth.set(L.width*.5,0,0),ie.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=ie,w++}else if(L.isPointLight){let ie=e.get(L);if(ie.color.copy(L.color).multiplyScalar(L.intensity),ie.distance=L.distance,ie.decay=L.decay,L.castShadow){let oe=L.shadow,me=t.get(L);me.shadowIntensity=oe.intensity,me.shadowBias=oe.bias,me.shadowNormalBias=oe.normalBias,me.shadowRadius=oe.radius,me.shadowMapSize=oe.mapSize,me.shadowCameraNear=oe.camera.near,me.shadowCameraFar=oe.camera.far,n.pointShadow[x]=me,n.pointShadowMap[x]=ue,n.pointShadowMatrix[x]=L.shadow.matrix,S++}n.point[x]=ie,x++}else if(L.isHemisphereLight){let ie=e.get(L);ie.skyColor.copy(L.color).multiplyScalar($),ie.groundColor.copy(L.groundColor).multiplyScalar($),n.hemi[b]=ie,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==x||U.spotLength!==_||U.rectAreaLength!==w||U.hemiLength!==b||U.numSunShadows!==y||U.numDirectionalShadows!==R||U.numPointShadows!==S||U.numSpotShadows!==g||U.numSpotMaps!==T||U.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=w,n.point.length=x,n.hemi.length=b,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,U.sunLength=f,U.directionalLength=p,U.pointLength=x,U.spotLength=_,U.rectAreaLength=w,U.hemiLength=b,U.numSunShadows=y,U.numDirectionalShadows=R,U.numPointShadows=S,U.numSpotShadows=g,U.numSpotMaps=T,U.numLightProbes=P,n.version=pM++)}function l(c,h){let d=0,u=0,f=0,y=0,v=0,p=0,x=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(x),d++}else if(b.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),u++}else if(b.isSpotLight){let R=n.spot[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),y++}else if(b.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function c0(i){let e=new gM(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new c0(i),e.set(s,[a])):r>=o.length?(a=new c0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var yM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_M=`uniform sampler2D shadow_pass;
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
}`,vM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],MM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],h0=new Lt,Za=new F,md=new F;function EM(i,e,t){let n=new er,s=new Pe,r=new Pe,o=new ln,a=new xc,l=new yc,c={},h=t.maxTextureSize,d={[sr]:Wn,[Wn]:sr,[yn]:yn},u=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:yM,fragmentShader:_M}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let y=new $t;y.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _e(y,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let x=this.type;this.render=function(S,g,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Qf&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Rr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let B=x!==this.type;B&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(j=>j.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,j=S.length;L<j;L++){let $=S[L],se=$.shadow;if(se===void 0){wt("WebGLShadowMap:",$,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let ue=se.getFrameExtents();s.multiply(ue),r.copy(se.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,se.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,se.mapSize.y=r.y));let ie=i.state.buffers.depth.getReversed();if(se.camera._reversedDepth=ie,se.map===null||B===!0){if(se.map!==null&&(se.map.depthTexture!==null&&(se.map.depthTexture.dispose(),se.map.depthTexture=null),se.map.dispose()),this.type===To){if($.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}se.map=new Di(s.x,s.y,{format:rr,type:Qi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),se.map.texture.name=$.name+".shadowMap",se.map.depthTexture=new Cs(s.x,s.y,Ui),se.map.depthTexture.name=$.name+".shadowMapDepth",se.map.depthTexture.format=Rs,se.map.depthTexture.compareFunction=null,se.map.depthTexture.minFilter=Kn,se.map.depthTexture.magFilter=Kn}else $.isPointLight?(se.map=new Ja(s.x),se.map.depthTexture=new Ma(s.x,ji)):(se.map=new Di(s.x,s.y),se.map.depthTexture=new Cs(s.x,s.y,ji)),se.map.depthTexture.name=$.name+".shadowMap",se.map.depthTexture.format=Rs,this.type===wr?(se.map.depthTexture.compareFunction=ie?td:ed,se.map.depthTexture.minFilter=ei,se.map.depthTexture.magFilter=ei):(se.map.depthTexture.compareFunction=null,se.map.depthTexture.minFilter=Kn,se.map.depthTexture.magFilter=Kn);se.camera.updateProjectionMatrix()}se.map.isWebGLCubeRenderTarget!==!0&&(se.map.width!==s.x||se.map.height!==s.y)&&se.map.setSize(s.x,s.y);let oe=se.map.isWebGLCubeRenderTarget?6:se.getViewportCount();$.isPointLight!==!0&&se.updateMatrices($,T);let me=(se.camera.layers.mask&4294967294)!==0?se.camera.layers:T.layers;for(let ke=0;ke<oe;ke++){let Je=se.getCamera(ke);if($.isPointLight){let ae=se.camera,Ee=se.matrix,Fe=$.distance||ae.far;Fe!==ae.far&&(ae.far=Fe,ae.updateProjectionMatrix()),Za.setFromMatrixPosition($.matrixWorld),ae.position.copy(Za),md.copy(ae.position),md.add(vM[ke]),ae.up.copy(MM[ke]),ae.lookAt(md),ae.updateMatrixWorld(),Ee.makeTranslation(-Za.x,-Za.y,-Za.z),h0.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),se._frustum.setFromProjectionMatrix(h0,ae.coordinateSystem,ae.reversedDepth)}if(se.map.isWebGLCubeRenderTarget)i.setRenderTarget(se.map,ke),i.clear();else{ke===0&&(i.setRenderTarget(se.map),i.clear());let ae=se.getViewport(ke);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),X.viewport(o)}n=se.getFrustum(ke),b(g,T,Je,$,me,this.type)}se.isPointLightShadow!==!0&&this.type===To&&_(se,T),se.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(D,P,U)};function _(S,g){let T=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Di(s.x,s.y,{format:rr,type:Qi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,T,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,T,f,v,null)}function w(S,g,T,D){let P=null,U=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)P=U;else if(P=T.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=P.uuid,B=g.uuid,L=c[X];L===void 0&&(L={},c[X]=L);let j=L[B];j===void 0&&(j=P.clone(),L[B]=j,g.addEventListener("dispose",R)),P=j}if(P.visible=g.visible,P.wireframe=g.wireframe,D===To?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:d[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=i.properties.get(P);X.light=T}return P}function b(S,g,T,D,P,U){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===To)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let L=e.update(S),j=S.material;if(Array.isArray(j)){let $=L.groups;for(let se=0,ue=$.length;se<ue;se++){let ie=$[se],oe=j[ie.materialIndex];if(oe&&oe.visible){let me=w(S,oe,D,U);S.onBeforeShadow(i,S,g,T,L,me,ie),i.renderBufferDirect(T,null,L,me,S,ie),S.onAfterShadow(i,S,g,T,L,me,ie)}}}else if(j.visible){let $=w(S,j,D,U);S.onBeforeShadow(i,S,g,T,L,$,null),i.renderBufferDirect(T,null,L,$,S,null),S.onAfterShadow(i,S,g,T,L,$,null)}}let B=S.children;for(let L=0,j=B.length;L<j;L++)b(B[L],g,T,D,P,U)}function R(S){S.target.removeEventListener("dispose",R);for(let T in c){let D=c[T],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function SM(i,e){function t(){let C=!1,re=new ln,ne=null,xe=new ln(0,0,0,0);return{setMask:function(ge){ne!==ge&&!C&&(i.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){C=ge},setClear:function(ge,pe,Be,ht,Ae){Ae===!0&&(ge*=ht,pe*=ht,Be*=ht),re.set(ge,pe,Be,ht),xe.equals(re)===!1&&(i.clearColor(ge,pe,Be,ht),xe.copy(re))},reset:function(){C=!1,ne=null,xe.set(-1,0,0,0)}}}function n(){let C=!1,re=!1,ne=null,xe=null,ge=null;return{setReversed:function(pe){if(re!==pe){let Be=e.get("EXT_clip_control");pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),re=pe;let ht=ge;ge=null,this.setClear(ht)}},getReversed:function(){return re},setTest:function(pe){pe?Ie(i.DEPTH_TEST):je(i.DEPTH_TEST)},setMask:function(pe){ne!==pe&&!C&&(i.depthMask(pe),ne=pe)},setFunc:function(pe){if(re&&(pe=Np[pe]),xe!==pe){switch(pe){case jl:i.depthFunc(i.NEVER);break;case Ql:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case ao:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case nc:i.depthFunc(i.GEQUAL);break;case ic:i.depthFunc(i.GREATER);break;case sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=pe}},setLocked:function(pe){C=pe},setClear:function(pe){ge!==pe&&(ge=pe,re&&(pe=1-pe),i.clearDepth(pe))},reset:function(){C=!1,ne=null,xe=null,ge=null,re=!1}}}function s(){let C=!1,re=null,ne=null,xe=null,ge=null,pe=null,Be=null,ht=null,Ae=null;return{setTest:function(nt){C||(nt?Ie(i.STENCIL_TEST):je(i.STENCIL_TEST))},setMask:function(nt){re!==nt&&!C&&(i.stencilMask(nt),re=nt)},setFunc:function(nt,De,Re){(ne!==nt||xe!==De||ge!==Re)&&(i.stencilFunc(nt,De,Re),ne=nt,xe=De,ge=Re)},setOp:function(nt,De,Re){(pe!==nt||Be!==De||ht!==Re)&&(i.stencilOp(nt,De,Re),pe=nt,Be=De,ht=Re)},setLocked:function(nt){C=nt},setClear:function(nt){Ae!==nt&&(i.clearStencil(nt),Ae=nt)},reset:function(){C=!1,re=null,ne=null,xe=null,ge=null,pe=null,Be=null,ht=null,Ae=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,y=[],v=null,p=!1,x=null,_=null,w=null,b=null,R=null,S=null,g=null,T=new Ue(0,0,0),D=0,P=!1,U=null,X=null,B=null,L=null,j=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,ue=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ie)[1]),se=ue>=1):ie.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),se=ue>=2);let oe=null,me={},ke=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),ae=new ln().fromArray(ke),Ee=new ln().fromArray(Je);function Fe(C,re,ne,xe){let ge=new Uint8Array(4),pe=i.createTexture();i.bindTexture(C,pe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ne;Be++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(re+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return pe}let Oe={};Oe[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ie(i.DEPTH_TEST),o.setFunc(ao),Ge(!1),Te(Fu),Ie(i.CULL_FACE),Me(Rr);function Ie(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function je(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function yt(C,re){return u[C]!==re?(i.bindFramebuffer(C,re),u[C]=re,C===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),C===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function He(C,re){let ne=y,xe=!1;if(C){ne=f.get(re),ne===void 0&&(ne=[],f.set(re,ne));let ge=C.textures;if(ne.length!==ge.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Be=ge.length;pe<Be;pe++)ne[pe]=i.COLOR_ATTACHMENT0+pe;ne.length=ge.length,xe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ne)}function Qe(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let tt={[Ar]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};tt[ip]=i.MIN,tt[sp]=i.MAX;let he={[rp]:i.ZERO,[op]:i.ONE,[ap]:i.SRC_COLOR,[Bu]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(C,re,ne,xe,ge,pe,Be,ht,Ae,nt){if(C===Rr){p===!0&&(je(i.BLEND),p=!1);return}if(p===!1&&(Ie(i.BLEND),p=!0),C!==ep){if(C!==x||nt!==P){if((_!==Ar||R!==Ar)&&(i.blendEquation(i.FUNC_ADD),_=Ar,R=Ar),nt)switch(C){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",C);break}else switch(C){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ou:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",C);break}w=null,b=null,S=null,g=null,T.set(0,0,0),D=0,x=C,P=nt}return}ge=ge||re,pe=pe||ne,Be=Be||xe,(re!==_||ge!==R)&&(i.blendEquationSeparate(tt[re],tt[ge]),_=re,R=ge),(ne!==w||xe!==b||pe!==S||Be!==g)&&(i.blendFuncSeparate(he[ne],he[xe],he[pe],he[Be]),w=ne,b=xe,S=pe,g=Be),(ht.equals(T)===!1||Ae!==D)&&(i.blendColor(ht.r,ht.g,ht.b,Ae),T.copy(ht),D=Ae),x=C,P=!1}function Le(C,re){C.side===yn?je(i.CULL_FACE):Ie(i.CULL_FACE);let ne=C.side===Wn;re&&(ne=!ne),Ge(ne),C.blending===Fs&&C.transparent===!1?Me(Rr):Me(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let xe=C.stencilWrite;a.setTest(xe),xe&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ye(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Te(C){C!==Kf?(Ie(i.CULL_FACE),C!==X&&(C===Fu?i.cullFace(i.BACK):C===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):je(i.CULL_FACE),X=C}function We(C){C!==B&&(se&&i.lineWidth(C),B=C)}function Ye(C,re,ne){C?(Ie(i.POLYGON_OFFSET_FILL),(L!==re||j!==ne)&&(L=re,j=ne,o.getReversed()&&(re=-re,ne=-ne),i.polygonOffset(re,ne))):je(i.POLYGON_OFFSET_FILL)}function it(C){C?Ie(i.SCISSOR_TEST):je(i.SCISSOR_TEST)}function pt(C){C===void 0&&(C=i.TEXTURE0+$-1),oe!==C&&(i.activeTexture(C),oe=C)}function Ze(C,re,ne){ne===void 0&&(oe===null?ne=i.TEXTURE0+$-1:ne=oe);let xe=me[ne];xe===void 0&&(xe={type:void 0,texture:void 0},me[ne]=xe),(xe.type!==C||xe.texture!==re)&&(oe!==ne&&(i.activeTexture(ne),oe=ne),i.bindTexture(C,re||Oe[C]),xe.type=C,xe.texture=re)}function W(){let C=me[oe];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function rt(){try{i.texSubImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function we(){try{i.texSubImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function Q(){try{i.texStorage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function E(){try{i.texStorage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function M(){try{i.texImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function O(){try{i.texImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function ce(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function K(C,re){d[C]!==re&&(i.pixelStorei(C,re),d[C]=re)}function le(C){ae.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),ae.copy(C))}function te(C){Ee.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Ee.copy(C))}function I(C,re){let ne=c.get(re);ne===void 0&&(ne=new WeakMap,c.set(re,ne));let xe=ne.get(C);xe===void 0&&(xe=i.getUniformBlockIndex(re,C.name),i.uniformBlockBinding(re,xe,xe),ne.set(C,xe))}function N(C,re,ne){let ge=c.get(re).get(C);l[ge]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ne),l[ge]=ne)}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},oe=null,me={},u={},l={},f=new WeakMap,y=[],v=null,p=!1,x=null,_=null,w=null,b=null,R=null,S=null,g=null,T=new Ue(0,0,0),D=0,P=!1,U=null,X=null,B=null,L=null,j=null,ae.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ie,disable:je,bindFramebuffer:yt,drawBuffers:He,useProgram:Qe,setBlending:Me,setMaterial:Le,setFlipSided:Ge,setCullFace:Te,setLineWidth:We,setPolygonOffset:Ye,setScissorTest:it,activeTexture:pt,bindTexture:Ze,unbindTexture:W,compressedTexImage2D:Ut,compressedTexImage3D:dt,texImage2D:M,texImage3D:O,pixelStorei:K,getParameter:ce,updateUBOMapping:I,uniformBlockBinding:N,texStorage2D:Q,texStorage3D:E,texSubImage2D:rt,texSubImage3D:we,compressedTexSubImage2D:Z,compressedTexSubImage3D:Y,scissor:le,viewport:te,reset:ee}}function bM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,d=new Set,u,f=new WeakMap,y=new Set,v=new FinalizationRegistry(E=>y.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return p?new OffscreenCanvas(E,M):fa("canvas")}function _(E,M,O){let ce=1,K=Q(E);if((K.width>O||K.height>O)&&(ce=O/Math.max(K.width,K.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(ce*K.width),te=Math.floor(ce*K.height);u===void 0&&(u=x(le,te));let I=M?x(le,te):u;return I.width=le,I.height=te,I.getContext("2d").drawImage(E,0,0,le,te),wt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+te+")."),I}else return"data"in E&&wt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function w(E){return E.generateMipmaps}function b(E){i.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,M,O,ce,K,le=!1){if(E!==null){if(i[E]!==void 0)return i[E];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let te;ce&&(te=e.get("EXT_texture_norm16"),te||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=M;if(M===i.RED&&(O===i.FLOAT&&(I=i.R32F),O===i.HALF_FLOAT&&(I=i.R16F),O===i.UNSIGNED_BYTE&&(I=i.R8),O===i.UNSIGNED_SHORT&&te&&(I=te.R16_EXT),O===i.SHORT&&te&&(I=te.R16_SNORM_EXT)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(I=i.R8UI),O===i.UNSIGNED_SHORT&&(I=i.R16UI),O===i.UNSIGNED_INT&&(I=i.R32UI),O===i.BYTE&&(I=i.R8I),O===i.SHORT&&(I=i.R16I),O===i.INT&&(I=i.R32I)),M===i.RG&&(O===i.FLOAT&&(I=i.RG32F),O===i.HALF_FLOAT&&(I=i.RG16F),O===i.UNSIGNED_BYTE&&(I=i.RG8),O===i.UNSIGNED_SHORT&&te&&(I=te.RG16_EXT),O===i.SHORT&&te&&(I=te.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(I=i.RG8UI),O===i.UNSIGNED_SHORT&&(I=i.RG16UI),O===i.UNSIGNED_INT&&(I=i.RG32UI),O===i.BYTE&&(I=i.RG8I),O===i.SHORT&&(I=i.RG16I),O===i.INT&&(I=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(I=i.RGB8UI),O===i.UNSIGNED_SHORT&&(I=i.RGB16UI),O===i.UNSIGNED_INT&&(I=i.RGB32UI),O===i.BYTE&&(I=i.RGB8I),O===i.SHORT&&(I=i.RGB16I),O===i.INT&&(I=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),O===i.UNSIGNED_INT&&(I=i.RGBA32UI),O===i.BYTE&&(I=i.RGBA8I),O===i.SHORT&&(I=i.RGBA16I),O===i.INT&&(I=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_SHORT&&te&&(I=te.RGB16_EXT),O===i.SHORT&&te&&(I=te.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),M===i.RGBA){let N=le?da:Yt.getTransfer(K);O===i.FLOAT&&(I=i.RGBA32F),O===i.HALF_FLOAT&&(I=i.RGBA16F),O===i.UNSIGNED_BYTE&&(I=N===on?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&te&&(I=te.RGBA16_EXT),O===i.SHORT&&te&&(I=te.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&e.get("EXT_color_buffer_float"),I}function g(E,M){let O;return E?M===null||M===ji||M===Pr?O=i.DEPTH24_STENCIL8:M===Ui?O=i.DEPTH32F_STENCIL8:M===Ro&&(O=i.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ji||M===Pr?O=i.DEPTH_COMPONENT24:M===Ui?O=i.DEPTH_COMPONENT32F:M===Ro&&(O=i.DEPTH_COMPONENT16),O}function T(E,M){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Kn&&E.minFilter!==ei?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function D(E){let M=new WeakRef(E);n.get(E).__ref=M,y.add(M),v.register(E,M,M)}function P(E){let M=n.get(E).__ref;M!==void 0&&(y.delete(M),v.unregister(M))}function U(E){B(E.target)}function X(E){L(E.target)}function B(E){E.removeEventListener("dispose",U),P(E),$(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function L(E){E.removeEventListener("dispose",X),P(E),ue(E)}function j(){for(let E of y){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):B(M))}y.clear(),d.clear()}function $(E){let M=n.get(E);if(M.__webglInit===void 0)return;let O=E.source,ce=f.get(O);if(ce){let K=ce[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&se(E),Object.keys(ce).length===0&&f.delete(O)}n.remove(E)}function se(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let O=E.source,ce=f.get(O);delete ce[M.__cacheKey],o.memory.textures--}function ue(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let O=E.depthTexture;if(O&&O.renderTarget===E&&B(O),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let le=0;le<M.__webglFramebuffer[K].length;le++)i.deleteFramebuffer(M.__webglFramebuffer[K][le]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ce=E.textures;for(let K=0,le=ce.length;K<le;K++){let te=n.get(ce[K]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(ce[K])}n.remove(E)}let ie=0;function oe(){ie=0}function me(){return ie}function ke(E){ie=E}function Je(){let E=ie;return E>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),ie+=1,E}function ae(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Ee(E,M){let O=n.get(E);if(E.isVideoTexture&&Z(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let ce=E.image;if(ce===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(O,E,M);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function Fe(E,M){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Le(O,E,M);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function Oe(E,M){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Le(O,E,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function Ie(E,M){let O=n.get(E);if(E.version>0&&O.__version!==E.version){Ge(O,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let je={[lo]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[rc]:i.MIRRORED_REPEAT},yt={[Kn]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[za]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[Pc]:i.LINEAR_MIPMAP_NEAREST,[Os]:i.LINEAR_MIPMAP_LINEAR},He={[wp]:i.NEVER,[nd]:i.ALWAYS,[Rp]:i.LESS,[ed]:i.LEQUAL,[Ap]:i.EQUAL,[td]:i.GEQUAL,[Cp]:i.GREATER,[Pp]:i.NOTEQUAL};function Qe(E,M){if(M.type===Ui&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ei||M.magFilter===Pc||M.magFilter===za||M.magFilter===Os||M.minFilter===ei||M.minFilter===Pc||M.minFilter===za||M.minFilter===Os)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,je[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,je[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,je[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,yt[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,yt[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,He[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Kn||M.minFilter!==za&&M.minFilter!==Os||M.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function tt(E,M){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",U),D(M));let ce=M.source,K=f.get(ce);K===void 0&&(K={},f.set(ce,K));let le=ae(M);if(le!==E.__cacheKey){K[le]===void 0&&(K[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[le].usedTimes++;let te=K[E.__cacheKey];te!==void 0&&(K[E.__cacheKey].usedTimes--,te.usedTimes===0&&se(M)),E.__cacheKey=le,E.__webglTexture=K[le].texture}return O}function he(E,M,O){return Math.floor(Math.floor(E/O)/M)}function Me(E,M,O,ce){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,ce,M.data);else{le.sort((C,re)=>C.start-re.start);let te=0;for(let C=1;C<le.length;C++){let re=le[te],ne=le[C],xe=re.start+re.count,ge=he(ne.start,M.width,4),pe=he(re.start,M.width,4);ne.start<=xe+1&&ge===pe&&he(ne.start+ne.count-1,M.width,4)===ge?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++te,le[te]=ne)}le.length=te+1;let I=t.getParameter(i.UNPACK_ROW_LENGTH),N=t.getParameter(i.UNPACK_SKIP_PIXELS),ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let C=0,re=le.length;C<re;C++){let ne=le[C],xe=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),pe=xe%M.width,Be=Math.floor(xe/M.width),ht=ge,Ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,pe,Be,ht,Ae,O,ce,M.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,I),t.pixelStorei(i.UNPACK_SKIP_PIXELS,N),t.pixelStorei(i.UNPACK_SKIP_ROWS,ee)}}function Le(E,M,O){let ce=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=i.TEXTURE_3D);let K=tt(E,M),le=M.source;t.bindTexture(ce,E.__webglTexture,i.TEXTURE0+O);let te=n.get(le);if(le.version!==te.__version||K===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Ae=Yt.getPrimaries(Yt.workingColorSpace),nt=M.colorSpace===Bs?null:Yt.getPrimaries(M.colorSpace),De=M.colorSpace===Bs||Ae===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let N=_(M.image,!1,s.maxTextureSize);N=Y(M,N);let ee=r.convert(M.format,M.colorSpace),C=r.convert(M.type),re=S(M.internalFormat,ee,C,M.normalized,M.colorSpace,M.isVideoTexture);Qe(ce,M);let ne,xe=M.mipmaps,ge=M.isVideoTexture!==!0,pe=te.__version===void 0||K===!0,Be=le.dataReady,ht=T(M,N);if(M.isDepthTexture)re=g(M.format===Hs,M.type),pe&&(ge?t.texStorage2D(i.TEXTURE_2D,1,re,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,re,N.width,N.height,0,ee,C,null));else if(M.isDataTexture)if(xe.length>0){ge&&pe&&t.texStorage2D(i.TEXTURE_2D,ht,re,xe[0].width,xe[0].height);for(let Ae=0,nt=xe.length;Ae<nt;Ae++)ne=xe[Ae],ge?Be&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ne.width,ne.height,ee,C,ne.data):t.texImage2D(i.TEXTURE_2D,Ae,re,ne.width,ne.height,0,ee,C,ne.data);M.generateMipmaps=!1}else ge?(pe&&t.texStorage2D(i.TEXTURE_2D,ht,re,N.width,N.height),Be&&Me(M,N,ee,C)):t.texImage2D(i.TEXTURE_2D,0,re,N.width,N.height,0,ee,C,N.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ge&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,re,xe[0].width,xe[0].height,N.depth);for(let Ae=0,nt=xe.length;Ae<nt;Ae++)if(ne=xe[Ae],M.format!==Gi)if(ee!==null)if(ge){if(Be)if(M.layerUpdates.size>0){let De=fd(ne.width,ne.height,M.format,M.type);for(let Re of M.layerUpdates){let ut=ne.data.subarray(Re*De/ne.data.BYTES_PER_ELEMENT,(Re+1)*De/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Re,ne.width,ne.height,1,ee,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,ne.width,ne.height,N.depth,ee,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,re,ne.width,ne.height,N.depth,0,ne.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,ne.width,ne.height,N.depth,ee,C,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,re,ne.width,ne.height,N.depth,0,ee,C,ne.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ge&&pe&&t.texStorage2D(i.TEXTURE_2D,ht,re,xe[0].width,xe[0].height);for(let Ae=0,nt=xe.length;Ae<nt;Ae++)ne=xe[Ae],M.format!==Gi?ee!==null?ge?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,ne.width,ne.height,ee,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,re,ne.width,ne.height,0,ne.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Be&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ne.width,ne.height,ee,C,ne.data):t.texImage2D(i.TEXTURE_2D,Ae,re,ne.width,ne.height,0,ee,C,ne.data)}else if(M.isDataArrayTexture)if(ge){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,re,N.width,N.height,N.depth),Be)if(M.layerUpdates.size>0){let Ae=fd(N.width,N.height,M.format,M.type);for(let nt of M.layerUpdates){let De=N.data.subarray(nt*Ae/N.data.BYTES_PER_ELEMENT,(nt+1)*Ae/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,N.width,N.height,1,ee,C,De)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,ee,C,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,N.width,N.height,N.depth,0,ee,C,N.data);else if(M.isData3DTexture)ge?(pe&&t.texStorage3D(i.TEXTURE_3D,ht,re,N.width,N.height,N.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,ee,C,N.data)):t.texImage3D(i.TEXTURE_3D,0,re,N.width,N.height,N.depth,0,ee,C,N.data);else if(M.isFramebufferTexture){if(pe)if(ge)t.texStorage2D(i.TEXTURE_2D,ht,re,N.width,N.height);else{let Ae=N.width,nt=N.height;for(let De=0;De<ht;De++)t.texImage2D(i.TEXTURE_2D,De,re,Ae,nt,0,ee,C,null),Ae>>=1,nt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Ae=i.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),N.parentNode!==Ae){Ae.appendChild(N),d.add(M),Ae.onpaint=nt=>{let De=nt.changedElements;for(let Re of d)De.includes(Re.image)&&(Re.needsUpdate=!0)},Ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,N);else{let De=i.RGBA,Re=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,De,Re,ut,N)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ge&&pe){let Ae=Q(xe[0]);t.texStorage2D(i.TEXTURE_2D,ht,re,Ae.width,Ae.height)}for(let Ae=0,nt=xe.length;Ae<nt;Ae++)ne=xe[Ae],ge?Be&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ee,C,ne):t.texImage2D(i.TEXTURE_2D,Ae,re,ee,C,ne);M.generateMipmaps=!1}else if(ge){if(pe){let Ae=Q(N);t.texStorage2D(i.TEXTURE_2D,ht,re,Ae.width,Ae.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,C,N)}else t.texImage2D(i.TEXTURE_2D,0,re,ee,C,N);w(M)&&M.mipmapsAutoUpdate===!0&&b(ce),te.__version=le.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Ge(E,M,O){if(M.image.length!==6)return;let ce=tt(E,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let le=n.get(K);if(K.version!==le.__version||ce===!0){t.activeTexture(i.TEXTURE0+O);let te=Yt.getPrimaries(Yt.workingColorSpace),I=M.colorSpace===Bs?null:Yt.getPrimaries(M.colorSpace),N=M.colorSpace===Bs||te===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let ee=M.isCompressedTexture||M.image[0].isCompressedTexture,C=M.image[0]&&M.image[0].isDataTexture,re=[];for(let Re=0;Re<6;Re++)!ee&&!C?re[Re]=_(M.image[Re],!0,s.maxCubemapSize):re[Re]=C?M.image[Re].image:M.image[Re],re[Re]=Y(M,re[Re]);let ne=re[0],xe=r.convert(M.format,M.colorSpace),ge=r.convert(M.type),pe=S(M.internalFormat,xe,ge,M.normalized,M.colorSpace),Be=M.isVideoTexture!==!0,ht=le.__version===void 0||ce===!0,Ae=K.dataReady,nt=T(M,ne);Qe(i.TEXTURE_CUBE_MAP,M);let De;if(M.isDepthTexture){if(pe=g(M.format===Hs,M.type),ht)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,pe,ne.width,ne.height,0,xe,ge,null)}else if(ee){Be&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,pe,ne.width,ne.height);for(let Re=0;Re<6;Re++){De=re[Re].mipmaps;for(let ut=0;ut<De.length;ut++){let Kt=De[ut];M.format!==Gi?xe!==null?Be?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,0,0,Kt.width,Kt.height,xe,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,pe,Kt.width,Kt.height,0,Kt.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,0,0,Kt.width,Kt.height,xe,ge,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,pe,Kt.width,Kt.height,0,xe,ge,Kt.data)}}}else{if(De=M.mipmaps,Be&&ht){De.length>0&&nt++;let Re=Q(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,pe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(C){Be?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,re[Re].width,re[Re].height,xe,ge,re[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,pe,re[Re].width,re[Re].height,0,xe,ge,re[Re].data);for(let ut=0;ut<De.length;ut++){let Pn=De[ut].image[Re].image;Be?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,0,0,Pn.width,Pn.height,xe,ge,Pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,pe,Pn.width,Pn.height,0,xe,ge,Pn.data)}}else{Be?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,xe,ge,re[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,pe,xe,ge,re[Re]);for(let ut=0;ut<De.length;ut++){let Kt=De[ut];Be?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,0,0,xe,ge,Kt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,pe,xe,ge,Kt.image[Re])}}}w(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),le.__version=K.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Te(E,M,O,ce,K,le){let te=r.convert(O.format,O.colorSpace),I=r.convert(O.type),N=S(O.internalFormat,te,I,O.normalized,O.colorSpace),ee=n.get(M),C=n.get(O);if(C.__renderTarget=M,!ee.__hasExternalTextures){let re=Math.max(1,M.width>>le),ne=Math.max(1,M.height>>le);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,le,N,re,ne,M.depth,0,te,I,null):t.texImage2D(K,le,N,re,ne,0,te,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),we(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,K,C.__webglTexture,0,rt(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,K,C.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(E,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let ce=M.depthTexture,K=ce&&ce.isDepthTexture?ce.type:null,le=g(M.stencilBuffer,K),te=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(M),le,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,E)}else{let ce=M.textures;for(let K=0;K<ce.length;K++){let le=ce[K],te=r.convert(le.format,le.colorSpace),I=r.convert(le.type),N=S(le.internalFormat,te,I,le.normalized,le.colorSpace);we(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(M),N,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(M),N,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,N,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(E,M,O){let ce=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(M.depthTexture);K.__renderTarget=M;let le=ce?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||le.width!==M.width||le.height!==M.height)&&(le.width=M.width,le.height=M.height,M.depthTexture.needsUpdate=!0),ce?Ie(M.depthTexture,0):Ee(M.depthTexture,0);let te=K.__webglTexture,I=rt(M),N=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ee=M.depthTexture.format===Hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Rs)we(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,N,te,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,ee,N,te,0);else if(M.depthTexture.format===Hs)we(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,N,te,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,ee,N,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(E){let M=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",K)};ce.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=ce}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let ce=0;ce<6;ce++)Ye(M.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?Ye(M.__webglFramebuffer[0],E,0):Ye(M.__webglFramebuffer,E,0);else if(O){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=i.createRenderbuffer(),We(M.__webglDepthbuffer[ce],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),We(M.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(E,M,O){let ce=n.get(E);M!==void 0&&Te(ce.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&it(E)}function Ze(E){let M=E.texture,O=n.get(E),ce=n.get(M);E.addEventListener("dispose",X),D(E);let K=E.textures,le=E.isWebGLCubeRenderTarget===!0,te=K.length>1;if(te||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=M.version,o.memory.textures++),le){O.__webglFramebuffer=[];for(let I=0;I<6;I++)if(M.mipmaps.length>0){O.__webglFramebuffer[I]=[];for(let N=0;N<M.mipmaps.length;N++)O.__webglFramebuffer[I][N]=i.createFramebuffer()}else O.__webglFramebuffer[I]=i.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let I=0;I<M.mipmaps.length;I++)O.__webglFramebuffer[I]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(te)for(let I=0,N=K.length;I<N;I++){let ee=n.get(K[I]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&we(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let I=0;I<K.length;I++){let N=K[I];O.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[I]);let ee=r.convert(N.format,N.colorSpace),C=r.convert(N.type),re=S(N.internalFormat,ee,C,N.normalized,N.colorSpace,E.isXRRenderTarget===!0),ne=rt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,re,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,O.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),We(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,M);for(let I=0;I<6;I++)if(M.mipmaps.length>0)for(let N=0;N<M.mipmaps.length;N++)Te(O.__webglFramebuffer[I][N],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,N);else Te(O.__webglFramebuffer[I],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);w(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(te){for(let I=0,N=K.length;I<N;I++){let ee=K[I],C=n.get(ee),re=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(re=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,C.__webglTexture),Qe(re,ee),Te(O.__webglFramebuffer,E,ee,i.COLOR_ATTACHMENT0+I,re,0),w(ee)&&b(re)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,ce.__webglTexture),Qe(I,M),M.mipmaps.length>0)for(let N=0;N<M.mipmaps.length;N++)Te(O.__webglFramebuffer[N],E,M,i.COLOR_ATTACHMENT0,I,N);else Te(O.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,I,0);w(M)?b(I):M.mipmaps.length>0&&i.texParameteri(I,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&it(E)}function W(E){let M=E.textures;for(let O=0,ce=M.length;O<ce;O++){let K=M[O];if(w(K)&&K.mipmapsAutoUpdate===!0){let le=R(E),te=n.get(K).__webglTexture;t.bindTexture(le,te),b(le),t.unbindTexture()}}}let Ut=[];function dt(E){if(E.samples>0){if(we(E)===!1){let M=E.textures,O=E.width,ce=E.height,K=i.COLOR_BUFFER_BIT,le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(E),I=M.length>1;if(I)for(let ee=0;ee<M.length;ee++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ee=0;ee<M.length;ee++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[ee]);let C=n.get(M[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,O,ce,0,0,O,ce,K,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+ee),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ut.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let ee=0;ee<M.length;ee++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,te.__webglColorRenderbuffer[ee]);let C=n.get(M[ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function rt(E){return Math.min(s.maxSamples,E.samples)}function we(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Z(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Y(E,M){let O=E.colorSpace,ce=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==ua&&O!==Bs&&(Yt.getTransfer(O)===on?(ce!==Gi||K!==wi)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",O)),M}function Q(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=oe,this.getTextureUnits=me,this.setTextureUnits=ke,this.setTexture2D=Ee,this.setTexture2DArray=Fe,this.setTexture3D=Oe,this.setTextureCube=Ie,this.rebindTextures=pt,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=we,this.dispose=j}function TM(i,e){function t(n,s=Bs){let r,o=Yt.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return i.BYTE;if(n===$u)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===ju)return i.ALPHA;if(n===Qu)return i.RGB;if(n===Gi)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===rr)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===ka||n===Ga||n===Va||n===Wa)if(o===on)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Bc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Xa||n===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Vc)return o===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zc||n===$c||n===Jc||n===Kc||n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===th)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return o===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===ch||n===hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lh)return o===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===dh||n===qa||n===fh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RM=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bi({vertexShader:wM,fragmentShader:RM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends ls{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,y=null,v=typeof XRWebGLBinding<"u",p=new Ed,x={},_=t.getContextAttributes(),w=null,b=null,R=[],S=[],g=new Pe,T=null,D=null,P=new sn;P.viewport=new ln;let U=new sn;U.viewport=new ln;let X=[P,U],B=new wc,L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Ee=R[ae];return Ee===void 0&&(Ee=new mo,R[ae]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ae){let Ee=R[ae];return Ee===void 0&&(Ee=new mo,R[ae]=Ee),Ee.getGripSpace()},this.getHand=function(ae){let Ee=R[ae];return Ee===void 0&&(Ee=new mo,R[ae]=Ee),Ee.getHandSpace()};function $(ae){let Ee=S.indexOf(ae.inputSource);if(Ee===-1)return;let Fe=R[Ee];Fe!==void 0&&(Fe.update(ae.inputSource,ae.frame,c||o),Fe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function se(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",ue);for(let ae=0;ae<R.length;ae++){let Ee=S[ae];Ee!==null&&(S[ae]=null,R[ae].disconnect(Ee))}L=null,j=null,p.reset();for(let ae in x)delete x[ae];if(e.setRenderTarget(w),f=null,u=null,d=null,s=null,b=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(g.width,g.height,!1),D!==null){let ae=D.camera;ae.fov=D.fov,ae.zoom=D.zoom,ae.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",se),s.addEventListener("inputsourceschange",ue),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Oe=null,Ie=null;_.depth&&(Ie=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=_.stencil?Hs:Rs,Oe=_.stencil?Pr:ji);let je={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(je),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Di(u.textureWidth,u.textureHeight,{format:Gi,type:wi,depthTexture:new Cs(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Fe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Di(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ue(ae){for(let Ee=0;Ee<ae.removed.length;Ee++){let Fe=ae.removed[Ee],Oe=S.indexOf(Fe);Oe>=0&&(S[Oe]=null,R[Oe].disconnect(Fe))}for(let Ee=0;Ee<ae.added.length;Ee++){let Fe=ae.added[Ee],Oe=S.indexOf(Fe);if(Oe===-1){for(let je=0;je<R.length;je++)if(je>=S.length){S.push(Fe),Oe=je;break}else if(S[je]===null){S[je]=Fe,Oe=je;break}if(Oe===-1)break}let Ie=R[Oe];Ie&&Ie.connect(Fe)}}function ie(ae,Ee){Ee===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Ee.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Ee=ae.near,Fe=ae.far;p.texture!==null&&(p.depthNear>0&&(Ee=p.depthNear),p.depthFar>0&&(Fe=p.depthFar)),B.near=U.near=P.near=Ee,B.far=U.far=P.far=Fe,(L!==B.near||j!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,j=B.far),B.layers.mask=ae.layers.mask|6,P.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;let Oe=ae.parent,Ie=B.cameras;ie(B,Oe);for(let je=0;je<Ie.length;je++)ie(Ie[je],Oe);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&ae.isPerspectiveCamera&&(D={camera:ae,fov:ae.fov,zoom:ae.zoom}),oe(ae,B,Oe)};function oe(ae,Ee,Fe){Fe===null?ae.matrix.copy(Ee.matrixWorld):(ae.matrix.copy(Fe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ee.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ee.projectionMatrix),ae.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=uo*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ae){l=ae,u!==null&&(u.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(ae){return x[ae]};let me=null;function ke(ae,Ee){if(h=Ee.getViewerPose(c||o),y=Ee,h!==null){let Fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Oe=!1;Fe.length!==B.cameras.length&&(B.cameras.length=0,Oe=!0);for(let He=0;He<Fe.length;He++){let Qe=Fe[He],tt=null;if(f!==null)tt=f.getViewport(Qe);else{let Me=d.getViewSubImage(u,Qe);tt=Me.viewport,He===0&&(e.setRenderTargetTextures(b,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(b))}let he=X[He];he===void 0&&(he=new sn,he.layers.enable(He),he.viewport=new ln,X[He]=he),he.matrix.fromArray(Qe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Qe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(tt.x,tt.y,tt.width,tt.height),He===0&&(B.matrix.copy(he.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Oe===!0&&B.cameras.push(he)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let He=d.getDepthInformation(Fe[0]);He&&He.isValid&&He.texture&&p.init(He,s.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let He=0;He<Fe.length;He++){let Qe=Fe[He].camera;if(Qe){let tt=x[Qe];tt||(tt=new Ea,x[Qe]=tt);let he=d.getCameraImage(Qe);tt.sourceTexture=he}}}}for(let Fe=0;Fe<R.length;Fe++){let Oe=S[Fe],Ie=R[Fe];Oe!==null&&Ie!==void 0&&Ie.update(Oe,Ee,c||o)}me&&me(ae,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),y=null}let Je=new u0;Je.setAnimationLoop(ke),this.setAnimationLoop=function(ae){me=ae},this.dispose=function(){}}},AM=new Lt,M0=new Dt;M0.set(-1,0,0,0,1,0,0,0,1);function CM(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,hd(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,_,w,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),d(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&f(p,x,b)):x.isMeshMatcapMaterial?(r(p,x),y(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),v(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,_,w):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Wn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Wn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let _=e.get(x),w=_.envMap,b=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(M0),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,_,w){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*_,p.scale.value=w*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function d(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,_){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Wn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,x){x.matcap&&(p.matcap.value=x.matcap)}function v(p,x){let _=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function PM(i,e,t,n){let s={},r={};function o(_,w){let b=w.program;n.uniformBlockBinding(_,b,s[_.id])}function a(_,w){let b=s[_.id];b===void 0&&(y(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",p));let R=w.program;n.updateUBOMapping(_,R);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let w=i.createBuffer(),b=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],b=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,g=b.length;S<g;S++){let T=b[S];if(Array.isArray(T))for(let D=0,P=T.length;D<P;D++)h(T[D],S,D,R);else h(T,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,b,R){if(u(_,w,b,R)===!0){let S=_.__offset,g=_.value;if(Array.isArray(g)){let T=0;for(let D=0;D<g.length;D++){let P=g[D],U=v(P,!0);d(P,_.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function d(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function u(_,w,b,R){let S=_.value,g=w+"_"+b;if(Array.isArray(S)){R[g]===void 0&&(R[g]=[]);let T=R[g],D=!1;for(let P=0;P<S.length;P++)f(S[P],T,P)===!0&&(D=!0);return D}return f(S,R,g)}function f(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let R=w[b];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function y(_){let w=_.uniforms,b=0,R=16;for(let g=0,T=w.length;g<T;g++){let D=Array.isArray(w[g])?w[g]:[w[g]];for(let P=0,U=D.length;P<U;P++){let X=D[P],B=Array.isArray(X.value)?X.value:[X.value],L=Array.isArray(w[g])||Array.isArray(X.value),j=b;for(let se=0,ue=B.length;se<ue;se++){let ie=B[se],oe=v(ie,L),me=b%R,ke=me%oe.boundary,Je=me+ke;b+=ke,Je!==0&&R-Je<oe.storage&&(b+=R-Je),se===0&&(j=b),b+=oe.storage}let $=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new $((b-j)/Float32Array.BYTES_PER_ELEMENT),X.__offset=j}}let S=b%R;return S>0&&(b+=R-S),_.__size=b,_.__cache={},this}function v(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){let w=_.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var IM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;function LM(){return fs===null&&(fs=new xo(IM,16,16,rr,Qi),fs.name="DFG_LUT",fs.minFilter=ei,fs.magFilter=ei,fs.wrapS=os,fs.wrapT=os,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var xh=class{constructor(e={}){let{canvas:t=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=wi}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let v=f,p=new Set([Oc,Fc,Uc]),x=new Set([wi,ji,Ro,Pr,Lc,Dc]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,S=null,g=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,X=null,B=null,L=null,j=null;this._outputColorSpace=nn;let $=0,se=0,ue=null,ie=-1,oe=null,me=new ln,ke=new ln,Je=null,ae=new Ue(0),Ee=0,Fe=t.width,Oe=t.height,Ie=1,je=null,yt=null,He=new ln(0,0,Fe,Oe),Qe=new ln(0,0,Fe,Oe),tt=!1,he=new er,Me=new uc,Le=!1,Ge=!1,Te=new Lt,We=new F,Ye=new ln,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Ze(){return ue===null?Ie:1}let W=n;function Ut(m,A){return t.getContext(m,A)}let dt,rt,we,Z,Y,Q,E,M,O,ce,K,le,te,I,N,ee,C,re,ne,xe,ge,pe,Be;try{let m={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Re,!1),W===null){let A="webgl2";if(W=Ut(A,m),W===null)throw Ut(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(m){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Pt("WebGLRenderer: "+m.message),m}function ht(){dt=new V_(W),dt.init(),ge=new TM(W,dt),rt=new L_(W,dt,e,ge),we=new SM(W,dt),rt.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),B=W.createFramebuffer(),L=W.createFramebuffer(),j=W.createFramebuffer(),Z=new q_(W),Y=new cM,Q=new bM(W,dt,we,Y,rt,ge,Z),E=new G_(P),M=new Zg(W),pe=new P_(W,M),O=new W_(W,M,Z,pe),ce=new Z_(W,O,M,pe,Z),re=new Y_(W,rt,Q),N=new D_(Y),K=new lM(P,E,dt,rt,pe,N),le=new CM(P,Y),te=new uM,I=new xM(dt),C=new C_(P,E,we,ce,y,l),ee=new EM(P,ce,rt),Be=new PM(W,Z,rt,we),ne=new I_(W,dt,Z),xe=new X_(W,dt,Z),Z.programs=K.programs,P.capabilities=rt,P.extensions=dt,P.properties=Y,P.renderLists=te,P.shadowMap=ee,P.state=we,P.info=Z}v!==wi&&(D=new J_(v,t.width,t.height,a,s,r));let Ae=new Sd(P,W);this.xr=Ae,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let m=dt.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=dt.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(m){m!==void 0&&(Ie=m,this.setSize(Fe,Oe,!1))},this.getSize=function(m){return m.set(Fe,Oe)},this.setSize=function(m,A,z=!0){if(Ae.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=m,Oe=A,t.width=Math.floor(m*Ie),t.height=Math.floor(A*Ie),z===!0&&(t.style.width=m+"px",t.style.height=A+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,m,A)},this.getDrawingBufferSize=function(m){return m.set(Fe*Ie,Oe*Ie).floor()},this.setDrawingBufferSize=function(m,A,z){Fe=m,Oe=A,Ie=z,t.width=Math.floor(m*z),t.height=Math.floor(A*z),this.setViewport(0,0,m,A)},this.setEffects=function(m){if(v===wi){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let A=0;A<m.length;A++)if(m[A].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(me)},this.getViewport=function(m){return m.copy(He)},this.setViewport=function(m,A,z,k){m.isVector4?He.set(m.x,m.y,m.z,m.w):He.set(m,A,z,k),we.viewport(me.copy(He).multiplyScalar(Ze()).round())},this.getScissor=function(m){return m.copy(Qe)},this.setScissor=function(m,A,z,k){m.isVector4?Qe.set(m.x,m.y,m.z,m.w):Qe.set(m,A,z,k),we.scissor(ke.copy(Qe).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(m){we.setScissorTest(tt=m)},this.setOpaqueSort=function(m){je=m},this.setTransparentSort=function(m){yt=m},this.getClearColor=function(m){return m.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(m=!0,A=!0,z=!0){let k=0;if(m){let V=!1;if(ue!==null){let de=ue.texture.format;V=p.has(de)}if(V){let de=ue.texture.type,fe=x.has(de),Ce=C.getClearColor(),ze=C.getClearAlpha(),$e=Ce.r,ft=Ce.g,Tt=Ce.b;fe?(_[0]=$e,_[1]=ft,_[2]=Tt,_[3]=ze,W.clearBufferuiv(W.COLOR,0,_)):(w[0]=$e,w[1]=ft,w[2]=Tt,w[3]=ze,W.clearBufferiv(W.COLOR,0,w))}else k|=W.COLOR_BUFFER_BIT}A&&(k|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(k|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&W.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),X=m},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),C.dispose(),te.dispose(),I.dispose(),Q.dispose(),Y.dispose(),E.dispose(),ce.dispose(),O.dispose(),pe.dispose(),Be.dispose(),K.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",_n),Ae.removeEventListener("sessionend",Gn),ye.stop()};function nt(m){m.preventDefault(),pa("WebGLRenderer: Context Lost."),U=!0}function De(){pa("WebGLRenderer: Context Restored."),U=!1;let m=Z.autoReset,A=ee.enabled,z=ee.autoUpdate,k=ee.needsUpdate,V=ee.type;ht(),Z.autoReset=m,ee.enabled=A,ee.autoUpdate=z,ee.needsUpdate=k,ee.type=V}function Re(m){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function ut(m){let A=m.target;A.removeEventListener("dispose",ut),Kt(A)}function Kt(m){Pn(m),Y.remove(m)}function Pn(m){let A=Y.get(m).programs;A!==void 0&&(A.forEach(function(z){K.releaseProgram(z)}),m.isShaderMaterial&&K.releaseShaderCache(m))}this.renderBufferDirect=function(m,A,z,k,V,de){A===null&&(A=it);let fe=V.isMesh&&V.matrixWorld.determinantAffine()<0,Ce=Ne(m,A,z,k,V);we.setMaterial(k,fe);let ze=z.index,$e=1;if(k.wireframe===!0){if(ze=O.getWireframeAttribute(z),ze===void 0)return;$e=2}let ft=z.drawRange,Tt=z.attributes.position,Ke=ft.start*$e,Nt=(ft.start+ft.count)*$e;de!==null&&(Ke=Math.max(Ke,de.start*$e),Nt=Math.min(Nt,(de.start+de.count)*$e)),ze!==null?(Ke=Math.max(Ke,0),Nt=Math.min(Nt,ze.count)):Tt!=null&&(Ke=Math.max(Ke,0),Nt=Math.min(Nt,Tt.count));let at=Nt-Ke;if(at<0||at===1/0)return;pe.setup(V,k,Ce,z,ze);let xt,Et=ne;if(ze!==null&&(xt=M.get(ze),Et=xe,Et.setIndex(xt)),V.isMesh)k.wireframe===!0?(we.setLineWidth(k.wireframeLinewidth*Ze()),Et.setMode(W.LINES)):Et.setMode(W.TRIANGLES);else if(V.isLine){let Vt=k.linewidth;Vt===void 0&&(Vt=1),we.setLineWidth(Vt*Ze()),V.isLineSegments?Et.setMode(W.LINES):V.isLineLoop?Et.setMode(W.LINE_LOOP):Et.setMode(W.LINE_STRIP)}else V.isPoints?Et.setMode(W.POINTS):V.isSprite&&Et.setMode(W.TRIANGLES);if(V.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Et.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Vt=V._multiDrawStarts,st=V._multiDrawCounts,q=V._multiDrawCount,G=ze?M.get(ze).bytesPerElement:1,Se=Y.get(k).currentProgram.getUniforms();for(let ve=0;ve<q;ve++)Se.setValue(W,"_gl_DrawID",ve),Et.render(Vt[ve]/G,st[ve])}else if(V.isInstancedMesh)Et.renderInstances(Ke,at,V.count);else if(z.isInstancedBufferGeometry){let Vt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,st=Math.min(z.instanceCount,Vt);Et.renderInstances(Ke,at,st)}else Et.render(Ke,at)};function rn(m,A,z,k){X!==null&&m.isNodeMaterial&&X.setObject(k,m),Le===!0&&N.setState(m,z,!1),m.transparent===!0&&m.side===yn&&m.forceSinglePass===!1?(m.side=Wn,m.needsUpdate=!0,xn(m,A,k),m.side=sr,m.needsUpdate=!0,xn(m,A,k),m.side=yn):xn(m,A,k)}this.compile=function(m,A,z=null){z===null&&(z=m),X!==null&&X.renderStart(m,A,z),S=I.get(z),S.init(A),T.push(S),z.traverseVisible(function(V){V.isLight&&V.layers.test(A.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),m!==z&&m.traverseVisible(function(V){V.isLight&&V.layers.test(A.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),X!==null&&X.updateLights(S.state.lightsArray),Ge=this.localClippingEnabled,Le=N.init(this.clippingPlanes,Ge),Le===!0&&N.setGlobalState(this.clippingPlanes,A),X!==null&&ee.render(S.state.shadowsArray,z,A);let k=new Set;return m.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let de=V.material;if(de)if(Array.isArray(de))for(let fe=0;fe<de.length;fe++){let Ce=de[fe];rn(Ce,z,A,V),k.add(Ce)}else rn(de,z,A,V),k.add(de)}),S=T.pop(),X!==null&&X.renderEnd(),k},this.compileAsync=function(m,A,z=null){let k=this.compile(m,A,z);return new Promise(V=>{function de(){if(k.forEach(function(fe){let ze=Y.get(fe).currentProgram;(ze===void 0||ze.isReady())&&k.delete(fe)}),k.size===0){V(m);return}setTimeout(de,10)}dt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Ht=null;function In(m){Ht&&Ht(m)}function _n(){ye.stop()}function Gn(){ye.start()}let ye=new u0;ye.setAnimationLoop(In),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(m){Ht=m,Ae.setAnimationLoop(m),m===null?ye.stop():ye.start()},Ae.addEventListener("sessionstart",_n),Ae.addEventListener("sessionend",Gn),this.render=function(m,A){if(A!==void 0&&A.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;X!==null&&X.renderStart(m,A);let z=Ae.enabled===!0&&Ae.isPresenting===!0,k=D!==null&&(ue===null||z)&&D.begin(P,ue);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(A),A=Ae.getCamera()),m.isScene===!0&&m.onBeforeRender(P,m,A,ue),S=I.get(m,T.length),S.init(A),S.state.textureUnits=Q.getTextureUnits(),T.push(S),Te.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?Me.setFromArrayCamera(A):he.setFromProjectionMatrix(Te,Bi,A.reversedDepth),Ge=this.localClippingEnabled,Le=N.init(this.clippingPlanes,Ge),R=te.get(m,g.length),R.init(),g.push(R),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let fe=P.xr.getDepthSensingMesh();fe!==null&&be(fe,A,-1/0,P.sortObjects)}be(m,A,0,P.sortObjects),R.finish(),X!==null&&X.updateLights(S.state.lightsArray),P.sortObjects===!0&&R.sort(je,yt),pt=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,pt&&C.addToRenderList(R,m),this.info.autoReset===!0&&this.info.reset(),Le===!0&&N.beginShadows();let V=S.state.shadowsArray;if(ee.render(V,m,A),Le===!0&&N.endShadows(),(k&&D.hasRenderPass())===!1){let fe=R.opaque,Ce=R.transmissive;if(S.setupLights(),A.isArrayCamera){let ze=A.cameras;if(Ce.length>0)for(let $e=0,ft=ze.length;$e<ft;$e++){let Tt=ze[$e];gt(fe,Ce,m,Tt)}pt&&C.render(m);for(let $e=0,ft=ze.length;$e<ft;$e++){let Tt=ze[$e];Xe(R,m,Tt,Tt.viewport)}}else Ce.length>0&&gt(fe,Ce,m,A),pt&&C.render(m),Xe(R,m,A)}ue!==null&&se===0&&(Q.updateMultisampleRenderTarget(ue),Q.updateRenderTargetMipmap(ue)),k&&D.end(P),m.isScene===!0&&m.onAfterRender(P,m,A),pe.resetDefaultState(),ie=-1,oe=null,T.pop(),T.length>0?(S=T[T.length-1],Q.setTextureUnits(S.state.textureUnits),Le===!0&&N.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,X!==null&&X.renderEnd()};function be(m,A,z,k){if(m.visible===!1)return;if(m.layers.test(A.layers)){if(m.isGroup)z=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(A);else if(m.isLight)S.pushLight(m),m.castShadow&&S.pushShadow(m);else if(m.isSprite){let fe=A.isArrayCamera?Me:he;if(!m.frustumCulled||m.intersectsFrustum(fe)){k&&Ye.setFromMatrixPosition(m.matrixWorld).applyMatrix4(Te);let Ce=ce.update(m),ze=m.material;ze.visible&&R.push(m,Ce,ze,z,Ye.z,null,A)}}else if(m.isMesh||m.isLine||m.isPoints){let fe=A.isArrayCamera?Me:he;if(!m.frustumCulled||m.intersectsFrustum(fe)){let Ce=ce.update(m),ze=m.material;if(k&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),Ye.copy(m.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ye.copy(Ce.boundingSphere.center)),Ye.applyMatrix4(m.matrixWorld).applyMatrix4(Te)),Array.isArray(ze)){let $e=Ce.groups;for(let ft=0,Tt=$e.length;ft<Tt;ft++){let Ke=$e[ft],Nt=ze[Ke.materialIndex];Nt&&Nt.visible&&R.push(m,Ce,Nt,z,Ye.z,Ke,A)}}else ze.visible&&R.push(m,Ce,ze,z,Ye.z,null,A)}}}let de=m.children;for(let fe=0,Ce=de.length;fe<Ce;fe++)be(de[fe],A,z,k)}function Xe(m,A,z,k){let{opaque:V,transmissive:de,transparent:fe}=m;S.setupLightsView(z),Le===!0&&N.setGlobalState(P.clippingPlanes,z),k&&we.viewport(me.copy(k)),V.length>0&&_t(V,A,z),de.length>0&&_t(de,A,z),fe.length>0&&_t(fe,A,z),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function gt(m,A,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let Ke=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new Di(1,1,{generateMipmaps:!0,type:Ke?Qi:wi,minFilter:Os,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let de=S.state.transmissionRenderTarget[k.id],fe=k.viewport||me;de.setSize(fe.z*P.transmissionResolutionScale,fe.w*P.transmissionResolutionScale);let Ce=P.getRenderTarget(),ze=P.getActiveCubeFace(),$e=P.getActiveMipmapLevel();P.setRenderTarget(de),P.getClearColor(ae),Ee=P.getClearAlpha(),Ee<1&&P.setClearColor(16777215,.5),P.clear(),pt&&C.render(z);let ft=P.toneMapping;P.toneMapping=ds;let Tt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),Le===!0&&N.setGlobalState(P.clippingPlanes,k),_t(m,z,k),Q.updateMultisampleRenderTarget(de),Q.updateRenderTargetMipmap(de),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Nt=0,at=A.length;Nt<at;Nt++){let xt=A[Nt],{object:Et,geometry:Vt,material:st,group:q}=xt;if(st.side===yn&&Et.layers.test(k.layers)){let G=st.side;st.side=Wn,st.needsUpdate=!0,qe(Et,z,k,Vt,st,q),st.side=G,st.needsUpdate=!0,Ke=!0}}Ke===!0&&(Q.updateMultisampleRenderTarget(de),Q.updateRenderTargetMipmap(de))}P.setRenderTarget(Ce,ze,$e),P.setClearColor(ae,Ee),Tt!==void 0&&(k.viewport=Tt),P.toneMapping=ft}function _t(m,A,z){let k=A.isScene===!0?A.overrideMaterial:null;for(let V=0,de=m.length;V<de;V++){let fe=m[V],{object:Ce,geometry:ze,group:$e}=fe,ft=fe.material;ft.allowOverride===!0&&k!==null&&(ft=k),Ce.layers.test(z.layers)&&qe(Ce,A,z,ze,ft,$e)}}function qe(m,A,z,k,V,de){X!==null&&V.isNodeMaterial&&X.setObject(m,V),m.onBeforeRender(P,A,z,k,V,de),m.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),V.onBeforeRender(P,A,z,k,m,de),V.transparent===!0&&V.side===yn&&V.forceSinglePass===!1?(V.side=Wn,V.needsUpdate=!0,P.renderBufferDirect(z,A,k,V,m,de),V.side=sr,V.needsUpdate=!0,P.renderBufferDirect(z,A,k,V,m,de),V.side=yn):P.renderBufferDirect(z,A,k,V,m,de),m.onAfterRender(P,A,z,k,V,de)}function tn(m){let A=0;for(let z of m)z.texture!==null&&A++;return A}function xn(m,A,z){A.isScene!==!0&&(A=it);let k=Y.get(m),V=S.state.lights,de=S.state.shadowsArray,fe=V.state.version,Ce=K.getParameters(m,V.state,de,A,z,S.state.lightProbeGridArray),ze=K.getProgramCacheKey(Ce),$e=k.programs;k.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,k.fog=A.fog;let ft=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;k.envMap=E.get(m.envMap||k.environment,ft),k.envMapRotation=k.environment!==null&&m.envMap===null?A.environmentRotation:m.envMapRotation,$e===void 0&&(m.addEventListener("dispose",ut),$e=new Map,k.programs=$e,k.programVariants=new Map);let Tt=$e.get(ze);if(Tt!==void 0){if(k.currentProgram===Tt&&k.lightsStateVersion===fe)return Ci(m,Ce),Tt}else Ce.uniforms=K.getUniforms(m),X!==null&&m.isNodeMaterial&&X.build(m,z,Ce),m.onBeforeCompile(Ce,P),Tt=K.acquireProgram(Ce,ze),$e.set(ze,Tt),k.uniforms=Ce.uniforms;let Ke=k.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(Ke.clippingPlanes=N.uniform),Ci(m,Ce),k.needsLights=Mt(m),k.lightsStateVersion=fe,k.needsLights&&(Ke.ambientLightColor.value=V.state.ambient,Ke.lightProbe.value=V.state.probe,Ke.sunLights.value=V.state.sun,Ke.sunLightShadows.value=V.state.sunShadow,Ke.directionalLights.value=V.state.directional,Ke.directionalLightShadows.value=V.state.directionalShadow,Ke.spotLights.value=V.state.spot,Ke.spotLightShadows.value=V.state.spotShadow,Ke.rectAreaLights.value=V.state.rectArea,Ke.ltc_1.value=V.state.rectAreaLTC1,Ke.ltc_2.value=V.state.rectAreaLTC2,Ke.pointLights.value=V.state.point,Ke.pointLightShadows.value=V.state.pointShadow,Ke.hemisphereLights.value=V.state.hemi,Ke.sunShadowMatrix.value=V.state.sunShadowMatrix,Ke.sunShadowCascade.value=V.state.sunShadowCascade,Ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ke.spotLightMatrix.value=V.state.spotLightMatrix,Ke.spotLightMap.value=V.state.spotLightMap,Ke.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=tn(S.state.lightProbeGridArray),k.currentProgram=Tt,k.uniformsList=null,Tt}function Un(m,A,z,k,V){let de=Y.get(m),fe=de.currentProgram.id+","+k+","+V,Ce=de.programVariants.get(fe);return Ce===void 0?(Ce=xn(m,A,z),de.programVariants.set(fe,Ce)):(de.currentProgram=Ce,de.uniformsList=null,de.outputColorSpace=k,de.toneMapping=V),Ce}function Zn(m){if(m.uniformsList===null){let A=m.currentProgram.getUniforms();m.uniformsList=Po.seqWithValue(A.seq,m.uniforms)}return m.uniformsList}function Ci(m,A){let z=Y.get(m);z.outputColorSpace=A.outputColorSpace,z.batching=A.batching,z.batchingColor=A.batchingColor,z.instancing=A.instancing,z.instancingColor=A.instancingColor,z.instancingMorph=A.instancingMorph,z.skinning=A.skinning,z.morphTargets=A.morphTargets,z.morphNormals=A.morphNormals,z.morphColors=A.morphColors,z.morphTargetsCount=A.morphTargetsCount,z.numClippingPlanes=A.numClippingPlanes,z.numIntersection=A.numClipIntersection,z.vertexAlphas=A.vertexAlphas,z.vertexTangents=A.vertexTangents,z.toneMapping=A.toneMapping}function Ne(m,A,z,k,V){A.isScene!==!0&&(A=it),Q.resetTextureUnits();let de=A.fog,fe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?A.environment:null,Ce=ue===null?P.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Yt.workingColorSpace,ze=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,$e=E.get(k.envMap||fe,ze),ft=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Tt=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ke=!!z.morphAttributes.position,Nt=!!z.morphAttributes.normal,at=!!z.morphAttributes.color,xt=ds;k.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(xt=P.toneMapping);let Et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Vt=Et!==void 0?Et.length:0,st=Y.get(k),q=S.state.lights;if(Le===!0&&(Ge===!0||m!==oe)){let en=m===oe&&k.id===ie;N.setState(k,m,en)}let G=!1,Se=!1;k.version===st.__version?st.needsLights&&st.lightsStateVersion!==q.state.version||V.isBatchedMesh&&st.batching===!1||!V.isBatchedMesh&&st.batching===!0||V.isBatchedMesh&&st.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&st.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&st.instancing===!1||!V.isInstancedMesh&&st.instancing===!0||V.isSkinnedMesh&&st.skinning===!1||!V.isSkinnedMesh&&st.skinning===!0||V.isInstancedMesh&&st.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&st.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&st.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&st.instancingMorph===!1&&V.morphTexture!==null||st.envMap!==$e||k.fog===!0&&st.fog!==de||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==N.numPlanes||st.numIntersection!==N.numIntersection)||st.vertexAlphas!==ft||st.vertexTangents!==Tt||st.morphTargets!==Ke||st.morphNormals!==Nt||st.morphColors!==at||st.morphTargetsCount!==Vt||st.numLightProbeGrids!==tn(S.state.lightProbeGridArray)?G=!0:(st.outputColorSpace!==Ce||st.toneMapping!==xt)&&(Se=!0):(G=!0,st.__version=k.version);let ve=st.currentProgram;(G===!0||Se===!0)&&(ve=Se===!0?Un(k,A,V,Ce,xt):xn(k,A,V),X&&k.isNodeMaterial&&X.onUpdateProgram(k,ve,st));let lt=!1,St=!1,At=!1,ot=ve.getUniforms(),jt=st.uniforms;if(we.useProgram(ve.program)&&(lt=!0,St=!0,At=!0),k.id!==ie&&(ie=k.id,St=!0),lt||oe!==m){we.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),ot.setValue(W,"projectionMatrix",m.projectionMatrix),ot.setValue(W,"viewMatrix",m.matrixWorldInverse);let mt=ot.map.cameraPosition;mt!==void 0&&mt.setValue(W,We.setFromMatrixPosition(m.matrixWorld)),rt.logarithmicDepthBuffer&&ot.setValue(W,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ot.setValue(W,"isOrthographic",m.isOrthographicCamera===!0),oe!==m&&(oe=m,St=!0,At=!0)}if(st.needsLights&&(q.state.sunShadowMap.length>0&&ot.setValue(W,"sunShadowMap",q.state.sunShadowMap,Q),q.state.directionalShadowMap.length>0&&ot.setValue(W,"directionalShadowMap",q.state.directionalShadowMap,Q),q.state.spotShadowMap.length>0&&ot.setValue(W,"spotShadowMap",q.state.spotShadowMap,Q),q.state.pointShadowMap.length>0&&ot.setValue(W,"pointShadowMap",q.state.pointShadowMap,Q)),V.isSkinnedMesh){ot.setOptional(W,V,"bindMatrix"),ot.setOptional(W,V,"bindMatrixInverse");let en=V.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ot.setValue(W,"boneTexture",en.boneTexture,Q))}V.isBatchedMesh&&(ot.setOptional(W,V,"batchingTexture"),ot.setValue(W,"batchingTexture",V._matricesTexture,Q),ot.setOptional(W,V,"batchingIdTexture"),ot.setValue(W,"batchingIdTexture",V._indirectTexture,Q),ot.setOptional(W,V,"batchingColorTexture"),V._colorsTexture!==null&&ot.setValue(W,"batchingColorTexture",V._colorsTexture,Q));let hn=z.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&re.update(V,z,ve),(St||st.receiveShadow!==V.receiveShadow)&&(st.receiveShadow=V.receiveShadow,ot.setValue(W,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&A.environment!==null&&(jt.envMapIntensity.value=A.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=LM()),St){if(ot.setValue(W,"toneMappingExposure",P.toneMappingExposure),st.needsLights&&J(jt,At),de&&k.fog===!0&&le.refreshFogUniforms(jt,de),le.refreshMaterialUniforms(jt,k,Ie,Oe,S.state.transmissionRenderTarget[m.id]),st.needsLights&&st.numLightProbeGrids>0){let en=b,mt=0;for(let fn of S.state.lightProbeGridArray)fn.texture!==null&&(en.textures[mt]=fn.texture,en.min[mt]=fn.boundingBox.min,en.max[mt]=fn.boundingBox.max,en.resolution[mt]=fn.resolution,mt++);for(let fn in en)en[fn].length=mt;jt.probesSH.value=en.textures,jt.probesMin.value=en.min,jt.probesMax.value=en.max,jt.probesResolution.value=en.resolution}Po.upload(W,Zn(st),jt,Q)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Po.upload(W,Zn(st),jt,Q),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ot.setValue(W,"center",V.center),ot.setValue(W,"modelViewMatrix",V.modelViewMatrix),ot.setValue(W,"normalMatrix",V.normalMatrix),ot.setValue(W,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let en=k.uniformsGroups;for(let mt=0,fn=en.length;mt<fn;mt++){let $n=en[mt];Be.update($n,ve),Be.bind($n,ve)}}return ve}function J(m,A){m.ambientLightColor.needsUpdate=A,m.lightProbe.needsUpdate=A,m.sunLights.needsUpdate=A,m.sunLightShadows.needsUpdate=A,m.directionalLights.needsUpdate=A,m.directionalLightShadows.needsUpdate=A,m.pointLights.needsUpdate=A,m.pointLightShadows.needsUpdate=A,m.spotLights.needsUpdate=A,m.spotLightShadows.needsUpdate=A,m.rectAreaLights.needsUpdate=A,m.hemisphereLights.needsUpdate=A}function Mt(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(m,A,z){let k=Y.get(m);k.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Y.get(m.texture).__webglTexture=A,Y.get(m.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,A){let z=Y.get(m);z.__webglFramebuffer=A,z.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(m,A=0,z=0){ue=m,$=A,se=z;let k=null,V=!1,de=!1;if(m){let Ce=Y.get(m);if(Ce.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(W.FRAMEBUFFER,Ce.__webglFramebuffer),me.copy(m.viewport),ke.copy(m.scissor),Je=m.scissorTest,we.viewport(me),we.scissor(ke),we.setScissorTest(Je),ie=-1;return}else if(Ce.__webglFramebuffer===void 0)Q.setupRenderTarget(m);else if(Ce.__hasExternalTextures)Q.rebindTextures(m,Y.get(m.texture).__webglTexture,Y.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let ft=m.depthTexture;if(Ce.__boundDepthTexture!==ft){if(ft!==null&&Y.has(ft)&&(m.width!==ft.image.width||m.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(m)}}let ze=m.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(de=!0);let $e=Y.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray($e[A])?k=$e[A][z]:k=$e[A],V=!0):m.samples>0&&Q.useMultisampledRTT(m)===!1?k=Y.get(m).__webglMultisampledFramebuffer:Array.isArray($e)?k=$e[z]:k=$e,me.copy(m.viewport),ke.copy(m.scissor),Je=m.scissorTest}else me.copy(He).multiplyScalar(Ie).floor(),ke.copy(Qe).multiplyScalar(Ie).floor(),Je=tt;if(z!==0&&(k=B),we.bindFramebuffer(W.FRAMEBUFFER,k)&&we.drawBuffers(m,k),we.viewport(me),we.scissor(ke),we.setScissorTest(Je),V){let Ce=Y.get(m.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+A,Ce.__webglTexture,z)}else if(de){let Ce=A;for(let ze=0;ze<m.textures.length;ze++){let $e=Y.get(m.textures[ze]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ze,$e.__webglTexture,z,Ce)}}else if(m!==null&&z!==0){let Ce=Y.get(m.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ce.__webglTexture,z)}ie=-1};function H(m){let A=Y.get(m);return(A.__readFormat!==m.format||A.__readType!==m.type)&&(A.__readFormat=m.format,A.__readType=m.type,A.__formatReadable=rt.textureFormatReadable(m.format),A.__typeReadable=rt.textureTypeReadable(m.type)),A}this.readRenderTargetPixels=function(m,A,z,k,V,de,fe,Ce=0){if(!(m&&m.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Y.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&fe!==void 0&&(ze=ze[fe],Array.isArray(ze)&&(ze=ze[0])),ze){we.bindFramebuffer(W.FRAMEBUFFER,ze);try{let $e=m.textures[Ce],ft=$e.format,Tt=$e.type;m.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ce);let Ke=H($e);if(Ke.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=m.width-k&&z>=0&&z<=m.height-V&&W.readPixels(A,z,k,V,ge.convert(ft),ge.convert(Tt),de)}finally{let $e=ue!==null?Y.get(ue).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(m,A,z,k,V,de,fe,Ce=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Y.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&fe!==void 0&&(ze=ze[fe],Array.isArray(ze)&&(ze=ze[0])),ze)if(A>=0&&A<=m.width-k&&z>=0&&z<=m.height-V){we.bindFramebuffer(W.FRAMEBUFFER,ze);let $e=m.textures[Ce],ft=$e.format,Tt=$e.type;m.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ce);let Ke=H($e);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Nt),W.bufferData(W.PIXEL_PACK_BUFFER,de.byteLength,W.STREAM_READ),W.readPixels(A,z,k,V,ge.convert(ft),ge.convert(Tt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let at=ue!==null?Y.get(ue).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,at);let xt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Dp(W,xt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Nt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,de),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Nt),W.deleteSync(xt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,A=null,z=0){let k=Math.pow(2,-z),V=Math.floor(m.image.width*k),de=Math.floor(m.image.height*k),fe=A!==null?A.x:0,Ce=A!==null?A.y:0;Q.setTexture2D(m,0),W.copyTexSubImage2D(W.TEXTURE_2D,z,0,0,fe,Ce,V,de),we.unbindTexture()},this.copyTextureToTexture=function(m,A,z=null,k=null,V=0,de=0){let fe,Ce,ze,$e,ft,Tt,Ke,Nt,at,xt=m.isCompressedTexture?m.mipmaps[de]:m.image;if(z!==null)fe=z.max.x-z.min.x,Ce=z.max.y-z.min.y,ze=z.isBox3?z.max.z-z.min.z:1,$e=z.min.x,ft=z.min.y,Tt=z.isBox3?z.min.z:0;else{let ot=Math.pow(2,-V);fe=Math.floor(xt.width*ot),Ce=Math.floor(xt.height*ot),m.isDataArrayTexture?ze=xt.depth:m.isData3DTexture?ze=Math.floor(xt.depth*ot):ze=1,$e=0,ft=0,Tt=0}k!==null?(Ke=k.x,Nt=k.y,at=k.z):(Ke=0,Nt=0,at=0);let Et=ge.convert(A.format),Vt=ge.convert(A.type),st;A.isData3DTexture?(Q.setTexture3D(A,0),st=W.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Q.setTexture2DArray(A,0),st=W.TEXTURE_2D_ARRAY):(Q.setTexture2D(A,0),st=W.TEXTURE_2D),we.activeTexture(W.TEXTURE0),we.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,A.flipY),we.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),we.pixelStorei(W.UNPACK_ALIGNMENT,A.unpackAlignment);let q=we.getParameter(W.UNPACK_ROW_LENGTH),G=we.getParameter(W.UNPACK_IMAGE_HEIGHT),Se=we.getParameter(W.UNPACK_SKIP_PIXELS),ve=we.getParameter(W.UNPACK_SKIP_ROWS),lt=we.getParameter(W.UNPACK_SKIP_IMAGES);we.pixelStorei(W.UNPACK_ROW_LENGTH,xt.width),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,xt.height),we.pixelStorei(W.UNPACK_SKIP_PIXELS,$e),we.pixelStorei(W.UNPACK_SKIP_ROWS,ft),we.pixelStorei(W.UNPACK_SKIP_IMAGES,Tt);let St=m.isDataArrayTexture||m.isData3DTexture,At=A.isDataArrayTexture||A.isData3DTexture;if(m.isDepthTexture){let ot=Y.get(m),jt=Y.get(A),hn=Y.get(ot.__renderTarget),en=Y.get(jt.__renderTarget);we.bindFramebuffer(W.READ_FRAMEBUFFER,hn.__webglFramebuffer),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let mt=0;mt<ze;mt++)St&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Y.get(m).__webglTexture,V,Tt+mt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Y.get(A).__webglTexture,de,at+mt)),W.blitFramebuffer($e,ft,$e+fe,ft+Ce,Ke,Nt,Ke+fe,Nt+Ce,W.DEPTH_BUFFER_BIT,W.NEAREST);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(V!==0||m.isRenderTargetTexture||Y.has(m)){let ot=Y.get(m),jt=Y.get(A);we.bindFramebuffer(W.READ_FRAMEBUFFER,L),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,j);for(let hn=0;hn<ze;hn++)St?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.__webglTexture,V,Tt+hn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ot.__webglTexture,V),At?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.__webglTexture,de,at+hn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,jt.__webglTexture,de),V!==0?W.blitFramebuffer($e,ft,$e+fe,ft+Ce,Ke,Nt,Ke+fe,Nt+Ce,W.COLOR_BUFFER_BIT,W.NEAREST):At?W.copyTexSubImage3D(st,de,Ke,Nt,at+hn,$e,ft,fe,Ce):W.copyTexSubImage2D(st,de,Ke,Nt,$e,ft,fe,Ce);we.bindFramebuffer(W.READ_FRAMEBUFFER,null),we.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else At?m.isDataTexture||m.isData3DTexture?W.texSubImage3D(st,de,Ke,Nt,at,fe,Ce,ze,Et,Vt,xt.data):A.isCompressedArrayTexture?W.compressedTexSubImage3D(st,de,Ke,Nt,at,fe,Ce,ze,Et,xt.data):W.texSubImage3D(st,de,Ke,Nt,at,fe,Ce,ze,Et,Vt,xt):m.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,de,Ke,Nt,fe,Ce,Et,Vt,xt.data):m.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,de,Ke,Nt,xt.width,xt.height,Et,xt.data):W.texSubImage2D(W.TEXTURE_2D,de,Ke,Nt,fe,Ce,Et,Vt,xt);we.pixelStorei(W.UNPACK_ROW_LENGTH,q),we.pixelStorei(W.UNPACK_IMAGE_HEIGHT,G),we.pixelStorei(W.UNPACK_SKIP_PIXELS,Se),we.pixelStorei(W.UNPACK_SKIP_ROWS,ve),we.pixelStorei(W.UNPACK_SKIP_IMAGES,lt),de===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&W.generateMipmap(st),we.unbindTexture()},this.initRenderTarget=function(m){Y.get(m).__webglFramebuffer===void 0&&Q.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Q.setTextureCube(m,0):m.isData3DTexture?Q.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Q.setTexture2DArray(m,0):Q.setTexture2D(m,0),we.unbindTexture()},this.resetState=function(){$=0,se=0,ue=null,we.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}};var vh=class{};var ja=new F;function Vi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ja.copy(e),ja[n]=0,ja.normalize();let c=.5*o/(o+a),h=1-ja.angleTo(i)/l;return Math.sign(ja[t])===1?h*c:a/(o+a)+c+c*(1-h)}var pn=class i extends qt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,y=d.length/6,v=new F,p=.5/o;for(let x=0,_=0;x<d.length;x+=3,_+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/y)){case 0:v.set(1,0,0),f[_+0]=Vi(v,c,"z","y",r,n),f[_+1]=1-Vi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-Vi(v,c,"z","y",r,n),f[_+1]=1-Vi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-Vi(v,c,"x","z",r,e),f[_+1]=Vi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-Vi(v,c,"x","z",r,e),f[_+1]=1-Vi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-Vi(v,c,"x","y",r,e),f[_+1]=1-Vi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=Vi(v,c,"x","y",r,e),f[_+1]=1-Vi(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function S0(i,e,t={}){let{t:n=0,eye:s=1,mouth:r=1,gx:o=0,gy:a=0,bg:l="#04070c",glow:c=!0,ink:h="#8df5ff",mouthInk:d=h,halo:u="#12d6ff"}=t;if(i.save(),i.setTransform(i.canvas.width/1024,0,0,i.canvas.height/650,0,0),i.fillStyle=l,i.fillRect(0,0,1024,650),i.lineCap=i.lineJoin="round",i.fillStyle=i.strokeStyle=h,c&&(i.shadowColor=u,i.shadowBlur=34*i.canvas.width/1024),e.eyes==="battery")UM(i,n,s);else if(e.eyes!=="none")for(let f of[-1,1])i.save(),i.translate(512+f*200+o,268+a),i.scale(1.18,1.18*Math.max(.04,s)),DM(i,e.eyes,f,n),i.restore();i.save(),i.translate(512+o*.7,452+a*.6),i.scale(1.3*(.6+.4*r),1.3*Math.max(.04,r)),i.fillStyle=i.strokeStyle=d,NM(i,e.mouth,n),i.restore(),i.restore()}function b0(i,e){i.beginPath(),e.forEach(([t,n],s)=>s?i.lineTo(t,n):i.moveTo(t,n)),i.stroke()}function Lr(i,e,t,n,s){i.beginPath(),i.ellipse(e,t,n,s,0,0,Math.PI*2),i.fill()}function DM(i,e,t,n){switch(i.lineWidth=30,e==="wink"&&(e=t<0?"round":"chev"),e){case"round":Lr(i,0,0,82,92),E0(i,.9);break;case"big":Lr(i,0,0,92,98),E0(i,1);break;case"arc":i.beginPath(),i.arc(0,34,72,Math.PI*1.08,Math.PI*1.92),i.stroke();break;case"closed":i.beginPath(),i.arc(0,-28,70,Math.PI*.12,Math.PI*.88),i.stroke();break;case"chev":b0(i,[[-52*-t,-48],[48*-t,0],[-52*-t,48]].map(([s,r])=>[s*1,r]));break;case"angry":case"focus":{let s=e==="angry";i.scale(t,1),i.beginPath(),i.moveTo(-92,s?8:6),i.lineTo(94,s?-78:-42),i.bezierCurveTo(108,s?30:34,60,s?84:58,0,s?80:54),i.bezierCurveTo(-50,s?78:52,-84,50,-92,s?8:6),i.fill();break}case"heart":{let s=1.05+.1*Math.sin(n*Math.PI*3);i.scale(s,s),i.fillStyle="#ff5a5f",i.shadowColor="#ff3040",i.beginPath(),i.moveTo(0,88),i.bezierCurveTo(-150,-10,-92,-128,0,-48),i.bezierCurveTo(92,-128,150,-10,0,88),i.fill(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.35)",Lr(i,-46,-40,20,14);break}}}function E0(i,e){i.save(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.75)",Lr(i,26*e,-38*e,20*e,24*e),i.restore()}function NM(i,e,t){switch(i.lineWidth=20,e){case"open":case"laugh":{let n=e==="laugh"?1.15+.22*Math.sin(t*Math.PI*8):1;i.beginPath(),i.moveTo(-62,-32),i.quadraticCurveTo(0,-22,62,-32),i.bezierCurveTo(66,24*n,36,60*n,0,60*n),i.bezierCurveTo(-36,60*n,-66,24*n,-62,-32),i.fill();break}case"smile":i.beginPath(),i.arc(0,-42,56,Math.PI*.15,Math.PI*.85),i.stroke();break;case"frown":i.beginPath(),i.arc(0,46,54,Math.PI*1.17,Math.PI*1.83),i.stroke();break;case"o":Lr(i,0,0,24,30);break;case"gasp":Lr(i,0,6,38,50+4*Math.sin(t*Math.PI*3));break;case"flat":b0(i,[[-36,0],[36,0]]);break;case"hmm":i.beginPath(),i.moveTo(-48,20),i.bezierCurveTo(-20,-26,24,-14,50,4),i.stroke();break;case"sleep":Lr(i,0,0,24+5*Math.sin(t*Math.PI/2),12+8*(1+Math.sin(t*Math.PI/2)));break}}function UM(i,e,t){i.save(),i.translate(512,315),i.scale(1,Math.max(.04,t));let n=470,s=230;i.lineWidth=18,i.strokeStyle="#eafcff",i.beginPath(),i.roundRect(-n/2,-s/2,n,s,46),i.stroke(),i.fillStyle="#eafcff",i.beginPath(),i.roundRect(n/2+16,-44,28,88,14),i.fill();let r=Math.floor(e%4/.8);i.shadowColor="#4dff3a";for(let o=0;o<4;o++)i.globalAlpha=o<r?1:o===r?.35+.35*Math.sin(e*8):.13,i.fillStyle="#6bea3b",i.beginPath(),i.roundRect(-n/2+26+o*106,-s/2+26,98,s-52,18),i.fill();i.globalAlpha=1,i.fillStyle="#fff",i.shadowColor="rgba(0,60,0,.6)",i.beginPath(),[[16,-84],[-50,14],[-6,14],[-18,84],[52,-20],[6,-20]].forEach(([o,a],l)=>l?i.lineTo(o,a):i.moveTo(o,a)),i.closePath(),i.fill(),i.restore()}var FM=Math.PI*2,Mh=()=>({y:0,x:0,rx:0,ry:0,rz:0,sq:0,t:[0,0,0],tp:[0,0,0],h:[0,0,0],hp:[0,0,0],lh:[-.56,.06,.1],rh:[.56,.06,.1],lhs:"t",rhs:"t",le:[-1,0,-.5],re:[1,0,-.5],lf:[-.23,.12,.07],rf:[.23,.12,.07],lfr:[0,-.2,0],rfr:[0,.2,0],lk:[-.2,.3,1],rk:[.2,.3,1],point:0}),zn=i=>e=>{let t=(e%4+4)%4,n=(o,a=0)=>Math.sin(FM*(o*t/4+a)),s=o=>{let a=o*t/4%1;return 4*a*(1-a)},r=(o,a)=>{let l=Math.min(1,Math.max(0,(t-o)/(a-o)));return l*l*(3-2*l)};return Object.assign(Mh(),i({t,S:n,hop:s,ease:r}))},Do=[{id:"happy",name:"Happy",face:{eyes:"arc",mouth:"open"},fx:["sparkL"],pose:zn(({S:i})=>({sq:.025*i(4),h:[.02*i(4),0,.09*i(2)],t:[0,0,.04*i(2)],hp:[0,.015*i(4,-.1),0],lh:[-.58-.04*i(2),.09+.05*i(4),.1],rh:[.58-.04*i(2),.09+.05*i(4),.1]}))},{id:"excited",name:"Excited",face:{eyes:"chev",mouth:"laugh"},fx:["sparkR","waves"],pose:zn(({S:i,hop:e})=>{let t=e(5),n=Math.min(1,t*1.6);return{y:.5*t,sq:.1*t-.1*Math.max(0,1-t*4),rz:.06*i(2.5*2/5*1),h:[-.06,0,-.1+.06*i(5)],t:[-.05,0,.03*i(5)],lh:[-.76,.66+.1*i(10),.46],rh:[.76,.66+.1*i(10,.5),.46],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12-.05*n,.1+.16*n],rf:[.28,.12+.05*n,.05-.1*n],lfr:[-.75*n,-.2,0],rfr:[.5*n,.25,0]}})},{id:"laughing",name:"Laughing",face:{eyes:"chev",mouth:"laugh"},fx:["sparkL","sparkR"],pose:zn(({S:i})=>({tp:[0,-.15+.02*i(12),-.05],t:[-.16+.05*i(12),0,.05*i(2)],rz:.05*i(2),sq:.02*i(12,.25),h:[-.16+.07*i(12,.1),0,.22+.06*i(2)],hp:[0,.02*i(12),0],lh:[-.5,-.02,.28],rh:[.1,.22+.03*i(12),.5],re:[1,-.2,.2],lf:[-.3,.2,.52],rf:[.32,.2+.04*Math.max(0,i(6)),.52],lfr:[-1.25,-.25,0],rfr:[-1.25,.25,0]}))},{id:"winking",name:"Winking",face:{eyes:"wink",mouth:"smile"},fx:["sparkPoint"],pose:zn(({S:i})=>({sq:.015*i(4),t:[0,.1,-.04],h:[.02,.08,-.1+.05*i(2)],rh:[.8,.42+.03*i(4),.45],re:[.6,-1,0],point:1,lh:[-.56,.08,.08]}))},{id:"cool",name:"Cool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:["star"],pose:zn(({S:i})=>({sq:.012*i(2),t:[-.06,0,.02*i(2)],h:[-.04+.05*i(4),.1*i(1),.06],lh:[.2,.3,.46],rh:[-.22,.36,.56],le:[-1,-1.1,.6],re:[1,-1.1,.7],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(4),.3,0]}))},{id:"thinking",name:"Thinking",face:{eyes:"round",mouth:"hmm",look:[26,-34]},fx:["question"],pose:zn(({S:i})=>({sq:.012*i(2),t:[.03,0,.03],h:[0,.1+.06*i(1),.16+.04*i(1,.2)],rh:[.12+.02*i(4),-.62,.6],rhs:"h",re:[.9,-.9,.2],lh:[.12,.22,.5],le:[-1,-.4,.3],rfr:[-.15-.15*i(4),.25,0]}))},{id:"curious",name:"Curious",face:{eyes:"round",mouth:"o",look:[10,-8]},fx:["sparkR"],pose:zn(({S:i})=>({tp:[0,-.04,-.28],t:[.62,0,.03*i(2)],h:[-.02+.03*i(2),.14*i(1),.17*i(1,.12)],hp:[0,-.02+.015*i(4),.02],lh:[-.24,.15,.55],rh:[.24,.15,.55],lhs:"r",rhs:"r",le:[-1,0,0],re:[1,0,0],lf:[-.4,.12,-.15],rf:[.4,.12,-.15],lfr:[0,-.5,0],rfr:[0,.5,0]}))},{id:"surprised",name:"Surprised",face:{eyes:"big",mouth:"gasp"},fx:["exclaim"],pose:zn(({S:i,hop:e})=>{let t=e(2)**3;return{y:.1*t,sq:.04*t,t:[-.08,0,0],h:[-.05,0,.02*i(16)],hp:[0,.03,0],lh:[-.47,-.52+.01*i(16),.72],rh:[.47,-.52+.01*i(16),.72],lhs:"h",rhs:"h",le:[-1,-.7,.3],re:[1,-.7,.3]}})},{id:"angry",name:"Angry",face:{eyes:"angry",mouth:"frown"},fx:["cloud"],pose:zn(({S:i})=>{let e=Math.max(0,i(4))**2;return{sq:-.02+.01*i(16),x:.008*i(24),t:[.1,0,.02*i(24)],h:[.12,.02*i(24),-.05*i(2)],hp:[0,-.04,.02],lh:[-.62,0+.04*i(4),.16],rh:[.62,0-.04*i(4),.16],le:[-1,.5,-.5],re:[1,.5,-.5],lf:[-.28,.12,.09],rf:[.28,.12+.16*e,.1],rfr:[-.3*e,.2,0]}})},{id:"sad",name:"Sad",face:{eyes:"closed",mouth:"frown"},fx:["tear"],pose:zn(({S:i})=>({tp:[0,-.16,-.12],t:[.16,0,0],sq:.012*i(2),h:[.2+.03*i(2),.04*i(1),.02],hp:[0,-.03,.02],lh:[-.12,.36,.56],rh:[.13,.33,.6],lhs:"r",rhs:"r",le:[-1,.2,.2],re:[1,.2,.2],lf:[-.17,.12,.42],rf:[.17,.12,.42],lfr:[0,-.1,0],rfr:[0,.1,0],lk:[0,1,.8],rk:[0,1,.8]}))},{id:"sleepy",name:"Sleepy",face:{eyes:"closed",mouth:"sleep"},fx:["zzz"],pose:zn(({S:i})=>({x:-.02,tp:[.62,.07+.012*i(1),-.1],t:[.25,0,1.28],sq:.018*i(1),h:[.02,0,.14+.02*i(1)],hp:[-.46,-.33+.02*i(1,-.1),.15],lh:[-.12,.14,.86],rh:[.8,.3,.36],lhs:"r",rhs:"r",le:[1,.2,.6],re:[0,.6,1],lf:[1.06,.16,.22],rf:[1.1,.16,-.16],lfr:[.5,1.3,0],rfr:[.5,1.5,0],lk:[0,0,1],rk:[0,1,0]}))},{id:"love",name:"In Love",face:{eyes:"heart",mouth:"smile"},fx:["hearts"],pose:zn(({S:i})=>({sq:.02*i(4),rz:.04*i(2),t:[0,0,.05*i(2)],h:[.03,.05*i(1),.12*i(2,.05)],lh:[-.38,-.56,.72],rh:[.38,-.56,.72],lhs:"h",rhs:"h",le:[-1,-.8,.2],re:[1,-.8,.2],rf:[.22,.12+.05*Math.max(0,i(2)),.05]}))},{id:"celebrating",name:"Celebrating",face:{eyes:"arc",mouth:"open"},props:["hat"],fx:["confetti"],pose:zn(({S:i,hop:e})=>{let t=e(4),n=i(2),s=Math.max(0,n),r=Math.max(0,-n);return{y:.26*t,sq:.06*t-.07*Math.max(0,1-t*4),rz:.1*n,ry:.25*i(1),t:[-.03,0,.06*n],h:[-.03,0,-.13*n],lh:[-.76,.56+.16*i(4),.44],rh:[.76,.56+.16*i(4,.5),.44],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12+.1*s,.07+.26*s],rf:[.25,.12+.1*r,.07+.26*r],lfr:[-.8*s,-.2,0],rfr:[-.8*r,.2,0]}})},{id:"working",name:"Coding",face:{eyes:"focus",mouth:"flat",look:[0,26]},props:["laptop"],fx:[],pose:zn(({S:i})=>({ry:-.5,tp:[0,-.15,-.16],t:[.14,0,0],sq:.008*i(2),h:[.08+.02*i(8),.18+.09*i(1),.03*i(2)],lh:[-.22,.2+.035*i(16),.66],rh:[.22,.2+.035*i(16,.5),.66],lhs:"r",rhs:"r",le:[-1,.2,0],re:[1,.2,0],lf:[-.42,.14,.3],rf:[.42,.14,.3],lfr:[-.3,-.6,0],rfr:[-.3,.6,0]}))},{id:"charging",name:"Charging",face:{eyes:"battery",mouth:"none"},props:["cable"],fx:["sparkR"],pose:zn(({S:i})=>({sq:.022*i(2),h:[.02*i(2),.04*i(1),.03*i(2,.1)],hp:[0,.015*i(2),0],lh:[-.56,.07+.02*i(2),.08],rh:[.56,.07+.02*i(2),.08]}))}],Eh=[{id:"wave",face:{eyes:"round",mouth:"smile"},fx:["sparkL"],pose:zn(({S:i,hop:e})=>({y:.05*e(4),sq:.03*i(4),rz:.04,t:[0,0,.1+.03*i(2)],h:[0,-.04,.1+.04*i(2)],rh:[.84+.2*i(6),.8-.1*i(6),.42],re:[1,-1.2,0],lh:[-.6,.1+.03*i(4),.12]}))},{id:"juggle",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:zn(({S:i})=>({sq:.025*i(8),t:[-.03,0,.04*i(4)],h:[-.05+.03*i(8),.07*i(2),.08*i(4)],lh:[-.66,.2+.1*i(8),.44],rh:[.66,.2+.1*i(8,.5),.44],le:[-1,-.6,-.3],re:[1,-.6,-.3],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(8),.3,0]}))},{id:"leap",face:{eyes:"arc",mouth:"laugh"},fx:[],pose:zn(({S:i})=>({sq:.05,h:[-.06,0,.04*i(4)],lh:[-.8,.62,.4],rh:[.8,.62,.4],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.28,.2,.28],rf:[.28,.14,-.12],lfr:[-.6,-.2,0],rfr:[.6,.2,0]}))},{id:"toss",face:{eyes:"round",mouth:"open"},fx:[],pose:i=>{let e=Math.min(1,i/.22),t=Math.min(1,Math.max(0,(i-.2)/.22)),n=t*t*(3-2*t);return Object.assign(Mh(),{y:.1*Math.sin(Math.PI*t),sq:-.06*e*(1-t)+.05*t,ry:.2,t:[-.08*e+.2*n,.25*n-.1*e,.04],h:[.02,.1,.04],rh:[.7-.05*e+.15*n,.75*e-.3*n,.3+.35*n],re:[1,-1,0],lh:[-.62,.1+.2*n,.1]})}},{id:"present",face:{eyes:"round",mouth:"smile"},fx:["sparkR"],pose:zn(({S:i})=>({ry:.28,sq:.02*i(4),t:[0,.15,-.06],h:[-.04,.12,-.05+.04*i(2)],rh:[.84+.04*i(4),.46+.1*i(4),.4],re:[.8,-1,0],point:1,lh:[-.6,.14+.04*i(4),.14]}))}],T0=zn(({S:i})=>({tp:[0,-.12+.02*i(4),0],ry:.3,t:[.04,.1,-.08+.05*i(2)],sq:.015*i(4),h:[0,.1,.06-.05*i(2)],lh:[-.84,.36+.14*i(2),.12],rh:[.84,.36-.14*i(2),.3],le:[-1,-.6,0],re:[1,-.6,0],lf:[-.42,.12,0],rf:[.42,.12,.06],lfr:[0,-.5,0],rfr:[0,.5,0],lk:[-.7,.3,.8],rk:[.7,.3,.8]}));Eh.push({id:"surf",face:{eyes:"round",mouth:"open"},fx:[],pose:T0},{id:"surfcool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:T0});Eh.push({...Do.find(i=>i.id==="celebrating"),id:"win",props:[],fx:["sparkL","sparkR"]});var bd={happy:["#1e7ccb","#5ae1ff",1],excited:["#7b3fe4","#d9a6ff",5],laughing:["#0d8a7b","#8dffd8",3],winking:["#9a3bb5","#ffb0f2",1.5],cool:["#34507a","#7fd4ff",.7],thinking:["#6a43b5","#b9a5ff",.6],curious:["#4c5fd6","#a9c4ff",1.2],surprised:["#c4412f","#ffc2a0",6],angry:["#b3161f","#ff7a5c",4],sad:["#3f6180","#9cc3dd",.25],sleepy:["#2a3590","#8c93ff",.2],love:["#b0305f","#ffa6cd",1.2],celebrating:["#ad2fb3","#ffc4f4",5],working:["#14634f","#5dffc0",.8],charging:["#2a8a35","#b6ff8a",2]};var OM={happy:["#d96c00","#ffd65c"],excited:["#e0312b","#ffb13d"],laughing:["#c9940a","#ffe98a"],winking:["#c93a4a","#ffb487"],cool:["#70412a","#ffb35c"],thinking:["#8f3d4f","#ffb48f"],curious:["#b8641a","#ffd48a"],surprised:["#d1263b","#ffc27a"],angry:["#a80f12","#ff6a3c"],sad:["#75564a","#dcae8c"],sleepy:["#57264a","#e08a6a"],love:["#bf2350","#ffa3a0"],celebrating:["#c22a78","#ffc46b"],working:["#6b3a12","#ffb03a"],charging:["#55851f","#e2ff8a"]},ii={blue:{brand:"#00b6d6",skin:"#00b6d6",sheen:1,coat:.22,film:!0,sole:"#0a86b4",dark:"#141c2e",glow:"#0b3550",glowE:"#3fe3ff",shine:"#bff4ff",shineE:"#8fe9ff",frame:"#232c44",frame2:"#4a5878",screen:"#05222e",screenE:"#19b9e6",slate:"#5a6886",gold:"#ffab00",goldE:"#ff9500",hatA:"#1177c9",hatB:"#59c8ff",ink:"#8df5ff",mouth:"#8df5ff",halo:"#12d6ff",bounce:"#1d8fc4",rim:"#9feaff",shade:["#04062e","#040526"],rays:bd},orange:{brand:"#FF8303",skin:"#e87300",sheen:.2,coat:.1,film:!1,sole:"#a84a00",dark:"#26242a",glow:"#4a2006",glowE:"#ffa02e",shine:"#ffe9b0",shineE:"#ffc04d",frame:"#3a2f2a",frame2:"#6b5648",screen:"#2e1505",screenE:"#f08a19",slate:"#5c5a62",gold:"#ffb515",goldE:"#ff9500",hatA:"#e8391c",hatB:"#ff9a3c",ink:"#ffe68f",mouth:"#ffb84a",halo:"#ff9412",bounce:"#FF8303",rim:"#ffd9a0",shade:["#380306","#2a0206"],rays:Object.fromEntries(Object.entries(bd).map(([i,e])=>[i,[...OM[i],e[2]]]))}};var Qn=(i=0,e=0,t=0)=>new F(i,e,t),Sh=i=>new F(i[0],i[1],i[2]),Th=(i,e,t)=>i+(e-i)*t,zM=(i,e,t)=>i.map((n,s)=>Th(n,e[s],t)),Td=i=>1+2.2*(i-1)**3+1.2*(i-1)**2,kM=(i,e,t)=>new Xt().setFromEuler(new li(i,e,t)),Dr=2.6,Fi={a:.98,b:.71,c:.76},Nr={x:.755,y:.49,cy:-.02,n:3.2};function Qa(i,e,t,n,s=72){let r=new En(1,s,Math.round(s*.7)),o=r.attributes.position,a=r.attributes.normal,l=Qn();for(let c=0;c<o.count;c++){let h=o.getX(c),d=o.getY(c),u=o.getZ(c),f=(Math.abs(h/i)**n+Math.abs(d/e)**n+Math.abs(u/t)**n)**(-1/n);o.setXYZ(c,h*f,d*f,u*f);let y=(v,p)=>Math.sign(v)*Math.abs(v*f/p)**(n-1)/p;l.set(y(h,i),y(d,e),y(u,t)).normalize(),a.setXYZ(c,l.x,l.y,l.z)}return r}var Uo=(i,e)=>Fi.c*Math.max(0,1-Math.abs(i/Fi.a)**Dr-Math.abs(e/Fi.b)**Dr)**(1/Dr);function A0(i,e=1){let t=Math.cos(i),n=Math.sin(i),s=2/Nr.n;return[Math.sign(t)*Math.abs(t)**s*Nr.x*e,Math.sign(n)*Math.abs(n)**s*Nr.y*e]}function GM(){let t=[],n=[],s=[],r=[],o=Qn();for(let l=0;l<=24;l++)for(let c=0;c<=128;c++){let[h,d]=A0(c/128*Math.PI*2,l/24),u=d+Nr.cy,f=Uo(h,u);t.push(h,u,f+.012),n.push(h/(2*Nr.x)+.5,d/(2*Nr.y)+.5);let y=(v,p)=>Math.sign(v)*Math.abs(v/p)**(Dr-1)/p;if(o.set(y(h,Fi.a),y(u,Fi.b),y(f,Fi.c)).normalize(),s.push(o.x,o.y,o.z),l<24&&c<128){let v=l*129+c,p=v+128+1;r.push(v,p,v+1,p,p+1,v+1)}}let a=new $t;return a.setAttribute("position",new Ct(t,3)),a.setAttribute("normal",new Ct(s,3)),a.setAttribute("uv",new Ct(n,2)),a.setIndex(r),a}function Fo(i,e=48){return new Ls(i.map(([t,n])=>new Pe(t,n)),e)}function bh(i,e,t=!1,n=64){return new Si(new Hn(i.map(s=>Qn(...s)),t,"centripetal"),n,e,12,t)}function R0(i,e){let t=new Ve;return i.forEach((n,s)=>{let r=new _e(new En(e,16,12));if(r.position.set(...n),t.add(r),!s)return;let o=Qn(...i[s-1]),a=Qn(...n),l=new _e(new Mn(e,e,o.distanceTo(a),16));l.position.copy(o).lerp(a,.5),l.quaternion.setFromUnitVectors(Qn(0,1,0),a.clone().sub(o).normalize()),t.add(l)}),t}var No=(i,e)=>(i.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!0)}),i),wh=class{constructor(e,t,n,s,r,o=7){this.L=s,this.n=o,this.bones=[];for(let v=0;v<o;v++){let p=new go;p.name=`${e}_${v}`,p.position.y=-s*v/(o-1),t.add(p),this.bones.push(p)}let a=[],l=26,c=r(0),h=r(1);for(let v=0;v<=8;v++){let p=v/8*Math.PI/2;a.push([Math.max(1e-4,c*Math.sin(p)),c*Math.cos(p)])}for(let v=1;v<=l;v++)a.push([r(v/l),-s*v/l]);for(let v=1;v<=8;v++){let p=v/8*Math.PI/2;a.push([Math.max(1e-4,h*Math.cos(p)),-s-h*Math.sin(p)])}let d=Fo(a.reverse(),28),u=d.attributes.position,f=[],y=[];for(let v=0;v<u.count;v++){let p=Math.min(o-1.0001,Math.max(0,-u.getY(v)/s*(o-1))),x=Math.floor(p),_=p-x,w=_*_*(3-2*_);f.push(x,x+1,0,0),y.push(1-w,w,0,0)}d.setAttribute("skinIndex",new _r(f,4)),d.setAttribute("skinWeight",new Ct(y,4)),this.mesh=new ya(d,n),this.mesh.name=e,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),t.updateMatrixWorld(!0),this.mesh.bind(new _a(this.bones))}pose(e,t,n){let s=t.clone().sub(e),r=s.length(),o=s.clone().normalize(),a=n.clone().addScaledVector(o,-n.dot(o));a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize();let l=Math.sqrt(Math.max(0,(this.L/2)**2-(r/2)**2))*.95+.02,c=e.clone().lerp(t,.5).addScaledVector(a,l*1.7),h=Qn(),d=Qn(0,-1,0),u=new Xt,f=new Xt;for(let y=0;y<this.n;y++){let v=y/(this.n-1),p=1-v;this.bones[y].position.set(0,0,0).addScaledVector(e,p*p).addScaledVector(c,2*v*p).addScaledVector(t,v*v),h.set(0,0,0).addScaledVector(c,2*p).addScaledVector(e,-2*p).addScaledVector(t,2*v).addScaledVector(c,-2*v).normalize(),f.setFromUnitVectors(d,h),u.premultiply(f),d.copy(h),this.bones[y].quaternion.copy(u)}return d.clone()}};function ts(){let i={skin:new Ft({name:"skin",color:"#00b6d6",roughness:.4,clearcoat:.22,clearcoatRoughness:.35}),sole:new Ft({name:"sole",color:"#0a86b4",roughness:.6}),dark:new Ft({name:"dark",color:"#141c2e",roughness:.3,clearcoat:.8,clearcoatRoughness:.25}),glow:new kt({name:"glow",color:"#0b3550",emissive:"#3fe3ff",emissiveIntensity:1.1}),gold:new Ft({name:"gold",color:"#ffab00",roughness:.35,clearcoat:.5,emissive:"#ff9500",emissiveIntensity:.22}),red:new Ft({color:"#ff2f45",roughness:.25,clearcoat:.8,emissive:"#ff1030",emissiveIntensity:.15}),blue:new Ft({color:"#1496dd",roughness:.4,clearcoat:.4}),water:new Ft({color:"#3fd0ff",roughness:.1,clearcoat:1,emissive:"#1aa9f0",emissiveIntensity:.3}),slate:new Ft({color:"#5a6886",roughness:.45}),shine:new kt({color:"#bff4ff",emissive:"#8fe9ff",emissiveIntensity:.6}),screen:new kt({color:"#05222e",emissive:"#19b9e6",emissiveIntensity:.6}),frame:new kt({color:"#232c44",roughness:.7}),white:new kt({color:"#f4fbff",roughness:.5})},e=new Ve;e.name="Mascot";let t=new Ve;t.name="Rig",e.add(t);let n=(Z,Y,Q,E)=>{let M=new _e(Y,Q);return M.castShadow=M.receiveShadow=!0,E&&(M.name=E),Z.add(M),M},s=new Ve;s.name="Torso",t.add(s);let r=Qa(.43,.46,.39,2.25,56);{let Z=r.attributes.position;for(let E=0;E<Z.count;E++){let M=1-.2*(Z.getY(E)/.46);Z.setX(E,Z.getX(E)*M),Z.setZ(E,Z.getZ(E)*M)}r.computeVertexNormals();let Y=r.attributes.normal,Q=r.parameters.widthSegments+1;for(let E=0;E*Q<Y.count;E++){let M=E*Q,O=M+Q-1,ce=Qn().fromBufferAttribute(Y,M).add(Qn().fromBufferAttribute(Y,O)).normalize();Y.setXYZ(M,ce.x,ce.y,ce.z),Y.setXYZ(O,ce.x,ce.y,ce.z)}}let o=n(s,r,i.skin,"Body");o.position.y=.29;let a=Qn(0,.64,0),l=Qn(.3,.47,.02),c=Qn(.2,.06,.02),h=.3,d=.6,u=new Ve;u.name="Head",t.add(u);let f=new Ve;f.name="Skull",f.position.y=d,u.add(f);let y=n(f,Qa(Fi.a,Fi.b,Fi.c,Dr,96),i.skin,"Shell"),v=document.createElement("canvas");v.width=720,v.height=Math.round(720*650/1024);let p=v.getContext("2d",{willReadFrequently:!0}),x=new un(v);x.colorSpace=nn,x.generateMipmaps=!1,x.minFilter=ei;let _=new Ft({name:"face",color:"#020306",roughness:.3,specularIntensity:.45,emissive:"#ffffff",emissiveMap:x,emissiveIntensity:1}),w=n(f,GM(),_,"Screen");w.castShadow=!1;let b=[];for(let Z=0;Z<160;Z++){let[Y,Q]=A0(Z/160*Math.PI*2),E=Q+Nr.cy;b.push([Y,E,Uo(Y,E)+.004])}n(f,bh(b,.052,!0,320),i.skin,"Rim");let R=[];for(let Z of[-1,1]){let Y=new Ve;Y.name=Z<0?"Ear_L":"Ear_R",Y.position.set(Z*(Fi.a-.03),-.04,0),Y.rotation.z=-Z*Math.PI/2,f.add(Y),n(Y,Fo([[1e-4,-.06],[.3,-.06],[.335,-.02],[.335,.06],[.305,.105],[.25,.125],[1e-4,.125]]),i.dark);let Q=n(Y,new ci(.185,.03,16,56),i.glow);Q.rotation.x=Math.PI/2,Q.position.y=.125,n(Y,Fo([[1e-4,.155],[.09,.15],[.13,.12]].reverse()),i.dark);let E=new Ve;E.name=Z<0?"Antenna_L":"Antenna_R";let M=Z*.5;E.position.set(M,Fi.b*(1-Math.abs(M/Fi.a)**Dr)**(1/Dr)-.02,0),f.add(E),n(E,Fo([[1e-4,.09],[.045,.085],[.075,.04],[.1,-.02],[.1,-.06]].reverse()),i.dark),n(E,new Mn(.024,.028,.2,14),i.dark).position.y=.14,n(E,new En(.085,28,20),i.dark).position.y=.27,R.push({g:E,s:Z,base:-Z*.2,x:0,z:0,vx:0,vz:0})}let S={},g={},T={},D={};for(let Z of["l","r"]){let Y=Z==="l"?-1:1,Q=Z.toUpperCase();S[Z+"a"]=new wh("Arm_"+Q,t,i.skin,.56,K=>Th(.15,.132,K)),S[Z+"l"]=new wh("Leg_"+Q,t,i.skin,.34,K=>Th(.185,.155,K),5);let E=new Ve;E.name="Hand_"+Q,t.add(E),n(E,Qa(.17,.17,.145,2.2,32),i.skin).position.y=-.05,D[Z]=[];for(let K=0;K<3;K++){let le=new Ve;le.name=`Finger_${Q}${K}`,le.position.set((K-1)*.082,-.125,0),le.rotation.z=(K-1)*.16,n(le,new ki(.068,.05,8,18),i.skin).position.y=-.015,E.add(le),D[Z].push(le)}let M=n(E,new ki(.052,.08,8,18),i.skin,"Thumb_"+Q);M.position.set(-Y*.145,-.03,.02),M.rotation.z=-Y*.75,g[Z]=E;let O=new Ve;O.name="Foot_"+Q,t.add(O),n(O,Qa(.195,.125,.25,2.5,40),i.skin).position.z=.03,n(O,Qa(.135,.02,.18,2.3,32),i.sole).position.set(0,-.116,.03),T[Z]=O}let P,U={},X=(Z,Y,Q)=>{let E=new Ve;E.name="Prop_"+Z,Q(E),E.visible=!1,Y.add(E),U[Z]={g:E,k:0}};X("glasses",f,Z=>{let Q=["########################","########################",".##########..##########.",".##########..##########.","..########....########..","...######......######..."],E=new Set(["1,3","1,4","2,4","2,5","2,7","3,5","3,6","3,8","1,15","1,16","2,16","2,17","2,19","3,17","3,18","3,20"]),M=new qt(.062*1.01,.062*1.01,.07),O=[i.frame,i.shine];Q.forEach((ce,K)=>[...ce].forEach((le,te)=>{if(le!=="#")return;let I=(te-11.5)*.062,N=.24-K*.062,ee=new _e(M,O[E.has(`${K},${te}`)?1:0]);ee.castShadow=!0,ee.position.set(I,N,Uo(I,N)+.06),ee.rotation.y=Math.atan2(Uo(I-.02,N)-Uo(I+.02,N),.04),Z.add(ee)}))}),X("hat",f,Z=>{let Y=document.createElement("canvas");Y.width=16,Y.height=128;let Q=Y.getContext("2d"),E=new un(Y);E.colorSpace=nn,P=M=>{for(let O=0;O<5;O++)Q.fillStyle=O%2?M.hatB:M.hatA,Q.fillRect(0,O*25.6,16,26);E.needsUpdate=!0},P(ii.blue),n(Z,new Sa(.27,.6,40,1,!0),new Ft({map:E,roughness:.4,side:yn})).position.y=.3,n(Z,new En(.085,24,18),i.gold).position.y=.62,Z.position.set(.16,Fi.b-.05,.02),Z.rotation.z=-.2}),X("laptop",t,Z=>{n(Z,new pn(.96,.045,.56,4,.02),i.slate).position.set(0,.03,.78),n(Z,new pn(.86,.012,.28,2,.005),i.dark).position.set(0,.056,.74);let Q=new Ve;Q.position.set(0,.05,1.07),Q.rotation.x=.28,Z.add(Q),n(Q,new pn(.96,.54,.04,4,.02),i.slate).position.y=.27;let E=n(Q,new Cn(.88,.46),i.screen);E.position.set(0,.27,-.022),E.rotation.y=Math.PI}),X("cable",t,Z=>{n(Z,bh([[.18,.42,-.36],[.42,.42,-.52],[.72,.3,-.42],[.82,.12,-.15],[.66,.045,.06],[.9,.045,.3],[1.5,.045,.2],[2.1,.045,-.5]],.042,!1,120),i.dark);let Y=n(Z,new Mn(.09,.07,.16,24),i.dark);Y.position.set(.18,.42,-.36),Y.rotation.set(Math.PI/2,0,-.5)});let B=new Ve;B.name="FX",t.add(B);let L={},j=(Z,Y)=>{let Q=new Ve;Q.visible=!1,B.add(Q),L[Z]={g:Q,k:0,...Y(Q)}},$=(Z,Y,Q,E)=>M=>{let O=[-.55,0,.55].map(ce=>{let K=n(M,new ki(.04,.16,8,16),i.gold);K.receiveShadow=!1;let le=E+ce;return K.userData={ang:le},K.rotation.z=le-Math.PI/2,K});return M.position.set(Z,Y,Q),{tick(ce){O.forEach((K,le)=>{let te=(ce*1.5+le*.12)%1,I=.16+.12*te;K.position.set(Math.cos(K.userData.ang)*I,Math.sin(K.userData.ang)*I,0);let N=Math.sin(Math.PI*te)**.6;K.scale.setScalar(.35+.65*N)})}}};j("sparkL",$(-1.18,.42,.1,2.75)),j("sparkR",$(1.02,.72,.1,.75)),j("sparkPoint",$(1.12,-.42,.6,.5)),j("waves",Z=>{let Y=[0,1,2].map(Q=>{let E=.2+Q*.09,M=n(Z,new ci(E,.018,10,30,1.5),i.white);return M.rotation.z=Math.PI-.75,M});return Z.position.set(-1.12,.05,0),{tick(Q){Y.forEach((E,M)=>E.scale.setScalar(.85+.2*Math.sin(Q*9-M*1.2)))}}});let se=[],ue=(Z,Y)=>(se.push(Y),Z.add(Y),Y);j("question",Z=>{let Y=new Ve;Y.add(new _e(bh([[-.14,.2,0],[-.1,.32,0],[.02,.37,0],[.14,.3,0],[.15,.18,0],[.04,.08,0],[0,-.04,0]],.05)));for(let[Q,E,M]of[[-.14,.2,.05],[0,-.04,.05],[0,-.17,.062]]){let O=new _e(new En(M,20,16));O.position.set(Q,E,0),Y.add(O)}return ue(Z,No(Y,i.gold)),Z.position.set(.98,.82,.1),{tick(Q){Y.position.y=.05*Math.sin(Q*2.5),Y.userData.rz=-.15+.15*Math.sin(Q*1.8)}}}),j("exclaim",Z=>{let Y=new Ve;Y.add(new _e(Fo([[1e-4,-.02],[.04,0],[.055,.06],[.1,.36],[.085,.42],[1e-4,.45]],28)));let Q=new _e(new En(.065,20,16));return Q.position.y=-.13,Y.add(Q),ue(Z,No(Y,i.gold)),Z.position.set(1.02,.72,.1),{tick(E){let M=E*1.5%1;Y.scale.setScalar(1+.2*Math.exp(-M*5)*Math.cos(M*20)),Y.userData.rz=-.28+.06*Math.sin(E*20)*Math.exp(-M*4)}}}),j("star",Z=>{let Y=new ni;Y.moveTo(0,.26);for(let[M,O,ce,K]of[[.04,.04,.2,0],[.04,-.04,0,-.26],[-.04,-.04,-.2,0],[-.04,.04,0,.26]])Y.quadraticCurveTo(M,O,ce,K);let Q=new _e(new hs(Y,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4})),E=new Ve;return Q.position.z=-.02,E.add(Q),ue(Z,No(E,i.gold)),Z.position.set(1.2,.55,.15),{tick(M){let O=M*.7%1;E.scale.setScalar(.25+.8*Math.sin(Math.PI*O)),E.userData.rz=O*1.5}}}),j("cloud",Z=>{let Y=[];for(let E=0;E<80;E++){let M=E/80*Math.PI*2,O=.2+.065*Math.abs(Math.sin(M*2.5));Y.push([Math.cos(M)*O*1.15,Math.sin(M)*O,0])}let Q=new Ve;return Q.add(new _e(bh(Y,.026,!0,160))),Q.add(R0([[-.16,-.22,0],[-.24,-.32,0]],.026)),ue(Z,No(Q,i.white)),Z.position.set(1.02,.8,.1),{tick(E){Q.scale.setScalar(1+.1*Math.sin(E*7)),Q.position.x=.015*Math.sin(E*31)}}}),j("tear",Z=>{let Y=[0,1].map(Q=>{let E=n(Z,Fo([[1e-4,-.075],[.04,-.068],[.066,-.035],[.07,0],[.045,.06],[.02,.11],[1e-4,.16]],24),i.water);return E.userData.i=Q,E});return{head:!0,tick(Q){Y.forEach((E,M)=>{let O=(Q/2+M*.5)%1,ce=M?-.37:.37,K=-.08-.42*O*O;E.position.set(ce,K,Uo(ce,K)+.06-.02*O),E.scale.setScalar(O<.2?O/.2:Math.max(.001,1-Math.max(0,(O-.85)/.15)))})}}}),j("zzz",Z=>{let Y=[0,1,2].map(()=>ue(Z,No(R0([[-.1,.11,0],[.1,.11,0],[-.1,-.11,0],[.1,-.11,0]],.032),i.gold)));return Z.position.set(.6,.5,.1),{tick(Q){Y.forEach((E,M)=>{let O=(Q/4+M/3)%1;E.position.set(.55*O+.06*Math.sin(O*9),.95*O,0),E.scale.setScalar((.5+.75*O)*Math.min(1,O*6,(1-O)*5)),E.userData.rz=-.2+.2*Math.sin(O*8)})}}}),j("hearts",Z=>{let Y=new ni;Y.moveTo(0,-.2),Y.bezierCurveTo(-.34,.04,-.2,.3,0,.12),Y.bezierCurveTo(.2,.3,.34,.04,0,-.2);let Q=new hs(Y,{depth:.06,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:6,curveSegments:20});Q.translate(0,0,-.03);let E=[0,1,2,3].map(()=>{let M=new Ve;return M.add(new _e(Q)),ue(Z,No(M,i.red))});return{tick(M){E.forEach((O,ce)=>{let K=(M/4+ce/4)%1,le=ce%2?-1:1;O.position.set(le*(1+.14*Math.sin(K*8+ce)),.25+1*K,.15),O.scale.setScalar((.55+ce%3*.2)*Math.min(1,K*6,(1-K)*5)),O.userData.rz=le*-.25+.2*Math.sin(K*9)})}}}),j("confetti",Z=>{let Q=["#ffab00","#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ff7a1a"],E=new Vn(new ki(.026,.06,4,10),new kt({roughness:.4}),70);E.frustumCulled=!1,Z.add(E);let M=Array.from({length:70},(ce,K)=>{let le=te=>{let I=Math.sin(K*127.1+te*311.7)*43758.5;return I-Math.floor(I)};return E.setColorAt(K,new Ue(Q[K%Q.length])),[le(1),le(2),le(3),le(4)]}),O=new Zt;return{ground:!0,tick(ce){M.forEach(([K,le,te,I],N)=>{let ee=(ce/4*(1+N%2)+I)%1,C=K*6.283,re=.8+1.1*le;O.position.set(Math.cos(C)*re+.1*Math.sin(ce*3+N),3-3*ee,Math.sin(C)*re*.8),O.rotation.set(ce*3*(te+.3)+N,ce*2+N,ce*4*le),O.scale.setScalar(Math.min(1,ee*8,(1-ee)*8)),O.updateMatrix(),E.setMatrixAt(N,O.matrix)}),E.instanceMatrix.needsUpdate=!0}}}),B.traverse(Z=>{Z.castShadow=Z.receiveShadow=!1});let ie=["y","x","rx","ry","rz","sq","point"],oe=["t","tp","h","hp","le","re","lf","rf","lfr","rfr","lk","rk"],me=Do[0],ke=me.face,Je=0,ae=null,Ee=1,Fe=9,Oe=0,Ie=0,je=2,yt={x:0,y:0},He={x:0,y:0},Qe=0,tt=null,he="",Me=new Xt;function Le(Z){t.position.set(Z.x,Z.y,0),t.rotation.set(Z.rx,Z.ry+Qe,Z.rz);let Y=Z.sq+Oe;t.scale.set(1-Y*.55,1+Y,1-Y*.55),s.position.set(Z.tp[0],h+Z.tp[1],Z.tp[2]),s.rotation.set(...Z.t),s.updateMatrix(),u.position.copy(a).applyMatrix4(s.matrix).add(Sh(Z.hp)),u.rotation.set(Z.h[0]+He.y,Z.h[1]+He.x,Z.h[2]),u.updateMatrix()}let Ge=(Z,Y)=>{let Q=Sh(Z);return Y==="t"&&Q.applyMatrix4(s.matrix),Y==="h"&&Q.add(Qn(0,d,0)).applyMatrix4(u.matrix),Q};function Te(Z){for(let Y of["l","r"]){let Q=Y==="l"?-1:1,E=Qn(l.x*Q,l.y,l.z).applyMatrix4(s.matrix),M=Z[Y+"hw"],ce=S[Y+"a"].pose(E,M,Sh(Z[Y+"e"])).clone().negate(),K=M.clone().sub(E).setY(0).add(Qn(0,0,.6)).normalize(),le=ce.clone().cross(K);le.lengthSq()<1e-4&&le.set(1,0,0),le.normalize();let te=le.clone().cross(ce).normalize();g[Y].quaternion.setFromRotationMatrix(new Lt().makeBasis(le,ce,te)),g[Y].position.copy(M);let I=Y==="r"?Z.point:0;D[Y].forEach((C,re)=>C.scale.set(1,re===0&&I?1+1.5*I:1-.3*I,1)),T[Y].position.set(...Z[Y+"f"]),T[Y].rotation.set(...Z[Y+"fr"],"YXZ"),T[Y].updateMatrix();let N=Qn(c.x*Q,c.y,c.z).applyMatrix4(s.matrix),ee=Qn(0,.03,-.06).applyMatrix4(T[Y].matrix);S[Y+"l"].pose(N,ee,Sh(Z[Y+"k"]))}}let We=(Z,Y)=>(Z.lhw=Ge(Z.lh,Z.lhs),Z.rhw=Ge(Z.rh,Z.rhs),Z);function Ye(Z){let Y={x:u.rotation.z*1,z:u.rotation.x*1,y:t.position.y};for(let Q of R){Q.px??=Y.x,Q.pz??=Y.z,Q.py??=Y.y,Q.vx+=-(Y.x-Q.px)*26-Q.x*160*Z,Q.vz+=-(Y.z-Q.pz)*26-Q.z*160*Z-(Y.y-Q.py)*8;let E=Math.exp(-6*Z);Q.vx*=E,Q.vz*=E,Q.x=Co.clamp(Q.x+Q.vx*Z,-.6,.6),Q.z=Co.clamp(Q.z+Q.vz*Z,-.6,.6),Q.px=Y.x,Q.pz=Y.z,Q.py=Y.y,Q.g.rotation.set(Q.z,0,Q.base+Q.x)}}let it={ink:new Ue,mouth:new Ue,halo:new Ue},pt=[[i.skin.color,"skin"],[i.sole.color,"sole"],[i.dark.color,"dark"],[i.slate.color,"slate"],[i.gold.color,"gold"],[i.gold.emissive,"goldE"],[i.glow.color,"glow"],[i.glow.emissive,"glowE"],[i.frame.color,"frame"],[i.shine.color,"shine"],[i.shine.emissive,"shineE"],[i.screen.color,"screen"],[i.screen.emissive,"screenE"],[it.ink,"ink"],[it.mouth,"mouth"],[it.halo,"halo"]].map(([Z,Y])=>({c:Z,key:Y,from:new Ue,to:new Ue})),Ze=1,W,Ut=!1,dt=Z=>{for(let Y of pt)Y.c.lerpColors(Y.from,Y.to,Z)},rt={theme(Z,Y=!1){let Q=ii[Z];W=Q.brand,Ze=Y?1:0,P(Q),i.skin.specularIntensity=Q.sheen,i.skin.clearcoat=Q.coat,i.skin.toneMapped!==Q.film&&(i.skin.toneMapped=Q.film,i.skin.needsUpdate=!0);for(let E of pt)E.from.copy(E.c),E.to.set(Q[E.key]);Y&&dt(1)},object:e,emotions:Do,pickables:[y,w,o],head:u,get emotion(){return me.id},set(Z,Y=!1){let Q=Do.find(E=>E.id===Z)??Eh.find(E=>E.id===Z);Q&&(ae=Y?null:tt,Ee=Y?1:0,Fe=Y?9:0,me=Q,Je=0,Y?ke=me.face:Ie-=1.3)},talk(Z){Ut=Z},still(){Oe=Ie=0},poke(){Ie+=Ie>0?2:3.2,je=.01},twirl(){rt.twirling||(rt.twirling=1e-4)},lookAt(Z,Y){yt.x=Z,yt.y=Y},update(Z,Y){if(Z=Math.min(Math.max(Z,0),.05),Je+=Z,Fe+=Z,Ee=Math.min(1,Ee+Z/.6),Ie+=-Oe*190*Z,Ie*=Math.exp(-7*Z),Oe=Co.clamp(Oe+Ie*Z,-.22,.22),rt.twirling){rt.twirling=Math.min(1,rt.twirling+Z/.9);let le=rt.twirling;Qe=le*le*(3-2*le)*Math.PI*2,le>=1&&(rt.twirling=0,Qe=0)}Ze<1&&(Ze=Math.min(1,Ze+Z/.5),dt(Ze*Ze*(3-2*Ze)));let Q=me.id==="sleepy"?0:1,E=1-Math.exp(-6*Z);He.x+=(yt.x*.28*Q-He.x)*E,He.y+=(yt.y*.16*Q-He.y)*E;let M=me.pose(Je);if(ae&&Ee<1){let le=Td(Ee),te={...M};for(let I of ie)te[I]=Th(ae[I],M[I],le);for(let I of oe)te[I]=zM(ae[I],M[I],le);Le(te),We(M);for(let I of["lhw","rhw"]){te[I]=ae[I].clone().lerp(M[I],le);let N=Math.sin(Math.PI*Ee);te[I].x+=(I==="lhw"?-1:1)*.16*N,te[I].z+=.14*N}Te(te),tt=te}else Le(M),We(M),Te(M),tt=M;Ye(Z);for(let[le,te]of[...Object.entries(U),...Object.entries(L)]){let I=(me.props??[]).includes(le)||(me.fx??[]).includes(le);te.k=Co.clamp(te.k+Z*(I?Fe>.2?3.2:0:-7),0,1),te.g.visible=te.k>0,te.g.scale.setScalar(Math.max(.001,I?Td(te.k):te.k)),te.tick&&te.g.visible&&te.tick(Je)}if(B.position.copy(f.position).applyMatrix4(u.matrix),B.quaternion.identity(),L.tear.g.quaternion.copy(u.quaternion),L.confetti.g.position.copy(B.position).negate(),Y){e.updateMatrixWorld(!0);for(let le of se)le.parent.getWorldQuaternion(Me).invert(),le.quaternion.copy(Me).multiply(Y.quaternion).multiply(kM(0,0,le.userData.rz??0))}let O=1,ce=1;if(Fe<.13?O=ce=1-Fe/.13:(ke!==me.face&&(ke=me.face),Fe<.4&&(O=ce=Td((Fe-.13)/.27))),je-=Z,je<0){let le=-je/.16;le>=1?je=1.8+Math.random()*3:["round","big","angry","focus","wink"].includes(ke.eyes)&&(O*=Math.abs(1-2*le))}let K=ke.look??[0,0];we({t:Je,eye:O,mouth:ce,gx:K[0]+He.x/.28*34,gy:K[1]+He.y/.16*24})},resetFace(){he=""},async exportGLB(){let Z=me.id,Y=[t,s,u,...R.map(te=>te.g),...Object.values(g),...Object.values(T),...D.r,...Object.values(S).flatMap(te=>te.bones)],Q=[],E=24,M=4*E;Oe=Ie=0,Qe=0,He.x=He.y=0,yt.x=yt.y=0,rt.twirling=0;for(let te of Do){rt.set(te.id,!0);let I=Y.map(()=>({p:[],q:[],s:[]})),N=[];for(let C=0;C<M;C++)rt.update(1/E);for(let C=0;C<=M;C++)C&&rt.update(1/E),N.push(C/E),Y.forEach((re,ne)=>{let xe=I[ne];xe.p.push(...re.position.toArray()),xe.q.push(...re.quaternion.toArray()),xe.s.push(...re.scale.toArray())});let ee=Y.flatMap((C,re)=>{let ne=[new nr(C.name+".quaternion",N,I[re].q),new ir(C.name+".position",N,I[re].p)];return(C===t||D.r.includes(C))&&ne.push(new ir(C.name+".scale",N,I[re].s)),ne});Q.push(new Na(te.name,4,ee))}rt.set("happy",!0),rt.update(.001);let O=[B,...Object.values(U).map(te=>te.g)],ce=O.map(te=>te.visible);O.forEach(te=>{te.visible=!1});let K=i.skin.color.clone();i.skin.color.set(W);let le=await new vh().parseAsync(e,{binary:!0,onlyVisible:!0,animations:Q});return i.skin.color.copy(K),O.forEach((te,I)=>{te.visible=ce[I]}),rt.set(Z,!0),le}};function we(Z){Z.ink="#"+it.ink.getHexString(),Z.mouthInk="#"+it.mouth.getHexString(),Z.halo="#"+it.halo.getHexString();let Y=Ut?{...ke,mouth:"open"}:ke;Ut&&(Z.mouth*=.22+.5*Math.abs(Math.sin(Z.t*11))+.28*Math.abs(Math.sin(Z.t*6.3)));let Q=[Z.ink,Y.eyes,Y.mouth,Z.eye.toFixed(2),Z.mouth.toFixed(2),Z.gx.toFixed(0),Z.gy.toFixed(0),/laugh|gasp|sleep/.test(ke.mouth)||/heart|battery/.test(ke.eyes)?Z.t.toFixed(2):""].join();Q!==he&&(he=Q,S0(p,Y,Z),x.needsUpdate=!0)}return rt.theme("blue",!0),tt=We(Object.assign(Mh())),rt}var Rh=class extends On{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new qt;e.deleteAttribute("uv");let t=new kt({side:Wn}),n=new kt,s=new us(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new _e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Vn(e,n,6),a=new Zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new _e(e,Oo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new _e(e,Oo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new _e(e,Oo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new _e(e,Oo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new _e(e,Oo(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new _e(e,Oo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Oo(i){return new La({color:0,emissive:16777215,emissiveIntensity:i})}var mn=null,el=null,wd=0,VM=700;function C0(){mn=new xh({antialias:!0,alpha:!0,canvas:document.createElement("canvas")}),mn.setPixelRatio(1),mn.setSize(2,2,!1),mn.debug.checkShaderErrors=!1,mn.toneMapping=Ba,mn.shadowMap.enabled=!0,mn.shadowMap.type=wr;let i=new Rh,e=new Io(mn);el=e.fromScene(i,.04).texture,i.dispose(),e.dispose(),mn.setScissorTest(!0)}function P0(i,e,t,n){mn||C0(),i.environment??=el;let s=mn.domElement;(s.width<t||s.height<n)&&mn.setSize(Math.max(s.width,t),Math.max(s.height,n),!1),mn.setViewport(0,0,t,n),mn.setScissor(0,0,t,n),mn.setClearColor(0,0),mn.clear(),mn.render(i,e);let r=document.createElement("canvas");return r.width=t,r.height=n,r.getContext("2d").drawImage(s,0,s.height-n,t,n,0,0,t,n),r.toDataURL("image/png")}function Oi(i){mn||C0(),wd++;let e=i.getContext("2d"),t=1,n=!1,s=!1,r=null,o={env:el,setPixelRatio(a){t=a},setSize(a,l){let c=Math.round(a*t),h=Math.round(l*t);i.width!==c&&(i.width=c),i.height!==h&&(i.height=h)},render(a,l){if(r=[a,l],!n||s)return;let c=i.width,h=i.height,d=mn.domElement;(d.width<c||d.height<h)&&mn.setSize(Math.max(d.width,c),Math.max(d.height,h),!1),mn.setViewport(0,0,c,h),mn.setScissor(0,0,c,h),mn.render(a,l),e.clearRect(0,0,c,h),e.drawImage(d,0,d.height-h,c,h,0,0,c,h)},softStart(a,l){let c=[];a.traverse(f=>{f.visible||(c.push(f),f.visible=!0)});let h=mn.compileAsync(a,l);c.forEach(f=>{f.visible=!1});let d=()=>{s||n||(n=!0,clearTimeout(u),r&&o.render(...r))},u=setTimeout(d,VM);h.then(d,d)},get ready(){return n},dispose(){s||(s=!0,--wd||setTimeout(()=>{!wd&&mn&&(el.dispose(),mn.dispose(),mn=el=null)},2e3))}};return o}var I0=(i,e,t)=>Math.max(e,Math.min(t,i)),L0=34;function D0(i){let e=new Ve,t=new Ve,n=new Ve,s=new Ve;e.add(t),t.add(n),n.add(s),i.object.position.y=-1.15,s.position.y=1.15,s.add(i.object);let r=0,o=0,a=0,l=0,c=0,h=0,d=1,u=null,f=null,y=!1,v=null,p={x:0,y:0},x=0,_=0,w=[];function b(S){o=Math.sqrt(2*L0*Math.max(.05,S)),y=!0,l+=7}let R={root:e,mascot:i,get airborne(){return y},hop(S=.45,g){if(y){u=[S,g];return}l-=5,f=g??null,setTimeout(()=>b(S),70)},jump(S="celebrating"){y||(i.set("leap"),l-=6,f=S,h=1e-4,d=Math.random()<.5?-1:1,setTimeout(()=>b(1.25),90))},enter(S="wave",g=6){r=g,o=0,y=!0,f=S,i.set("leap",!0)},say(S){c=Math.max(c,S/1e3)},hush(){c=0},mood(S){y?f=S:i.set(S)},face(S){_=S},look(S,g){v=S==null?null:{x:S,y:g}},pointer(S,g){p.x=S,p.y=g},poke(){i.poke(),l+=4},onLand(S){w.push(S)},update(S,g){if(y&&(o-=L0*S,r+=o*S,h&&(h=Math.min(1,h+S/.62)),r<=0&&o<0&&(r=0,y=!1,l-=Math.min(16,4+Math.abs(o)*.75),o=0,h=0,f&&(i.set(f),f=null),i.poke(),w.forEach(X=>X()),u))){let[X,B]=u;u=null,R.hop(X,B)}l+=-a*260*S,l*=Math.exp(-11*S),a=I0(a+l*S,-.3,.3);let T=y?I0(o/40,-.08,.12):0,D=a+T;t.position.y=r,n.scale.set(1-D*.5,1+D,1-D*.5);let P=h?h*h*(3-2*h):0;x+=(_-x)*(1-Math.exp(-6*S)),s.rotation.set(0,x+d*P*Math.PI*2,0),c=Math.max(0,c-S),i.talk(c>0);let U=v??p;i.lookAt(U.x,U.y),i.update(S,g)}};return R}var Rd=(i,e,t)=>Math.max(e,Math.min(t,i)),N0=["laughing","love","surprised","winking"];function Ur(i){let s=Math.tan(11*Math.PI/180),r=Math.max((3.55- -.3)/(2*s),2.9/(2*s*i.aspect)),o=(3.55+-.3)/2;i.position.set(0,o+.6,r),i.lookAt(0,o,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}function WM(i,{theme:e="orange",still:t=!1,onTap:n}={}){let s=ii[e],r=Oi(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let o=new On;o.environment=r.env,o.environmentIntensity=.55;let a=new Tn("#ffffff",2.1),l=new Tn(s.rim,1.1);a.position.set(-1.6,7,4.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=8,a.shadow.normalBias=.03,a.shadow.bias=-4e-4,Object.assign(a.shadow.camera,{left:-3,right:3,top:4,bottom:-2,near:1,far:16}),l.position.set(3,4,-4),o.add(new jn("#ffffff","#ffd2a8",.85),a,l);let c=new _e(new Ps(2.2,48),new br({color:"#5a3a24",opacity:.16}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,o.add(c);let h=ts();h.theme(e,!0),h.object.traverse(B=>{B.isMesh&&(B.castShadow=!0)});let d=D0(h);o.add(d.root);let u=new sn(22,1,.1,60);function f(){let B=i.clientWidth,L=i.clientHeight;!B||!L||(r.setSize(B,L,!1),u.aspect=B/L,Ur(u))}let y=B=>{let L=i.getBoundingClientRect();L.width&&d.pointer(Rd((B.clientX-(L.left+L.width/2))/600,-1,1),Rd((B.clientY-(L.top+L.height*.35))/500,-1,1))},v=new Tr,p=new Pe,x=0,_=B=>{let L=i.getBoundingClientRect();if(p.set((B.clientX-L.left)/L.width*2-1,1-(B.clientY-L.top)/L.height*2),v.setFromCamera(p,u),!v.intersectObjects(h.pickables,!0).length)return;let j=h.emotion;d.poke(),d.hop(.35,N0[x++%N0.length]),setTimeout(()=>{h.emotion!==j&&d.mood(j)},1600),n?.()};addEventListener("pointermove",y),i.addEventListener("click",_);let w=0,b=!1,R=0,S=!1,g=!0,T=B=>{d.update(B,u),o.updateMatrixWorld(!0)},D=B=>{let L=Rd((B-w)/1e3,0,.05);w=B,r.ready&&T(L),r.render(o,u),b&&(R=requestAnimationFrame(D))},P=()=>{let B=g&&!S&&!document.hidden&&!t;B!==b&&(b=B,cancelAnimationFrame(R),B&&(w=performance.now(),R=requestAnimationFrame(D)))},U=new ResizeObserver(()=>{f(),r.render(o,u)}),X=new IntersectionObserver(B=>{g=B[B.length-1].isIntersecting,P()});return f(),h.set("happy",!0),h.still(),T(0),r.render(o,u),r.softStart(o,u),U.observe(i),X.observe(i),document.addEventListener("visibilitychange",P),P(),{mood:B=>d.mood(B),say:B=>d.say(B),hush:()=>d.hush(),hop:(B,L)=>d.hop(B,L),jump:B=>d.jump(B),enter:B=>{if(t){d.mood(B??"wave");return}d.enter(B)},look:(B,L)=>d.look(B,L),face:B=>d.face(B),pause(B){S=B,P()},get ready(){return r.ready},get emotion(){return h.emotion},destroy(){g=!1,P(),U.disconnect(),X.disconnect(),document.removeEventListener("visibilitychange",P),removeEventListener("pointermove",y),i.removeEventListener("click",_),o.traverse(B=>{B.geometry?.dispose();for(let L of[B.material].flat())L?.dispose?.()}),r.dispose()}}}var Ad={brightness:0,damaged:!1,pressed:!1,highlight:!1,legHighlight:null};function U0(i,e){let t=e.length;for(let s=0;s<t;s++){let r=s,o=Math.abs(i[s][s]);for(let c=s+1;c<t;c++){let h=Math.abs(i[c][s]);h>o&&(o=h,r=c)}if(!(o>1e-30))return null;r!==s&&([i[s],i[r]]=[i[r],i[s]],[e[s],e[r]]=[e[r],e[s]]);let a=i[s],l=a[s];for(let c=s+1;c<t;c++){let h=i[c][s]/l;if(h===0)continue;let d=i[c];for(let u=s;u<t;u++)d[u]-=h*a[u];e[c]-=h*e[s]}}let n=new Float64Array(t);for(let s=t-1;s>=0;s--){let r=e[s],o=i[s];for(let a=s+1;a<t;a++)r-=o[a]*n[a];n[s]=r/o[s]}for(let s=0;s<t;s++)if(!Number.isFinite(n[s]))return null;return n}var F0={red:{vf:1.9,n:2,Rs:10},yellow:{vf:2,n:2,Rs:10},green:{vf:2.1,n:2,Rs:10},blue:{vf:3,n:2.6,Rs:12},white:{vf:3,n:2.6,Rs:12}},tl=Object.fromEntries(Object.keys(F0).map(i=>{let{vf:e,n:t,Rs:n}=F0[i],s=.02/(Math.exp((e-.02*n)/(t*.02585))-1);return[i,{Is:s,n:t,Rs:n}]}));function Cd(i){return i>5e-5?Math.min(1,Math.sqrt(i/.02)):0}function O0(i,e,t,n){let s=t*Math.log(t/(Math.SQRT2*n));if(i>s&&Math.abs(i-e)>2*t){if(e>0){let r=1+(i-e)/t;return{v:r>0?e+t*Math.log(r):s,limited:!0}}return{v:t*Math.log(i/t),limited:!0}}return{v:i,limited:!1}}function H0(i,e,t){let s=i/t;if(s>40){let o=Math.exp(40);return{i:e*(o*(1+s-40)-1),g:e*o/t}}let r=Math.exp(s);return{i:e*(r-1),g:e*r/t}}function B0(i,e,t,n,s){let r=[];for(let o of i){if(s[o.id])continue;let a=e[o.id];if(a)if(o.kind==="led")n[o.id]=a.current>.05?(n[o.id]??0)+t:0,n[o.id]>=.1-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}));else if(o.kind==="resistor"){let l=a.power>(o.ratingW??.25);n[o.id]=Math.max(0,(n[o.id]??0)+(l?t:-t)),n[o.id]>=.5-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"burn"}))}else o.kind==="capacitor"&&o.polarized&&(a.voltage<-1||a.voltage>o.ratedVolts)&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}))}return r}var G0=1e-12,Ho=.001,Ah=1e12,V0=1,XM=100,k0=1e-6,Ch=i=>i+"#j",W0=.25,X0=.001,Ph=1e-9,nl=class{specs;index=new Map;nets=[];sources=[];_time=0;vj=new Map;h=Ph;capVolts={};damaged={};heat={};constructor(e,t){this.specs=e.map(o=>({...o})),t&&(this._time=t.time,this.capVolts={...t.capVolts},this.damaged={...t.damaged},this.heat={...t.heat});let n=[],s=o=>{n.includes(o)||n.push(o)},r=this.specs.find(o=>o.kind==="battery");r&&r.kind==="battery"&&s(r.neg);for(let o of this.specs)for(let a of Pd(o))s(a);for(let o of this.specs)o.kind==="led"&&s(Ch(o.id));this.nets=n,n.slice(1).forEach((o,a)=>this.index.set(o,a));for(let o of this.specs)o.kind==="battery"&&o.internalOhms<=0&&this.sources.push(o.id)}get time(){return this._time}set(e,t){let n=this.specs.find(s=>s.id===e);if(!n)throw new Error(`circuit: no element "${e}"`);t.closed!==void 0&&n.kind==="switch"&&(n.closed=t.closed),t.ohms!==void 0&&n.kind==="resistor"&&(n.ohms=t.ohms)}getState(){return{time:this._time,capVolts:{...this.capVolts},damaged:{...this.damaged},heat:{...this.heat}}}solve(){this.h=Ph;let{x:e,converged:t}=this.operatingPoint();return this.snapshot(e,t,[])}step(e){let t=Math.min(Math.max(e,0),W0),n=Math.max(1,Math.ceil(t/X0-1e-9)),s=[],r=new Float64Array(0),o=!0,a={};for(let c=0;c<n;c++){this.h=t/n||Ph;let h=this.operatingPoint();r=h.x,o&&=h.converged;let d=this.states(r);for(let u of this.specs)u.kind==="capacitor"&&(a[u.id]=d[u.id]);for(let u of this.specs)u.kind==="capacitor"&&!this.damaged[u.id]&&(this.capVolts[u.id]=d[u.id].voltage);s.push(...B0(this.specs,d,this.h,this.heat,this.damaged)),this._time+=t/n}this.h=Ph;let l=this.snapshot(r,o,s);for(let[c,h]of Object.entries(a))l.elements[c].damaged||(l.elements[c]={...h,damaged:!1});return l}operatingPoint(){let e=new Map(this.vj),t=this.newton(0);if(t)return{x:t,converged:!0};this.vj=new Map(e);let n=null;for(let s=.001;s>=1e-11&&(n=this.newton(s),!!n);s/=10);if(n){let s=this.newton(0);if(s)return{x:s,converged:!0}}return this.vj=e,{x:new Float64Array(this.index.size+this.sources.length),converged:!1}}newton(e){let t=this.index.size,n=t+this.sources.length;if(!n)return new Float64Array(0);let s=null;for(let r=0;r<XM;r++){let o={G:Array.from({length:n},()=>new Float64Array(n)),rhs:new Float64Array(n)};for(let h=0;h<t;h++)o.G[h][h]+=G0+e;for(let h of this.specs)this.stamp(o,h);let a=U0(o.G,o.rhs);if(!a)return null;let l=!1;for(let h of this.specs){if(h.kind!=="led"||this.damaged[h.id])continue;let d=tl[h.color],u=d.n*.02585,f=this.vj.get(h.id)??0,y=this.at(a,h.anode)-this.at(a,Ch(h.id)),v=O0(y,f,u,d.Is);(v.limited||Math.abs(v.v-f)>k0)&&(l=!0),this.vj.set(h.id,v.v)}let c=s===null;if(s){for(let h=0;h<n;h++)if(Math.abs(a[h]-s[h])>k0*(1+Math.abs(a[h]))){c=!0;break}}if(!l&&!c||!l&&!this.specs.some(h=>h.kind==="led"))return a;s=a}return null}at(e,t){let n=this.row(t);return n>=0?e[n]:0}row(e){return this.index.get(e)??-1}conductance(e,t,n,s){let r=this.row(t),o=this.row(n);r>=0&&(e.G[r][r]+=s),o>=0&&(e.G[o][o]+=s),r>=0&&o>=0&&(e.G[r][o]-=s,e.G[o][r]-=s)}current(e,t,n,s){let r=this.row(t),o=this.row(n);r>=0&&(e.rhs[r]-=s),o>=0&&(e.rhs[o]+=s)}stamp(e,t){if(this.damaged[t.id]){let[n,s]=Pd(t);this.conductance(e,n,s,1/Ah);return}switch(t.kind){case"capacitor":{let n=t.farads/this.h;this.conductance(e,t.pos,t.neg,n),this.current(e,t.neg,t.pos,n*(this.capVolts[t.id]??0));break}case"resistor":this.conductance(e,t.a,t.b,1/Math.max(t.ohms,Ho));break;case"wire":this.conductance(e,t.a,t.b,1/Ho);break;case"switch":this.conductance(e,t.a,t.b,1/(t.closed?Ho:Ah));break;case"battery":{if(t.internalOhms>0)this.conductance(e,t.pos,t.neg,1/t.internalOhms),this.current(e,t.neg,t.pos,t.volts/t.internalOhms);else{let n=this.index.size+this.sources.indexOf(t.id),s=this.row(t.pos),r=this.row(t.neg);s>=0&&(e.G[s][n]+=1,e.G[n][s]+=1),r>=0&&(e.G[r][n]-=1,e.G[n][r]-=1),e.rhs[n]+=t.volts}break}case"led":{let n=tl[t.color],s=n.n*.02585,r=Ch(t.id),o=this.vj.get(t.id)??0,{i:a,g:l}=H0(o,n.Is,s);this.conductance(e,t.anode,r,l),this.current(e,t.anode,r,a-l*o),this.conductance(e,r,t.cathode,1/n.Rs);break}default:break}}snapshot(e,t,n){let s={};for(let a of this.nets)a.includes("#")||(s[a]=this.at(e,a));let r=this.states(e),o=!1;for(let a of this.specs)a.kind==="battery"&&r[a.id].current>V0&&(o=!0);return{time:this._time,voltages:s,elements:r,events:n,shortCircuit:o,converged:t}}states(e){let t=s=>this.at(e,s),n={};for(let s of this.specs){let r=0,o=0,a=!!this.damaged[s.id];if(a){let[c,h]=Pd(s);o=t(c)-t(h),r=o/Ah}else switch(s.kind){case"capacitor":o=t(s.pos)-t(s.neg),r=s.farads/this.h*(o-(this.capVolts[s.id]??0));break;case"resistor":o=t(s.a)-t(s.b),r=o/Math.max(s.ohms,Ho);break;case"wire":o=t(s.a)-t(s.b),r=o/Ho;break;case"switch":o=t(s.a)-t(s.b),r=o/(s.closed?Ho:Ah);break;case"battery":o=t(s.pos)-t(s.neg),r=s.internalOhms>0?(s.volts-o)/s.internalOhms:-(e[this.index.size+this.sources.indexOf(s.id)]??0);break;case"led":o=t(s.anode)-t(s.cathode),r=(t(Ch(s.id))-t(s.cathode))/tl[s.color].Rs;break;default:break}let l={current:r,voltage:o,power:Math.abs(r*o),damaged:a};s.kind==="switch"&&(l.closed=s.closed),s.kind==="led"&&(l.brightness=a?0:Cd(r)),n[s.id]=l}return n}};function Pd(i){switch(i.kind){case"battery":case"capacitor":return[i.pos,i.neg];case"led":return[i.anode,i.cathode];default:return[i.a,i.b]}}var Fr={columns:30,rows:"abcdefghij",railHoles:25,pitch:2.54};var qM=[10,12,15,18,22,27,33,39,47,56,68,82],YM=[...[1,10,100,1e3,1e4].flatMap(i=>qM.map(e=>e*i)),1e6],Id=["black","brown","red","orange","yellow","green","blue","violet","grey","white"];function Ld(i){let e=Math.floor(Math.log10(i)+1e-9)-1,t=Math.round(i/10**e);return[Id[Math.floor(t/10)],Id[t%10],Id[e],"gold"]}var Wi={};xm(Wi,{HIGHLIGHT:()=>Ih,SHARED:()=>Dh,canvasTexture:()=>or,disposeTree:()=>Fd,insulation:()=>Lh,markShared:()=>il,metalAluminium:()=>Dd,metalSteel:()=>ms,metalTin:()=>si,plasticBlack:()=>Or,plasticBoard:()=>Nd,rubber:()=>Ud});var si=new kt({color:13949149,metalness:1,roughness:.3,name:"tin"}),ms=new kt({color:12107462,metalness:1,roughness:.38,name:"steel"}),Dd=new kt({color:14672872,metalness:1,roughness:.25,name:"aluminium"}),Nd=new Ft({color:15987179,roughness:.62,clearcoat:.08,name:"board"}),Or=new Ft({color:1842207,roughness:.42,clearcoat:.25,clearcoatRoughness:.4,name:"black"}),Ud=new kt({color:2829102,roughness:.85,name:"rubber"}),Ih=new Ue(2854143),Y0=new Map,QM={red:15020589,black:2302758,yellow:16041008,green:2269274,blue:2781147,orange:15895070,white:15921903};function Lh(i){let e=Y0.get(i);return e||(e=new Ft({color:QM[i]??8947848,roughness:.45,clearcoat:.35,clearcoatRoughness:.35,name:`wire-${i}`}),e.userData.shared=!0,Y0.set(i,e)),e}function or(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"));let r=new un(s);return n&&(r.colorSpace=nn),r.anisotropy=8,r}function il(i){return i.userData.shared=!0,i}function Fd(i,e=Dh){let t=n=>!!n.userData?.shared;i.traverse(n=>{let s=n;s.geometry&&!(n instanceof Ln)&&!t(s.geometry)&&s.geometry.dispose();let r=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let o of r)if(!(e.has(o)||t(o))){for(let a of Object.values(o))a instanceof ti&&!t(a)&&a.dispose();o.dispose()}})}var Dh=new Set([si,ms,Dd,Nd,Or,Ud]);var WT=Fr.pitch,Od={width:82.5,depth:54.5,height:8.5},Z0=1.2,XT={width:Od.width-2*Z0,depth:Od.depth-2*Z0};var ns=6,sl={side:2.5,height:14},e1=.8,$0=new qt(.64,ns+1,.64);$0.userData.shared=!0;var J0=new pn(sl.side,sl.height,sl.side,2,.35);J0.userData.shared=!0;function K0(i,e,t){let n=i.distanceTo(e),s=t+.2*n,r=new F(0,1,0),o=i.clone().lerp(e,.5).addScaledVector(r,s);return new Hn([i.clone(),i.clone().addScaledVector(r,s*.55),o,e.clone().addScaledVector(r,s*.55),e.clone()],!1,"centripetal")}function Hd(i,e,t){let n=new Ve;n.name=`jumper-${i}`;let s=[0,1].map(()=>{let l=new Ve,c=new _e($0,si);c.position.y=-(ns+1)/2+.5,l.add(c);let h=new _e(J0,Or);return h.position.y=sl.height/2+.05,l.add(h),n.add(l),l}),r=new _e(new $t,Lh(i));n.add(r);let o={a:new F,b:new F},a=(l,c)=>{s[0].position.copy(l),s[1].position.copy(c),o.a.copy(l).setY(l.y-ns),o.b.copy(c).setY(c.y-ns);let h=new F(0,sl.height-.5,0);r.geometry.dispose(),r.geometry=new Si(K0(l.clone().add(h),c.clone().add(h),4),72,e1,10,!1)};return a(e,t),{group:n,legTips:o,setEnds:a,setState:()=>{},update:()=>{},dispose:()=>{r.geometry.dispose(),n.removeFromParent()}}}var j0=new kt({color:13949149,metalness:.6,roughness:.3,emissive:Ih,emissiveIntensity:.9,name:"leg-lit"});function ar(i){let e={...Ad},t=i.body.map(s=>s.emissive.clone()),n=new Map;for(let s of Object.values(i.legs))for(let r of s)n.set(r,r.material);return{group:i.group,legTips:i.legTips,setState(s,r=!1){let o=e;if(e={...e,...s},e.highlight!==o.highlight&&i.body.forEach((a,l)=>{e.highlight?a.emissive.copy(Ih).multiplyScalar(.16):a.emissive.copy(t[l])}),e.legHighlight!==o.legHighlight)for(let[a,l]of Object.entries(i.legs))for(let c of l)c.material=a===e.legHighlight?j0:n.get(c)??si;i.onState?.(e,o,r)},update(s){i.onUpdate?.(s)},dispose(){i.onDispose?.();for(let[s,r]of n)s.material=r;Fd(i.group,new Set([...Dh,j0])),i.group.removeFromParent()}}}function Q0(i,e){let t=new _o,n=i[0].clone();for(let s=1;s<i.length-1;s++){let r=i[s],o=r.clone().sub(i[s-1]).normalize(),a=i[s+1].clone().sub(r).normalize(),l=r.clone().addScaledVector(o,-e),c=r.clone().addScaledVector(a,e);t.add(new Er(n,l)),t.add(new Is(l,r.clone(),c)),n=c}return t.add(new Er(n,i[i.length-1].clone())),t}var t1=null,n1=()=>t1??=il(or(64,64,i=>{let e=i.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,"rgba(120,118,115,0.85)"),e.addColorStop(.5,"rgba(140,138,134,0.35)"),e.addColorStop(1,"rgba(150,148,144,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)})),em=1.8;function Bo(i,e,t=1){let n=new Ve;n.position.copy(e),i.add(n);let s=Array.from({length:14},(o,a)=>{let l=new Dn({map:n1(),transparent:!0,depthWrite:!1,opacity:0}),c=new Ln(l);return n.add(c),{s:c,m:l,delay:a*.05,v:new F((Math.random()-.5)*3,6+Math.random()*5,(Math.random()-.5)*3).multiplyScalar(t),spin:Math.random()}}),r=0;return{update(o){r+=o;for(let a of s){let l=r-a.delay;if(l<0)continue;let c=l/em;a.s.position.copy(a.v).multiplyScalar(l*(1-.35*c)),a.s.scale.setScalar(t*(1.5+7*c)),a.m.opacity=Math.max(0,c<.12?c/.12:1-(c-.12)/.88)*.8,a.m.rotation=a.spin+l*.6}return r<em+.7},dispose(){s.forEach(o=>o.m.dispose()),n.removeFromParent()}}}var Hr=class{list=[];add(e){this.list.push(e)}update(e){this.list=this.list.filter(t=>{let n=t.update(e);return n||t.dispose(),n})}dispose(){this.list.forEach(e=>e.dispose()),this.list=[]}};var i1={red:13111324,yellow:15773184,green:959816,blue:1788120,white:15659770},Nh={red:16726830,yellow:16765498,green:4587386,blue:5211903,white:16777215},rl={anode:28,cathode:26},gs=2.54,kn={r:2.9,h:1,flat:2.45},xs={r:2.5,h:5.3},tm=i=>{let e=new qt(.5,i,.5);return e.translate(0,-i/2,0),e};function s1(){let i=new ni,e=Math.acos(kn.flat/kn.r);i.absarc(0,0,kn.r,e,Math.PI*2-e,!1),i.lineTo(kn.flat,kn.r*Math.sin(e));let t=new hs(i,{depth:kn.h,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:3,curveSegments:48});return t.rotateX(-Math.PI/2),t.translate(0,.12,0),t}function r1(){let i=[new Pe(.001,kn.h),new Pe(xs.r,kn.h)];i.push(new Pe(xs.r,kn.h+xs.h));for(let e=1;e<=16;e++){let t=e/16*Math.PI/2;i.push(new Pe(xs.r*Math.cos(t)+.001,kn.h+xs.h+xs.r*Math.sin(t)))}return new Ls(i,48)}var o1=null,a1=()=>o1??=il(or(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.25,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}));function ol(i){let e=new Ve;e.name=`led-${i}`;let t=new Ue(i1[i]),n=new Ft({color:t,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:i==="white"?.6:.9,emissive:new Ue(Nh[i]),emissiveIntensity:0,depthWrite:!1,name:"epoxy"}),s=new _e(s1(),n);s.renderOrder=2,e.add(s);let r=new _e(r1(),n);r.renderOrder=2,e.add(r);let o=new Ve;e.add(o);let a=new _e(new qt(.9,4.4,.45),ms);a.position.set(gs/2-.35,kn.h+2,0),o.add(a);let l=new _e(new Mn(.8,.5,.6,20,1,!0),ms);l.position.set(gs/2-.55,kn.h+4.45,0),o.add(l);let c=new _e(new qt(.5,4.2,.45),ms);c.position.set(-gs/2+.3,kn.h+1.9,0),o.add(c);let h=new _e(new qt(.32,.12,.32),new kt({color:2763306,emissive:new Ue(Nh[i]),emissiveIntensity:0}));h.position.set(gs/2-.55,kn.h+4.55,0),o.add(h);let d=new _e(new Si(new Is(new F(gs/2-.55,kn.h+4.6,0),new F(0,kn.h+5.6,0),new F(-gs/2+.3,kn.h+4,0)),16,.03,4),si);o.add(d);let u=new _e(tm(rl.anode),si);u.position.x=-gs/2,e.add(u);let f=new _e(tm(rl.cathode),si);f.position.x=gs/2,e.add(f);let y={anode:new F(-gs/2,-rl.anode,0),cathode:new F(gs/2,-rl.cathode,0)},v=new Ln(new Dn({map:a1(),color:Nh[i],transparent:!0,depthWrite:!1,blending:Bn,opacity:0}));v.position.y=kn.h+xs.h+.6,e.add(v);let p=new _e(new Si(new Hn([[.4,9,.6],[1.2,8.1,1.7],[1.9,7,1.4],[2.3,5.6,1],[2.5,4.6,.3]].map(S=>new F(S[0],S[1],S[2]))),24,.11,5),new kt({color:1708556,roughness:.9}));p.visible=!1,e.add(p);let x=new _e(new En(xs.r+.03,32,10,0,Math.PI*2,0,Math.PI*.42),new kt({color:1313800,roughness:.95,transparent:!0,opacity:.85}));x.position.y=kn.h+xs.h,x.visible=!1,e.add(x);let _=new Hr,w=0,b=0;return ar({group:e,legTips:y,legs:{anode:[u],cathode:[f]},body:[],onState(S,g,T){b=S.damaged?0:S.brightness,n.color.copy(t).multiplyScalar(S.damaged?.2:1),n.roughness=S.damaged?.6:.12,p.visible=S.damaged,x.visible=S.damaged,S.damaged&&!g.damaged&&!T&&_.add(Bo(e,new F(0,kn.h+xs.h+2,0),1)),n.emissive.set(S.highlight&&!b?2854143:Nh[i]),S.highlight&&!b&&(n.emissiveIntensity=.15)},onUpdate(S){w+=S;let g=b*(1+.015*Math.sin(w*47));(g>0||n.emissiveIntensity>0)&&(n.emissiveIntensity=g>0?.15+g*.95:n.emissive.getHex()===2854143?.15:0,n.opacity=g>0?.9+.08*g:i==="white"?.6:.9,h.material.emissiveIntensity=g*6),v.material.opacity=Math.min(.85,g*.95),v.scale.setScalar(8+22*g),_.update(S)},onDispose(){_.dispose(),v.material.dispose()}})}var al=6.3;function l1(i){let e=Math.abs(i)/(al/2);return e>.94?1.2*Math.sqrt(Math.max(0,1-((e-.94)/.06)**2))*.9+.12:e>.62?1.2:e>.5?1+.2*(.5-.5*Math.cos(Math.PI*(e-.5)/.12)):1}function nm(i,e,t,n){let s=[];for(let o=0;o<=n;o++){let a=i+(e-i)*(o/n);s.push(new Pe(Math.max(.001,l1(a)*t),a))}let r=new Ls(s,40);return r.rotateZ(-Math.PI/2),r}var c1={black:1776411,brown:8011031,red:13773346,orange:15759890,yellow:16109337,green:2398780,blue:2381769,violet:8077252,grey:9079434,white:15987696},im=new Map,h1=i=>{let e=im.get(i);return e||(e=i==="gold"?new Ft({color:14198330,metalness:.85,roughness:.35,name:"band-gold"}):new Ft({color:c1[i],roughness:.5,clearcoat:.3,name:`band-${i}`}),e.userData.shared=!0,im.set(i,e)),e},Uh=9.4;function Bd(i,e=4){let t=Math.max(3,Math.min(8,e))*Fr.pitch,n=t/2,s=new Ve;s.name=`resistor-${i}`;let r=new Ft({color:14468506,roughness:.55,clearcoat:.25,clearcoatRoughness:.5,name:"resistor-body"}),o=new _e(nm(-al/2,al/2,1,80),r);s.add(o);let[a,l,c,h]=Ld(i),d=[[a,-2.15],[l,-1.3],[c,-.45],[h,2.15]].map(([b,R])=>{let S=new _e(nm(R-.3,R+.3,1.012,6),h1(b));return s.add(S),S}),u=d.map(b=>b.material),f=new Ft({color:2759184,roughness:.95,name:"scorched"}),y=Math.min(.9,n-al/2-.15),v=b=>new _e(new Si(Q0([new F(b*(al/2-.4),0,0),new F(b*n,0,0),new F(b*n,-Uh,0)],y),48,.3,8),si),p=v(-1),x=v(1);s.add(p,x);let _={a:new F(-n,-Uh,0),b:new F(n,-Uh,0)},w=new Hr;return ar({group:s,legTips:_,legs:{a:[p],b:[x]},body:[r],onState(b,R,S){r.color.set(b.damaged?3810326:14468506),r.roughness=b.damaged?.95:.55,r.clearcoat=b.damaged?0:.25,d.forEach((g,T)=>{g.material=b.damaged?f:u[T]}),b.damaged&&!R.damaged&&!S&&w.add(Bo(s,new F(0,1.5,0),.8))},onUpdate:b=>w.update(b),onDispose(){w.dispose(),f.dispose()}})}var Fh=Fr.pitch,Xi={w:6,h:3.4,d:6},u1={black:2763310,red:14693935,blue:3107800,yellow:15909166},sm=.6;function zd(i="black"){let e=new Ve;e.name=`button-${i}`;let t=new F(Fh,0,1.5*Fh),n=new _e(new pn(Xi.w,Xi.h,Xi.d,3,.35),Or);n.position.set(t.x,Xi.h/2+.25,t.z),e.add(n);let s=new _e(new qt(Xi.w+.1,.22,Xi.d+.1),ms);s.position.set(t.x,Xi.h+.36,t.z),e.add(s);for(let u of[-1,1]){let f=new _e(new qt(.2,2.2,1.6),ms);f.position.set(t.x+u*(Xi.w/2+.1),Xi.h-.6,t.z),e.add(f)}let r=new Ft({color:u1[i],roughness:.35,clearcoat:.5,clearcoatRoughness:.3,name:"button-cap"}),o=new Ve;o.position.set(t.x,Xi.h+.47,t.z),e.add(o);let a=new _e(new Mn(1.75,1.75,1.3,40),r);a.position.y=.65,o.add(a);let l=new _e(new En(1.75,40,10,0,Math.PI*2,0,Math.PI*.18),r);l.position.y=1.3-1.75*Math.cos(Math.PI*.18),o.add(l);let c={},h={},d=[["1",0,0],["2",0,3],["3",2,0],["4",2,3]];for(let[u,f,y]of d){let v=f*Fh,p=y*Fh,x=y===0?-1:1,_=t.z+x*(Xi.d/2-.2),w=.9,b=new _e(new qt(.7,.3,Math.abs(p-_)+.3),si);b.position.set(v,w,(p+_)/2),e.add(b);let R=new _e(new qt(.7,w+ns+.15,.3),si);R.position.set(v,(w-ns)/2,p),e.add(R),c[u]=[b,R],h[u]=new F(v,-ns,p)}return ar({group:e,legTips:h,legs:c,body:[r],onState(u){o.position.y=Xi.h+.47-(u.pressed?sm:0)}})}var rm={volts:3,internalOhms:50},zo={w:28,h:4.4,d:36},kd=12,Gd=3.2;function d1(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createRadialGradient(200,190,20,256,256,256);t.addColorStop(0,"#f4f6f9"),t.addColorStop(.7,"#cfd4db"),t.addColorStop(1,"#a9b0ba"),e.fillStyle=t,e.beginPath(),e.arc(256,256,256,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(80, 88, 100, .35)",e.lineWidth=10,e.beginPath(),e.arc(256,256,226,0,Math.PI*2),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#e3262d",e.font="800 150px Poppins, Arial, sans-serif",e.fillText("+",256,112),e.fillStyle="#4b5361",e.font="800 150px Poppins, Arial, sans-serif",e.fillText("3V",256,290),e.fillStyle="#6b7380",e.font="700 56px Poppins, Arial, sans-serif",e.fillText("CR2032",256,400);let n=new un(i);return n.colorSpace=nn,n.anisotropy=8,n}function Oh(){let i=[],e=a=>(i.push(a),a),t=new Ve;t.name="coin-cell";let n=new _e(e(new pn(zo.w,zo.h,zo.d,4,2)),Wi.plasticBlack);n.position.y=zo.h/2,t.add(n);let s=new _e(e(new Mn(kd,kd,Gd,64,1,!0)),Wi.metalSteel);s.position.y=zo.h+Gd/2,t.add(s);let r=new _e(e(new Ps(kd,64)),e(new Ft({map:e(d1()),metalness:.6,roughness:.32,clearcoat:.3})));r.rotation.x=-Math.PI/2,r.position.y=zo.h+Gd+.01,t.add(r);let o=e(new qt(6,.8,10));for(let a of[-1,1]){let l=new _e(o,Wi.metalTin);l.position.set(0,.5,a*21),t.add(l)}return t.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),{group:t,dispose(){i.forEach(a=>a.dispose()),t.removeFromParent()}}}var vt=(i=0,e=0,t=0)=>new F(i,e,t),ko=(i,e,t)=>Math.max(e,Math.min(t,i)),f1=i=>i*i*(3-2*i),Vd=i=>1-(1-i)**3,om=i=>i*i*i,It={x:62,z:32},Wd=3.4,p1=2.6,ri={battery:{at:vt(-It.x,0,0),gap:[vt(-It.x,0,-25),vt(-It.x,0,25)],box:[30,62]},wire:{at:vt(0,0,-It.z),gap:[vt(-17,0,-It.z),vt(17,0,-It.z)],box:[46,18]},led:{at:vt(It.x,0,0),gap:[vt(It.x,0,-3.3),vt(It.x,0,3.3)],box:[22,28]}},zs={at:vt(0,0,It.z),half:11},Xd={wide:{battery:vt(136,0,-26),wire:vt(136,0,2),led:vt(136,0,28),panel:[104,-48,64,96]},tall:{battery:vt(-46,0,64),wire:vt(4,0,64),led:vt(48,0,64),panel:[-80,48,160,32]}},lr={x0:-It.x-50,x1:It.x+34,z0:-It.z-22,z1:It.z+34},Go=["battery","wire","led"],m1=[[vt(-It.x,0,-25),vt(-It.x,0,-It.z),vt(-17,0,-It.z)],[vt(17,0,-It.z),vt(It.x,0,-It.z),vt(It.x,0,-3.3)],[vt(It.x,0,3.3),vt(It.x,0,It.z),vt(zs.half,0,It.z)],[vt(-zs.half,0,It.z),vt(-It.x,0,It.z),vt(-It.x,0,25)]];function Yd(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new un(n);return s.colorSpace=nn,s.anisotropy=8,s}var Ri={x0:-120,x1:120,z0:-60,z1:56};function g1(){let e=(Ri.x1-Ri.x0)*8,t=(Ri.z1-Ri.z0)*8,n=r=>(r-Ri.x0)*8,s=r=>(r-Ri.z0)*8;return Yd(e,t,r=>{let o=(a,l,c,h,d)=>{r.beginPath(),r.roundRect(a,l,c,h,d)};r.setLineDash([24,2.2*8]),r.lineWidth=1.1*8,r.strokeStyle="#94a0b4";for(let a of Object.values(ri)){let[l,c]=a.box;o(n(a.at.x-l/2),s(a.at.z-c/2),l*8,c*8,32),r.stroke()}r.setLineDash([]),r.textAlign="center",r.textBaseline="middle",r.fillStyle="#5f6878",r.font="800 48px Poppins, Arial, sans-serif",r.fillText("BATTERY",n(-It.x-34),s(0)),r.fillText("WIRE",n(0),s(-It.z-15)),r.fillText("LED",n(It.x+22),s(0)),r.fillText("SWITCH",n(0),s(It.z+13)),r.font="800 64px Poppins, Arial, sans-serif",r.fillStyle="#e3262d",r.fillText("+",n(-It.x-9),s(-24)),r.fillText("+",n(It.x+9),s(-6)),r.fillStyle="#4b5361",r.fillText("\u2212",n(-It.x-9),s(24)),r.fillText("\u2212",n(It.x+9),s(6))})}var x1=()=>{let i=Yd(64,64,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,64,64),e.fillStyle="#dde2ea",e.beginPath(),e.arc(32,32,4.5,0,Math.PI*2),e.fill()});return i.wrapS=i.wrapT=lo,i.repeat.set(250,250),i},y1=(i,e)=>Yd(i*8,e*8,t=>{t.fillStyle="#eef1f6",t.beginPath(),t.roundRect(0,0,i*8,e*8,72),t.fill(),t.fillStyle="#9ca5b4",t.font="800 40px Poppins, Arial, sans-serif",t.textAlign="left",t.textBaseline="top",t.fillText("PARTS",40,30)}),qd=class{constructor(e){this.pts=e,this.cum=[0];for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+e[t].distanceTo(e[t-1]))}get length(){return this.cum[this.cum.length-1]||0}at(e,t){let n=this.cum,s=n.length,r=n[s-1];e=(e%r+r)%r;let o=0,a=s-1;for(;a-o>1;){let l=o+a>>1;n[l]<=e?o=l:a=l}return t.lerpVectors(this.pts[o],this.pts[a],(e-n[o])/(n[a]-n[o]||1))}};function _1(i,{theme:e="orange",still:t=!1,onEvent:n=()=>{}}={}){let s=ii[e]??ii.orange,r=Oi(i),o=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;r.setPixelRatio(Math.min(devicePixelRatio,2));let a=[],l=H=>(a.push(H),H),c=new On;c.environment=r.env,c.environmentIntensity=.85;let h=new Tn("#ffffff",1.6),d=new Tn(s.rim,.5);h.position.set(-60,220,90),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=6,h.shadow.normalBias=.5,h.shadow.bias=-5e-4,Object.assign(h.shadow.camera,{left:-140,right:140,top:130,bottom:-130,near:20,far:500}),d.position.set(90,120,-140),c.add(new jn("#ffffff","#ffe8d2",.6),h,d);let u=H=>H.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),f=new _e(l(new Cn(2e3,2e3)),l(new kt({map:l(x1()),roughness:.9})));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,c.add(f);let y=new _e(l(new Cn(Ri.x1-Ri.x0,Ri.z1-Ri.z0)),l(new kt({map:l(g1()),transparent:!0,roughness:.8,depthWrite:!1})));y.rotation.x=-Math.PI/2,y.position.set((Ri.x0+Ri.x1)/2,.03,(Ri.z0+Ri.z1)/2),y.receiveShadow=!0,c.add(y);let v={};for(let[H,m]of Object.entries(Xd)){let[A,z,k,V]=m.panel,de=new _e(l(new Cn(k,V)),l(new kt({map:l(y1(k,V)),transparent:!0,roughness:.8,depthWrite:!1})));de.rotation.x=-Math.PI/2,de.position.set(A+k/2,.05,z+V/2),de.receiveShadow=!0,de.visible=!1,c.add(de),v[H]=de}let p="wide",x=Xd.wide,_=1,w=l(new kt({color:"#2f3542",roughness:.5,emissive:"#ffb000",emissiveIntensity:0})),b=l(new Mn(Wd/2,Wd/2,.6,24));for(let H of m1)for(let m=0;m<H.length;m++){let A=new _e(b,w);if(A.position.copy(H[m]).setY(.3),A.receiveShadow=!0,c.add(A),m===H.length-1)break;let z=H[m],k=H[m+1],V=z.distanceTo(k),de=new _e(l(new qt(V,.6,Wd)),w);de.position.copy(z).lerp(k,.5).setY(.3),de.rotation.y=-Math.atan2(k.z-z.z,k.x-z.x),de.receiveShadow=!0,c.add(de)}let R=l(new Mn(3.1,3.1,.9,28)),S=[];for(let[H,m]of Object.entries(ri))for(let A of m.gap){let z=new _e(R,l(new kt({color:"#d4d8dd",metalness:1,roughness:.3,emissive:"#22c55e",emissiveIntensity:0})));z.position.copy(A).setY(.45),c.add(z),S.push({m:z,id:H,flash:0})}for(let H of Object.values(ri)){let[m,A]=H.box;H.glow=l(new Bt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));let z=new _e(l(new Cn(m+4,A+4)),H.glow);z.rotation.x=-Math.PI/2,z.position.copy(H.at).setY(.08),c.add(z),H.on=0,H.want=0,H.near=0}let g={closed:!1,angle:.95,glow:0,busy:!1},T=new Ve;T.position.copy(zs.at),c.add(T);let D=new _e(l(new pn(30,2.4,9,3,1)),l(new Ft({color:"#ffffff",roughness:.45,clearcoat:.4})));D.position.y=1.2,T.add(D);let P=l(new pn(3.2,7,4.2,2,.6)),U=new _e(P,Wi.metalSteel);U.position.set(-zs.half,5.5,0),T.add(U);let X=new _e(P,Wi.metalSteel);X.position.set(zs.half,5.5,0),T.add(X);let B=new Ve;B.position.set(-zs.half,7.6,0),T.add(B);let L=new _e(l(new pn(zs.half*2+2,1.1,2.6,2,.4)),Wi.metalAluminium);L.position.x=zs.half,B.add(L);let j=l(new Ft({color:"#e3262d",roughness:.35,clearcoat:.6,emissive:"#ff6a4a",emissiveIntensity:0})),$=new _e(l(new ki(2.2,5,8,20)),j);$.rotation.z=Math.PI/2,$.position.set(zs.half*2+4.5,0,0),B.add($);let se=new _e(l(new qt(46,30,22)),l(new Bt({visible:!1})));se.position.set(3,10,0),T.add(se),u(T);let ue={},ie=l(new En(1,12,10)),oe=l(new Bt({visible:!1}));function me(H,m,A,z,k){let V=new Ve;V.add(m),c.add(V);let de=new _e(ie,oe);de.scale.setScalar(A),de.position.y=4,V.add(de);let fe={id:H,g:V,obj:m,grab:de,placedTurn:z,trayTurn:k,state:"tray",pos:x[H].clone(),turn:k,hover:0,pop:0,bob:Math.random()*6};return ue[H]=fe,fe}let ke=Oh();u(ke.group),me("battery",ke.group,26,0,Math.PI/2);let Je=new Ve;{let z=Wi.insulation("yellow"),k=new Hn([vt(-17+4.5,1.7,0),vt(-7,1.7+2.2,-3.5),vt(0,1.7+3,-4.5),vt(7,1.7+2.2,-3.5),vt(17-4.5,1.7,0)],!1,"centripetal");Je.add(new _e(l(new Si(k,48,1.7,14,!1)),z));let V=l(new En(1.7,14,10)),de=l(new Mn(.75,.75,4.5+.6,12));for(let fe of[-1,1]){let Ce=new _e(V,z);Ce.position.set(fe*(17-4.5),1.7,0),Je.add(Ce);let ze=new _e(de,Wi.metalTin);ze.rotation.z=Math.PI/2,ze.position.set(fe*(17-4.5/2),.9,0),Je.add(ze)}u(Je)}me("wire",Je,22,0,0);let ae=ol("red");ae.group.scale.setScalar(p1),ae.group.position.y=1.2,u(ae.group),ae.group.traverse(H=>{H.isMesh&&H.geometry?.parameters?.height>=20&&(H.scale.y=.06)}),me("led",ae.group,20,-Math.PI/2,-Math.PI/2);let Ee=new us("#ff3b2e",0,110,1.6);Ee.position.set(It.x,26,0),c.add(Ee);let Fe=new _e(l(new Ds(14,16.5,48)),l(new Bt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})));Fe.rotation.x=-Math.PI/2,Fe.position.y=.12,c.add(Fe);let Oe=H=>{H.g.position.copy(H.pos),H.g.rotation.y=H.turn,H.g.scale.setScalar(1+.07*H.hover+.1*H.pop)};Object.values(ue).forEach(Oe);let Ie=new qd([vt(-It.x,0,-25),vt(-It.x,0,-It.z),vt(It.x,0,-It.z),vt(It.x,0,It.z),vt(-It.x,0,It.z),vt(-It.x,0,25),vt(-It.x,0,-25)].map(H=>H.setY(1.6))),je=54,yt=l(new Bt({color:"#ffc21a",toneMapped:!1,transparent:!0})),He=new Vn(l(new En(1.25,12,10)),yt,je);He.frustumCulled=!1,He.visible=!1,c.add(He);let Qe=new Zt,tt=vt(),he=null,Me=null,Le=0,Ge=!1,Te=!1,We=H=>ue[H].state==="in",Ye=()=>Go.every(We);function it(){let H=[{kind:"switch",id:"sw",a:"S1",b:"S2",closed:g.closed},{kind:"wire",id:"l1",a:"P",b:"WA"},{kind:"wire",id:"l2",a:"WB",b:"LA"},{kind:"wire",id:"l3",a:"LK",b:"S1"},{kind:"wire",id:"l4",a:"S2",b:"N"}];return We("battery")&&H.push({kind:"battery",id:"bat",pos:"P",neg:"N",...rm}),We("wire")&&H.push({kind:"wire",id:"w",a:"WA",b:"WB"}),We("led")&&H.push({kind:"led",id:"led",anode:"LA",cathode:"LK",color:"red"}),H}let pt=H=>{he=new nl(it(),H),Me=he.solve()},Ze=[],W=(H,m,A)=>{Ze.push({t:0,dur:H,fn:m,done:A})},Ut=(H,m)=>W(H,()=>{},m);function dt(H){let m=ri[H.id],A=H.pos.clone(),z=m.at.clone().setY(10),k=H.turn;H.state="fly",W(.16,V=>{let de=Vd(V);H.pos.lerpVectors(A,z,de),H.turn=k+(H.placedTurn-k)*de},()=>W(.12,V=>{H.pos.lerpVectors(z,m.at,om(V))},()=>{H.pos.copy(m.at),H.turn=H.placedTurn,H.state="in",H.pop=1,m.want=0,S.filter(V=>V.id===H.id).forEach(V=>{V.flash=1}),_n(.7),pt(he.getState()),n("placed",H.id),Ye()&&!Te&&(Te=!0,Ut(.4,()=>n("ready")))}))}function rt(H){let m=ri[H.id],A=H.pos.clone(),z=m.at.clone().setY(10),k=H.turn;H.state="fly",m.want=1,W(.6,V=>{let de=f1(V);H.pos.lerpVectors(A,z,de),H.pos.y+=22*Math.sin(Math.PI*V),H.turn=k+(H.placedTurn-k)*de},()=>dt(H))}function we(H){let m=H.pos.clone(),A=x[H.id].clone(),z=H.turn;H.state="fly",W(.45,k=>{let V=Vd(k);H.pos.lerpVectors(m,A,V),H.pos.y+=12*Math.sin(Math.PI*k),H.turn=z+(H.trayTurn-z)*V},()=>{H.state="tray"})}function Z(H=!g.closed){if(!Ye()||g.busy)return;g.busy=!0;let m=g.angle,A=H?0:.95;W(.24,z=>{g.angle=m+(A-m)*(H?om(z):Vd(z))},()=>{g.angle=A,g.closed=H,g.busy=!1,_n(H?.9:.4),pt(he.getState()),n("switch",H?"on":"off")})}let Y=new Tr,Q=new Pe,E=new Li(vt(0,1,0),0),M=vt(),O=H=>{let m=i.getBoundingClientRect();Q.set((H.clientX-m.left)/m.width*2-1,1-(H.clientY-m.top)/m.height*2),Y.setFromCamera(Q,pe)},ce=(H=0)=>(E.constant=-H,Y.ray.intersectPlane(E,M)?M:null),K={x:0,y:0},le=null,te=null,I=null,N=null;function ee(){for(let H of Object.values(ue))if(H.state==="tray"&&Y.intersectObject(H.grab).length)return{kind:"part",p:H};return Ye()&&Y.intersectObject(se).length?{kind:"switch"}:null}let C=(H,m)=>{let A=null,z=1e9;for(let[k,V]of Object.entries(ri)){if(We(k))continue;let de=Math.hypot((H-V.at.x)/(V.box[0]/2+10),(m-V.at.z)/(V.box[1]/2+10));de<z&&(z=de,A=k)}return A&&z<1?A:null};function re(H){if(!t&&(O(H),I={x:H.clientX,y:H.clientY,moved:0},N=ee(),N?.kind==="part")){let m=N.p;m.state="drag",te={p:m,to:m.pos.clone().setY(14),over:null},ri[m.id].want=1,i.setPointerCapture(H.pointerId),i.style.cursor="grabbing",n("grab",m.id)}}function ne(H){let m=i.getBoundingClientRect();if(K.x=ko((H.clientX-m.left)/m.width*2-1,-1,1),K.y=ko((H.clientY-m.top)/m.height*2-1,-1,1),I&&(I.moved=Math.max(I.moved,Math.hypot(H.clientX-I.x,H.clientY-I.y))),O(H),te){let A=ce(8);if(!A)return;let z=ko(A.x,-160,160),k=ko(A.z,-90,100),V=C(z,k),de=V===te.p.id;te.to.set(de?ri[V].at.x:z,de?7:14,de?ri[V].at.z:k),de&&te.over!==V&&n("near",te.p.id),te.over=V,ri[te.p.id].near=de?1:0;return}H.pointerType!=="touch"&&(le=t?null:ee(),i.style.cursor=le?le.kind==="part"?"grab":"pointer":"")}function xe(H){let m=!I||I.moved<6;if(I=null,te){let{p:z,over:k}=te;te=null,i.style.cursor="",ri[z.id].near=0,k===z.id?dt(z):m?rt(z):(ri[z.id].want=0,we(z),k?n("wrong",k):n("drop",z.id));return}if(!m||!N)return;O(H);let A=ee();A?.kind===N.kind&&(A.kind==="switch"&&Z(),N=null)}function ge(){te||(le=null,i.style.cursor="")}i.addEventListener("pointerdown",re),i.addEventListener("pointermove",ne),i.addEventListener("pointerup",xe),i.addEventListener("pointercancel",xe),i.addEventListener("pointerleave",ge);let pe=new sn(24,1,1,4e3),Be=vt(),ht=vt(),Ae=vt(0,1,0),nt=vt(),De=vt(),Re=vt(),ut=null,Kt=!1,Pn=()=>Object.values(ue).some(H=>H.state!=="in");function rn(){let H=[[lr.x0,lr.z0],[lr.x1,lr.z0],[lr.x0,lr.z1],[lr.x1,lr.z1]];if(Pn()){let[ze,$e,ft,Tt]=x.panel;H.push([ze,$e],[ze+ft,$e],[ze,$e+Tt],[ze+ft,$e+Tt])}let m=H.map(([ze,$e])=>vt(ze,0,$e)),A=new gi;m.forEach(ze=>A.expandByPoint(ze));let z=A.getCenter(vt()).setY(0),k=(Kt?62:55)*Math.PI/180;ht.set(0,Math.sin(k),Math.cos(k));let V=Math.tan(pe.fov*Math.PI/360)*.95,de=V*pe.aspect*.97,fe=40,Ce=5e3;for(let ze=0;ze<30;ze++){let $e=(fe+Ce)/2;pe.position.copy(z).addScaledVector(ht,$e),pe.lookAt(z),pe.updateMatrixWorld(),m.every(Tt=>{Be.copy(Tt).applyMatrix4(pe.matrixWorldInverse);let Ke=-Be.z;return Ke>0&&Math.abs(Be.x)/Ke<=de&&Math.abs(Be.y)/Ke<=V})?Ce=$e:fe=$e}return{look:z,pos:z.clone().addScaledVector(ht,Ce)}}let Ht={pos:vt(),look:vt(),vp:vt(),vl:vt(),lean:vt(),vlean:vt(),dolly:0,shake:0,set:!1,focus:null,focusUntil:0},In=(H,m,A,z,k)=>{for(let V=0,de=Math.ceil(k/.008);V<de;V++){let fe=k/de;m.addScaledVector(Be.copy(A).sub(H).multiplyScalar(z*z).addScaledVector(m,-2*z),fe),H.addScaledVector(m,fe)}},_n=(H=1)=>{o||(Ht.shake=Math.max(Ht.shake,H))},Gn=(H,m)=>{Ht.focus=H.clone(),Ht.focusUntil=Xe+m};function ye(){let H=i.clientWidth,m=i.clientHeight;if(!H||!m)return;r.setSize(H,m,!1),pe.aspect=H/m,Kt=pe.aspect<1.25;let A=Kt?"tall":"wide";if(A!==p||!v[A].visible){p=A,x=Xd[A],v.wide.visible=A==="wide",v.tall.visible=A==="tall";for(let z of Object.values(ue))z.state==="tray"&&z.pos.copy(x[z.id])}pe.fov=Kt?28:22,pe.updateProjectionMatrix(),ut=rn(),Ht.set||(Ht.set=!0,Ht.look.copy(ut.look),Ht.pos.copy(ut.pos),o||Ht.pos.sub(ut.look).multiplyScalar(1.3).applyAxisAngle(Ae,.3).add(ut.look)),be(0)}function be(H){Re.set(0,0,0);let m=0;if(te?(Re.copy(te.p.pos).sub(ut.look).multiplyScalar(.12),m=.06):Ht.focus&&Xe<Ht.focusUntil?(Re.copy(Ht.focus).sub(ut.look).multiplyScalar(.3),m=.16):le?.kind==="part"&&(Re.copy(le.p.pos).sub(ut.look).multiplyScalar(.04),m=.02),Re.y=0,o&&(Re.multiplyScalar(.3),m*=.3),H>0&&(In(Ht.lean,Ht.vlean,Re,3,H),Ht.dolly+=(m-Ht.dolly)*(1-Math.exp(-3.5*H)),In(Ht.look,Ht.vl,ut.look,o?6:2.4,H),In(Ht.pos,Ht.vp,ut.pos,o?6:2.4,H)),De.copy(Ht.look).add(Ht.lean),nt.copy(Ht.pos).sub(Ht.look).multiplyScalar(1-Ht.dolly),o||nt.applyAxisAngle(Ae,.018*Math.sin(Xe*.3)+K.x*.03),pe.position.copy(De).add(nt),Ht.shake>.001){let z=Ht.shake*.8;pe.position.x+=z*Math.sin(Xe*47),pe.position.z+=z*Math.sin(Xe*39+1),Ht.shake*=Math.exp(-9*H)}pe.lookAt(De);let A=nt.length();pe.near=A/10,pe.far=A*4,pe.updateProjectionMatrix(),pe.updateMatrixWorld()}let Xe=0,gt=0,_t=0;function qe(H){Xe+=H;for(let fe=Ze.length-1;fe>=0;fe--){let Ce=Ze[fe];Ce.t+=H;let ze=Math.min(1,Ce.t/Ce.dur);Ce.fn(ze),ze>=1&&(Ze.splice(fe,1),Ce.done?.())}for(let fe of Object.values(ue)){fe.state==="drag"&&(fe.pos.lerp(te.to,1-Math.exp(-18*H)),fe.turn+=((te.over===fe.id?fe.placedTurn:fe.trayTurn)-fe.turn)*(1-Math.exp(-10*H))),fe.state==="tray"&&!o&&(fe.pos.y=1.2*Math.max(0,Math.sin(Xe*2.6+fe.bob))**2);let Ce=le?.kind==="part"&&le.p===fe||fe.state==="drag"?1:0;fe.hover+=(Ce-fe.hover)*(1-Math.exp(-12*H)),fe.pop=Math.max(0,fe.pop-H*4),Oe(fe)}let m=Pn();(m?1:0)!==Math.round(_)&&(_===0||_===1)&&(ut=rn()),_+=((m?1:0)-_)*(1-Math.exp(-4*H)),Math.abs(_-(m?1:0))<.01&&(_=m?1:0),v[p].material.opacity=_;let A=te?null:Go.find(fe=>ue[fe].state==="tray");Fe.material.opacity=A?.55+.35*Math.sin(Xe*4):Math.max(0,Fe.material.opacity-H*3),A&&(Fe.position.x=ue[A].pos.x,Fe.position.z=ue[A].pos.z,Fe.scale.setScalar(1+.08*Math.sin(Xe*4)));for(let fe of Go)!te&&ri[fe].want<1&&(ri[fe].want=fe===A?.6:0);for(let fe of Object.values(ri))fe.on+=(fe.want-fe.on)*(1-Math.exp(-8*H)),fe.glow.opacity=fe.on*(.1+.07*Math.sin(Xe*5)+.2*fe.near);for(let fe of S)fe.flash=Math.max(0,fe.flash-H*2.2),fe.m.material.emissiveIntensity=fe.flash*1.4;B.rotation.z=g.angle;let z=Te&&!g.closed;g.glow+=((z?1:0)-g.glow)*(1-Math.exp(-6*H)),j.emissiveIntensity=g.glow*(.3+.35*Math.sin(Xe*6)),T.scale.setScalar(1+.05*(le?.kind==="switch"?1:0)+.03*g.glow*Math.max(0,Math.sin(Xe*6))),Me=he.step(H);let k=Me.elements.led,V=k&&!k.damaged?k.brightness??0:0;Le+=(V-Le)*(1-Math.exp(-(V>Le?7:12)*H)),ae.setState({brightness:Le,damaged:!!k?.damaged}),ae.update(H),Ee.intensity=Le*3200,!Ge&&V>.3&&(Ge=!0,_n(.5),Gn(ri.led.at,1.6),n("lit"));let de=k&&!k.damaged?k.current:0;if(gt+=((de>.002?1:0)-gt)*(1-Math.exp(-5*H)),w.emissiveIntensity=gt*.6,He.visible=gt>.02,yt.opacity=gt,He.visible){_t=(_t+H*.06*ko(de/.015,.3,3))%1;for(let fe=0;fe<je;fe++)Ie.at((_t+fe/je)*Ie.length,tt),Qe.position.copy(tt),Qe.scale.setScalar(.85+.2*Math.sin(Xe*6+fe)),Qe.updateMatrix(),He.setMatrixAt(fe,Qe.matrix);He.instanceMatrix.needsUpdate=!0}be(H),c.updateMatrixWorld(!0)}let tn=0,xn=!1,Un=0,Zn=!0,Ci=H=>{let m=ko((H-tn)/1e3,0,.05);tn=H,r.ready&&qe(m),r.render(c,pe),xn&&(Un=requestAnimationFrame(Ci))},Ne=()=>{let H=Zn&&!document.hidden;H!==xn&&(xn=H,cancelAnimationFrame(Un),H&&(tn=performance.now(),Un=requestAnimationFrame(Ci)))},J=new ResizeObserver(()=>{ye(),r.render(c,pe)}),Mt=new IntersectionObserver(H=>{Zn=H[H.length-1].isIntersecting,Ne()});return pt(),ye(),qe(0),r.render(c,pe),r.softStart(c,pe),J.observe(i),Mt.observe(i),document.addEventListener("visibilitychange",Ne),Ne(),{get stage(){return Go.find(H=>!We(H))??(g.closed?"done":"switch")},get ready(){return r.ready},get reading(){let H=Me?.elements.led;return{ma:H?H.current*1e3:0,lit:Le>.3}},auto(){let H=Go.find(m=>ue[m].state==="tray");H?rt(ue[H]):Ye()&&!g.closed&&Z(!0)},nudge(){let H=Go.find(m=>ue[m].state==="tray");H&&(ri[H].want=1,ue[H].pop=1)},flow(){},destroy(){Zn=!1,Ne(),J.disconnect(),Mt.disconnect(),document.removeEventListener("visibilitychange",Ne),i.removeEventListener("pointerdown",re),i.removeEventListener("pointermove",ne),i.removeEventListener("pointerup",xe),i.removeEventListener("pointercancel",xe),i.removeEventListener("pointerleave",ge),ke.dispose(),ae.dispose(),a.forEach(H=>H.dispose?.()),r.dispose()}}}var am={battery:{make:()=>Oh(),yaw:.45,pitch:.62,zoom:1.05},led:{make:()=>ol("red"),yaw:.6,pitch:.22,zoom:1.08},resistor:{make:()=>Bd(470,4),yaw:.35,pitch:.5,zoom:.96},wire:{make:()=>Hd("yellow",new F(-13,0,0),new F(13,0,0)),yaw:.3,pitch:.38,zoom:1},button:{make:()=>zd("black"),yaw:.5,pitch:.55,zoom:1.05}};function v1(i=320,e=Object.keys(am)){let t={};for(let n of e){let s=am[n];if(!s)continue;let r=s.make(),o=new On;o.environmentIntensity=.95;let a=new Tn("#ffffff",1.3);a.position.set(-1,2.2,1.6);let l=new jn("#ffffff","#ffe2c4",.5);o.add(r.group,a,l),r.group.updateMatrixWorld(!0);let c=new gi().setFromObject(r.group),h=c.getBoundingSphere(new Ni),d=new sn(24,1,.1,5e3),u=h.radius/Math.sin(12*Math.PI/180)/s.zoom;d.position.set(Math.sin(s.yaw)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.yaw)*Math.cos(s.pitch)).multiplyScalar(u).add(h.center),d.lookAt(h.center),d.near=u/20,d.far=u*4,d.updateProjectionMatrix(),t[n]=P0(o,d,i,i),r.dispose()}return t}var M1=[[0,-1],[.5,-.9],[.84,-.5],[.92,0],[.86,.4],[.74,.78],[.46,.56],[.34,.92],[.02,1.5],[-.22,.98],[-.5,.56],[-.76,.22],[-.9,-.12],[-.84,-.5],[-.5,-.9]];function cr(i=88,e=12){let t=new Hn(M1.map(([d,u])=>new F(d,u,0)),!0,"centripetal").getPoints(i).slice(0,i),n=[],s=[],r=-.3,o=(d,u)=>{let f=Math.sin(u/e*Math.PI/2),y=Math.cos(u/e*Math.PI/2);for(let v of t)n.push(v.x*f,r+(v.y-r)*f,d*.5*y*(1-.35*Math.max(0,f*v.y)))};n.push(0,r,.5);for(let d=1;d<=e;d++)o(1,d);for(let d=e-1;d>=1;d--)o(-1,d);n.push(0,r,-.5);let a=e*2-1,l=n.length/3-1,c=(d,u)=>1+d*i+u%i;for(let d=0;d<i;d++){s.push(0,c(0,d),c(0,d+1),l,c(a-1,d+1),c(a-1,d));for(let u=0;u<a-1;u++)s.push(c(u,d),c(u+1,d),c(u+1,d+1),c(u,d),c(u+1,d+1),c(u,d+1))}let h=new $t;return h.setAttribute("position",new Ct(n,3)),h.setIndex(s),h.computeVertexNormals(),h.userData.rest=Float32Array.from(n),h}function hr(i,e,t){let n=i.attributes.position.array,s=i.userData.rest;for(let r=0;r<n.length;r+=3){let o=s[r],a=s[r+1],l=Math.max(0,(a+.85)/2.35),c=l*l*t;n[r]=o*(1+.05*t*Math.sin(e*5+a*2.5))+c*(.3*Math.sin(e*4.2-a*2.6)+.12*Math.sin(e*9.1-a*5+o*3)),n[r+1]=a+c*(.16*Math.sin(e*6.3+o*4.5)+.08*Math.sin(e*11+o*7)),n[r+2]=s[r+2]+c*.1*Math.sin(e*5-a*3)}i.attributes.position.needsUpdate=!0,i.computeVertexNormals()}var lm=()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new un(i)};var Zd=(i,e)=>new Ft({color:i,roughness:.4,clearcoat:.3,specularIntensity:.5,toneMapped:!1,...e});function E1(i){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),n=(c,h,d,u,f,y)=>{t.fillStyle=y,t.beginPath(),t.roundRect(c,h,d,u,f),t.fill()},s=(c,h,d,u)=>{t.fillStyle=u,t.beginPath(),[[8,-56],[-36,10],[-5,10],[-12,56],[36,-14],[4,-14]].forEach(([f,y],v)=>t[v?"lineTo":"moveTo"](c+f*d,h+y*d)),t.fill()},[r,o,a]=[["#FF9A2E","#ffffff","#24150C"],["#DDF3FF","#2B8CFF","#ffffff"],["#EBDFFF","#8B4DFF","#ffffff"],["#D8FBE8","#12B76A","#ffffff"]][i];t.fillStyle=r,t.fillRect(0,0,1024,512),n(70,60,700,34,17,"#ffffff99"),n(70,60,420,34,17,i?o:"#24150C"),i?([0,1,2].forEach(c=>n(70+c*305,140,275,300,44,o)),s(207,290,1.8,a),t.lineWidth=26,t.strokeStyle=a,t.beginPath(),t.arc(512,290,66,0,7),t.stroke(),t.beginPath(),t.moveTo(745,290),t.lineTo(790,290),t.lineTo(805,235),t.lineTo(830,345),t.lineTo(850,290),t.lineTo(890,290),t.lineJoin="round",t.stroke()):(n(70,135,270,300,40,o),s(205,285,2,"#FF8303"),n(380,135,270,300,40,o),t.fillStyle="#ff3346",t.beginPath(),t.arc(515,270,72,Math.PI,0),t.rect(443,270,144,70),t.fill(),n(428,335,174,26,10,"#ff3346"),n(690,135,270,300,40,"#24150C"),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(785,220),t.lineTo(785,350),t.lineTo(895,285),t.fill());let l=new un(e);return l.colorSpace=nn,l.anisotropy=8,l}function cm(i,e){let t=new Ve,n=new _e(new pn(2.5,.16,1.25,6,.08),Zd(e,{roughness:.25,clearcoat:.8}));t.add(n);let s=new ni,r=1.17,o=.545,a=.13;s.moveTo(-r+a,-o),s.lineTo(r-a,-o),s.quadraticCurveTo(r,-o,r,-o+a),s.lineTo(r,o-a),s.quadraticCurveTo(r,o,r-a,o),s.lineTo(-r+a,o),s.quadraticCurveTo(-r,o,-r,o-a),s.lineTo(-r,-o+a),s.quadraticCurveTo(-r,-o,-r+a,-o);let l=new Ei(s,10),c=l.attributes.position,h=l.attributes.uv;for(let f=0;f<c.count;f++)h.setXY(f,(c.getX(f)+r)/(2*r),(c.getY(f)+o)/(2*o));let d=new _e(l,new Bt({map:E1(i),toneMapped:!1}));d.rotation.x=-Math.PI/2,d.position.y=.0815,t.add(d);let u=new _e(new pn(.5,.05,.5,4,.02),Zd("#3a2f2a"));u.position.set(.85,-.09,-.25),t.add(u);for(let[f,y]of[[-.1,-.1],[.1,.1]]){let v=new _e(new Mn(.08,.08,.06,24),Zd("#0c0c10",{roughness:.1}));v.position.set(.85+f,-.12,-.25+y),t.add(v)}return t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),t}var Vo=(i,e,t)=>Math.max(e,Math.min(t,i)),Sn=i=>i*i*(3-2*i),ks=(i,e,t)=>i+(e-i)*t,wn=(i,e,t)=>Vo((i-e)/(t-e),0,1),S1=i=>1-(1-i)**3,b1=i=>1+2.7*(i-1)**3+1.7*(i-1)**2,bt=(i=0,e=0,t=0)=>new F(i,e,t),Rt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},T1=["#ff2a4d","#ff7a00","#ffcc00","#22c55e","#0ea5ff","#4f46e5","#a43cf5"],w1=["#ffffff","#ffd23a","#ff9d00","#ffe26a","#ff6a1a"],Br=10,Ai=1.15,xi=bt(0,1,0),$d=(i,e)=>new Ft({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function ll(i=1,e=.28){let t=new ni;for(let n=0;n<8;n++){let s=n/8*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function Jd(i=1,e=.46){let t=new ni;for(let n=0;n<10;n++){let s=n/10*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function R1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(90,58,36,1)"),t.addColorStop(.45,"rgba(90,58,36,.55)"),t.addColorStop(1,"rgba(90,58,36,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new un(i)}function Hh(i=260,e=8){let t=RAINBOW.length,n=i*t*e,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n*3),a=[],l=new Ue;for(let T=0;T<i;T++)for(let D=0;D<t;D++){l.set(RAINBOW[D]);for(let P=0;P<e;P++){let U=(T*t+D)*e+P;o.set([l.r,l.g,l.b],U*3)}}for(let T=0;T<i-1;T++)for(let D=0;D<t;D++)for(let P=0;P<e;P++){let U=(T*t+D)*e,X=((T+1)*t+D)*e,B=(P+1)%e;a.push(U+P,X+P,X+B,U+P,X+B,U+B)}let c=new $t;c.setAttribute("position",new An(s,3).setUsage(Ao)),c.setAttribute("normal",new An(r,3).setUsage(Ao)),c.setAttribute("color",new An(o,3)),c.setIndex(a),c.setDrawRange(0,0);let h=new Ft({vertexColors:!0,roughness:.3,clearcoat:.35,clearcoatRoughness:.25,specularIntensity:.4,emissive:"#ffffff",emissiveIntensity:.42,toneMapped:!1});h.onBeforeCompile=T=>{T.fragmentShader=T.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive * vColor.rgb;")};let d=new _e(c,h);d.frustumCulled=!1;let u=[],f=bt(),y=bt(),v=bt(),p=bt(),x=bt(),_=bt(),w=Array.from({length:e},(T,D)=>Math.cos(D/e*Math.PI*2)),b=w.map((T,D)=>Math.sin(D/e*Math.PI*2)),R=.12,S=.9,g=null;return{mesh:d,set(T,D){R=T,S=D},thick(T){R=T},clear(){u.length=0,g=null,c.setDrawRange(0,0)},lay(T,D,P,U,X){let B=u[0],L=ue=>{let ie=_.copy(D).normalize(),oe=new F().subVectors(P,ue).normalize().cross(ie);oe.lengthSq()<1e-4&&oe.copy(g??bt(1,0,0)),oe.normalize(),(g?oe.dot(g)<0:oe.y<0)&&oe.negate(),g=oe,u.unshift({p:ue.clone(),side:oe,t:U,w:R}),u.length>i&&(u.length=i)};if(!B){L(T);return}let j=B.p.distanceTo(T);if(j<X)return;let $=Math.min(12,Math.floor(j/X)),se=B.p.clone();for(let ue=1;ue<=$;ue++)L(x.lerpVectors(se,T,ue/$))},update(T){for(;u.length&&T-u[u.length-1].t>S;)u.pop();let D=u.length;if(D<2){c.setDrawRange(0,0);return}for(let P=0;P<D;P++){let U=u[Math.max(0,P-1)].p,X=u[Math.min(D-1,P+1)].p;f.subVectors(U,X),f.lengthSq()<1e-8&&f.copy(xi),f.normalize(),v.crossVectors(u[P].side,f).normalize(),y.crossVectors(f,v).normalize();let B=(T-u[P].t)/S,L=u[P].w*Sn(Vo(1-B,0,1))*Sn(Math.min(1,(P+1)/4)),j=L*.62;for(let $=0;$<RAINBOW.length;$++){x.copy(u[P].p).addScaledVector(y,(3-$)*L*1.04);for(let se=0;se<e;se++){p.copy(y).multiplyScalar(w[se]).addScaledVector(v,b[se]);let ue=((P*RAINBOW.length+$)*e+se)*3;s[ue]=x.x+p.x*j,s[ue+1]=x.y+p.y*j,s[ue+2]=x.z+p.z*j,r[ue]=p.x,r[ue+1]=p.y,r[ue+2]=p.z}}}c.attributes.position.needsUpdate=!0,c.attributes.normal.needsUpdate=!0,c.setDrawRange(0,(D-1)*RAINBOW.length*e*6)},get alive(){return u.length>1}}}function ys(i,e,t,{colors:n,gravity:s=0,drag:r=0,face:o=!1,swell:a=!1}={}){let l=new Vn(i,e,t);l.frustumCulled=!1,l.count=t;let c=new Ue,h=new Zt,d=new Xt,u=new Xt,f=bt(0,0,1),y=Array.from({length:t},(_,w)=>(n&&l.setColorAt(w,c.set(n[w%n.length])),{on:!1,p:bt(),v:bt(),r:bt(),w:bt(),age:0,life:1,s:1}));n&&(l.instanceColor.needsUpdate=!0);let v=0,p=0,x=()=>{h.position.set(0,0,0),h.scale.setScalar(0),h.updateMatrix();for(let _=0;_<t;_++)l.setMatrixAt(_,h.matrix);l.instanceMatrix.needsUpdate=!0};return x(),{mesh:l,emit(_,w,{life:b=1,s:R=1,spin:S=4}={}){let g=y[v];v=(v+1)%t,g.on=!0,g.p.copy(_),g.v.copy(w),g.age=0,g.life=b,g.s=R,g.r.set(Rt(v*3.1)*6,Rt(v*5.7)*6,Rt(v*7.3)*6),g.w.set((Rt(v)-.5)*S*2,(Rt(v+9)-.5)*S*2,(Rt(v+19)-.5)*S*2)},update(_,w,b){p=0;for(let R=0;R<t;R++){let S=y[R];if(!S.on)continue;if(S.age+=_,S.age>=S.life){S.on=!1,h.scale.setScalar(0),h.updateMatrix(),l.setMatrixAt(R,h.matrix);continue}p++,S.v.y-=s*_,S.v.multiplyScalar(Math.exp(-r*_)),S.p.addScaledVector(S.v,_),S.r.addScaledVector(S.w,_);let g=S.age/S.life,T=a?S.s*.65*(.6+g*1.2)*(1-Sn(wn(g,.5,1))):S.s*Math.min(1,S.age*14)*(g>.7?1-Sn((g-.7)/.3):1);h.position.copy(S.p),h.scale.setScalar(Math.max(1e-4,T)),o?(u.setFromAxisAngle(f,S.r.z),h.quaternion.copy(w.quaternion).multiply(u)):h.rotation.set(S.r.x,S.r.y,S.r.z),h.updateMatrix(),l.setMatrixAt(R,h.matrix)}l.instanceMatrix.needsUpdate=!0},clear(){y.forEach(_=>{_.on=!1}),x(),p=0},get live(){return p}}}function A1(i,{theme:e="orange",onEvent:t}={}){let n=ii[e],s=Oi(i);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new On;r.environment=s.env,r.environmentIntensity=.55;let o=new Tn("#ffffff",2.1),a=new Tn(n.rim,1.1);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(new jn("#ffffff","#ffd2a8",.85),o,a,o.target),o.castShadow=!0,o.shadow.mapSize.set(2048,1024),o.shadow.radius=3.5,o.shadow.normalBias=.03,o.shadow.bias=-4e-4;let l=bt(-1.6,7,4.4).normalize(),c=ts();c.theme(e,!0);let h=new Ve,d=new Ve,u=new Ve;h.add(d),d.add(u),u.position.y=-Ai,u.add(c.object),r.add(h),h.visible=!1;let f=cr(40,6),y=["#ff4a10","#ff9d00","#ffe26a"].map(q=>$d(new Ue(q).multiplyScalar(.45),{emissive:q,emissiveIntensity:.65,clearcoat:0})),v=new Ei(ll(1,.26)),p=ys(v,new Bt({toneMapped:!1,side:yn}),240,{colors:w1,drag:2.2,face:!0}),x=new hs(Jd(1,.48),{depth:.3,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3});x.center();let _=ys(x,$d("#ffc21a",{emissive:"#ff9d00",emissiveIntensity:.25,metalness:.15}),40,{gravity:9,drag:1.2}),w=ys(new qt(1,.55,.06),new kt({roughness:.45,side:yn,toneMapped:!1}),260,{colors:T1,gravity:7,drag:2.4}),b=new Mo(1,3),R=new kt({color:"#efe9e4",roughness:1}),S=ys(b,R,40,{drag:3.5});[p,_,w,S].forEach(q=>r.add(q.mesh));let g=new _e(new Ei(Jd(1,.62)),new Bt({color:"#ffd84a",toneMapped:!1,transparent:!0,depthWrite:!1})),T=new _e(new Ei(Jd(.62,.6)),new Bt({color:"#ffffff",toneMapped:!1,transparent:!0,depthWrite:!1}));T.position.z=.01,g.add(T),r.add(g),g.visible=!1;let D=new _e(v,new Bt({color:"#ffc21a",toneMapped:!1,side:yn})),P=new _e(v,new Bt({color:"#ffffff",toneMapped:!1,side:yn}));P.scale.setScalar(.55),P.position.z=.01,D.add(P),r.add(D),D.visible=!1;let U=new _e(new Cn(1,1),new Bt({map:R1(),transparent:!0,depthWrite:!1,opacity:0}));U.renderOrder=-1,r.add(U);let X=new Ve,B=new Ve,L=new Zt;B.position.y=-Ai,X.add(B),B.add(L),r.add(X),X.visible=!1;let j=new _e(new Cn(60,20),new br({color:"#5a3a24",opacity:.16}));j.rotation.x=-Math.PI/2,j.receiveShadow=!0,B.add(j);let $=cm(0,"#2a211d");B.add($);let se=[-.3,.3].map(q=>{let G=new Ve;return G.position.set(-1.28,0,q),G.rotation.z=Math.PI/2,[1,.68,.4].forEach((Se,ve)=>{let lt=new _e(f,y[ve]);lt.scale.setScalar(Se),lt.position.set(0,-(1-Se)*.9,ve*.2),G.add(lt)}),$.add(G),G});[-.3,.3].forEach(q=>{let G=new _e(new Mn(.13,.17,.2,24),$d("#5a4a42",{metalness:.4}));G.rotation.z=-Math.PI/2,G.position.set(-1.27,0,q),$.add(G)});let ue=q=>{se.forEach((G,Se)=>{let ve=(.34+.05*Math.sin(N*31+Se))*q;G.visible=ve>.02,G.scale.set(.2+.03*Math.sin(N*27+Se),ve,.2),G.position.x=-1.36-ve*.9}),ie.material.opacity=.35*Math.min(1,q)},ie=new Ln(new Dn({map:lm(),depthWrite:!1,transparent:!0,color:"#ff9a3a",toneMapped:!1,opacity:.35}));ie.position.set(-1.9,0,0),ie.scale.setScalar(2.2),$.add(ie);let oe=14,me=new Vn(new ki(.03,1,3,8),new Bt({color:"#ffb36b",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),oe);me.frustumCulled=!1,B.add(me);let ke=ys(b,R,40,{drag:3.5,swell:!0});B.add(ke.mesh);let Je=[];[c.object,$].forEach(q=>q.traverse(G=>{G.isMesh&&Je.push(G)}));let ae=q=>Je.forEach(G=>{G.castShadow=q});ae(!1);let Ee=new sn(30,1,.1,400),Fe=Br/2/Math.tan(15*Math.PI/180),Oe=1,Ie=1,je=.01,yt=5;function He(){Oe=i.clientWidth,Ie=i.clientHeight,!(!Oe||!Ie)&&(s.setSize(Oe,Ie,!1),Ee.aspect=Oe/Ie,je=Br/Ie,yt=Br/2*Ee.aspect,Ee.position.set(0,0,Fe),Ee.lookAt(0,0,0),Ee.updateProjectionMatrix(),Ee.updateMatrixWorld())}let Qe=(q,G)=>bt((q-Oe/2)*je,(Ie/2-G)*je,0),tt=new sn(22,1,.1,60);Ur(tt);function he(q){let G=en=>{let mt=bt(0,en,0).project(tt);return[q.left+(mt.x+1)/2*q.width,q.top+(1-mt.y)/2*q.height]},[Se,ve]=G(0),[,lt]=G(Ai*2),St=(ve-lt)/(Ai*2)*je,At=Qe(Se,ve),ot=At.clone().addScaledVector(xi,Ai*St),jt=bt(0,Ai,0).sub(tt.position).normalize(),hn=ot.clone().sub(Ee.position).normalize();return{feet:At,mid:ot,s:St,align:new Xt().setFromUnitVectors(jt,hn)}}function Me(q){X.position.copy(q.mid),X.quaternion.copy(q.align),X.scale.setScalar(q.s),o.target.position.copy(q.feet),o.position.copy(q.feet).addScaledVector(l,20);let G=o.shadow.camera,Se=yt+Math.abs(q.feet.x)+2*q.s,ve=5*q.s+.3*Se;Object.assign(G,{left:-Se,right:Se,top:ve,bottom:-ve,near:1,far:45}),G.updateProjectionMatrix()}let Le=q=>[(-yt-q.mid.x)/q.s,(yt-q.mid.x)/q.s],Ge=new Xt,Te=new Xt,We=new Xt,Ye=new Lt,it=bt(),pt=bt(),Ze=bt(),W=bt(1,0,0),Ut=bt(),dt=bt(),rt=bt(),we=bt(),Z=bt(1,0,0),Y=0,Q=0,E=.25,M=new li;function O(q,G){return Ut.lengthSq()===0&&Ut.copy(q),G>0&&(dt.lerp(rt.subVectors(q,Ut).divideScalar(G),1-Math.exp(-6*G)),Ut.copy(q)),it.set(q.x,q.y*.45,q.z*.35),it.lengthSq()<1e-6&&it.copy(W),it.normalize(),W.copy(it),rt.copy(dt).addScaledVector(it,-dt.dot(it)).clampLength(0,40),pt.copy(xi).addScaledVector(rt,.025).normalize(),Ze.crossVectors(it,pt).normalize(),pt.crossVectors(Ze,it),Ge.setFromRotationMatrix(Ye.makeBasis(it,pt,Ze))}function ce(q,G,Se,ve,lt,St){O(G,lt);let At=Ze.dot(we.subVectors(Ee.position,q).normalize());At<-.25?Q=Math.PI:At>.25&&(Q=0),Y+=(Q-Y)*(1-Math.exp(-9*lt)),Ge.multiply(We.setFromAxisAngle(Z,Se)),ve>=1?Te.copy(Ge):Te.slerp(Ge,1-Math.exp(-ve*lt)),h.position.copy(q),h.quaternion.copy(Te).multiply(We.setFromAxisAngle(xi,Y)),d.rotation.set(0,0,0),$.quaternion.copy(Te).multiply(We.setFromAxisAngle(Z,E*Math.cos(Y))),$.scale.setScalar(St),$.position.copy(q).addScaledVector(we.set(0,1,0).applyQuaternion(Te),-(Ai+.1)*St)}function K(q,G,Se){O(q,Se),$.quaternion.slerp(Ge,1-Math.exp(-G*Se))}function le(q){if(!$.visible||C<.5)return;$.updateMatrixWorld(!0);let G=$.localToWorld(Un.set(-1.75,0,0)),Se=we.set(-1,0,0).applyQuaternion($.quaternion);nt(G,q,2),Rt(N*57)<.45&&S.emit(G.clone(),Se.clone().multiplyScalar((2+Rt(N*5)*2)*q).add(bt(0,Rt(N*9)*q,0)),{life:.45+Rt(N*3)*.3,s:(.12+Rt(N*7)*.1)*q,spin:1})}function te(q,G){for(let Se=0;Se<18;Se++){let ve=Se/18*Math.PI*2;S.emit(q.clone().add(bt(Math.cos(ve)*.3*G,.1*G,Math.sin(ve)*.2*G)),bt(Math.cos(ve)*5.5*G,(.4+Rt(Se)*.9)*G,Math.sin(ve)*2.5*G),{life:.75+Rt(Se)*.3,s:(.24+Rt(Se*3)*.16)*G,spin:1})}}let I=null,N=0,ee=0,C=0,re=0,ne=0,xe=1,ge={x:0,y:0},pe=()=>Ee.aspect<.8?1.22:1.5,Be=(q,G)=>{I.fired.has(q)||(I.fired.add(q),G?.())},ht=q=>t?.(q);function Ae(q,G,Se){for(let ve=0;ve<(Se?22:10);ve++){let lt=Se?22:10,St=ve/lt*Math.PI*2+Rt(ve)*.3,At=.5+Rt(ve+3)*.8;_.emit(q.clone().addScaledVector(xi,Ai*G),bt(Math.cos(St)*7.5*G,At*8.5*G,Math.sin(St)*3.5*G),{life:1.2+Rt(ve)*.5,s:(.2+Rt(ve+7)*.13)*G,spin:7})}if(Se)for(let ve=0;ve<200;ve++){let lt=Rt(ve*1.7)*Math.PI*2,St=3.5+Rt(ve*2.3)*8.5;w.emit(q.clone().addScaledVector(xi,Ai*G*.8),bt(Math.cos(lt)*St*.8*G,(7+Rt(ve*3.1)*9)*G,Math.sin(lt)*St*.5*G),{life:1.8+Rt(ve)*1,s:(.11+Rt(ve*4.9)*.07)*G,spin:12})}for(let ve=0;ve<26;ve++){let lt=Rt(ve*9.1)*Math.PI*2,St=3+Rt(ve*4.4)*5;p.emit(q.clone().addScaledVector(xi,Ai*G),bt(Math.cos(lt)*St*G,Math.sin(lt)*St*G,0),{life:.5+Rt(ve)*.4,s:(.08+Rt(ve*2)*.1)*G})}I.pow={t:0,at:q.clone().addScaledVector(xi,Ai*G).add(bt(0,0,-.9*G)),s:G*(Se?1:.7)},ee=Se?1:.7}function nt(q,G,Se=2){for(let ve=0;ve<Se;ve++){let lt=Rt(N*91+ve*13);p.emit(q.clone().add(bt((lt-.5)*.9*G,(Rt(lt*7)-.5)*.9*G,0)),bt((Rt(lt*3)-.5)*2*G,(Rt(lt*5)-.5)*2*G,0),{life:.45+lt*.4,s:(.06+Rt(lt*11)*.09)*G})}}let De=2.2,Re=.4,ut=.9,Kt=1;function Pn(q){let{mid:G,s:Se}=q,ve=yt,lt=Br/2,St=Math.min(ve*.62,6.2*Se),At=Math.min(G.y+3.2,lt*.92),ot=G.clone().addScaledVector(xi,1*Se),jt=Vo(Ee.aspect,.5,1),hn=[bt(-ve-4,-lt-2.5,3*jt),bt(-ve*.04,lt*.62,1),bt(ve*.6,lt*.32,-3.5),bt(ve*.04,-lt*.72,7.5*jt),bt(-St*1.25+G.x,At*.65,2*jt)],en=hn.length-1,mt=18,fn=1.25;for(let Ys=0;Ys<=mt;Ys++){let $h=Ys/mt,sf=-Math.PI/2+$h*fn*Math.PI*2,rf=St*(1-$h)**1.15;hn.push(bt(G.x+Math.sin(sf)*rf,ks(At,ot.y,Sn($h)),Math.cos(sf)*rf*.85))}let $n=new Hn(hn,!1,"centripetal");return $n.arcLengthDivisions=600,{path:$n,hover:ot,helixAt:en/(hn.length-1)}}let rn=.45,Ht=.4,In=[.08,.45],_n=1.2,Gn=1.2,ye=.86,be=.55,Xe=q=>q.mid.clone().addScaledVector(xi,be*q.s),gt=(q,G,Se)=>bt(q*(Fe-Se)/Fe,G*(Fe-Se)/Fe,Se);function _t(q){let G=Xe(q),{s:Se}=q,ve=yt,lt=Br/2,St=Math.min(ve*.3,2.8*Se),At=lt*.9,ot=[G.clone()],jt=18;for(let en=1;en<=jt;en++){let mt=en/jt,fn=Math.PI/2+mt*1.25*Math.PI*2,$n=St*Sn(Math.min(1,mt*1.6));ot.push(bt(G.x+Math.sin(fn)*$n,ks(G.y,At,mt**.8),Math.cos(fn)*$n*.85))}ot.push(gt(ve*.5,lt*1.02,-4),gt(ve*.5,lt*.86,-40),gt(ve*.42,lt*.78,-160));let hn=new Hn(ot,!1,"centripetal");return hn.arcLengthDivisions=800,{path:hn}}let qe=bt(),tn=bt(),xn=bt(),Un=bt(),Zn=new Xt;function Ci(q){let G=q.spot.s,Se=$.position.clone(),ve=bt(1,0,0).applyQuaternion($.quaternion).setY(0);ve.lengthSq()<1e-4&&ve.set(1,0,0),ve.normalize();let lt=Math.sign(ve.x)||1,St=Se.clone().addScaledVector(ve,2.4*G).addScaledVector(xi,.8*G);q.boardPath=new Hn([Se,St,gt(lt*yt*.55,Br/2*.95,-12),gt(lt*yt*.45,Br/2*.85,-110)],!1,"centripetal")}function Ne(q,G,Se){if(!q.boardPath||!$.visible)return;let ve=Math.min(1,G/Kt),lt=ve*ve;tn.copy($.position),$.position.copy(q.boardPath.getPointAt(lt)),qe.subVectors($.position,tn).divideScalar(Math.max(Se,.001)),K(qe,10,Se),$.scale.setScalar(q.spot.s),C=ks(C,1.3,1-Math.exp(-10*Se)),ve>=1&&($.visible=!1)}let J=1.75,Mt=1.95,H=2.6,m=.65,A=bt(),z=new Xt,k=new Zt;function V(q,G){q.leapt=!0,q.x0=G,q.from.copy(L.position),q.fromQ.copy(L.quaternion),c.set("leap"),ne+=7}function de(q){let G=q.t;Be("whoosh",()=>{let mt=q.where();mt&&(q.spot=he(mt),Me(q.spot)),ht("whoosh")});let[Se,ve]=Le(q.spot),lt,St,At,ot,jt=.22,hn;if(q.leapt){let mt=G-Mt;lt=q.x0+.9*mt+26*Math.max(0,mt-.45)**2,St=.42+2.2*mt*Math.exp(-3.2*mt)+.6*Math.max(0,mt-.45),At=-1.03+.85*Sn(wn(mt,.25,.6)),ot=.18-.3*Sn(wn(mt,.3,.7)),jt=.22+Math.PI*2*Sn(wn(mt,0,.5)),hn=mt<.4?.1:1.3,mt>.4&&Be("pass",()=>ht("pass")),mt>.4&&mt<.5&&Rt(N*33)<.8&&ke.emit(bt(lt-1.3,St,0),bt(-2-Rt(N)*2,Rt(N*5)*1.2,Rt(N*8)-.5),{life:.5,s:.2,spin:0})}else{let mt=1-(1-wn(G,0,J))**3,fn=Sn(wn(G,J-.55,J));lt=ks(Se-3.5,-.55,mt),St=.42+(.08*Math.sin(N*9)+.1*Math.sin(Math.PI*wn(G,.2,.9)))*(1-fn),At=-.18+.12*Math.sin(G*5)*(1-fn)-.85*fn,ot=.06-.06*fn+.24*Math.sin(Math.PI*wn(G,J-.55,J+.25)),hn=1-fn*.92,fn>.05&&fn<.98&&Rt(N*50)<.55&&ke.emit(bt(lt+1,.08,.2+(Rt(N)-.5)*.6),bt(1.6+Rt(N*3)*1.6,.6+Rt(N*7)*.8,(Rt(N*9)-.5)*1.2),{life:.55+Rt(N*2)*.3,s:.22+Rt(N*4)*.18,spin:0}),G>=Mt&&V(q,lt)}$.position.set(lt,St,0),$.rotation.set(jt,At,ot,"ZYX"),$.visible=!q.noBoard&&lt<ve+5,ue(hn);let en=q.leapt?G-Mt>.45?1:0:1-Sn(wn(G,J-.7,J-.1));for(let mt=0;mt<oe;mt++){let fn=.6+Rt(mt)*1.4,$n=(N*9+Rt(mt+5)*6)%6;k.position.set(lt-2.2-$n*.9,.25+Rt(mt+9)*2.6,-.6+Rt(mt+2)*1.2),k.rotation.set(0,0,Math.PI/2),k.scale.set(1,Math.max(.001,fn*en*(1-$n/6)),1),k.updateMatrix(),me.setMatrixAt(mt,k.matrix)}if(me.instanceMatrix.needsUpdate=!0,me.visible=en>.01&&$.visible,!q.leapt)$.updateMatrix(),L.position.set(0,.1,0).applyMatrix4($.matrix),L.quaternion.copy($.quaternion),L.rotateX(-.2),ge.x=.5,ge.y=.05;else{let mt=wn(G,Mt,H);if(mt<1)L.position.lerpVectors(q.from,A,mt),L.position.y+=1.7*Math.sin(Math.PI*mt),L.quaternion.slerpQuaternions(q.fromQ,z,Sn(mt)).multiply(Zn.setFromAxisAngle(xi,Sn(mt)*Math.PI*2));else if(L.position.set(0,0,0),L.quaternion.identity(),!q.landed){let fn=q.where();fn&&(q.spot=he(fn),Me(q.spot)),q.landed=!0,q.landT=G,ne-=12,c.set("wave"),c.poke(),ht("land"),q.cb.land?.();for(let $n=0;$n<14;$n++){let Ys=$n/14*Math.PI*2;ke.emit(bt(Math.cos(Ys)*.4,.08,Math.sin(Ys)*.3),bt(Math.cos(Ys)*3.2,.3+Rt($n)*.6,Math.sin(Ys)*1.6),{life:.6+Rt($n)*.25,s:.2+Rt($n*3)*.12,spin:0})}}ge.x=q.landed?0:.3,ge.y=0}L.updateWorldMatrix(!0,!1),L.getWorldPosition(h.position),L.getWorldQuaternion(h.quaternion),h.position.add(tn.set(0,Ai*q.spot.s,0).applyQuaternion(h.quaternion)),d.rotation.set(0,0,0),q.landed&&G-q.landT>m&&Be("done",()=>{h.visible=!1,q.cb.done?.()})}function fe(q){let G=I;G.t+=q;let Se=G.t,ve=G.spot.s;if(G.kind==="hello"){de(G);return}if(G.kind==="arrive"){if(Se<De){let St=Se/De,At=1-(1-St)**1.55;xe=ks(pe(),1,Sn(wn(At,.84,1))),tn.copy(h.position),xn.copy(G.path.getPointAt(At)),qe.subVectors(xn,tn).divideScalar(Math.max(q,.001)),St<.02&&qe.copy(G.path.getTangentAt(At));let ot=Sn(wn(At,.2,.33))*Math.PI*2-Sn(wn(At,.5,.6))*Math.PI*2;ce(xn,qe,ot,St<.02?1:12,q,ve*xe),C=ks(C,At>.95?.3:1,1-Math.exp(-10*q)),Be("whoosh",()=>ht("whoosh")),At>.5&&Be("pass",()=>ht("pass")),At>G.helixAt&&Be("spiral",()=>ht("spiral"))}else if(G.landed)h.position.copy(G.spot.mid),h.quaternion.slerp(G.spot.align,1-Math.exp(-16*q)),d.rotation.set(0,0,0),Se-G.landT>ut&&Be("done",()=>{h.visible=!1,G.cb.done?.()});else{Be("hop",()=>{let At=G.where();At&&(G.spot=he(At)),G.from=h.position.clone(),G.fromQ=h.quaternion.clone(),xe=1,c.set("leap"),ne+=6,Ci(G)});let St=wn(Se,De,De+Re);h.position.lerpVectors(G.from,G.spot.mid,St),h.position.y+=.9*ve*Math.sin(Math.PI*St),h.quaternion.slerpQuaternions(G.fromQ,G.spot.align,Sn(St)).multiply(Zn.setFromAxisAngle(xi,Sn(St)*Math.PI*2)),d.rotation.set(0,0,0),St>=1&&(h.position.copy(G.spot.mid),h.quaternion.copy(G.spot.align),G.landed=!0,G.landT=Se,ne-=6,c.set("celebrating"),c.poke(),Ae(G.spot.feet,ve,!0),te(G.spot.feet,ve),ht("land"),G.cb.land?.())}Se>=De&&Ne(G,Se-De,q);let lt=1-wn(h.position.distanceTo(G.spot.mid),.1*ve,2.5*ve);U.material.opacity=.17*(G.landed&&!h.visible?0:lt),le(Se<De?ve*xe:ve)}else{let lt=Xe(G.spot),St=lt.y-(Ai+.1)*ve;if(Se<_n){if(Se>=rn&&Be("swap",()=>{h.visible=!0,$.visible=!0,G.cb.swap?.(),ht("whoosh"),$.position.set(-yt-3.5*ve,St,G.spot.mid.z),Te.identity(),$.quaternion.identity(),$.scale.setScalar(ve)}),$.visible){let ot=S1(wn(Se,rn,rn+Ht));$.position.set(ks(-yt-3.5*ve,G.spot.mid.x,ot),St,G.spot.mid.z),Te.setFromEuler(M.set(0,0,.12*Math.sin(Math.PI*ot))),$.quaternion.copy(Te).multiply(Zn.setFromAxisAngle(Z,E)),ot<1&&(C=.9*(1-ot)+.15)}let At=wn(Se,rn+In[0],rn+In[1]);if(h.position.lerpVectors(G.spot.mid,lt,Sn(At)),h.position.y+=.75*ve*Math.sin(Math.PI*At),h.quaternion.slerpQuaternions(G.spot.align,Te,Sn(At)),d.rotation.set(0,0,0),qe.set(0,0,0),At>0&&At<1&&Be("hopOn",()=>{ne+=5}),At>=1){Be("onBoard",()=>{ne-=5,c.set("surfcool"),c.poke()});let ot=Sn(wn(Se,rn+In[1],_n));re+=(-.16*ot-re)*(1-Math.exp(-18*q)),ne=0,C=.25+.2*Math.sin(Se*60)*Math.sin(Se*23)+.35*ot,Be("ignite",()=>ht("ignite")),h.position.x+=(Rt(Se*300)-.5)*.05*ve*ot,h.position.y+=(Rt(Se*410)-.5)*.03*ve*ot,$.position.set(h.position.x,h.position.y-(Ai+.1)*ve,G.spot.mid.z)}U.material.opacity=h.visible?.17*(1-wn(h.position.y-G.spot.mid.y,0,1.2*ve)):0}else{Be("launch",()=>{re=-.2,ne=9,ht("launch"),Ae(G.spot.feet,ve,!1),te(G.spot.feet,ve),Y=Q=0,Ut.set(0,0,0),dt.set(0,0,0)});let At=Vo((Se-_n)/Gn,0,1),ot=At**1.75;xe=ks(1,pe(),Sn(wn(At,0,.3))),tn.copy(h.position),xn.copy(G.path.getPointAt(ot)),qe.subVectors(xn,tn).divideScalar(Math.max(q,.001)),qe.lengthSq()<1e-6&&qe.copy(xi),ce(xn,qe,Sn(wn(ot,.55,.75))*Math.PI*2,12,q,ve*xe),C=ks(C,1.25,1-Math.exp(-12*q)),U.material.opacity=.17*(1-wn(h.position.y-G.spot.mid.y,0,1.2*ve)),At>=ye&&Be("gone",()=>G.cb.gone?.()),At>=1&&Be("twinkle",()=>{h.visible=!1,$.visible=!1,G.twinkle={t:0,at:h.position.clone()},ht("twinkle")})}le(ve*xe)}}function Ce(q){I&&h.scale.setScalar(I.spot.s*xe),I&&I.kind!=="hello"&&ue(C),ne+=-re*230*q,ne*=Math.exp(-10*q),re=Vo(re+ne*q,-.32,.32),u.scale.set(1-re*.5,1+re,1-re*.5),hr(f,N*1.8,.9),c.lookAt(ge.x,ge.y),c.update(q,Ee),[p,_,w,S,ke].forEach(Se=>Se.update(q,Ee,N));let G=I;if(G?.pow){let Se=G.pow,ve=Se.t/.42;Se.t+=q,g.visible=ve<1,g.visible&&(g.position.copy(Se.at),g.quaternion.copy(Ee.quaternion),g.rotateZ(ve*.6),g.scale.setScalar(Se.s*1.7*b1(Math.min(1,ve*2.5))*(1-Sn(wn(ve,.55,1)))),g.material.opacity=T.material.opacity=1-Sn(wn(ve,.6,1)))}if(G?.twinkle){let Se=G.twinkle,ve=Se.t/.6;Se.t+=q,D.visible=ve<1,D.visible&&(D.position.copy(Se.at),D.quaternion.copy(Ee.quaternion),D.rotateZ(ve*2.4),D.scale.setScalar(Math.max(.001,Math.sin(Math.PI*ve)**.7*3.4)))}G&&(U.position.copy(G.spot.feet).addScaledVector(xi,.01),U.rotation.set(-Math.PI/2+.42,0,0),U.scale.set(2.6*G.spot.s,1.3*G.spot.s,1)),ee=Math.max(0,ee-q*3.2),Ee.position.set((Rt(N*97)-.5)*.22*ee*ee,(Rt(N*131)-.5)*.22*ee*ee,Fe),Ee.updateMatrixWorld(),r.updateMatrixWorld(!0)}let ze=()=>I&&(!I.over||p.live||_.live||w.live||S.live||ke.live||g.visible||D.visible),$e=q=>q.kind==="leave"?q.fired.has("twinkle"):q.fired.has("done")&&!$.visible,ft=0,Tt=0,Ke=!1,Nt=q=>{let G=Vo((q-ft)/1e3,0,.05);if(ft=q,s.ready&&(N+=G,I&&!I.over&&fe(G),Ce(G)),I&&!I.over){let Se=I.t;$e(I)&&(I.over=!0),Se>8&&(I.over=!0)}s.render(r,Ee),ze()?Tt=requestAnimationFrame(Nt):xt()};function at(){Ke||(Ke=!0,He(),ft=performance.now(),Tt=requestAnimationFrame(Nt))}function xt(){Ke=!1,cancelAnimationFrame(Tt),h.visible=!1,$.visible=!1,U.material.opacity=0,X.visible=!1,ke.clear(),ae(!1),[g,D].forEach(q=>{q.visible=!1}),[p,_,w,S].forEach(q=>q.clear()),s.render(r,Ee),I=null}let Et=new ResizeObserver(()=>{let q=Oe,G=Ie;He(),(q!==Oe||G!==Ie)&&I&&!I.over&&st.skip()});He(),h.visible=!1,c.set("happy",!0),c.still(),s.render(r,Ee),[h,g,D,X].forEach(q=>{q.visible=!0}),s.softStart(r,Ee),[h,g,D,X].forEach(q=>{q.visible=!1}),Et.observe(i);function Vt(q,G,Se){I&&xt(),He();let ve=he(G());return I={kind:q,t:0,spot:ve,where:G,cb:Se,fired:new Set,over:!1,landed:!1},ge.x=ge.y=0,ae(q==="hello"),X.visible=q==="hello",U.material.opacity=0,(q==="hello"?B:r).add($),$.visible=q==="arrive",$.position.set(0,0,0),$.quaternion.identity(),$.scale.setScalar(1),Te.identity(),Y=Q=0,W.set(1,0,0),Ut.set(0,0,0),dt.set(0,0,0),re=0,ne=0,C=0,xe=q==="arrive"?pe():1,h.scale.setScalar(ve.s),I}let st={arrive(q,G={}){let Se=Vt("arrive",q,G);Object.assign(Se,Pn(Se.spot)),h.position.copy(Se.path.getPointAt(0)),h.visible=!0,c.set("surf",!0),at()},leave(q,G={}){let Se=Vt("leave",q,G);Object.assign(Se,_t(Se.spot)),h.position.copy(Se.spot.mid),h.quaternion.copy(Se.spot.align),h.visible=!1,c.set("celebrating",!0),c.set("cool"),at()},hello(q,G={}){let Se=Vt("hello",q,G);Object.assign(Se,{leapt:!1,x0:0,from:bt(),fromQ:new Xt,noBoard:!1}),Me(Se.spot),h.visible=!0,c.set("surf",!0),c.still(),at()},skip(){let q=I;if(!(!q||q.over)){if(q.kind==="hello"){if(q.landed){q.t=Math.max(q.t,q.landT+m);return}q.leapt||(V(q,$.position.x),q.noBoard=!0),q.t=Math.max(q.t,H);return}q.kind==="arrive"?!q.landed&&q.t<De?q.t=De:q.landed&&(q.t=Math.max(q.t,q.landT+ut)):(q.fired.has("swap")||(q.fired.add("swap"),q.cb.swap?.()),h.visible=!1,$.visible=!1,q.over=!0,q.fired.add("twinkle"),q.fired.has("gone")||(q.fired.add("gone"),q.cb.gone?.()))}},cancel(q){I&&(!q||I.kind===q)&&xt()},get busy(){return!!I&&!I.over},destroy(){I&&xt(),Et.disconnect(),r.traverse(q=>{q.geometry?.dispose();for(let G of[q.material].flat())G?.map?.dispose(),G?.dispose?.()}),s.dispose()}};return st}var C1=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Bh(i,[e,t,n]){let s=c=>(c*i).toFixed(3),r=(c,h)=>Math.round(c+(255-c)*h),[o,a,l]=[r(e,.55),r(t,.55),r(n,.55)];return`radial-gradient(circle 24vmax at 84% 8%, rgba(255,252,236,${s(1)}) 0%, rgba(${o},${a},${l},${s(.75)}) 22%, rgba(${o},${a},${l},${s(.22)}) 48%, rgba(${o},${a},${l},0) 70%), linear-gradient(180deg, rgba(143,208,255,${s(1)}) 0%, rgba(191,230,255,${s(1)}) 34%, rgba(228,244,255,${s(1)}) 70%, rgba(246,251,255,${s(1)}) 100%)`}function P1(){let t=document.createElement("canvas");t.width=256,t.height=160;let n=t.getContext("2d"),s=[[70,100,46],[118,78,58],[170,92,48],[206,108,34],[40,114,30],[140,112,44]];for(let[a,l,c]of s){let h=n.createRadialGradient(a,l-c*.35,c*.1,a,l,c);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.72,"rgba(255,255,255,.96)"),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill()}n.globalCompositeOperation="source-atop";let r=n.createLinearGradient(0,70,0,160);r.addColorStop(0,"rgba(190,214,238,0)"),r.addColorStop(1,"rgba(170,198,228,.55)"),n.fillStyle=r,n.fillRect(0,0,256,160);let o=new un(t);return o.colorSpace=nn,o}function zr(i,e){let t=new Dn({map:P1(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,fog:!1}),n=new Ve,s=Array.from({length:i},(r,o)=>{let a=new Ln(t),l={s:a,i:o,flip:C1(o*9.7)<.5,...e(o)};return a.position.copy(l.pos),a.scale.set(l.size*(l.flip?-1:1),l.size*.62,1),a.renderOrder=-2,n.add(a),l});return{group:n,mat:t,puffs:s}}var jd=(i,e,t)=>Math.max(e,Math.min(t,i)),qi=i=>i*i*(3-2*i),yi=(i,e,t)=>i+(e-i)*t,Yi=(i,e,t)=>jd((i-e)/(t-e),0,1),ui=(i=0,e=0,t=0)=>new F(i,e,t),bn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},hm=10,Wo=1.15,zh=ui(0,1,0),Gs=.75,ur=3,cl=3.28,Kd=3.9,kh=-300,hl=.9,Xo=9,I1=4.6,L1=[8,7,26],D1=(i,e)=>new Ft({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function Gh(i,e,t,n){let s=i.getContext("2d"),r=i.width,o=i.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,n),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,n),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<16;l++){let c=bn(l*3.7)*o,h=4+bn(l*5.1)*18;s.globalAlpha=.12+bn(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":n,s.beginPath(),s.moveTo(0,c);for(let d=0;d<=r;d+=16)s.lineTo(d,c+Math.sin(d/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function Qd(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new un(i)}var N1=i=>{let e=new Ue(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function U1(i,{onEvent:e}={}){let t=ii.orange,n=Oi(i);n.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new On;s.environment=n.env,s.environmentIntensity=.55;let r=new Tn("#ffffff",2.1),o=new Tn(t.rim,1.1);r.position.set(-1.6,7,4.4),o.position.set(3,4,-4),s.add(new jn("#ffffff","#ffd2a8",.85),r,o);let a=ts();a.theme("orange",!0);let l=new Ve,c=new Ve,h=new Ve;l.add(c),c.add(h),h.position.y=-Wo,h.add(a.object),s.add(l),l.visible=!1;let d=cr(40,6),u=["#ff4a10","#ff9d00","#ffe26a"].map(I=>D1(new Ue(I).multiplyScalar(.45),{emissive:I,emissiveIntensity:.65,clearcoat:0})),f=[-.24,.24].map(I=>{let N=new Ve;return N.position.set(I,.02,.04),[1,.66,.38].forEach((ee,C)=>{let re=new _e(d,u[C]);re.scale.setScalar(ee),re.position.set(0,(1-ee)*.9,.01*C),re.rotation.z=Math.PI,N.add(re)}),h.add(N),N}),y=Hh();s.add(y.mesh);let v=ys(new Ei(ll(1,.26)),new Bt({toneMapped:!1,side:yn}),220,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.6,face:!0});s.add(v.mesh);let p=document.createElement("canvas");p.width=512,p.height=256,Gh(p,"#f7c948","#ff9f1c","#c9921a");let x=new un(p);x.colorSpace=nn;let _=new Ve;_.position.set(0,hl,kh),s.add(_);let w=new kt({map:x,roughness:.75,emissive:"#f7c948",emissiveIntensity:.16,transparent:!0}),b=new _e(new En(Xo,64,40),w);b.rotation.z=.32,_.add(b);let R=new Dn({map:Qd(),color:"#f7c948",blending:Bn,depthWrite:!1,transparent:!0,toneMapped:!1}),S=new Ln(R);S.scale.setScalar(Xo*4.4),S.renderOrder=-1,_.add(S);let g=new Ve;g.rotation.set(1.22,0,-.3),_.add(g);let T=[0,1,2,3].map(I=>{let N=new Bt({color:"#f7c948",transparent:!0,opacity:.5,toneMapped:!1,depthWrite:!1});return g.add(new _e(new ci(Xo*(1.42+I*.16),.06,8,180),N)),N}),D=380,P=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),U=new Vn(new qt(.06,.06,1),P,D);U.frustumCulled=!1,s.add(U);let X=Array.from({length:D},(I,N)=>{let ee=bn(N*1.3)*Math.PI*2,C=3+bn(N*2.9)**.7*22;return{x:Math.cos(ee)*C,y:hl+Math.sin(ee)*C*.7,z:yi(-330,18,bn(N*4.1))}}),B=new Ue,L=new Float32Array(900*3);for(let I=0;I<900;I++)L.set([(bn(I*1.1)-.5)*1800,(bn(I*2.2)-.5)*1100,-900-bn(I*3.3)*500],I*3);let j=new $t;j.setAttribute("position",new An(L,3));let $=new cs({color:"#ffffff",size:2,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),se=new As(j,$);se.frustumCulled=!1,s.add(se);let ue=zr(64,I=>{let N=bn(I*5.3)*Math.PI*2,ee=7+bn(I*6.1)**.8*30;return{x:Math.cos(N)*ee*1.25,y:hl+Math.sin(N)*ee*.7-2,z0:yi(-280,-24,bn(I*7.7)),size:9+bn(I*8.9)*16,pos:ui(0,0,-400)}});s.add(ue.group);let ie=new sn(30,1,.1,2600),oe=hm/2/Math.tan(15*Math.PI/180),me=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),ke=new _e(new Cn(4,4),me);ke.position.z=-.3,ke.renderOrder=999,ie.add(ke),s.add(ie);let Je=1,ae=1,Ee=.01;function Fe(){Je=i.clientWidth,ae=i.clientHeight,!(!Je||!ae)&&(n.setSize(Je,ae,!1),ie.aspect=Je/ae,Ee=hm/ae,(!He||He.t<Gs)&&(ie.position.set(0,0,oe),ie.fov=30,ie.lookAt(0,0,0)),ie.updateProjectionMatrix(),ie.updateMatrixWorld())}let Oe=(I,N)=>ui((I-Je/2)*Ee,(ae/2-N)*Ee,0),Ie=new sn(22,1,.1,60);Ur(Ie);function je(I){let N=ht=>{let Ae=ui(0,ht,0).project(Ie);return[I.left+(Ae.x+1)/2*I.width,I.top+(1-Ae.y)/2*I.height]},[ee,C]=N(0),[,re]=N(Wo*2),ne=(C-re)/(Wo*2)*Ee,xe=Oe(ee,C),ge=xe.clone().addScaledVector(zh,Wo*ne),pe=ui(0,Wo,0).sub(Ie.position).normalize(),Be=ge.clone().sub(ie.position).normalize();return{feet:xe,mid:ge,s:ne,align:new Xt().setFromUnitVectors(pe,Be)}}let yt=new Xt().setFromEuler(new li(-.8,Math.PI,0,"XYZ")),He=null,Qe=0,tt=0,he=0,Me=0,Le=I=>e?.(I),Ge=(I,N)=>{He.fired.has(I)||(He.fired.add(I),N?.())},Te=ui(),We=ui(),Ye=ui(),it=new Xt,pt=new Ue,Ze=new Ue,W=ui(),Ut=ui(),dt=ui(),rt=new Zt,we=ui(0,hl+Xo*.1,kh+Xo*.96);function Z(I){if(He.day){i.style.background=Bh(I,He.tone);return}let[N,ee,C]=He.tone;i.style.background=`radial-gradient(90% 70% at 50% 42%, rgba(${N},${ee},${C},${(.2*I).toFixed(3)}), rgba(${N},${ee},${C},0) 72%), rgba(${L1},${I.toFixed(3)})`}function Y(I){let N=He;N.t+=I;let ee=N.t,C=N.spot.s;ee>.04&&Ge("swap",()=>N.cb.swap?.());let re=qi(Yi(ee,0,.2));Z(re),b.rotation.y+=I*.18,w.opacity=re,R.opacity=re*(N.day?.28:.75);let ne=qi(Yi(ee,ur-.05,ur+.2));T.forEach(De=>{De.opacity=re*yi(.45,1,ne)}),g.scale.setScalar(1+.14*ne);let xe=0;if(ee<Gs){let De=qi(Yi(ee,.02,.26));ee<.3&&(he+=(-.18*De-he)*(1-Math.exp(-18*I)),Me=0),ee>.1&&Ge("ignite",()=>{Le("ignite"),a.set("excited")}),ee>.3&&Ge("launch",()=>{Le("launch"),Me=8,a.set("leap")});let Re=1-(1-qi(Yi(ee,.3,Gs)))**2;We.copy(l.position),l.position.copy(N.spot.mid).addScaledVector(zh,1.2*C*Re),ee<.3&&(l.position.x+=(bn(ee*300)-.5)*.04*C*De),Te.subVectors(l.position,We).divideScalar(Math.max(I,.001)),Te.lengthSq()<1e-6&&Te.copy(zh),l.quaternion.copy(N.spot.align).slerp(yt,qi(Yi(ee,.3,Gs))),tt=yi(tt,ee>.3?1.1:ee>.1?.35:0,1-Math.exp(-12*I)),N.L=l.position.clone()}else if(ee<ur){Ge("whoosh",()=>Le("whoosh")),xe=Yi(ee,Gs,ur);let De=xe**1.7,Re=qi(xe);We.copy(l.position),l.position.set(yi(N.L.x,we.x,Re)+Math.sin(xe*Math.PI*2)*.35*C*(1-xe),yi(N.L.y,we.y,Re)+Math.sin(xe*Math.PI)*.5*C,yi(N.L.z,we.z,De)),Te.subVectors(l.position,We).divideScalar(Math.max(I,.001)),l.quaternion.copy(yt),c.rotation.y=qi(Yi(xe,.3,.55))*Math.PI*2,tt=yi(tt,1.25,1-Math.exp(-10*I)),xe>.55&&Ge("pass",()=>Le("pass"))}else xe=1,Ge("arrive",()=>{l.visible=!1,tt=0,Le("twinkle");for(let De=0;De<50;De++){let Re=bn(De*9.1)*Math.PI*2,ut=4+bn(De*4.4)*10;v.emit(we.clone(),ui(Math.cos(Re)*ut,Math.sin(Re)*ut,bn(De)*2),{life:.45+bn(De)*.4,s:.06+bn(De*2)*.12})}});if(ee>=Gs){let De=qi(Yi(xe,0,.32)),Re=qi(Yi(ee,ur,cl+.25)),ut=yi(oe-N.L.z,I1,De),Kt=ee<ur?l.position.x:we.x,Pn=ee<ur?l.position.y:we.y,rn=ee<ur?l.position.z:we.z;W.set(yi(0,Kt,De),yi(0,Pn+.7*C,De),rn+ut),Re>0&&W.lerp(ui(we.x,we.y,kh+Xo*.55),Re),Ut.set(yi(0,we.x,De),yi(0,hl+.4,De),yi(0,kh,De)),ie.position.copy(W),ie.lookAt(Ut),ie.fov=30+12*qi(Yi(xe,.05,.45))+18*Re,ie.updateProjectionMatrix(),ie.updateMatrixWorld()}let ge=qi(Yi(ee,cl,cl+.18)),pe=qi(Yi(ee,Kd-.24,Kd-.06));if(me.opacity=ge,me.color.copy(pt).lerp(Ze,pe),ee>=Kd&&Ge("done",()=>{i.style.background=N.end,N.over=!0,N.cb.done?.()}),l.visible&&tt>.5){let De=C;Ye.set(0,-Wo*.78,0).applyQuaternion(it.copy(l.quaternion)).multiplyScalar(De).add(l.position),y.thick(.1*De),y.lay(Ye,Te.lengthSq()>1e-6?Te:zh,ie.position,Qe,.16*De);for(let Re=0;Re<2;Re++){let ut=bn(Qe*91+Re*13);v.emit(Ye.clone().add(ui((ut-.5)*.7*De,(bn(ut*7)-.5)*.7*De,0)),ui((bn(ut*3)-.5)*2*De,(bn(ut*5)-.5)*2*De,0),{life:.4+ut*.35,s:(.06+bn(ut*11)*.08)*De})}}let Be=ee>=Gs?dt.distanceTo(ie.position)/Math.max(I,.001):0;dt.copy(ie.position);let ht=.3+Math.min(Be,260)*.05,Ae=ee>=Gs*.6?30:0;P.opacity=re*Math.min(1,(Be+Ae)/60)*(1-ge),$.opacity=N.day?0:re*.8*(1-ge),ue.mat.opacity=N.day?re*(1-ge):0;let nt=ie.position.z;if(N.day)for(let De of ue.puffs)De.z+=Ae*I,De.z>nt+6&&(De.z-=340),De.s.position.set(De.x,De.y,De.z);for(let De=0;De<D;De++){let Re=X[De];Re.z+=Ae*I,Re.z>nt+2&&(Re.z-=340),rt.position.set(Re.x,Re.y,Re.z),rt.scale.set(1,1,ht),rt.updateMatrix(),U.setMatrixAt(De,rt.matrix)}U.instanceMatrix.needsUpdate=!0}function Q(I){Me+=-he*230*I,Me*=Math.exp(-10*I),he=jd(he+Me*I,-.32,.32),h.scale.set(1-he*.5,1+he,1-he*.5),hr(d,Qe*1.8,.9),f.forEach((N,ee)=>{let C=tt*(.95+.12*Math.sin(Qe*37+ee*2)+.06*Math.sin(Qe*71+ee));N.visible=C>.02,N.scale.set(.2*Math.min(1,tt*2+.3),.42*C,.2*Math.min(1,tt*2+.3))}),a.lookAt(0,0),a.update(I,ie),y.update(Qe),v.update(I,ie,Qe),s.updateMatrixWorld(!0)}let E=0,M=0,O=!1,ce=I=>{let N=jd((I-E)/1e3,0,.05);E=I,n.ready&&He&&!He.over&&(Qe+=N,Y(N),Q(N)),n.render(s,ie),He&&!He.over?M=requestAnimationFrame(ce):O=!1},K=new ResizeObserver(()=>{Fe(),O||n.render(s,ie)});Fe(),a.set("happy",!0),a.still();let le=[l,_,U,se,ue.group];return le.forEach(I=>{I.visible=!1}),n.softStart(s,ie),K.observe(i),{play(I,{color:N="#f7c948",color2:ee="#ff9f1c",dark:C="#c9921a",end:re="#0f0d1c",day:ne=!1}={},xe={}){let ge=I?.();if(!ge){xe.swap?.(),xe.done?.();return}cancelAnimationFrame(M),He={t:0,cb:xe,fired:new Set,over:!1,tone:N1(N),end:re,day:ne,L:null,spot:null},Fe(),He.spot=je(ge),Gh(p,N,ee,C),x.needsUpdate=!0,w.emissive.set(N),R.color.set(N),T.forEach(pe=>pe.color.set(N)),pt.set(N).lerp(new Ue("#ffffff"),.55),Ze.set(re),X.forEach((pe,Be)=>{B.set(Be%4?ne&&Be%3===0?"#4aa3e3":"#ffffff":N),U.setColorAt(Be,B)}),ue.puffs.forEach(pe=>{pe.z=pe.z0,pe.s.position.set(pe.x,pe.y,pe.z)}),U.instanceColor.needsUpdate=!0,y.clear(),v.clear(),tt=0,he=0,Me=0,c.rotation.set(0,0,0),dt.set(0,0,oe),X.forEach((pe,Be)=>{pe.z=yi(-330,18,bn(Be*4.1))}),l.position.copy(He.spot.mid),l.quaternion.copy(He.spot.align),l.scale.setScalar(He.spot.s),le.forEach(pe=>{pe.visible=!0}),a.set("happy",!0),O=!0,E=performance.now(),M=requestAnimationFrame(ce)},skip(){let I=He;!I||I.over||I.t>=cl||(Ge("swap",()=>I.cb.swap?.()),I.fired.add("arrive"),l.visible=!1,y.clear(),tt=0,I.t<Gs&&(I.L=l.position.clone()),I.t=cl)},get busy(){return!!He&&!He.over},destroy(){cancelAnimationFrame(M),K.disconnect(),He=null,s.traverse(I=>{I.geometry?.dispose();for(let N of[I.material].flat())N?.map?.dispose(),N?.dispose?.()}),n.dispose()}}}var Xh=(i,e,t)=>Math.max(e,Math.min(t,i)),Yn=i=>i*i*(3-2*i),_i=(i,e,t)=>i+(e-i)*t,F1=i=>i*i*i*(i*(i*6-15)+10),gn=(i,e,t)=>Xh((i-e)/(t-e),0,1),Wt=(i=0,e=0,t=0)=>new F(i,e,t),Ot=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Ws=6,ul=.62,Vh=1.15,di=Wt(0,1,0),qo=Wt(0,Ws,0),ef=[.45,.72,.99,1.26],Wh=[[1.7,2.08,.75],[2.12,2.55,1.05]],dl=2.62,fi=3.05,is=[3.1,3.44],Zi=3.46,fl=4.35,_s=6,kr=7.15,Vs=7.45,dr=8.75,O1=9.2,vi=Wt(.42,.2,-1).normalize(),H1=[8,7,26],B1=(i,e)=>new Ft({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),z1=i=>{let e=new Ue(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function k1(i,e,t,n){let s=i.getContext("2d"),r=i.width,o=i.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,n),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,n),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<18;l++){let c=Ot(l*3.7)*o,h=4+Ot(l*5.1)*18;s.globalAlpha=.12+Ot(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":n,s.beginPath(),s.moveTo(0,c);for(let d=0;d<=r;d+=16)s.lineTo(d,c+Math.sin(d/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function G1(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new un(i)}function V1(i=1,e=.46){let t=new ni;for(let n=0;n<10;n++){let s=n/10*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function um(i,e){let t=document.createElement("canvas");t.width=512,t.height=256;let n=new un(t);n.colorSpace=nn;let s=new Ve,r=new kt({map:n,roughness:.78,emissive:"#ffffff",emissiveIntensity:.14}),o=new _e(new En(i,72,48),r);o.rotation.z=.28,s.add(o);let a=new Dn({map:e,blending:Bn,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:.7}),l=new Ln(a);return l.scale.setScalar(i*4.2),l.renderOrder=-1,s.add(l),{g:s,ball:o,mat:r,glowMat:a,paint(c,h,d){k1(t,c,h,d),n.needsUpdate=!0,r.emissive.set(c),a.color.set(c)}}}function W1(i,{onEvent:e}={}){let t=ii.orange,n=Oi(i);n.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new On;s.environment=n.env,s.environmentIntensity=.55;let r=new Tn("#ffffff",2.2),o=new Tn(t.rim,1.2);r.position.set(-6,10,8),o.position.set(6,4,-8),s.add(new jn("#ffffff","#ffd2a8",.8),r,o);let a=G1(),l=um(Ws,a);s.add(l.g);let c=new Ve;c.rotation.set(Math.PI/2-.32,0,.18),s.add(c);let h=[],d=[],u=[];for(let ye=0;ye<4;ye++){let be=new Bt({color:"#ffffff",transparent:!0,opacity:.15,toneMapped:!1,depthWrite:!1}),Xe=Ws*(1.42+ye*.17),gt=new _e(new ci(Xe,.075,8,200),be);c.add(gt),h.push(be),d.push(gt);let _t=new Ln(new Dn({map:a,blending:Bn,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}));_t.scale.setScalar(1.1),c.add(_t),u.push({s:_t,R:Xe,a:Ot(ye*3.3)*Math.PI*2,w:.5+ye*.12})}let f=new Bt({color:"#ffffff",transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,side:yn,blending:Bn}),y=new _e(new Ds(.86,1,96),f);y.rotation.x=-Math.PI/2,y.position.copy(qo).y+=.04,s.add(y);let v=f.clone(),p=new _e(new ci(Ws*1.9,.16,8,200),v);c.add(p);let x=um(14,a);s.add(x.g);let _=ts();_.theme("orange",!0);let w=new Ve,b=new Ve,R=new Ve;w.add(b),b.add(R),R.position.y=-Vh,R.add(_.object),s.add(w),w.scale.setScalar(ul);let S=cr(40,6),g=["#ff4a10","#ff9d00","#ffe26a"].map(ye=>B1(new Ue(ye).multiplyScalar(.45),{emissive:ye,emissiveIntensity:.65,clearcoat:0})),T=[-.24,.24].map(ye=>{let be=new Ve;return be.position.set(ye,.02,.04),[1,.66,.38].forEach((Xe,gt)=>{let _t=new _e(S,g[gt]);_t.scale.setScalar(Xe),_t.position.set(0,(1-Xe)*.9,.01*gt),_t.rotation.z=Math.PI,be.add(_t)}),R.add(be),be}),D=new Dn({map:a,blending:Bn,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}),P=new Ln(D);P.scale.setScalar(3.4),w.add(P);let U=Hh();s.add(U.mesh);let X=ys(new Ei(ll(1,.26)),new Bt({toneMapped:!1,side:yn}),320,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.2,face:!0}),B=ys(new Ei(V1(1)),new Bt({toneMapped:!1,side:yn}),90,{colors:["#ff2a4d","#ffcc00","#22c55e","#0ea5ff","#a43cf5","#ffffff"],drag:1.4,gravity:2,face:!0});s.add(X.mesh,B.mesh);let L=new Float32Array(1400*3);for(let ye=0;ye<1400;ye++){let be=Ot(ye*1.7)*2-1,Xe=Ot(ye*2.3)*Math.PI*2,gt=700+Ot(ye*3.1)*300,_t=Math.sqrt(1-be*be);L.set([Math.cos(Xe)*_t*gt,be*gt,Math.sin(Xe)*_t*gt],ye*3)}let j=new $t;j.setAttribute("position",new An(L,3));let $=new cs({color:"#ffffff",size:1.8,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),se=new As(j,$);se.frustumCulled=!1,s.add(se);let ue=Wt(13,Ws+19,-15),ie=Wt().crossVectors(vi,di).normalize(),oe=Wt().crossVectors(ie,vi).normalize(),me=zr(96,ye=>{if(ye<26){let _t=Ot(ye*3.9)*Math.PI*2,qe=11+Ot(ye*4.4)*60;return{pos:Wt(Math.cos(_t)*qe,-Ws-4-Ot(ye*5.5)*6,Math.sin(_t)*qe),size:16+Ot(ye*6.6)*22}}if(ye<52){let _t=Ot(ye*7.1)*Math.PI*2,qe=170+Ot(ye*2.7)*90;return{pos:Wt(Math.cos(_t)*qe,-30+Ot(ye*8.3)*60,Math.sin(_t)*qe),size:50+Ot(ye*9.1)*60}}let be=14+Ot(ye*1.9)*290,Xe=Ot(ye*6.3)*Math.PI*2,gt=7+Ot(ye*3.3)*26;return{pos:ue.clone().addScaledVector(vi,be).addScaledVector(ie,Math.cos(Xe)*gt).addScaledVector(oe,Math.sin(Xe)*gt*.8),size:10+Ot(ye*4.8)*16}});s.add(me.group);let ke=320,Je=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),ae=new Vn(new qt(.07,.07,1),Je,ke);ae.frustumCulled=!1,s.add(ae);let Ee=Array.from({length:ke},(ye,be)=>({a:Ot(be*1.3)*Math.PI*2,r:2.5+Ot(be*2.9)**.7*26,d:Ot(be*4.1)*300})),Fe=new Ue,Oe=new sn(36,1,.1,3e3),Ie=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),je=new _e(new Cn(4,4),Ie);je.position.z=-.3,je.renderOrder=999,Oe.add(je),s.add(Oe);function yt(){let ye=i.clientWidth,be=i.clientHeight;!ye||!be||(n.setSize(ye,be,!1),Oe.aspect=ye/be,He=ye/be<1?Xh(1/(ye/be),1,1.8):1,Oe.updateProjectionMatrix())}let He=1,Qe=Wt(),tt=Wt(),he=Wt(),Me=Wt(),Le=Wt(),Ge=Wt(),Te=Wt(),We=Wt();function Ye(ye,be){let Xe=1-ye;return be.set(0,0,0).addScaledVector(Qe,Xe*Xe*Xe).addScaledVector(tt,3*Xe*Xe*ye).addScaledVector(he,3*Xe*ye*ye).addScaledVector(Me,ye*ye*ye)}let it=ye=>{let be=ye-fi;return qo.y+Vh*ul+9.5*be-5*be*be};function pt(ye,be){if(ye<fi){let Xe=0;for(let[gt,_t,qe]of Wh){let tn=gn(ye,gt,_t);tn>0&&tn<1&&(Xe+=4*tn*(1-tn)*qe)}return be.copy(qo).addScaledVector(di,Vh*ul+Xe)}if(ye<Zi)return be.set(0,it(ye),0);if(ye<_s){let Xe=F1(gn(ye,Zi,_s)),gt=Xe*Math.PI*2*2.2,_t=Math.sin(Math.PI*Xe)*1.1*(1-Xe*.6);return Ye(Xe,be),be.add(Te.set(Math.cos(gt)*_t,0,Math.sin(gt)*_t))}return ye<Vs?be.copy(Me).addScaledVector(vi,2.6*(1-(1-gn(ye,_s,Vs))**2)):be.copy(Le).addScaledVector(vi,300*gn(ye,Vs,dr+.3)**2.3)}let Ze=Wt(),W=Wt(),Ut=Wt(),dt=Wt(),rt=[{at:0,blend:0,f:(ye,be)=>{let Xe=Yn(gn(ye,0,1.6)),gt=-1.05+.55*Xe,_t=_i(42,30,Xe);be.pos.set(Math.sin(gt)*_t,_i(10,6.5,Xe),Math.cos(gt)*_t),be.look.set(0,_i(1.5,3.5,Xe),0),be.fov=34}},{at:1.2,blend:.85,f:(ye,be)=>{let Xe=Yn(gn(ye,1.5,3));be.pos.copy(qo).add(We.set(_i(-3.6,-1.6,Xe),_i(1.6,.2,Xe),_i(4.8,2.6,Xe))),be.look.copy(Ze).addScaledVector(di,_i(.15,.45,Xe)),be.fov=_i(36,44,Xe)}},{at:is[0]-.04,blend:.14,f:(ye,be)=>{let Xe=Yn(gn(ye,is[0],is[1]+.02)),gt=Math.atan2(-1.6,2.6)+Xe*Math.PI*1.15,_t=4.4;be.pos.set(Ze.x+Math.sin(gt)*_t,Ze.y+.35+Math.sin(Xe*Math.PI)*.9,Ze.z+Math.cos(gt)*_t),be.look.copy(Ze),be.fov=40}},{at:Zi,blend:.3,f:(ye,be)=>{be.pos.copy(Ze).add(We.set(1.6,-3.4,4.4)),be.look.copy(Ze).addScaledVector(W,.12),be.fov=52}},{at:fl,blend:.75,f:(ye,be)=>{let Xe=Yn(gn(ye,fl,_s));be.pos.copy(Ze).add(We.set(_i(-7,-11,Xe),_i(-1,-2.5,Xe),_i(6.5,9,Xe))),be.look.copy(Ze).addScaledVector(Te.copy(Ze).negate().normalize(),_i(1.2,2.6,Xe)),be.fov=44}},{at:_s-.1,blend:.9,f:(ye,be)=>{be.pos.copy(Ze).addScaledVector(vi,6.2).addScaledVector(di,1.2),be.look.copy(Ze).lerp(Te.set(0,2,0),.1),be.fov=38}},{at:kr+.1,blend:.55,f:(ye,be)=>{let Xe=gn(ye,Vs,dr);be.pos.copy(Ze).addScaledVector(vi,-5).addScaledVector(di,1.4),be.look.copy(Ge),be.fov=46+30*Yn(Xe)}}],we={pos:Wt(),look:Wt(),fov:36},Z={pos:Wt(),look:Wt(),fov:36},Y=Wt();function Q(ye){let be=0;for(;be+1<rt.length&&ye>=rt[be+1].at;)be++;let Xe=rt[be];Xe.f(ye,Z);let gt=be?Yn(gn(ye,Xe.at,Xe.at+Xe.blend)):1;if(gt<1){rt[be-1].f(ye,we),Ut.lerpVectors(we.pos,Z.pos,gt),dt.lerpVectors(we.look,Z.look,gt),Oe.fov=_i(we.fov,Z.fov,gt),Y.subVectors(Z.pos,we.pos);let _t=Y.length();_t>.001&&(Y.cross(di),Y.lengthSq()<1e-6&&Y.set(1,0,0),Ut.addScaledVector(Y.normalize(),Math.sin(Math.PI*gt)*_t*.45))}else Ut.copy(Z.pos),dt.copy(Z.look),Oe.fov=Z.fov;Oe.fov=Math.min(100,Oe.fov*He**.6)}let E=Wt(),M=Wt(),O=Wt(),ce=new Lt,K=new Xt;function le(ye,be,Xe){return M.copy(ye).normalize(),O.copy(be).addScaledVector(M,-be.dot(M)),O.lengthSq()<1e-6&&O.set(0,0,1).addScaledVector(M,-M.z),O.normalize(),E.crossVectors(M,O).normalize(),O.crossVectors(E,M),Xe.setFromRotationMatrix(ce.makeBasis(E,M,O))}let te=null,I=0,N=0,ee=0,C=0,re=0,ne=ye=>e?.(ye),xe=(ye,be)=>{te.fired.has(ye)||(te.fired.add(ye),be?.())},ge=Wt(),pe=Wt(),Be=new Xt,ht=Wt(1,0,0),Ae=new Ue,nt=new Ue;function De(ye){if(te.day){i.style.background=Bh(ye,te.tone);return}let[be,Xe,gt]=te.tone;i.style.background=`radial-gradient(80% 70% at 50% 40%, rgba(${be},${Xe},${gt},${(.16*ye).toFixed(3)}), rgba(${be},${Xe},${gt},0) 70%), rgba(${H1},${ye.toFixed(3)})`}function Re(ye){let be=te,gt=1-.8*(Yn(gn(be.\u03C4,is[0]-.05,is[0]+.02))*(1-Yn(gn(be.\u03C4,is[1]-.03,is[1]+.04)))),_t=ye*gt;be.\u03C4+=_t;let qe=be.\u03C4,tn=Yn(gn(be.t+=ye,0,.35));De(tn),ge.copy(Ze),pt(qe,Ze),W.subVectors(Ze,ge).divideScalar(Math.max(_t,1e-4)),l.ball.rotation.y+=_t*.12,x.ball.rotation.y+=_t*.1,l.mat.opacity=1,l.glowMat.opacity=(be.day?.25:.75)*tn,ef.forEach((m,A)=>{let z=Yn(gn(qe,m,m+.25)),k=Math.max(0,1-Math.abs(qe-m-.05)/.3),V=Math.max(0,1-Math.abs(qe-fi-.05)/.35);qe>=m&&xe(`ring${A}`,()=>ne("ring")),h[A].opacity=tn*_i(.14,.95,z),h[A].color.copy(be.c).lerp(Ae.set("#ffffff"),Math.max(k,V)*.85),d[A].scale.setScalar(1+.08*k+.1*V)});let xn=Yn(gn(qe,dl-.15,fi));u.forEach((m,A)=>{m.a+=_t*m.w*(1+6*xn);let z=Yn(gn(qe,ef[A],ef[A]+.3));m.s.position.set(Math.cos(m.a)*m.R,Math.sin(m.a)*m.R,0),m.s.material.opacity=z*tn,m.s.material.color.copy(be.c).lerp(Ae.set("#ffffff"),.5)});let Un=gn(qe,fi,fi+.32),Zn=gn(qe,fi+.02,fi+.42);if(y.scale.setScalar(.3+11*(1-(1-Un)**2)),f.opacity=Un>0&&Un<1?(1-Un)*.95:0,f.color.copy(be.c).lerp(Ae.set("#ffffff"),.5),p.scale.setScalar(.7+1.6*(1-(1-Zn)**2)),v.opacity=Zn>0&&Zn<1?(1-Zn)*.8:0,v.color.copy(be.c),qe>.05&&xe("wave0",()=>_.set("wave")),qe>Wh[0][0]&&xe("hop0",()=>{_.set("excited"),ne("hop"),C=5}),qe>Wh[1][0]&&xe("hop1",()=>{ne("hop"),C=6}),qe>dl&&xe("charge",()=>{_.set("charging"),ne("charge")}),qe<fi){for(let[m,A]of Wh)Math.abs(qe-A)<.02&&(C=-4);if(qe>dl&&(ee+=(-.24*Yn(gn(qe,dl,fi-.08))-ee)*(1-Math.exp(-16*ye)),C=0),qe>dl-.15)for(let m=0;m<3;m++){let A=Ot(I*53+m*7.7),z=d[Math.floor(A*4)],k=Ot(A*13)*Math.PI*2,V=Ws*(1.42+Math.floor(A*4)*.17),de=Te.set(Math.cos(k)*V,Math.sin(k)*V,0).applyMatrix4(z.matrixWorld).clone(),fe=.45;X.emit(de,We.subVectors(Ze,de).divideScalar(fe),{life:fe,s:.12+Ot(A*5)*.1})}}qe>=fi&&xe("jump",()=>{ne("launch"),_.set("leap"),C=9,ee=-.2;for(let m=0;m<70;m++){let A=Ot(m*9.1)*Math.PI*2,z=4+Ot(m*4.4)*9;X.emit(qo.clone().addScaledVector(di,.2),Wt(Math.cos(A)*z,1+Ot(m)*5,Math.sin(A)*z),{life:.6+Ot(m)*.6,s:.08+Ot(m*2)*.14})}for(let m=0;m<40;m++){let A=Ot(m*3.1)*Math.PI*2,z=4+Ot(m*6.4)*5;B.emit(qo.clone().addScaledVector(di,.3),Wt(Math.cos(A)*z,1+Ot(m*2)*3,Math.sin(A)*z),{life:1+Ot(m)*.6,s:.05+Ot(m*3)*.06,spin:6})}}),qe>=is[0]&&xe("slow",()=>ne("slow")),qe>=Zi&&xe("boost",()=>{ne("ignite"),setTimeout(()=>ne("whoosh"),120)}),qe>=fl&&xe("surf",()=>_.set("surfcool")),qe>=_s+.25&&xe("waveBye",()=>{_.set("wave"),ne("wave")}),qe>=kr&&xe("turn",()=>_.set("excited")),qe>=Vs&&xe("warp",()=>{ne("warp"),_.set("leap")}),qe>=dr&&xe("flash",()=>ne("flash")),Q(qe);let Ci=di,Ne=We.subVectors(Ut,Ze);if(qe>=Zi&&qe<_s&&(Ci=Te.copy(di).lerp(W.lengthSq()>1e-4?Te.copy(W).normalize():di,.45).normalize()),qe>=_s&&qe<kr&&(Ci=Te.copy(di).addScaledVector(vi,.15).normalize()),qe>=kr){let m=Yn(gn(qe,kr,Vs+.1));Ci=Te.copy(di).lerp(vi,m).normalize(),Ne=We.copy(Ut).sub(Ze).lerp(Wt(0,-1,0),m)}le(Ci,Ne,K);let J=qe>=is[0]-.02&&qe<Zi+.05?Yn(gn(qe,is[0]-.02,is[1])):0;if(J>0&&K.multiply(Be.setFromAxisAngle(ht,-J*Math.PI*2)),w.quaternion.slerp(K,qe<fi+.01||J>0?1:1-Math.exp(-9*ye)),w.position.copy(Ze),b.rotation.y=qe>=Zi?Yn(gn(qe,Zi+.15,Zi+.9))*Math.PI*2:0,D.opacity=xn*(.55+.25*Math.sin(I*30))*(1-gn(qe,fi,fi+.3)),D.color.copy(be.c),re=.05*xn*(qe<fi?1:0)+.12*Math.max(0,1-Math.abs(qe-fi)/.15)+.06*Math.max(0,1-Math.abs(qe-Zi)/.25),N=_i(N,qe<Zi?0:qe<fl?1.3:qe<_s?.95:qe<kr?.3:1.4,1-Math.exp(-10*ye)),Oe.position.copy(Ut).add(Te.set((Ot(I*91)-.5)*re,(Ot(I*57)-.5)*re,0)),Oe.lookAt(dt),Oe.updateProjectionMatrix(),Oe.updateMatrixWorld(),x.g.visible=qe>fl,x.glowMat.opacity=(be.day?.35:.8)*Yn(gn(qe,_s,kr+.5)),N>.25){pe.set(0,-Vh*.78,0).applyQuaternion(w.quaternion).multiplyScalar(ul).add(w.position),U.thick(.13*ul*1.6),U.lay(pe,W.lengthSq()>1e-6?W:di,Oe.position,I,.1);for(let m=0;m<2;m++){let A=Ot(I*91+m*13);X.emit(pe.clone().add(Wt((A-.5)*.5,(Ot(A*7)-.5)*.5,(Ot(A*3)-.5)*.5)),Wt((Ot(A*3)-.5)*2,-1-Ot(A*5)*2,(Ot(A*9)-.5)*2),{life:.4+A*.35,s:.06+Ot(A*11)*.08})}}let Mt=Yn(gn(qe,Vs,Vs+.5)),H=Yn(gn(qe,dr,dr+.35));if(Je.opacity=Mt*(1-H),$.opacity=be.day?0:tn*.85*(1-Mt*.6),me.mat.opacity=be.day?tn*(1-H):0,Mt>0){let m=gn(qe,Vs,dr)**1.3,A=1+m*26;E.crossVectors(vi,di).normalize(),M.crossVectors(E,vi).normalize();for(let z=0;z<ke;z++){let k=Ee[z];k.d-=_t*(40+m*380),k.d<-10&&(k.d+=300),ut.position.copy(Oe.position).addScaledVector(vi,k.d).addScaledVector(E,Math.cos(k.a)*k.r).addScaledVector(M,Math.sin(k.a)*k.r),ut.lookAt(Te.copy(ut.position).add(vi)),ut.scale.set(1,1,A),ut.updateMatrix(),ae.setMatrixAt(z,ut.matrix)}ae.instanceMatrix.needsUpdate=!0}Ie.opacity=H,Ie.color.copy(nt),qe>=O1&&xe("done",()=>{be.over=!0,be.cb.done?.()})}let ut=new Zt;function Kt(ye){C+=-ee*220*ye,C*=Math.exp(-9*ye),ee=Xh(ee+C*ye,-.32,.32),R.scale.set(1-ee*.5,1+ee,1-ee*.5),hr(S,I*1.8,.9),T.forEach((be,Xe)=>{let gt=N*(.95+.12*Math.sin(I*37+Xe*2)+.06*Math.sin(I*71+Xe));be.visible=gt>.02,be.scale.set(.2*Math.min(1,N*2+.3),.42*gt,.2*Math.min(1,N*2+.3))}),_.lookAt(0,0),_.update(ye,Oe),U.update(I),X.update(ye,Oe,I),B.update(ye,Oe,I),s.updateMatrixWorld(!0)}let Pn=0,rn=0,Ht=!1,In=ye=>{let be=Xh((ye-Pn)/1e3,0,.05);Pn=ye,n.ready&&te&&!te.over&&(I+=be,Re(be),Kt(be)),n.render(s,Oe),te&&!te.over?rn=requestAnimationFrame(In):Ht=!1},_n=new ResizeObserver(()=>{yt(),Ht||n.render(s,Oe)});yt(),_.set("happy",!0),_.still(),Oe.position.set(0,10,42),Oe.lookAt(0,2,0);let Gn=[w,l.g,c,x.g,ae,se,y,me.group];return Gn.forEach(ye=>{ye.visible=!1}),n.softStart(s,Oe),_n.observe(i),{play({color:ye="#f7c948",color2:be="#ff9f1c",dark:Xe="#c9921a",next:gt="#e8833a",day:_t=!1}={},qe={}){cancelAnimationFrame(rn),te={t:0,\u03C4:0,cb:qe,fired:new Set,over:!1,tone:z1(ye),c:new Ue(ye),day:_t},yt(),l.paint(ye,be,Xe);let tn=new Ue(gt);x.paint(gt,"#"+tn.clone().lerp(new Ue("#ffffff"),.25).getHexString(),"#"+tn.clone().multiplyScalar(.6).getHexString()),nt.set(ye).lerp(new Ue("#ffffff"),.6),Qe.set(0,it(Zi),0),tt.copy(Qe).add(Wt(0,7,0)),he.set(7,Ws+14,-5),Me.set(13,Ws+19,-15),Le.copy(Me).addScaledVector(vi,2.6),Ge.copy(Me).addScaledVector(vi,330),x.g.position.copy(Ge),Ee.forEach((xn,Un)=>{Fe.set(Un%3?_t&&Un%2?"#4aa3e3":"#ffffff":ye),ae.setColorAt(Un,Fe)}),ae.instanceColor.needsUpdate=!0,U.clear(),X.clear(),B.clear(),N=0,ee=0,C=0,b.rotation.set(0,0,0),pt(0,Ze),w.position.copy(Ze),ge.copy(Ze),Q(0),le(di,We.subVectors(Wt(-3.6,0,4.8),Wt()),w.quaternion),Gn.forEach(xn=>{xn.visible=!0}),x.g.visible=!1,_.set("wave",!0),Ht=!0,Pn=performance.now(),rn=requestAnimationFrame(In)},skip(){let ye=te;!ye||ye.over||ye.\u03C4>=dr||(["jump","boost","surf","waveBye","turn","warp","slow","charge","hop0","hop1","ring0","ring1","ring2","ring3"].forEach(be=>ye.fired.add(be)),U.clear(),X.clear(),B.clear(),w.visible=!1,ye.\u03C4=dr,ye.t=1)},get busy(){return!!te&&!te.over},destroy(){cancelAnimationFrame(rn),_n.disconnect(),te=null,s.traverse(ye=>{ye.geometry?.dispose();for(let be of[ye.material].flat())be?.map?.dispose(),be?.dispose?.()}),n.dispose()}}}var _l=(i,e,t)=>Math.max(e,Math.min(t,i)),cn=i=>i*i*(3-2*i),pi=(i,e,t)=>i+(e-i)*t,Qt=(i,e,t)=>_l((i-e)/(t-e),0,1),ct=(i=0,e=0,t=0)=>new F(i,e,t),dn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},dm=10,pl=1.15,Xs=.27,Jt=ct(0,1,0),Zh=ct(0,0,1),ml=.16,gl=.56,X1=.66,xl=.78,tf=1.08,Yo=1.14,an=1.62,yl=4.55,qs=5.2,fr=[5.28,5.65],ss=5.87,qh=6.3,fm=6.85,Yh=ct(0,0,-170),nf=7,pm=nf*1.58,Gr=ct(0,3,-100),Ml=6.5,vl=(i,e)=>new Ft({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),q1=`
float hsh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1, 0, 0)), f.x), mix(hsh(i + vec3(0, 1, 0)), hsh(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0, 0, 1)), hsh(i + vec3(1, 0, 1)), f.x), mix(hsh(i + vec3(0, 1, 1)), hsh(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`;function Y1(){let i={uA:{value:0},uMix:{value:0},uT:{value:0},uDir:{value:ct(0,0,-1)},aC:{value:new Ue},aC2:{value:new Ue},aDk:{value:new Ue},aDay:{value:0},bC:{value:new Ue},bC2:{value:new Ue},bDk:{value:new Ue},bDay:{value:0}},e=new bi({uniforms:i,side:Wn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform float uA, uMix, uT, aDay, bDay; uniform vec3 uDir, aC, aC2, aDk, bC, bC2, bDk; varying vec3 vD;
${q1}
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
}`}),t=new _e(new En(1e3,48,32),e);return t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,u:i}}function Z1(i){let e=new Cn(1,1),t=new Ha;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv);let n=new Float32Array(i*3),s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=(R,S)=>new Mr(R,S).setUsage(Ao),c=l(n,3),h=l(s,3),d=l(r,1),u=l(o,1),f=l(a,1);t.setAttribute("iPos",c),t.setAttribute("iCol",h),t.setAttribute("iA",d),t.setAttribute("iSize",u),t.setAttribute("iRot",f),t.instanceCount=i;let y=new bi({transparent:!0,depthWrite:!1,blending:Bn,vertexShader:`attribute vec3 iPos, iCol; attribute float iA, iSize, iRot; varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vUv = uv; vCol = iCol; vA = iA; vec4 mv = modelViewMatrix * vec4(iPos, 1.0); float c = cos(iRot), s = sin(iRot);
        mv.xy += mat2(c, s, -s, c) * position.xy * iSize; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vec2 p = vUv - 0.5; p.y *= 0.8; float m = smoothstep(0.5, 0.0, length(p)); m *= m;
        gl_FragColor = vec4(vCol, vA * m); if (gl_FragColor.a < 0.004) discard;
        #include <colorspace_fragment>
      }`}),v=new _e(t,y);v.frustumCulled=!1,v.renderOrder=6;let p=Array.from({length:i},()=>({on:!1,p:ct(),v:ct(),age:0,life:1,s0:1,s1:1,kind:0,rot:0,w:0,g:0,drag:0})),x=0,_=new Ue("#fff6d8"),w=new Ue,b=new Ue("#ffffff");return{mesh:v,mat:y,fireA:new Ue,fireB:new Ue,emit(R,S,{life:g=.5,s0:T=.3,s1:D=1,kind:P=0,g:U=0,drag:X=1.5}={}){let B=p[x];x=(x+1)%i,B.on=!0,B.p.copy(R),B.v.copy(S),B.age=0,B.life=g,B.s0=T,B.s1=D,B.kind=P,B.g=U,B.drag=X,B.rot=dn(x*1.7)*6.3,B.w=(dn(x*3.1)-.5)*6},update(R){for(let S=0;S<i;S++){let g=p[S];if(!g.on){r[S]&&(r[S]=0,o[S]=0);continue}if(g.age+=R,g.age>=g.life){g.on=!1,r[S]=0,o[S]=0;continue}g.v.y+=g.g*R,g.v.multiplyScalar(Math.exp(-g.drag*R)),g.p.addScaledVector(g.v,R),g.rot+=g.w*R;let T=g.age/g.life;g.kind===0?(T<.18?w.lerpColors(_,this.fireA,T/.18):T<.55?w.lerpColors(this.fireA,this.fireB,(T-.18)/.37):w.copy(this.fireB),r[S]=(1-T)**1.4*Math.min(1,g.age*25)):(T<.3?w.lerpColors(b,_,T/.3):w.lerpColors(_,this.fireA,(T-.3)/.7),r[S]=1-T*T),n[S*3]=g.p.x,n[S*3+1]=g.p.y,n[S*3+2]=g.p.z,s[S*3]=w.r,s[S*3+1]=w.g,s[S*3+2]=w.b,o[S]=pi(g.s0,g.s1,T),a[S]=g.rot}c.needsUpdate=h.needsUpdate=d.needsUpdate=u.needsUpdate=f.needsUpdate=!0},clear(){p.forEach(R=>{R.on=!1}),r.fill(0),o.fill(0),d.needsUpdate=u.needsUpdate=!0}}}function $1(i){let e=new Ds(.82,1,96),t=new Ve,n=Array.from({length:i},()=>{let r=new Bt({transparent:!0,opacity:0,depthWrite:!1,side:yn,toneMapped:!1,blending:Bn}),o=new _e(e,r);return o.visible=!1,o.renderOrder=7,t.add(o),{m:o,mat:r,age:0,life:1,size:1,on:!1}}),s=0;return{group:t,list:n,fire(r,o,a,l,c=.7){let h=n[s];s=(s+1)%i,h.on=!0,h.age=0,h.life=c,h.size=a,h.m.visible=!0,h.m.position.copy(r),h.m.quaternion.setFromUnitVectors(Zh,o),h.mat.color.copy(l)},update(r){for(let o of n){if(!o.on)continue;o.age+=r;let a=o.age/o.life;if(a>=1){o.on=!1,o.m.visible=!1;continue}o.m.scale.setScalar(o.size*(.08+.92*(1-(1-a)**3))),o.mat.opacity=(1-a)**1.5}},clear(){n.forEach(r=>{r.on=!1,r.m.visible=!1})},blend(r){n.forEach(o=>{o.mat.blending=r})}}}function mm(i){let e=document.createElement("canvas");e.width=512,e.height=256;let t=new un(e);t.colorSpace=nn;let n=new Ve,s=new kt({map:t,roughness:.75,emissiveIntensity:.16,transparent:!0}),r=new _e(new En(i,64,40),s);r.rotation.z=.32,n.add(r);let o=new Dn({map:Qd(),blending:Bn,depthWrite:!1,transparent:!0,toneMapped:!1}),a=new Ln(o);a.scale.setScalar(i*4.4),a.renderOrder=-1,n.add(a);let l=new Ve;l.rotation.set(1.22,0,-.3),n.add(l);let c=[],h=[0,1,2,3].map(f=>{let y=new Bt({transparent:!0,opacity:.8,toneMapped:!1,depthWrite:!1}),v=new _e(new ci(i*(1.42+f*.16),i*(f===1?.02:.012),8,200),y);return l.add(v),c.push(v),y}),d=new Ue,u=new Ue("#ffffff");return{group:n,ball:r,ballMat:s,glowMat:o,rings:l,ringMats:h,ringMeshes:c,paint({color:f,color2:y,dark:v}){Gh(e,f,y,v),t.needsUpdate=!0,d.set(f),s.emissive.set(f),o.color.set(f),h.forEach(p=>p.color.set(f))},fade(f,y){s.opacity=f,o.opacity=f*(y?.3:.75),h.forEach(v=>{v.opacity=f*.9})},flare(f){h.forEach(y=>y.color.copy(d).lerp(u,f*.8)),c.forEach((y,v)=>y.scale.setScalar(1+f*(.06+v*.03)))}}}function J1(){let i=new Ve,e=vl("#2b2733"),t=vl("#17151c",{roughness:.9,clearcoat:0}),n=vl("#c9ced8",{metalness:.7,roughness:.3}),s=vl("#ffe9a8",{emissive:"#ffd23a",emissiveIntensity:0}),r=new Bt({color:"#ff9a2a",toneMapped:!1}),o=new _e(new pn(1.1,.07,.46,3,.03),e);o.position.y=-.035,i.add(o);let a=new _e(new pn(1.06,.012,.42,2,.005),t);a.position.y=.002,i.add(a);let l=new _e(new pn(1.12,.03,.48,2,.012),r);l.position.y=-.05,i.add(l);for(let c of[-1,1]){let h=new Ve;h.position.set(c*.55,-.035,0),h.rotation.z=c*.36,i.add(h);let d=new _e(new pn(.34,.07,.46,3,.03),e);d.position.x=c*.15,h.add(d);let u=new _e(new pn(.32,.012,.42,2,.005),t);u.position.set(c*.15,.037,0),h.add(u);let f=new _e(new pn(.34,.03,.48,2,.012),r);f.position.set(c*.15,-.015,0),h.add(f);let y=new _e(new pn(.12,.09,.42,2,.02),n);y.position.set(c*.4,-.12,0),i.add(y);for(let v of[-1,1]){let p=new _e(new Mn(.085,.085,.08,20),s);p.rotation.x=Math.PI/2,p.position.set(c*.4,-.17,v*.2),i.add(p)}}return{group:i,deckMat:e,wheelMat:s,rimMat:r}}function K1(){let i=new Ve,e=new Bt({toneMapped:!1,transparent:!0}),t=new Bt({toneMapped:!1,transparent:!0}),n=new _e(new ci(Ml,.28,16,160),e),s=new _e(new ci(Ml*1.08,.09,8,160),t),r={uT:{value:0},uA:{value:0},uC:{value:new Ue},uC2:{value:new Ue}},o=new bi({uniforms:r,transparent:!0,depthWrite:!1,side:yn,blending:Bn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT, uA; uniform vec3 uC, uC2; varying vec2 vUv;
      void main() { vec2 p = vUv - 0.5; float r = length(p) * 2.0, a = atan(p.y, p.x);
        float s = 0.5 + 0.5 * sin(a * 5.0 + r * 16.0 - uT * 9.0), s2 = 0.5 + 0.5 * sin(-a * 3.0 + r * 9.0 - uT * 5.0);
        vec3 col = mix(uC2, uC, s) + vec3(1.0, 0.95, 0.85) * exp(-r * 5.0) * 0.8 + uC * s2 * 0.3;
        gl_FragColor = vec4(col, uA * smoothstep(1.0, 0.82, r) * (0.18 + 0.32 * s + 0.4 * exp(-r * 3.0)));
        #include <colorspace_fragment>
      }`}),a=new _e(new Ps(Ml,96),o);return i.add(n,s,a),{group:i,ring:n,ring2:s,ringMat:e,ring2Mat:t,skinMat:o,u:r}}function j1(i,{onEvent:e}={}){let t=ii.orange,n=Oi(i);n.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new On;s.environment=n.env,s.environmentIntensity=.55;let r=new Tn("#ffffff",2.1),o=new Tn(t.rim,1.1),a=new jn("#ffffff","#ffd2a8",.85);r.position.set(-1.6,7,4.4),o.position.set(3,4,-4),s.add(a,r,o);let l=new us("#ff8a2a",0,0,1.3);s.add(l);let c=ts();c.theme("orange",!0);let h=new Ve,d=new Ve,u=new Ve,f=new Ve;h.add(d),d.add(c.object),h.add(u),u.add(f),s.add(h);let y=J1();f.add(y.group);let v=cr(40,6),p=[0,1,2].map(()=>vl("#000000",{emissiveIntensity:.75,clearcoat:0,roughness:.6})),x=[1,.62].map(Ne=>{let J=new Ve;return J.userData.size=Ne,[1,.68,.4].forEach((Mt,H)=>{let m=new _e(v,p[H]);m.scale.setScalar(Mt),m.position.set(0,.95*Mt,.18*H),J.add(m)}),s.add(J),J}),_=Z1(1800);s.add(_.mesh);let w=$1(8);s.add(w.group);let b=Y1();s.add(b.mesh);let R=mm(1),S=mm(nf);S.group.position.copy(Yh),s.add(R.group,S.group);let g=K1();s.add(g.group);let T=1400,D=new Float32Array(T*3),P=new Float32Array(T*3);for(let Ne=0;Ne<T;Ne++){let J=dn(Ne*1.1)*2-1,Mt=dn(Ne*2.2)*Math.PI*2,H=Math.sqrt(1-J*J);D.set([Math.cos(Mt)*H*800,J*800,Math.sin(Mt)*H*800],Ne*3)}let U=new $t;U.setAttribute("position",new An(D,3)),U.setAttribute("color",new An(P,3));let X=new cs({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),B=new As(U,X);B.frustumCulled=!1,B.renderOrder=-9,s.add(B);let L=zr(26,()=>({pos:ct(),size:10})),j=zr(30,()=>({pos:ct(),size:10}));s.add(L.group,j.group);let $=320,se=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),ue=new Vn(new qt(.07,.07,1),se,$);ue.frustumCulled=!1,s.add(ue);let ie=Array.from({length:$},()=>({p:ct(),q:new Xt,u:0})),oe=new sn(30,1,.1,2600),me=dm/2/Math.tan(15*Math.PI/180),ke=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Je=new _e(new Cn(4,4),ke);Je.position.z=-.3,Je.renderOrder=999,oe.add(Je),s.add(oe);let ae=ct(0,0,me),Ee=1,Fe=1,Oe=.01;function Ie(){Ee=i.clientWidth,Fe=i.clientHeight,!(!Ee||!Fe)&&(n.setSize(Ee,Fe,!1),oe.aspect=Ee/Fe,Oe=dm/Fe,E||(oe.position.copy(ae),oe.fov=30,oe.lookAt(0,0,0)),oe.updateProjectionMatrix(),oe.updateMatrixWorld())}let je=(Ne,J)=>ct((Ne-Ee/2)*Oe,(Fe/2-J)*Oe,0),yt=new sn(22,1,.1,60);Ur(yt);function He(Ne){let J=de=>{let fe=ct(0,de,0).project(yt);return[Ne.left+(fe.x+1)/2*Ne.width,Ne.top+(1-fe.y)/2*Ne.height]},[Mt,H]=J(0),[,m]=J(pl*2),A=(H-m)/(pl*2)*Oe,z=je(Mt,H),k=ct(0,pl,0).sub(yt.position).normalize(),V=z.clone().addScaledVector(Jt,pl*A).sub(ae).normalize();return{feet:z,s:A,align:new Xt().setFromUnitVectors(k,V)}}let Qe=(Ne,J=ct())=>J.set(Math.cos(Ne)*pm,Math.sin(Ne)*pm,0).applyMatrix4(S.rings.matrixWorld),tt=ct(),he=ct(),Me=ct(),Le=new Lt;function Ge(Ne,J,Mt){return tt.copy(Ne).normalize(),Me.crossVectors(tt,J),Me.lengthSq()<1e-8&&Me.set(0,0,1),Me.normalize(),he.crossVectors(Me,tt),Mt.setFromRotationMatrix(Le.makeBasis(tt,he,Me))}function Te(Ne,J,Mt){return he.copy(Ne).normalize(),Me.copy(J).addScaledVector(he,-J.dot(he)),Me.lengthSq()<1e-6&&Me.set(0,0,1),Me.normalize(),tt.crossVectors(he,Me).normalize(),Me.crossVectors(tt,he),Mt.setFromRotationMatrix(Le.makeBasis(tt,he,Me))}let We=ct(),Ye=ct(0,0,-1),it=ct(1,0,0),pt=ct(),Ze=ct(),W=ct(),Ut=ct(),dt=[{at:0,blend:0,f:(Ne,J,Mt)=>{let H=cn(Qt(Ne,.25,xl))*.3;J.pos.copy(ae).lerp(We,H*.45),J.look.set(0,0,0).lerp(We,H*2),J.fov=30,J.roll=0}},{at:xl-.06,blend:.5,f:(Ne,J,Mt)=>{let H=Mt.spot.s,m=cn(Qt(Ne,xl,an));J.pos.copy(Mt.spot.feet).add(W.set(pi(2.6,1.9,m),pi(1.3,.9,m),pi(7.2,5.6,m)).multiplyScalar(H)),J.look.copy(Mt.spot.feet).addScaledVector(Jt,1.1*H),J.fov=44,J.roll=-.05*m}},{at:an-.03,blend:.14,f:(Ne,J,Mt)=>{let H=Mt.scl;J.pos.copy(We).addScaledVector(Ye,-5*H).addScaledVector(Jt,1.3*H).addScaledVector(it,-.7*H),J.look.copy(We).addScaledVector(Ye,5*H),J.fov=60,J.roll=.06*Math.sin(Ne*3)}},{at:an+.5,blend:.45,f:(Ne,J,Mt)=>{let H=Mt.scl;J.pos.copy(We).addScaledVector(it,4.2*H).addScaledVector(Ye,3.2*H).addScaledVector(Jt,.6*H),J.look.copy(We).addScaledVector(Jt,.15*H).addScaledVector(Ye,-.5*H),J.fov=40,J.roll=-.12}},{at:0,gate:-.42,blend:.32,f:(Ne,J,Mt)=>{J.pos.copy(Gr).addScaledVector(Mt.gateN,10).addScaledVector(Mt.gateSide,8.5).addScaledVector(Jt,2.2),J.look.copy(We).lerp(Gr,.15),J.fov=48,J.roll=.08}},{at:0,gate:.3,blend:.5,f:(Ne,J,Mt)=>{let H=Mt.scl;J.pos.copy(We).addScaledVector(Ye,-6*H).addScaledVector(Jt,2.3*H).addScaledVector(it,-1.6*H),J.look.copy(We).lerp(Yh,.42),J.fov=50,J.roll=0}},{at:yl-.08,blend:.32,f:(Ne,J,Mt)=>{J.pos.copy(We).addScaledVector(it,5.6).addScaledVector(Jt,1.6).addScaledVector(Ye,-2.2),J.look.copy(We).addScaledVector(Ye,.8),J.fov=40,J.roll=.07}},{at:qs-.02,blend:.2,f:(Ne,J,Mt)=>{let H=cn(Qt(Ne,qs,ss-.04)),m=Mt.a0-1.25+H*2.4,A=6.8;J.pos.set(We.x+Math.sin(m)*A,We.y+.4+Math.sin(H*Math.PI)*1.3,We.z+Math.cos(m)*A),J.look.copy(We),J.fov=42,J.roll=0}},{at:ss-.1,blend:.22,f:(Ne,J,Mt)=>{J.pos.copy(Mt.top).add(Mt.landCam),J.look.copy(Mt.top).addScaledVector(Jt,1.1),J.fov=46,J.roll=0}}],rt={pos:ct(),look:ct(),fov:30,roll:0},we={pos:ct(),look:ct(),fov:30,roll:0},Z=ct(),Y=0;function Q(Ne,J){let Mt=z=>z.gate!==void 0?J.\u03C4Gate+z.gate:z.at,H=0;for(;H+1<dt.length&&Ne>=Mt(dt[H+1]);)H++;let m=dt[H];m.f(Ne,we,J);let A=H?cn(Qt(Ne,Mt(m),Mt(m)+m.blend)):1;if(A<1){dt[H-1].f(Ne,rt,J),pt.lerpVectors(rt.pos,we.pos,A),Ze.lerpVectors(rt.look,we.look,A),oe.fov=pi(rt.fov,we.fov,A),Y=pi(rt.roll,we.roll,A),Z.subVectors(we.pos,rt.pos);let z=Z.length();z>.001&&(Z.cross(Jt),Z.lengthSq()<1e-6&&Z.set(1,0,0),pt.addScaledVector(Z.normalize(),Math.sin(Math.PI*A)*Math.min(z,12)*.35))}else pt.copy(we.pos),Ze.copy(we.look),oe.fov=we.fov,Y=we.roll}let E=null,M=0,O=0,ce=0,K=0,le=0,te=0,I=0,N=Ne=>e?.(Ne),ee=(Ne,J)=>{E.fired.has(Ne)||(E.fired.add(Ne),J?.())},C=ct(),re=ct(),ne=ct(),xe=ct(),ge=ct(),pe=ct(),Be=ct(),ht=ct(),Ae=ct(),nt=ct(),De=new Xt,Re=new Xt,ut=new Xt,Kt=new Zt,Pn=new Ue,rn=new Ue,Ht=new Ue,In=new Ue,_n=new Ue("#ffffff"),Gn=(Ne,J,Mt,{s:H=1,kind:m=0,up:A=.6,life:z=.6,g:k}={})=>{for(let V=0;V<J;V++){let de=dn(M*13+V*7.7),fe=de*Math.PI*2,Ce=(dn(de*9+V)-.3)*1.4,ze=Mt*(.4+dn(de*5+V)*.8);pe.set(Math.cos(fe)*Math.cos(Ce),Math.abs(Math.sin(Ce))*A+.1,Math.sin(fe)*Math.cos(Ce)).multiplyScalar(ze),_.emit(Ne,pe,m?{life:z*(.6+de*.6),s0:.12*H,s1:.04*H,kind:1,g:k??-9*H,drag:1.2}:{life:z*(.6+de*.7),s0:.35*H,s1:1.4*H,g:k??2*H,drag:2.4})}},ye=Ne=>({c:new Ue(Ne.color),c2:new Ue(Ne.color2),dk:new Ue(Ne.dark),day:Ne.day});function be(Ne){let J=E;J.t+=Ne;let Mt=cn(Qt(J.\u03C4,fr[0]-.05,fr[0]+.02))*(1-cn(Qt(J.\u03C4,fr[1]-.03,fr[1]+.05))),H=Ne*(1-.74*Mt);J.\u03C4+=H,J.sdt=H;let m=J.\u03C4,A=J.spot.s;J.t>.04&&ee("swap",()=>J.cb.swap?.());let z=cn(Qt(J.t,0,.3)),k=cn(Qt(m,J.\u03C4Gate-.04,J.\u03C4Gate+.5)),V=cn(Qt(m,J.\u03C4Gate-.05,J.\u03C4Gate+.2)),de=pi(J.A.day?1:0,J.B.day?1:0,k);b.u.uA.value=z,b.u.uMix.value=k,b.u.uT.value=M,rn.copy(J.A.c).lerp(J.B.c,V),Ht.copy(J.A.c2).lerp(J.B.c2,V),_.fireA.copy(rn),_.fireB.copy(Ht),_.mat.blending=de>.5?Fs:Bn,w.blend(de>.5?Fs:Bn),R.group.position.copy(J.oldAt).addScaledVector(Jt,-J.sink*cn(Qt(m,.15,.55))),R.fade(z*(1-cn(Qt(m,J.\u03C4Gate,J.\u03C4Gate+.3))),J.A.day),R.ball.rotation.y+=H*.25,S.fade(cn(Qt(m,an+.4,J.\u03C4Gate)),J.B.day),S.ball.rotation.y+=H*.12,R.flare(Math.max(0,1-Math.abs(m-an-.08)/.35)),S.flare(Math.max(Math.max(0,1-Math.abs(m-ss-.08)/.45),.35*cn(Qt(m,ss,qh)))),S.group.updateMatrixWorld(!0);let fe=Qt(m,J.\u03C4Gate,J.\u03C4Gate+.4);g.u.uT.value=M,g.u.uA.value=cn(Qt(m,an+.2,an+.9))*(1-cn(Qt(m,J.\u03C4Gate-.03,J.\u03C4Gate+.08))),g.group.scale.setScalar(1+1.8*cn(fe)),g.ringMat.opacity=g.ring2Mat.opacity=cn(Qt(m,an+.2,an+.9))*(1-fe),g.ring.rotation.z+=H*1.5,g.ring2.rotation.z-=H*2.4,g.group.visible=m>an&&fe<1,re.copy(C);let Ce=0;if(m<an){C.copy(J.spot.feet),h.quaternion.copy(J.spot.align),J.scl=A;let at=Qt(m,ml,gl),xt=cn(Qt(m,X1,tf-.04));if(y.group.visible=m>ml,m<gl){let Vt=at*at;u.position.set(pi(-6,-2.3,Vt),pi(12,Xs,Vt),pi(-3,0,Vt)),f.rotation.set(0,0,(1-Vt)*8)}else u.position.set(pi(-2.3,0,xt),Xs,0),f.rotation.set(0,0,0);m>ml&&ee("whoosh",()=>{N("whoosh"),c.set("surprised"),c.lookAt(-.8,.9)}),m>gl&&ee("slam",()=>{N("slam"),K=.55,ce=-4,h.updateMatrixWorld(!0),y.group.getWorldPosition(ge),w.fire(ge.clone().addScaledVector(Jt,-.1*A),Jt,3.2*A,In.copy(rn).lerp(_n,.3),.6),Gn(ge,40,6*A,{s:A}),Gn(ge,30,9*A,{s:A,kind:1})}),m>gl+.14&&ee("shades",()=>{c.set("cool"),c.lookAt(0,0)});let Et=Qt(m,xl,tf);m>xl&&ee("hop",()=>{N("hop"),c.set("excited"),ce=5}),d.position.y=pi(0,Xs,cn(Et))+Math.sin(Math.PI*Et)*.75,m>tf&&ee("on",()=>{N("land"),ce=-6}),m>Yo&&ee("ignite",()=>{N("ignite"),c.set("charging"),K=.35,te=1.8,h.updateMatrixWorld(!0),y.group.getWorldPosition(ge),Gn(ge,70,4*A,{s:A*1.2,up:1.4,life:.7}),w.fire(ge.clone().addScaledVector(Jt,-.12*A),Jt,2.4*A,rn,.5)}),m>Yo&&m<an-.04&&(O+=(-.24-O)*(1-Math.exp(-14*Ne)),K=Math.max(K,.12*Qt(m,Yo,an)))}else if(m<yl){ee("ollie",()=>{N("ollie"),c.set("leap"),ce=9,K=.6,le=16,w.fire(J.spot.feet.clone(),Jt,3.6*A,In.copy(rn).lerp(_n,.4),.7),w.fire(J.spot.feet.clone(),Jt,6*A,Ht,1),Gn(J.spot.feet,60,7*A,{s:A*1.2})}),m>an+.18&&ee("launch",()=>{N("launch"),c.set("surfcool")});let at=Qt(m,an,yl);J.curve.getPointAt(at,C),J.curve.getTangentAt(at,ne),J.scl=pi(A,1,cn(Qt(m,an,an+.5)));let xt=Qt(m,an,an+.42);C.addScaledVector(Jt,Math.sin(Math.PI*xt)*1.1*J.scl),f.rotation.set(cn(Qt(m,an+.02,an+.36))*Math.PI*2,0,0),u.position.set(0,Xs,0),d.position.y=Xs;let Et=cn(Qt(m,J.\u03C4Gate-.2,J.\u03C4Gate+.24))*Math.PI*2,Vt=-ne.x*.9*(1-cn(Qt(at,.85,1)));xe.copy(Jt).applyAxisAngle(ne,Et+Vt),Ge(ne,xe,De),h.quaternion.copy(J.spot.align).slerp(De,cn(Qt(m,an,an+.3))),Ce=Math.sin(Math.PI*_l(at*1.15,0,1))*.6+.4,m>J.\u03C4Gate-.2&&ee("portal",()=>{N("portal"),c.set("excited")}),m>J.\u03C4Gate&&ee("through",()=>{le=20,K=.4,w.fire(Gr,J.gateN,Ml*1.4,In.copy(J.B.c).lerp(_n,.3),.9),w.fire(Gr,J.gateN,Ml*2.4,J.B.c2,1.3),Gn(C,80,12,{s:1.4,life:.8}),Gn(C,60,16,{kind:1,g:-3})}),m>J.\u03C4Gate+.32&&ee("awe",()=>c.set("surf"))}else if(m<qs){ee("grind",()=>{N("grind"),c.set("excited"),ce=-4,K=.25});let at=Qt(m,yl,qs),xt=pi(J.th0,J.th1,at);Qe(xt,C).addScaledVector(J.nrm,.05),ge.copy(Qe(xt+J.dir*.05,ct())).sub(Qe(xt,pe)).normalize(),Ge(ge,J.nrm,De),h.quaternion.slerp(De,1-Math.exp(-16*Ne)),J.scl=1,u.position.set(0,Xs,0),d.position.y=Xs,f.rotation.set(0,0,0),K=Math.max(K,.08);for(let Et=0;Et<6;Et++){let Vt=dn(M*71+Et*17);_.emit(pe.copy(C).addScaledVector(J.nrm,-.15),ct((dn(Vt*3)-.5)*7,dn(Vt*5)*6,(dn(Vt*7)-.5)*7),{life:.35+Vt*.35,s0:.14,s1:.04,kind:1,g:-12,drag:.8})}Ce=.7}else if(m<ss){ee("jump",()=>{N("jump"),ce=9,c.set("leap"),Gn(C,40,6,{kind:1})}),m>fr[0]&&ee("slow",()=>N("slow")),m>fr[0]+.09&&ee("wink",()=>c.set("winking")),m>fr[1]-.04&&ee("dive",()=>{c.set("excited"),le=10});let at=Qt(m,qs,ss),xt=cn(at);C.lerpVectors(J.g1,J.top,xt).addScaledVector(Jt,4*at*(1-at)*5.5),Te(Jt,J.landCam,Re),ut.setFromAxisAngle(Jt,(1-cn(Qt(m,qs+.02,fr[1])))*Math.PI*2),De.copy(Re).premultiply(ut),h.quaternion.slerp(De,1-Math.exp(-18*H)),f.rotation.set(cn(Qt(m,qs+.03,ss-.06))*Math.PI*4,0,0),J.scl=1,u.position.set(0,Xs,0),d.position.y=Xs}else ee("touch",()=>{N("land"),ce=-9,K=1.1,le=-6,te=1.2,c.set("celebrating"),w.fire(J.top.clone().addScaledVector(Jt,.05),Jt,6,In.copy(J.B.c).lerp(_n,.4),.7),w.fire(J.top.clone().addScaledVector(Jt,.05),Jt,10,J.B.c2,1),Gn(J.top,60,8,{s:.9,up:1.2,life:.55}),Gn(J.top,110,15,{kind:1,s:1.4})}),C.copy(J.top),Te(Jt,J.landCam,Re),h.quaternion.copy(Re),f.rotation.set(0,0,0);h.position.copy(C),h.scale.setScalar(J.scl),h.updateMatrixWorld(!0),We.set(0,pl,0).applyQuaternion(h.quaternion).multiplyScalar(J.scl).add(C),ge.subVectors(C,re),m>=an&&ge.lengthSq()>1e-6&&Ye.lerp(ge.normalize(),1-Math.exp(-10*Ne)).normalize(),ge.copy(Zh).applyQuaternion(h.quaternion),(m>=an&&m<J.\u03C4Gate-.22||m>J.\u03C4Gate+.3)&&it.lerp(ge,1-Math.exp(-6*Ne)).normalize();let ze=m<ml?0:m<gl?.8:m<Yo?.3:m<ss?1:.25;te=Math.max(ze,te-Ne*1.5),I=pi(I,m>Yo?1:m>ml?.4:0,1-Math.exp(-8*Ne)),y.wheelMat.emissive.copy(rn),y.wheelMat.emissiveIntensity=I*1.6,y.rimMat.color.copy(rn).lerp(_n,.2*I),p[0].emissive.copy(Ht),p[1].emissive.copy(rn),p[2].emissive.copy(rn).lerp(_n,.75),p.forEach(at=>at.color.copy(at.emissive).multiplyScalar(.4)),hr(v,M*2.2,1),Ae.copy(Be),y.group.localToWorld(Be.set(-.62,.02,0)),y.group.localToWorld(ht.set(.62,.02,0)),nt.subVectors(Be,Ae).divideScalar(Math.max(H,1e-4)),J.t<.05&&nt.set(0,0,0);let $e=nt.length(),ft=_l($e/(8*J.scl),0,1);if(x.forEach((at,xt)=>{at.visible=te>.01,at.position.copy(xt?ht:Be),ge.copy(nt).normalize().multiplyScalar(-ft).addScaledVector(Jt,.5+(1-ft)),ge.lengthSq()<1e-6&&ge.copy(Jt),ge.normalize(),he.copy(ge),Me.subVectors(oe.position,at.position),Me.addScaledVector(he,-Me.dot(he)),Me.lengthSq()<1e-6&&Me.set(0,0,1),Me.normalize(),tt.crossVectors(he,Me),at.quaternion.setFromRotationMatrix(Le.makeBasis(tt,he,Me));let Et=at.userData.size*J.scl*.42*te*(m<an?1:1.2);at.scale.set(Et,Et*(1+ft*1.6+Ce*.6),Et)}),te>.05){let at=Math.round(te*(2+ft*9));for(let xt=0;xt<at;xt++){let Et=dn(M*37+xt*3.3),Vt=(xt+Et)/at;ge.lerpVectors(Ae.lengthSq()?Ae:Be,Be,Vt).addScaledVector(ct(dn(Et*3)-.5,dn(Et*5)-.5,dn(Et*7)-.5),.35*J.scl),pe.copy(nt).multiplyScalar(.12).add(ct((dn(Et*11)-.5)*1.6,1+dn(Et*13)*1.5,(dn(Et*17)-.5)*1.6).multiplyScalar(J.scl)),_.emit(ge,pe,{life:.35+Et*.35+ft*.25,s0:.45*J.scl*te,s1:(1.1+ft)*J.scl,g:2*J.scl,drag:2.2})}m>Yo&&_.emit(ht,ct(dn(M)-.5,1.4,0).multiplyScalar(J.scl),{life:.4,s0:.3*J.scl,s1:.8*J.scl,g:2*J.scl})}if(l.position.copy(Be).addScaledVector(Jt,.5*J.scl),l.color.copy(rn),l.intensity=te*(de>.5?3:7)*J.scl*J.scl,Q(m,J),K*=Math.exp(-5*Ne),le*=Math.exp(-4*Ne),K>.002){let at=M*61,xt=K*.18*Math.max(J.scl,.6);pt.add(ge.set(Math.sin(at*1.3),Math.sin(at*1.7+1),Math.sin(at*1.1+2)).multiplyScalar(xt)),Ze.add(ge.set(Math.sin(at*1.9+3),Math.sin(at*1.5+4),0).multiplyScalar(xt*.6))}oe.position.copy(pt),oe.up.copy(Jt),oe.lookAt(Ze),oe.rotateZ(Y),oe.fov=Math.min(95,oe.fov+le),oe.updateProjectionMatrix(),oe.updateMatrixWorld(),b.mesh.position.copy(oe.position),B.position.copy(oe.position);let Tt=cn(Qt(m,ss+.16,qh));ke.opacity=Tt,ke.color.copy(Pn),m>=qh&&ee("turn",()=>{N("flash"),J.cb.turn?.()}),i.style.opacity=String(1-cn(Qt(m,qh+.08,fm))),m>=fm&&ee("done",()=>{J.over=!0,ke.opacity=0,b.u.uA.value=0,Un.forEach(at=>{at.visible=!1}),_.clear(),w.clear(),i.style.opacity="",J.cb.done?.()}),X.opacity=z*(1-de)*.9*(1-Tt),L.mat.opacity=z*(J.A.day?1:0)*(1-k)*(1-Tt)*.95,j.mat.opacity=(J.B.day?1:0)*k*(1-Tt)*.95;let Ke=m>an&&m<qs?Math.sin(Math.PI*Qt(m,an,qs)):0;se.opacity=z*Math.min(1,Ke*1.6)*(1-Tt)*(de>.5?.85:.95);let Nt=.5+Ke*7;for(let at=0;at<$;at++){let xt=ie[at];Kt.position.copy(xt.p),Kt.quaternion.copy(xt.q),Kt.scale.set(1,1,Nt),Kt.updateMatrix(),ue.setMatrixAt(at,Kt.matrix)}ue.instanceMatrix.needsUpdate=!0}function Xe(Ne,J){ce+=-O*230*Ne,ce*=Math.exp(-10*Ne),O=_l(O+ce*Ne,-.32,.32),d.scale.set(1-O*.5,1+O,1-O*.5),c.update(J,oe),_.update(J),w.update(J),s.updateMatrixWorld(!0)}let gt=0,_t=0,qe=!1,tn=Ne=>{let J=_l((Ne-gt)/1e3,0,.05);gt=Ne,n.ready&&E&&!E.over&&(M+=J,be(J),Xe(J,E.sdt)),n.render(s,oe),E&&!E.over?_t=requestAnimationFrame(tn):qe=!1},xn=new ResizeObserver(()=>{Ie(),qe||n.render(s,oe)});Ie(),c.set("happy",!0),c.still();let Un=[h,R.group,S.group,ue,B,L.group,j.group,b.mesh,_.mesh,w.group,g.group,...x];Un.forEach(Ne=>{Ne.visible=!1}),n.softStart(s,oe),xn.observe(i);let Zn=Ne=>({color:Ne?.color??"#f7c948",color2:Ne?.color2??"#ff9f1c",dark:Ne?.dark??"#c9921a",day:!!Ne?.day});return{play(Ne,{from:J,to:Mt,planet:H}={},m={}){let A=Ne?.();if(!A){m.swap?.(),m.turn?.(),m.done?.();return}cancelAnimationFrame(_t);let z=Zn(J),k=Zn(Mt);E={t:0,\u03C4:0,sdt:0,cb:m,fired:new Set,over:!1,A:ye(z),B:ye(k),spot:null,scl:1},Ie(),oe.position.copy(ae),oe.fov=30,oe.lookAt(0,0,0),oe.updateProjectionMatrix(),oe.updateMatrixWorld();let V=E.spot=He(A);E.scl=V.s;let de=H?.();de&&de.width>0?(R.group.scale.setScalar(de.width*(34/180)*Oe),R.group.position.copy(je(de.left+de.width/2,de.top+de.height/2))):(R.group.scale.setScalar(2.2),R.group.position.copy(V.feet).add(ct(3.2,.6,0))),E.oldAt=R.group.position.clone(),E.sink=Math.max(0,E.oldAt.y+R.group.scale.x*1-V.feet.y+.04*V.s),R.paint(z),S.paint(k);let fe=b.u;fe.aC.value.copy(E.A.c),fe.aC2.value.copy(E.A.c2),fe.aDk.value.copy(E.A.dk),fe.aDay.value=z.day?1:0,fe.bC.value.copy(E.B.c),fe.bC2.value.copy(E.B.c2),fe.bDk.value.copy(E.B.dk),fe.bDay.value=k.day?1:0;for(let G=0;G<T;G++)In.copy(_n).lerp(G%2?E.B.c:E.A.c,dn(G*4.4)*.6),P.set([In.r,In.g,In.b],G*3);U.attributes.color.needsUpdate=!0,S.group.updateMatrixWorld(!0);let Ce=0,ze=-1/0;for(let G=0;G<96;G++){let Se=G/96*Math.PI*2,ve=Qe(Se,ct()).z;ve>ze&&(ze=ve,Ce=Se)}let $e=E.nrm=ct(0,0,1).transformDirection(S.rings.matrixWorld);$e.y<0&&$e.negate();let ft=Qe(Ce,ct()),Tt=ft.clone().sub(Yh).normalize(),Ke=1;{let G=Qe(Ce+.05,ct()).sub(ft).normalize();ct().crossVectors(G,$e).dot(Tt)<0&&(Ke=-1)}E.dir=Ke,E.th0=Ce-Ke*1.1,E.th1=Ce+Ke*1;let Nt=Qe(E.th0,ct()).addScaledVector($e,.05),at=Qe(E.th0+Ke*.05,ct()).sub(Qe(E.th0,ct())).normalize();E.g1=Qe(E.th1,ct()).addScaledVector($e,.05),E.top=Yh.clone().addScaledVector(Jt,nf*.99),E.landCam=ct(4.2,2,9.5),E.a0=Math.atan2(Tt.x,Tt.z);let xt=V.feet;E.curve=new Hn([xt.clone(),xt.clone().add(ct(1.2,1.6,-2.5)),xt.clone().add(ct(5,3,-14)),ct(10,4.5,-38),ct(-7,1.5,-66),Gr.clone(),ct(8,6,-126),Nt.clone().addScaledVector(at,-16).addScaledVector(Jt,2.5),Nt.clone().addScaledVector(at,-5),Nt],!1,"centripetal");let Et=400,Vt=0,st=1/0;for(let G=0;G<=Et;G++){let Se=E.curve.getPointAt(G/Et,ge).distanceToSquared(Gr);Se<st&&(st=Se,Vt=G/Et)}E.uGate=Vt,E.\u03C4Gate=an+Vt*(yl-an),E.gateN=E.curve.getTangentAt(Vt,ct()).normalize(),E.gateSide=ct().crossVectors(E.gateN,Jt).normalize(),g.group.position.copy(Gr),g.group.quaternion.setFromUnitVectors(Zh,E.gateN),g.group.scale.setScalar(1),g.ringMat.color.copy(E.B.c).lerp(_n,.15),g.ring2Mat.color.copy(E.B.c2),g.u.uC.value.copy(E.B.c),g.u.uC2.value.copy(E.B.c2),ie.forEach((G,Se)=>{G.u=.04+dn(Se*4.1)*.96,E.curve.getPointAt(G.u,G.p);let ve=E.curve.getTangentAt(G.u,ct()),lt=ct().crossVectors(ve,Jt).normalize(),St=ct().crossVectors(lt,ve).normalize(),At=dn(Se*2.9)*Math.PI*2,ot=3+dn(Se*6.1)**.7*18;G.p.addScaledVector(lt,Math.cos(At)*ot).addScaledVector(St,Math.sin(At)*ot),G.q.setFromUnitVectors(Zh,ve);let jt=G.u>E.uGate?E.B:E.A;ue.setColorAt(Se,Se%3?In.set(jt.day&&Se%2?"#4aa3e3":"#ffffff"):jt.c)}),ue.instanceColor.needsUpdate=!0;let q=(G,Se,ve)=>G.puffs.forEach((lt,St)=>{let At=pi(Se,ve,dn(St*5.3+Se*9));E.curve.getPointAt(At,lt.s.position);let ot=dn(St*7.7+Se)*Math.PI*2,jt=24+dn(St*6.1)*34;lt.s.position.add(ct(Math.cos(ot)*jt*1.3,Math.sin(ot)*jt*.5-4,(dn(St*2.3)-.5)*10));let hn=12+dn(St*8.9)*22;lt.s.scale.set(hn*(lt.flip?-1:1),hn*.62,1)});q(L,.2,E.uGate),q(j,E.uGate,1),L.mat.color.copy(_n).lerp(E.A.c,.12),j.mat.color.copy(_n).lerp(E.B.c,.12),Pn.copy(E.B.c).lerp(_n,.5),_.clear(),w.clear(),O=0,ce=0,K=0,le=0,te=0,I=0,f.rotation.set(0,0,0),u.position.set(-6,12,0),d.position.set(0,0,0),C.copy(V.feet),re.copy(C),Be.set(0,0,0),Ye.set(0,0,-1),it.set(1,0,0),h.position.copy(V.feet),h.quaternion.copy(V.align),h.scale.setScalar(V.s),i.style.opacity="1",i.style.background="",Un.forEach(G=>{G.visible=!0}),y.group.visible=!1,c.set("happy",!0),c.lookAt(0,0),qe=!0,gt=performance.now(),_t=requestAnimationFrame(tn)},skip(){let Ne=E;!Ne||Ne.over||Ne.\u03C4>=ss-.02||(ee("swap",()=>Ne.cb.swap?.()),["whoosh","slam","shades","hop","on","ignite","ollie","launch","portal","through","awe","grind","jump","slow","wink","dive"].forEach(J=>Ne.fired.add(J)),_.clear(),w.clear(),Ne.t=Math.max(Ne.t,.3),Ne.\u03C4=ss-.02,Ne.scl=1,te=1,I=1,Te(Jt,Ne.landCam,Re),h.quaternion.copy(Re),C.copy(Ne.top),re.copy(C))},get busy(){return!!E&&!E.over},destroy(){cancelAnimationFrame(_t),xn.disconnect(),E=null,s.traverse(Ne=>{Ne.geometry?.dispose();for(let J of[Ne.material].flat())J?.map?.dispose(),J?.dispose?.()}),n.dispose()}}}export{_1 as bench,W1 as depart,WM as guide,A1 as party,v1 as portraits,j1 as skate,U1 as warp};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
